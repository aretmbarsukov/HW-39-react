import { NavLink } from 'react-router-dom';
import styles from './AuthNav.module.css';

const linkClass = ({ isActive }) =>
  isActive ? `${styles.link} ${styles.active}` : styles.link;

export const AuthNav = () => (
  <div className={styles.wrapper}>
    <NavLink className={linkClass} to="/login">
      Увійти
    </NavLink>
    <NavLink className={`${styles.link} ${styles.primary}`} to="/register">
      Реєстрація
    </NavLink>
  </div>
);
