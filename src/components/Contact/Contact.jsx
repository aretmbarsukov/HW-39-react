import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { deleteContact } from '../../redux/contacts/operations';
import { selectContactsIsLoading } from '../../redux/contacts/selectors';
import styles from './Contact.module.css';

export const Contact = ({ contact }) => {
  const dispatch = useDispatch();
  const isLoading = useSelector(selectContactsIsLoading);
  const initial = contact.name.charAt(0).toUpperCase();

  return (
    <li className={styles.item}>
      <span aria-hidden="true" className={styles.avatar}>
        {initial}
      </span>
      <div className={styles.info}>
        <p className={styles.name}>{contact.name}</p>
        <a
          className={styles.number}
          href={`tel:${contact.number.replace(/[^\d+]/g, '')}`}
        >
          {contact.number}
        </a>
      </div>
      <button
        aria-label={`Видалити контакт ${contact.name}`}
        className={styles.delete}
        disabled={isLoading}
        onClick={() => dispatch(deleteContact(contact.id))}
        type="button"
      >
        Видалити
      </button>
    </li>
  );
};

Contact.propTypes = {
  contact: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    number: PropTypes.string.isRequired,
  }).isRequired,
};
