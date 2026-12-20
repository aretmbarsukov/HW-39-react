import { useDispatch, useSelector } from 'react-redux';
import { changeFilter } from '../../redux/filter/filterSlice';
import { selectFilter } from '../../redux/filter/selectors';
import styles from './Filter.module.css';

export const Filter = () => {
  const dispatch = useDispatch();
  const filter = useSelector(selectFilter);

  return (
    <label className={styles.filter}>
      <span className="visuallyHidden">Пошук контактів</span>
      <input
        className="input"
        onChange={event => dispatch(changeFilter(event.target.value))}
        placeholder="Пошук за ім'ям або номером"
        type="search"
        value={filter}
      />
    </label>
  );
};
