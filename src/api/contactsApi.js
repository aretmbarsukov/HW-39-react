import { ApiError, isNonEmptyString, request } from './client';

// Backend data is external input: keep only well-formed contacts.
export const normalizeContact = raw => {
  if (!raw || typeof raw !== 'object') return null;
  const id = raw.id === undefined || raw.id === null ? '' : String(raw.id);
  if (!id || !isNonEmptyString(raw.name) || !isNonEmptyString(raw.number)) {
    return null;
  }
  return { id, name: raw.name.trim(), number: raw.number.trim() };
};

export const getContacts = async token => {
  const data = await request('/contacts', { token });
  if (!Array.isArray(data)) {
    throw new ApiError('Сервер повернув некоректний список контактів.');
  }
  return data.map(normalizeContact).filter(Boolean);
};

export const createContact = async (token, { name, number }) => {
  const contact = normalizeContact(
    await request('/contacts', {
      method: 'POST',
      body: { name, number },
      token,
    })
  );
  if (!contact) throw new ApiError('Сервер повернув некоректний контакт.');
  return contact;
};

export const removeContact = async (token, id) => {
  await request(`/contacts/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    token,
    errorMessages: { 404: 'Контакт не знайдено.' },
  });
  return id;
};
