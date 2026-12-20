import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ContactForm } from '../../components/ContactForm/ContactForm';
import { ContactList } from '../../components/ContactList/ContactList';
import { Filter } from '../../components/Filter/Filter';
import { Loader } from '../../components/Loader/Loader';
import { Notice } from '../../components/Notice/Notice';
import { fetchContacts } from '../../redux/contacts/operations';
import {
  selectContactsError,
  selectContactsIsLoading,
  selectContactsTotal,
  selectVisibleContacts,
} from '../../redux/contacts/selectors';
import { selectFilter } from '../../redux/filter/selectors';
import styles from './ContactsPage.module.css';

const ContactsPage = () => {
  const dispatch = useDispatch();
  const contacts = useSelector(selectVisibleContacts);
  const total = useSelector(selectContactsTotal);
  const filter = useSelector(selectFilter);
  const isLoading = useSelector(selectContactsIsLoading);
  const error = useSelector(selectContactsError);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <div className={styles.grid}>
      <section className={styles.card}>
        <h1 className={styles.title}>Новий контакт</h1>
        <ContactForm />
      </section>
      <section className={styles.card}>
        <div className={styles.header}>
          <h2 className={styles.title}>Мої контакти</h2>
          <span className={styles.count}>{total}</span>
        </div>
        <Filter />
        {error && (
          <Notice
            action={
              <button
                className="button buttonGhost"
                disabled={isLoading}
                onClick={() => dispatch(fetchContacts())}
                type="button"
              >
                Спробувати ще
              </button>
            }
          >
            {error}
          </Notice>
        )}
        {isLoading && total === 0 ? (
          <Loader label="Завантажуємо контакти…" />
        ) : (
          <ContactList contacts={contacts} hasFilter={filter.trim() !== ''} />
        )}
      </section>
    </div>
  );
};

export default ContactsPage;
