import { useDispatch, useSelector } from 'react-redux';
import { logOut } from '../../redux/auth/operations';
import { selectUser } from '../../redux/auth/selectors';
import styles from './UserMenu.module.css';

export const UserMenu = () => {
  const dispatch = useDispatch();
  const { name, email } = useSelector(selectUser);
  const initial = (name || email || '?').trim().charAt(0).toUpperCase();

  return (
    <div className={styles.menu}>
      <span aria-hidden="true" className={styles.avatar}>
        {initial}
      </span>
      <p className={styles.email} title={email}>
        {email}
      </p>
      <button
        className="button buttonGhost"
        onClick={() => dispatch(logOut())}
        type="button"
      >
        Logout
      </button>
    </div>
  );
};
