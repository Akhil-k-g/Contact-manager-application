import React, { useEffect } from "react";
import ContactCard from "./ContactCard";
import { Link } from "react-router-dom";
import {useState} from "react"
import Pagination from "./Pagination";
import { numberOfItem } from "./Constant";
import useDebounce from "./Debouncing";
const ContactList = ({ contacts, removeContacts,currentPage,setCurrentPage}) => {


   
    //search box and debouncing
  
    const [input,setInput] =useState("")
    const debouncedInput =useDebounce(input,400)


    const searchInput =(e)=>{ 
    
    setInput(e.target.value)
    
    }


   useEffect(()=>{
       setCurrentPage(1);
    },[debouncedInput])




const filtered = contacts.filter((c) =>
  `${c.email} ${c.name}`.toLowerCase().includes(debouncedInput.toLowerCase())
);

const totalPage = Math.max(1, Math.ceil(filtered.length / numberOfItem));
const safePage = Math.min(currentPage, totalPage);
const startIndex = (safePage - 1) * numberOfItem;
const currentContact = filtered.slice(startIndex, startIndex + numberOfItem);

  const renderList =
    currentContact.map((item) => (
      <div key={item.id}>
        <ContactCard item={item} removeContacts={removeContacts} />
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


       <Pagination
        currentPage={safePage}
        totalPage={totalPage}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default ContactList;
