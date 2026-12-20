import { ApiError, isNonEmptyString, request } from './client';

const normalizeUser = raw => {
  if (!raw || !isNonEmptyString(raw.email)) return null;
  return {
    name: isNonEmptyString(raw.name) ? raw.name.trim() : '',
    email: raw.email.trim(),
  };
};

const toSession = data => {
  const user = normalizeUser(data?.user);
  if (!user || !isNonEmptyString(data?.token)) {
    throw new ApiError('Сервер повернув некоректні дані користувача.');
  }
  return { user, token: data.token };
};

export const signUp = async ({ name, email, password }) =>
  toSession(
    await request('/users/signup', {
      method: 'POST',
      body: { name, email, password },
      errorMessages: {
        400: 'Не вдалося зареєструватися. Можливо, ця пошта вже зайнята.',
      },
    })
  );

export const logIn = async ({ email, password }) =>
  toSession(
    await request('/users/login', {
      method: 'POST',
      body: { email, password },
      errorMessages: { 400: 'Невірна пошта або пароль.' },
    })
  );

export const logOut = token =>
  request('/users/logout', { method: 'POST', token });

export const getCurrentUser = async token => {
  const user = normalizeUser(await request('/users/current', { token }));
  if (!user) throw new ApiError('Сервер повернув некоректні дані користувача.');
  return user;
};
