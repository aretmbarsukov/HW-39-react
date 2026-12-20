import { useDispatch, useSelector } from 'react-redux';
import { addContact } from '../../redux/contacts/operations';
import {
  selectContacts,
  selectContactsIsLoading,
} from '../../redux/contacts/selectors';
import styles from './ContactForm.module.css';

// Escaped so the pattern stays valid under the `v` regex flag browsers use.
const PHONE_PATTERN = '\\+?[0-9 \\(\\)\\-]{5,20}';

export const ContactForm = () => {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);
  const isLoading = useSelector(selectContactsIsLoading);

  const handleSubmit = async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '').trim();
    const number = String(formData.get('number') ?? '').trim();

    if (!name || !number) return;

    const nameExists = contacts.some(
      contact => contact.name.toLowerCase() === name.toLowerCase()
    );
    if (nameExists) {
      window.alert(`${name} вже є у контактах.`);
      return;
    }

    const result = await dispatch(addContact({ name, number }));
    // Keep the typed values if the request failed so the user can retry.
    if (addContact.fulfilled.match(result)) form.reset();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.field}>
        Ім&apos;я
        <input
          autoComplete="off"
          className="input"
          maxLength={60}
          name="name"
          required
        />
      </label>
      <label className={styles.field}>
        Номер телефону
        <input
          autoComplete="off"
          className="input"
          name="number"
          pattern={PHONE_PATTERN}
          placeholder="+380 67 123 45 67"
          required
          title="Цифри, пробіли, дужки, дефіси, можна + на початку"
          type="tel"
        />
      </label>
      <button
        className={`button ${styles.submit}`}
        disabled={isLoading}
        type="submit"
      >
        Додати контакт
      </button>
    </form>
  );
};
