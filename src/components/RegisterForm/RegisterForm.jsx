import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearAuthError } from '../../redux/auth/authSlice';
import { register } from '../../redux/auth/operations';
import {
  selectAuthError,
  selectAuthIsLoading,
} from '../../redux/auth/selectors';
import { Notice } from '../Notice/Notice';
import styles from './RegisterForm.module.css';

const MIN_PASSWORD_LENGTH = 7;

export const RegisterForm = () => {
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
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const password = String(formData.get('password') ?? '');

    if (!name || !email || password.length < MIN_PASSWORD_LENGTH) return;
    dispatch(register({ name, email, password }));
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {error && <Notice>{error}</Notice>}
      <label className={styles.field}>
        Ім&apos;я
        <input
          autoComplete="name"
          className="input"
          maxLength={60}
          name="name"
          required
        />
      </label>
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
          autoComplete="new-password"
          className="input"
          minLength={MIN_PASSWORD_LENGTH}
          name="password"
          required
          type="password"
        />
        <span className={styles.hint}>
          Щонайменше {MIN_PASSWORD_LENGTH} символів
        </span>
      </label>
      <button
        className={`button ${styles.submit}`}
        disabled={isLoading}
        type="submit"
      >
        {isLoading ? 'Реєструємо…' : 'Зареєструватися'}
      </button>
    </form>
  );
};
