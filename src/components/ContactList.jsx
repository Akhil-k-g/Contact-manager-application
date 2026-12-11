import React from "react";
import ContactCard from "./ContactCard";

const ContactList = ({contacts,removeContacts}) => {
   const deleteContact = (id)=>{
      removeContacts(id)
      console.log(id,"passing id into card component step 2");
      
   }
  const renderList = contacts && contacts.map((item,index) => (
    <div key={item.id}>
      <ContactCard item={item} deleteContact={deleteContact} />
    </div>
  ));
  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold text-gray-800">
        Contact List
      </h1>
      {renderList}
    </div>
  );
};

export default ContactList;
