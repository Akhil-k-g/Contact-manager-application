import React, { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import ContactList from "./components/ContactList";
import AddContact from "./components/AddContact";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ContactDetail from "./components/ContactDetail";
import api from "./api/contacts";

const App = () => {
  
  const [contacts, setContacts] = useState([]);



//getData function when first load web


   const retriveData = async ()=>{
      const response = await api.get("/contact")
      return response.data;
   }
   

   useEffect(()=>{
     
       const getData = async ()=>{
          
       try {
         const data = await retriveData()
         setContacts(data)
          
       }catch (error) {
        console.log(error.message);
        
       }
      }
        getData()
   },[])





  //add contact function

  const addContactHandler = async (value) => {

    try {

      const response = await api.post("/contact", {
        ...value,
        id: crypto.randomUUID(),
      });
     
      setContacts([...contacts, response.data]);


    } catch (error) {
      console.log(error.message);
      
    }
  };





  //remove contact function

  const removeContacts = async (id) => {
    const conformation = window.confirm("are you sure delete the contact");
    if (!conformation) return;

    try {

      await api.delete(`contact/${id}`);

      setContacts(contacts.filter((item) => item.id !== id));

    } catch (error) {
      console.log(error.message);
    }
  };



  //  


  return (
    <div>
      <Header />
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <ContactList
                contacts={contacts}
                removeContacts={removeContacts}
              />
            }
          />
          <Route
            path="/add"
            element={<AddContact addContactHandler={addContactHandler} />}
          />
          <Route
            path="/contact/:id"
            element={<ContactDetail contacts={contacts} />}
          />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
