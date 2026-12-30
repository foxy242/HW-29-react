import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PropTypes from 'prop-types';

import { addContact, selectContacts } from '../../redux/contactsSlice';

import css from './ContactForm.module.css';

const ContactForm = () => {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');

  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);

  const handleSubmit = event => {
    event.preventDefault();

    const normalizedName = name.trim();
    const normalizedNumber = number.trim();

    if (!normalizedName || !normalizedNumber) {
      return;
    }

    const isDuplicate = contacts.some(
      contact =>
        contact.name.toLowerCase() === normalizedName.toLowerCase()
    );

    if (isDuplicate) {
      alert(`${normalizedName} is already in contacts!`);
      return;
    }

    const newContact = {
      id: crypto.randomUUID(),
      name: normalizedName,
      number: normalizedNumber,
    };

    dispatch(addContact(newContact));

    setName('');
    setNumber('');
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <label className={css.label}>
        Name
        <input
          className={css.input}
          type="text"
          name="name"
          value={name}
          onChange={event => setName(event.target.value)}
          placeholder="Enter name"
          required
        />
      </label>

      <label className={css.label}>
        Number
        <input
          className={css.input}
          type="tel"
          name="number"
          value={number}
          onChange={event => setNumber(event.target.value)}
          placeholder="Enter phone number"
          required
        />
      </label>

      <button className={css.button} type="submit">
        Add contact
      </button>
    </form>
  );
};

ContactForm.propTypes = {};

export default ContactForm;
