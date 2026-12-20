import { createSelector } from '@reduxjs/toolkit';
import { selectFilter } from '../filter/selectors';
import { contactsAdapter } from './contactsSlice';

export const {
  selectAll: selectContacts,
  selectById: selectContactById,
  selectTotal: selectContactsTotal,
} = contactsAdapter.getSelectors(state => state.contacts);

export const selectContactsIsLoading = state => state.contacts.isLoading;
export const selectContactsError = state => state.contacts.error;

export const selectVisibleContacts = createSelector(
  [selectContacts, selectFilter],
  (contacts, filter) => {
    const normalizedFilter = filter.trim().toLocaleLowerCase();
    if (!normalizedFilter) return contacts;

    return contacts.filter(
      contact =>
        contact.name.toLocaleLowerCase().includes(normalizedFilter) ||
        contact.number.includes(normalizedFilter)
    );
  }
);
