import React from "react";
import ContactCard from "./ContactCard";
import { Link } from "react-router-dom";
const ContactList = ({ contacts, removeContacts }) => {
  const deleteContact = (id) => {
    removeContacts(id);
    console.log(id, "passing id into card component step 2");
  };

  const renderList =
    contacts &&
    contacts.map((item, index) => (
      <div key={item.id}>
        <ContactCard item={item} deleteContact={deleteContact} />
      </div>
    ));
  return (
    <div className="p-6">
      <h1 className="mb-4 text-2xl font-semibold text-gray-800">
        Contact List
      </h1>

      <div className="flex justify-baseline">
        <Link
          to="/add"
          className="rounded-md bg-amber-600 px-4 py-2 text-white hover:bg-amber-700"
        >
          Add contact
        </Link>
      </div>
      {renderList}
    </div>
  );
};

export default ContactList;
