import React from "react";
import ContactCard from "./ContactCard";

const ContactList = ({contacts}) => {

  const renderList = contacts && contacts.map((item,index) => (
    <div key={index}>
      <ContactCard item={item} />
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
