import { createAppStore } from '../store';
import { createAuthInitialState } from './authSlice';
import { logIn, logOut, refreshUser, register } from './operations';
import { tokenStorage } from './tokenStorage';

const API_URL = 'https://api.test';
const user = { name: 'Mango', email: 'mango@mail.com' };
const session = { user, token: 'jwt-token' };

const jsonResponse = (body, status = 200) => ({
  ok: status >= 200 && status < 300,
  status,
  text: () => Promise.resolve(body === undefined ? '' : JSON.stringify(body)),
});

const loggedInState = () => ({
  auth: {
    ...createAuthInitialState(),
    user,
    token: 'jwt-token',
    isLoggedIn: true,
  },
});

beforeEach(() => {
  process.env.REACT_APP_API_URL = API_URL;
  global.fetch = jest.fn();
  window.localStorage.clear();
});

afterEach(() => {
  delete global.fetch;
});

describe('auth', () => {
  it('registers a user, stores the token and logs in', async () => {
    fetch.mockResolvedValueOnce(jsonResponse(session, 201));
    const store = createAppStore();

    await store.dispatch(
      register({ name: 'Mango', email: 'mango@mail.com', password: 'secret12' })
    );

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${API_URL}/users/signup`);
    expect(options.method).toBe('POST');
    expect(store.getState().auth).toMatchObject({
      user,
      token: 'jwt-token',
      isLoggedIn: true,
      isLoading: false,
      error: null,
    });
    expect(tokenStorage.get()).toBe('jwt-token');
  });

  it('shows a clear message when the email is taken', async () => {
    fetch.mockResolvedValueOnce(jsonResponse({}, 400));
    const store = createAppStore();

    await store.dispatch(
      register({ name: 'Mango', email: 'mango@mail.com', password: 'secret12' })
    );

    expect(store.getState().auth.isLoggedIn).toBe(false);
    expect(store.getState().auth.error).toMatch(/пошта вже зайнята/);
  });

  it('rejects wrong credentials on login', async () => {
    fetch.mockResolvedValueOnce(jsonResponse({}, 400));
    const store = createAppStore();

    await store.dispatch(logIn({ email: 'mango@mail.com', password: 'nope' }));

    expect(store.getState().auth.error).toBe('Невірна пошта або пароль.');
    expect(tokenStorage.get()).toBeNull();
  });

  it('logs out locally even when the server call fails, and clears private data', async () => {
    tokenStorage.set('jwt-token');
    fetch.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    const store = createAppStore({
      ...loggedInState(),
      contacts: {
        ids: ['1'],
        entities: { 1: { id: '1', name: 'A', number: '123' } },
        isLoading: false,
        error: null,
      },
      filter: 'a',
    });

    await store.dispatch(logOut());

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${API_URL}/users/logout`);
    expect(options.headers.Authorization).toBe('Bearer jwt-token');
    expect(store.getState()).toEqual({
      auth: createAuthInitialState(),
      contacts: { ids: [], entities: {}, isLoading: false, error: null },
      filter: '',
    });
    expect(tokenStorage.get()).toBeNull();
  });

  it('restores the session from a stored token', async () => {
    fetch.mockResolvedValueOnce(jsonResponse(user));
    const store = createAppStore({ auth: createAuthInitialState('jwt-token') });
    expect(store.getState().auth.isRefreshing).toBe(true);

    await store.dispatch(refreshUser());

    expect(fetch.mock.calls[0][0]).toBe(`${API_URL}/users/current`);
    expect(store.getState().auth).toMatchObject({
      user,
      isLoggedIn: true,
      isRefreshing: false,
    });
  });

  it('sends only one refresh request at a time', async () => {
    fetch.mockResolvedValue(jsonResponse(user));
    const store = createAppStore({ auth: createAuthInitialState('jwt-token') });

    await Promise.all([
      store.dispatch(refreshUser()),
      store.dispatch(refreshUser()),
    ]);

    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('drops an expired token', async () => {
    tokenStorage.set('expired');
    fetch.mockResolvedValueOnce(jsonResponse({}, 401));
    const store = createAppStore({ auth: createAuthInitialState('expired') });

    await store.dispatch(refreshUser());

    expect(store.getState().auth).toEqual(createAuthInitialState());
    expect(tokenStorage.get()).toBeNull();
  });

  it('skips refresh without a token', async () => {
    const store = createAppStore({ auth: createAuthInitialState() });

    await store.dispatch(refreshUser());

    expect(fetch).not.toHaveBeenCalled();
    expect(store.getState().auth.isRefreshing).toBe(false);
  });
});
