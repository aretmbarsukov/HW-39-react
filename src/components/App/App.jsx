import { lazy, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Route, Routes } from 'react-router-dom';
import { refreshUser } from '../../redux/auth/operations';
import { selectIsRefreshing } from '../../redux/auth/selectors';
import { Layout } from '../Layout/Layout';
import { Loader } from '../Loader/Loader';
import { PrivateRoute } from '../PrivateRoute/PrivateRoute';
import { RestrictedRoute } from '../RestrictedRoute/RestrictedRoute';

const HomePage = lazy(() => import('../../pages/HomePage/HomePage'));
const RegisterPage = lazy(
  () => import('../../pages/RegisterPage/RegisterPage')
);
const LoginPage = lazy(() => import('../../pages/LoginPage/LoginPage'));
const ContactsPage = lazy(
  () => import('../../pages/ContactsPage/ContactsPage')
);
const NotFoundPage = lazy(
  () => import('../../pages/NotFoundPage/NotFoundPage')
);

export const App = () => {
  const dispatch = useDispatch();
  const isRefreshing = useSelector(selectIsRefreshing);

  useEffect(() => {
    dispatch(refreshUser());
  }, [dispatch]);

  // Wait for the stored session, or private routes would bounce to /login.
  if (isRefreshing) return <Loader fullScreen label="Відновлюємо сесію…" />;

  return (
    <Routes>
      <Route element={<Layout />} path="/">
        <Route element={<HomePage />} index />
        <Route
          element={
            <RestrictedRoute
              component={<RegisterPage />}
              redirectTo="/contacts"
            />
          }
          path="register"
        />
        <Route
          element={
            <RestrictedRoute component={<LoginPage />} redirectTo="/contacts" />
          }
          path="login"
        />
        <Route
          element={
            <PrivateRoute component={<ContactsPage />} redirectTo="/login" />
          }
          path="contacts"
        />
        <Route element={<NotFoundPage />} path="*" />
      </Route>
    </Routes>
  );
};
