import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsLoggedIn, selectUser } from '../../redux/auth/selectors';
import styles from './HomePage.module.css';

const FEATURES = [
  { title: 'Приватно', text: 'Кожен бачить лише власні контакти.' },
  {
    title: 'Будь-де',
    text: 'Контакти зберігаються на сервері, а не в браузері.',
  },
  { title: 'Швидко', text: 'Пошук за ім\u2019ям або номером миттєво.' },
];

const HomePage = () => {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const { name } = useSelector(selectUser);

  return (
    <section className={styles.hero}>
      <p className={styles.badge}>Книга контактів</p>
      <h1 className={styles.title}>
        {isLoggedIn
          ? `Вітаємо, ${name || 'друже'}!`
          : 'Усі ваші контакти в одному місці'}
      </h1>
      <p className={styles.lead}>
        Додавайте, шукайте та видаляйте контакти. Увійдіть, і ваш список буде
        доступний з будь-якого пристрою.
      </p>
      <div className={styles.actions}>
        {isLoggedIn ? (
          <Link className="button" to="/contacts">
            Перейти до контактів
          </Link>
        ) : (
          <>
            <Link className="button" to="/register">
              Створити акаунт
            </Link>
            <Link className="button buttonGhost" to="/login">
              Увійти
            </Link>
          </>
        )}
      </div>
      <ul className={styles.features}>
        {FEATURES.map(({ title, text }) => (
          <li className={styles.feature} key={title}>
            <h2 className={styles.featureTitle}>{title}</h2>
            <p className={styles.featureText}>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default HomePage;
