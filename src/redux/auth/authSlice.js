import { createSlice, isAnyOf } from '@reduxjs/toolkit';
import { logIn, logOut, refreshUser, register } from './operations';
import { tokenStorage } from './tokenStorage';

const emptyUser = { name: null, email: null };

export const createAuthInitialState = (token = null) => ({
  user: emptyUser,
  token,
  isLoggedIn: false,
  // A stored token means the session is being restored: routes must wait for it.
  isRefreshing: Boolean(token),
  refreshRequestId: null,
  isLoading: false,
  error: null,
});

const sessionActions = [register, logIn];

const authSlice = createSlice({
  name: 'auth',
  initialState: () => createAuthInitialState(tokenStorage.get()),
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(logOut.fulfilled, () => createAuthInitialState())
      .addCase(refreshUser.pending, (state, action) => {
        state.isRefreshing = true;
        state.refreshRequestId = action.meta.requestId;
      })
      .addCase(refreshUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isLoggedIn = true;
        state.isRefreshing = false;
        state.refreshRequestId = null;
      })
      .addCase(refreshUser.rejected, (state, action) => {
        // Expired token: start over as a guest. Return without touching the draft.
        if (action.payload?.status === 401) return createAuthInitialState();

        // Network trouble: keep the token so a reload can try again.
        state.isRefreshing = false;
        state.refreshRequestId = null;
        state.error = action.payload?.message ?? action.error.message;
      })
      .addMatcher(isAnyOf(...sessionActions.map(a => a.pending)), state => {
        state.isLoading = true;
        state.error = null;
      })
      .addMatcher(
        isAnyOf(...sessionActions.map(a => a.fulfilled)),
        (state, action) => {
          state.user = action.payload.user;
          state.token = action.payload.token;
          state.isLoggedIn = true;
          state.isLoading = false;
        }
      )
      .addMatcher(
        isAnyOf(...sessionActions.map(a => a.rejected)),
        (state, action) => {
          state.isLoading = false;
          state.error = action.payload?.message ?? action.error.message;
        }
      );
  },
});

export const { clearAuthError } = authSlice.actions;
export const authReducer = authSlice.reducer;
