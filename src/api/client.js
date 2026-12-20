const DEFAULT_API_URL = 'https://connections-api.goit.global';
const REQUEST_TIMEOUT_MS = 10000;
const MAX_GET_RETRIES = 2;
const RETRY_BASE_DELAY_MS = 500;

export class ApiError extends Error {
  constructor(message, status = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

// Read at call time so tests can override it.
export const getApiUrl = () =>
  (process.env.REACT_APP_API_URL?.trim() || DEFAULT_API_URL).replace(
    /\/+$/,
    ''
  );

const fetchWithTimeout = async (url, options) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new ApiError('Сервер не відповідає. Спробуйте пізніше.');
    }
    throw new ApiError("Немає з'єднання з сервером.");
  } finally {
    clearTimeout(timeoutId);
  }
};

const DEFAULT_ERROR_MESSAGES = {
  400: 'Перевірте правильність введених даних.',
  401: 'Сесія завершилась. Увійдіть знову.',
  404: 'Не знайдено.',
  429: 'Забагато запитів. Спробуйте трохи пізніше.',
};

const httpErrorMessage = (status, overrides) => {
  const messages = { ...DEFAULT_ERROR_MESSAGES, ...overrides };
  if (messages[status]) return messages[status];
  if (status >= 500) return 'Помилка сервера. Спробуйте пізніше.';
  return `Запит не вдався (код ${status}).`;
};

const isRetriable = error => error.status === null || error.status >= 500;

const readJson = async response => {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    throw new ApiError('Сервер повернув некоректну відповідь.');
  }
};

/**
 * Only GET requests are retried: repeating POST/DELETE could duplicate side effects.
 * `errorMessages` lets a caller give context-specific text per HTTP status.
 */
export const request = async (
  path,
  { method = 'GET', body, token, errorMessages } = {}
) => {
  const url = `${getApiUrl()}${path}`;
  const retries = method === 'GET' ? MAX_GET_RETRIES : 0;
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  const options = {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  };

  for (let attempt = 0; ; attempt += 1) {
    try {
      const response = await fetchWithTimeout(url, options);
      if (!response.ok) {
        throw new ApiError(
          httpErrorMessage(response.status, errorMessages),
          response.status
        );
      }
      return await readJson(response);
    } catch (error) {
      const apiError =
        error instanceof ApiError
          ? error
          : new ApiError('Сервер повернув некоректну відповідь.');
      if (attempt >= retries || !isRetriable(apiError)) throw apiError;
      await sleep(RETRY_BASE_DELAY_MS * 2 ** attempt);
    }
  }
};

export const isNonEmptyString = value =>
  typeof value === 'string' && value.trim().length > 0;
