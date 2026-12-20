import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

const NotFoundPage = () => (
  <section className={styles.page}>
    <p className={styles.code}>404</p>
    <h1 className={styles.title}>Сторінку не знайдено</h1>
    <Link className="button" to="/">
      На головну
    </Link>
  </section>
);

export default NotFoundPage;
