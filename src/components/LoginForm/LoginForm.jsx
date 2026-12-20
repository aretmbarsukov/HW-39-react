import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearAuthError } from '../../redux/auth/authSlice';
import { logIn } from '../../redux/auth/operations';
import {
  selectAuthError,
  selectAuthIsLoading,
} from '../../redux/auth/selectors';
import { Notice } from '../Notice/Notice';
import styles from './LoginForm.module.css';

export const LoginForm = () => {
  const dispatch = useDispatch();
  const isLoading = useSelector(selectAuthIsLoading);
  const error = useSelector(selectAuthError);

  // Do not carry an error over from another page.
  useEffect(() => {
    dispatch(clearAuthError());
    return () => dispatch(clearAuthError());
  }, [dispatch]);

  const handleSubmit = event => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get('email') ?? '').trim();
    const password = String(formData.get('password') ?? '');

    if (!email || !password) return;
    dispatch(logIn({ email, password }));
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {error && <Notice>{error}</Notice>}
      <label className={styles.field}>
        Пошта
        <input
          autoComplete="email"
          className="input"
          name="email"
          required
          type="email"
        />
      </label>
      <label className={styles.field}>
        Пароль
        <input
          autoComplete="current-password"
          className="input"
          name="password"
          required
          type="password"
        />
      </label>
      <button
        className={`button ${styles.submit}`}
        disabled={isLoading}
        type="submit"
      >
        {isLoading ? 'Входимо…' : 'Увійти'}
      </button>
    </form>
  );
};
