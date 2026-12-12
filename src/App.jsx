import React, { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import ContactList from "./components/ContactList";
import AddContact from "./components/AddContact";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  const Local_storage_key = "akhilkg5869@gmail.com";

  const [contacts, setContacts] = useState(
    () => JSON.parse(localStorage.getItem(Local_storage_key)) || [],
  );

  const addContactHandler = (contact) => {
    const newContacts = [...contacts, { ...contact, id: crypto.randomUUID() }];
    setContacts(newContacts);

    localStorage.setItem(Local_storage_key, JSON.stringify(newContacts));
  };

  const removeContacts = (id) => {
    const newContactList = contacts.filter((item) => id !== item.id);
    setContacts(newContactList);
    console.log(newContactList);

    localStorage.setItem(Local_storage_key, JSON.stringify(newContactList));
  };

  return (
    <div>
      <Header />
      <Router>
        <Routes>
         
          <Route path="/" element={<ContactList contacts={contacts} removeContacts={removeContacts} /> } />
          <Route path="/add" element={<AddContact addContactHandler={addContactHandler}/>} />
         
        </Routes>
      </Router>

     


    </div>
  );
};

export default App;
