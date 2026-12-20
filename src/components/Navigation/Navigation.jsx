import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsLoggedIn } from '../../redux/auth/selectors';
import styles from './Navigation.module.css';

const linkClass = ({ isActive }) =>
  isActive ? `${styles.link} ${styles.active}` : styles.link;

export const Navigation = () => {
  const isLoggedIn = useSelector(selectIsLoggedIn);

  return (
    <nav aria-label="Основна навігація" className={styles.nav}>
      <NavLink className={linkClass} end to="/">
        Головна
      </NavLink>
      {isLoggedIn && (
        <NavLink className={linkClass} to="/contacts">
          Контакти
        </NavLink>
      )}
    </nav>
  );
};
