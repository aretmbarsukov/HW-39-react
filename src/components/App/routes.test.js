import { screen } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { createAuthInitialState } from '../../redux/auth/authSlice';
import { createAppStore } from '../../redux/store';
import { PrivateRoute } from '../PrivateRoute/PrivateRoute';
import { RestrictedRoute } from '../RestrictedRoute/RestrictedRoute';

// createRoot instead of RTL v12 render, which uses the legacy ReactDOM.render.
global.IS_REACT_ACT_ENVIRONMENT = true;
let root;
let container;

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

const renderAt = (path, auth) => {
  container = document.body.appendChild(document.createElement('div'));
  root = createRoot(container);
  // root.render is plain React, not an RTL util, so act() is required here.
  // eslint-disable-next-line testing-library/no-unnecessary-act
  act(() => {
    root.render(
      <Provider store={createAppStore({ auth })}>
        <MemoryRouter initialEntries={[path]}>
          <Routes>
            <Route
              element={<RestrictedRoute component={<p>login page</p>} />}
              path="/login"
            />
            <Route
              element={<PrivateRoute component={<p>contacts page</p>} />}
              path="/contacts"
            />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
  });
};

const guest = createAuthInitialState();
const member = { ...createAuthInitialState(), token: 't', isLoggedIn: true };

describe('route guards', () => {
  it('sends a guest from /contacts to /login', () => {
    renderAt('/contacts', guest);
    expect(screen.getByText('login page')).toBeInTheDocument();
  });

  it('shows /contacts to a logged-in user', () => {
    renderAt('/contacts', member);
    expect(screen.getByText('contacts page')).toBeInTheDocument();
  });

  it('sends a logged-in user from /login to /contacts', () => {
    renderAt('/login', member);
    expect(screen.getByText('contacts page')).toBeInTheDocument();
  });
});
