import { createAsyncThunk } from '@reduxjs/toolkit';
import { createContact, getContacts, removeContact } from 'api/contactsApi';

// Skip while another request runs (double clicks, StrictMode) or when logged out.
const canRequest = (_, { getState }) => {
  const { auth, contacts } = getState();
  return Boolean(auth.token) && !contacts.isLoading;
};

const toErrorMessage = error => error?.message || 'Щось пішло не так.';

export const fetchContacts = createAsyncThunk(
  'contacts/fetchAll',
  async (_, { getState, rejectWithValue }) => {
    try {
      return await getContacts(getState().auth.token);
    } catch (error) {
      return rejectWithValue(toErrorMessage(error));
    }
  },
  { condition: canRequest }
);

export const addContact = createAsyncThunk(
  'contacts/addContact',
  async ({ name, number }, { getState, rejectWithValue }) => {
    try {
      return await createContact(getState().auth.token, { name, number });
    } catch (error) {
      return rejectWithValue(toErrorMessage(error));
    }
  },
  { condition: canRequest }
);

export const deleteContact = createAsyncThunk(
  'contacts/deleteContact',
  async (contactId, { getState, rejectWithValue }) => {
    try {
      return await removeContact(getState().auth.token, contactId);
    } catch (error) {
      return rejectWithValue(toErrorMessage(error));
    }
  },
  { condition: canRequest }
);
