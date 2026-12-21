import React, { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import ContactList from "./components/ContactList";
import AddContact from "./components/AddContact";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ContactDetail from "./components/ContactDetail";
import api from "./api/contacts";
import EditContact from "./components/EditContact";
import { numberOfItem } from "./components/Constant";

const App = () => {

  const [contacts, setContacts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchReasults, setSearchResults] = useState([]);
  const [currentPage,setCurrentPage] =useState(1)

 


  
  //getData function when first load web

  const retriveData = async () => {
    const response = await api.get("/contact");
    return response.data;
  };



 //creating pagination   


 


  useEffect(() => {

    const getData = async () => {
      try {
        const data = await retriveData();
        setContacts(data);
      } 
      catch (error) {
        console.log(error.message);
      }
    };

    getData();

  }, []);





  //add contact function


  const addContactHandler = async (value) => {
   
    
    try {
      const response = await api.post("/contact", {
        ...value
      });

      setContacts([...contacts, response.data]);
      setCurrentPage(Math.ceil((contacts.length + 1) / numberOfItem));
    } catch (error) {
      console.log(error.message);
    }
  };




  //edit contact function

  const updateContactHandler = async (value) => {
    
    const response = await api.put(`/contact/${value.id}`, value);

    const { id, name, email } = response.data;

    setContacts(
      contacts.map((item) => {
        return item.id === id ? response.data : item;
      }),
    );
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
             <ContactList contacts={contacts} removeContacts={removeContacts} currentPage={currentPage} setCurrentPage={setCurrentPage} />
             }
            />
           
          <Route
            path="/add"
            element={<AddContact addContactHandler={addContactHandler} /> 
            }
          />
          <Route
            path="/contact/:id"
            element={<ContactDetail contacts={contacts} />}
          />
          <Route
            path={`/edit/:id`}
            element={
              <EditContact updateContactHandler={updateContactHandler} />
            }
          />
          
        </Routes>

      </Router>
    </div>
  );
};

export default App;
