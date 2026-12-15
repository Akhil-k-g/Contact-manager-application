import React from "react";
import { Link } from "react-router-dom";

const ContactCard = ({ item, deleteContact }) => {
  const { id, name, email } = item;

  return (
    <div className="flex items-center justify-between border-b border-gray-200 p-14 py-4 last:border-b-0 mt-2   bg-blue-100">
      <div className="flex items-center gap-3">
        <i className="fa-solid fa-circle-user text-3xl text-gray-500"></i>
        <Link to={`/contact/${id}`}>
          <div>
            <div className="font-semibold text-gray-800">{name}</div>
            <div className="text-sm text-gray-500">{email}</div>
          </div>
        </Link>
      </div>



      <button title="Delete" className="w-28 "  > 
        
             <Link to={`/edit/${id}`} className="mr-5"  >
             <i className="fa-solid fa-pen-to-square text-blue-500 hover:text-blue-700 cursor-pointer"></i>
             </Link>
        
         
        <i
          className="fa-solid fa-trash text-red-500 hover:text-red-700 "
          onClick={() => {
            deleteContact(id);
            console.log(id, "the card calls the step 1 ");
          }}
        ></i>

        

      </button>
      

    </div>
  );
};

export default ContactCard;
