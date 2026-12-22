import React from "react";
import { Link } from "react-router-dom";

const ContactCard = ({ item, removeContacts }) => {
  const { id, name, email } = item;

  return (
    <div className="mt-3 flex items-center justify-between rounded-xl border border-gray-100 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
     

      <Link to={`/contact/${id}`} className="flex min-w-0 items-center gap-4">
        <i className="fa-solid fa-circle-user text-4xl text-blue-400"></i>
        <div className="min-w-0">
          <div className="truncate font-semibold text-gray-800 hover:text-blue-600">{name}</div>
          <div className="truncate text-sm text-gray-500">{email}</div>
        </div>
      </Link>

    
      <div className="flex shrink-0 items-center gap-2">

        <Link
          to={`/edit/${id}`}
          title="Edit"
          className="flex h-9 w-9 items-center justify-center rounded-full text-blue-500 transition hover:bg-blue-50 hover:text-blue-700"
        >
          <i className="fa-solid fa-pen-to-square"></i>
        </Link>

        <button
          type="button"
          title="Delete"
          onClick={() => removeContacts(id)}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-red-500 transition hover:bg-red-50 hover:text-red-700"
        >
          <i className="fa-solid fa-trash"></i>
        </button>
        
      </div>
    </div>
  );
};

export default ContactCard;