import { createAuthInitialState } from '../auth/authSlice';
import { changeFilter } from '../filter/filterSlice';
import { createAppStore } from '../store';
import { contactsAdapter } from './contactsSlice';
import { addContact, deleteContact, fetchContacts } from './operations';
import {
  selectContacts,
  selectContactsError,
  selectVisibleContacts,
} from './selectors';

const API_URL = 'https://api.test';
const first = { id: '1', name: 'Олена Коваль', number: '+380 11 111 11 11' };
const second = { id: '2', name: 'Іван Петренко', number: '+380 22 222 22 22' };

const jsonResponse = (body, status = 200) => ({
  ok: status >= 200 && status < 300,
  status,
  text: () => Promise.resolve(JSON.stringify(body)),
});

const auth = {
  ...createAuthInitialState(),
  token: 'jwt-token',
  isLoggedIn: true,
  user: { name: 'Mango', email: 'mango@mail.com' },
};

const withContacts = list => ({
  auth,
  contacts: contactsAdapter.setAll(
    contactsAdapter.getInitialState({ isLoading: false, error: null }),
    list
  ),
});

beforeEach(() => {
  process.env.REACT_APP_API_URL = API_URL;
  global.fetch = jest.fn();
});

afterEach(() => {
  delete global.fetch;
});

describe('private contacts', () => {
  it('fetches the collection with the auth token, sorted by name', async () => {
    fetch.mockResolvedValueOnce(jsonResponse([first, { id: '9' }, second]));
    const store = createAppStore({ auth });

    await store.dispatch(fetchContacts());

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe(`${API_URL}/contacts`);
    expect(options.headers.Authorization).toBe('Bearer jwt-token');
    expect(store.getState().contacts.ids).toEqual(['2', '1']);
  });

  it('does not request contacts when logged out', async () => {
    const store = createAppStore({ auth: createAuthInitialState() });

    await store.dispatch(fetchContacts());

    expect(fetch).not.toHaveBeenCalled();
  });

  it('adds a contact with name and number', async () => {
    fetch.mockResolvedValueOnce(jsonResponse(second, 201));
    const store = createAppStore(withContacts([first]));

    await store.dispatch(
      addContact({ name: second.name, number: second.number })
    );

    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({
      name: second.name,
      number: second.number,
    });
    expect(selectContacts(store.getState())).toEqual([second, first]);
  });

  it('deletes a contact by id', async () => {
    fetch.mockResolvedValueOnce(jsonResponse(first));
    const store = createAppStore(withContacts([first, second]));

    await store.dispatch(deleteContact('1'));

    expect(fetch.mock.calls[0][0]).toBe(`${API_URL}/contacts/1`);
    expect(fetch.mock.calls[0][1].method).toBe('DELETE');
    expect(store.getState().contacts.ids).toEqual(['2']);
  });

  it('keeps items and reports an error when deletion fails', async () => {
    fetch.mockResolvedValueOnce(jsonResponse({}, 404));
    const store = createAppStore(withContacts([first]));

    await store.dispatch(deleteContact('missing'));

    expect(selectContactsError(store.getState())).toBe('Контакт не знайдено.');
    expect(selectContacts(store.getState())).toEqual([first]);
  });

  it('does not retry POST', async () => {
    fetch.mockResolvedValue(jsonResponse({}, 500));
    const store = createAppStore({ auth });

    await store.dispatch(addContact({ name: 'A', number: '123456' }));

    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('filters by name or number', () => {
    const store = createAppStore(withContacts([first, second]));

    store.dispatch(changeFilter('коваль'));
    expect(selectVisibleContacts(store.getState())).toEqual([first]);

    store.dispatch(changeFilter('222'));
    expect(selectVisibleContacts(store.getState())).toEqual([second]);
  });
});
