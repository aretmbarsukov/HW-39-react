import { Link } from 'react-router-dom';
import { RegisterForm } from '../../components/RegisterForm/RegisterForm';
import styles from './RegisterPage.module.css';

const RegisterPage = () => (
  <section className={styles.page}>
    <div className={styles.card}>
      <h1 className={styles.title}>Реєстрація</h1>
      <p className={styles.subtitle}>
        Створіть обліковий запис, щоб зберігати свої контакти.
      </p>
      <RegisterForm />
      <p className={styles.switch}>
        Вже маєте акаунт? <Link to="/login">Увійти</Link>
      </p>
    </div>
  </section>
);

export default RegisterPage;
