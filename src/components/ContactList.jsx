import React from "react";
import ContactCard from "./ContactCard";
import { Link } from "react-router-dom";
import {useState} from "react"

const ContactList = ({ contacts, removeContacts}) => {
  
  //search box
  
    const [input,setInput] =useState("")
    const searchInput =(e)=>{ 

    setInput(e.target.value)
   
  }
  const deleteContact = (id) => {
    removeContacts(id);
    console.log(id, "passing id into card component step 2");
  };

  const renderList =
    contacts &&
    contacts
      .filter((contact)=>
     `${contact.email} ${contact.name}`
        .toLowerCase()
        .includes(input.toLowerCase()) 
    )
    .map((item, index) => (
      <div key={item.id}>
        <ContactCard item={item} deleteContact={deleteContact} />
      </div>
    ));
  
    
  return (
    <div className="p-6">
      <h1 className="mb-4 text-2xl font-semibold text-gray-800">
        Contact List
      </h1>
      <div className="flex justify-between">
        <div className="relative w-full max-w-md">
          <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input
            type="text"
            value={input}
            onChange={searchInput}
            placeholder="Search contacts..."
            className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-gray-700 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
        </div>
        <div className="flex justify-baseline">
          <Link
            to="/add"
            className="rounded-md bg-amber-600 px-4 py-2 text-white hover:bg-amber-700"
          >
            Add contact
          </Link>
        </div>
      </div>
      {renderList.length > 0 ? renderList :  "No contact available"}
    </div>
  );
};

export default ContactList;
