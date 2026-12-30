
import { useSelector } from 'react-redux';
import PropTypes from 'prop-types';

import {
  selectContacts,
  selectFilter,
} from '../../redux/contactsSlice';

import Contact from '../Contact/Contact';

import css from './ContactList.module.css';

const ContactList = () => {
  const contacts = useSelector(selectContacts);
  const filter = useSelector(selectFilter);

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(filter.trim().toLowerCase())
  );

  return (
    <ul className={css.list}>
      {filteredContacts.length > 0 ? (
        filteredContacts.map(contact => (
          <Contact key={contact.id} contact={contact} />
        ))
      ) : (
        <li className={css.empty}>
          No contacts found.
        </li>
      )}
    </ul>
  );
};

ContactList.propTypes = {};

export default ContactList;
