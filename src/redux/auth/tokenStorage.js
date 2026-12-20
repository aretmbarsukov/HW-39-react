const TOKEN_KEY = 'contacts-book/token';

// localStorage can throw (private mode, disabled storage): never let that break auth.
export const tokenStorage = {
  get() {
    try {
      return window.localStorage.getItem(TOKEN_KEY) || null;
    } catch {
      return null;
    }
  },
  set(token) {
    try {
      window.localStorage.setItem(TOKEN_KEY, token);
    } catch {
      // Session simply won't survive a reload.
    }
  },
  clear() {
    try {
      window.localStorage.removeItem(TOKEN_KEY);
    } catch {
      // Nothing to clean up.
    }
  },
};
