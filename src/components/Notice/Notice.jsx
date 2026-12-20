import PropTypes from 'prop-types';
import styles from './Notice.module.css';

export const Notice = ({ children, action }) => (
  <div className={styles.notice} role="alert">
    <span>{children}</span>
    {action}
  </div>
);

Notice.propTypes = {
  children: PropTypes.node.isRequired,
  action: PropTypes.node,
};
