import PropTypes from 'prop-types';
import styles from './Loader.module.css';

// Default parameters instead of defaultProps: React 18.3 warns about the latter.
export const Loader = ({ label = 'Завантаження…', fullScreen = false }) => (
  <div
    className={
      fullScreen ? `${styles.loader} ${styles.fullScreen}` : styles.loader
    }
    role="status"
  >
    <span aria-hidden="true" className={styles.spinner} />
    <span>{label}</span>
  </div>
);

Loader.propTypes = {
  label: PropTypes.string,
  fullScreen: PropTypes.bool,
};
