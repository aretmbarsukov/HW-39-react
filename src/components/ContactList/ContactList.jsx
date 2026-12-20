import PropTypes from 'prop-types';
import { Contact } from '../Contact/Contact';
import styles from './ContactList.module.css';

export const ContactList = ({ contacts, hasFilter }) => {
  if (contacts.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyTitle}>
          {hasFilter ? 'Нічого не знайдено' : 'Тут поки тихо'}
        </p>
        <p className={styles.emptyText}>
          {hasFilter
            ? 'Спробуйте змінити пошуковий запит.'
            : 'Додайте свій перший контакт за допомогою форми.'}
        </p>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {contacts.map(contact => (
        <Contact contact={contact} key={contact.id} />
      ))}
    </ul>
  );
};

ContactList.propTypes = {
  contacts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      number: PropTypes.string.isRequired,
    })
  ).isRequired,
  hasFilter: PropTypes.bool,
};
