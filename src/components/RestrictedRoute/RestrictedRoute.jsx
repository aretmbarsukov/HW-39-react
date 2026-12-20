import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import { selectIsLoggedIn } from '../../redux/auth/selectors';

// Public-only page (login, register): a logged-in user is sent onwards.
export const RestrictedRoute = ({ component, redirectTo = '/contacts' }) => {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const location = useLocation();

  if (isLoggedIn) {
    const from = location.state?.from?.pathname;
    return <Navigate replace to={from || redirectTo} />;
  }
  return component;
};

RestrictedRoute.propTypes = {
  component: PropTypes.element.isRequired,
  redirectTo: PropTypes.string,
};
