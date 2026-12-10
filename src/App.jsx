import React from "react";
import "./App.css";
import Header from "./components/Header";
import ContactList from "./components/ContactList";
import AddContact from "./components/AddContact";

const App = () => {
  const contacts = [
    {
      id:1,
      "name":"Gokul",
      "email":"Gokulkg123@gmail.com",

    },
      {
      id:2,
      "name":"Rahul",
      "email":"Rahulkg123@gmail.com",

    }
  ]
  return (
    <div>
      <Header />
      <AddContact />
      <ContactList contacts={contacts} />
    </div>
  );
};

export default App;
