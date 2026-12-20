import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from './auth/authSlice';
import { contactsReducer } from './contacts/contactsSlice';
import { filterReducer } from './filter/filterSlice';

export const createAppStore = preloadedState =>
  configureStore({
    reducer: {
      auth: authReducer,
      contacts: contactsReducer,
      filter: filterReducer,
    },
    preloadedState,
  });

export const store = createAppStore();
