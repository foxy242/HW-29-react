import ContactForm from './components/ContactForm/ContactForm';
import SearchBox from './components/SearchBox/SearchBox';
import ContactList from './components/ContactList/ContactList';

import css from './App.module.css';

const App = () => {
  return (
    <div className={css.container}>
      <h1 className={css.title}>Phonebook</h1>

      <section className={css.section}>
        <h2>Add contact</h2>
        <ContactForm />
      </section>

      <section className={css.section}>
        <h2>Contacts</h2>
        <SearchBox />
        <ContactList />
      </section>
    </div>
  );
};

export default App;
