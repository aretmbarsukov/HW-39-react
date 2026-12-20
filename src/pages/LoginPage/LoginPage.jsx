import { Link } from 'react-router-dom';
import { LoginForm } from '../../components/LoginForm/LoginForm';
import styles from './LoginPage.module.css';

const LoginPage = () => (
  <section className={styles.page}>
    <div className={styles.card}>
      <h1 className={styles.title}>Вхід</h1>
      <p className={styles.subtitle}>
        Раді бачити знову! Увійдіть до свого акаунта.
      </p>
      <LoginForm />
      <p className={styles.switch}>
        Ще немає акаунта? <Link to="/register">Зареєструватися</Link>
      </p>
    </div>
  </section>
);

export default LoginPage;
