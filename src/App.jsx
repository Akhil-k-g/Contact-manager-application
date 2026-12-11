import React, { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import ContactList from "./components/ContactList";
import AddContact from "./components/AddContact";

const App = () => {
  
  const Local_storage_key = "akhilkg5869@gmail.com";

  const [contacts, setContacts] = useState(() => 
    JSON.parse(localStorage.getItem(Local_storage_key))||[]
);


  const [data, setData] = useState({
    name: "",
    email: "",
  });

  const addContactHandler = (contact) => {
    const newContacts = ([...contacts, contact]);
    setContacts(newContacts)
    localStorage.setItem(Local_storage_key,JSON.stringify(newContacts))
   
  };
 

 



  return (
    <div>
      <Header />

      <AddContact addContactHandler={addContactHandler} />
      <ContactList contacts={contacts} />
    </div>
  );
};

export default App;
