import { useDispatch, useSelector } from 'react-redux';
import PropTypes from 'prop-types';

import {
  setFilter,
  selectFilter,
} from '../../redux/contactsSlice';

import css from './SearchBox.module.css';

const SearchBox = () => {
  const dispatch = useDispatch();
  const filter = useSelector(selectFilter);

  const handleChange = event => {
    dispatch(setFilter(event.target.value));
  };

  return (
    <div className={css.container}>
      <label className={css.label}>
        Find contacts by name
        <input
          className={css.input}
          type="text"
          value={filter}
          onChange={handleChange}
          placeholder="Search..."
        />
      </label>
    </div>
  );
};

SearchBox.propTypes = {};

export default SearchBox;
