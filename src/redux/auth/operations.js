import { createAsyncThunk } from '@reduxjs/toolkit';
import * as authApi from 'api/authApi';
import { tokenStorage } from './tokenStorage';

const toRejection = error => ({
  message: error?.message || 'Щось пішло не так.',
  status: error?.status ?? null,
});

const notWhileLoading = (_, { getState }) => !getState().auth.isLoading;

export const register = createAsyncThunk(
  'auth/register',
  async (credentials, { rejectWithValue }) => {
    try {
      const session = await authApi.signUp(credentials);
      tokenStorage.set(session.token);
      return session;
    } catch (error) {
      return rejectWithValue(toRejection(error));
    }
  },
  { condition: notWhileLoading }
);

export const logIn = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const session = await authApi.logIn(credentials);
      tokenStorage.set(session.token);
      return session;
    } catch (error) {
      return rejectWithValue(toRejection(error));
    }
  },
  { condition: notWhileLoading }
);

// Logging out always succeeds locally, even if the server call fails
// (expired token, no network): the user must be able to leave.
export const logOut = createAsyncThunk(
  'auth/logout',
  async (_, { getState }) => {
    const { token } = getState().auth;
    tokenStorage.clear();
    try {
      if (token) await authApi.logOut(token);
    } catch {
      // Token is already discarded on the client.
    }
  },
  { condition: notWhileLoading }
);

export const refreshUser = createAsyncThunk(
  'auth/refresh',
  async (_, { getState, rejectWithValue }) => {
    try {
      return await authApi.getCurrentUser(getState().auth.token);
    } catch (error) {
      if (error?.status === 401) tokenStorage.clear();
      return rejectWithValue(toRejection(error));
    }
  },
  {
    // Run once per token; StrictMode double effects must not send two requests.
    condition: (_, { getState }) => {
      const { token, refreshRequestId } = getState().auth;
      return Boolean(token) && !refreshRequestId;
    },
  }
);
