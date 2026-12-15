import React from "react";
import user from "../images/user.jpeg";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

const ContactDetail = ({ contacts }) => {
  const { id } = useParams();
  console.log(id);

  const contact = contacts.find((items) => items.id === id);

  if (!contact) {
    return <h2>contact not found</h2>;
  }
  const { name, email } = contact;

  return (
    <div className="m-3 flex flex-col items-center  justify-center  align-middle ">
      <div className=" flex flex-col items-center m-6 p-0  border-4 border-blue-400 rounded-2xl w-fit ">
        <div className="size-50">
          <img src={user} alt="" />
        </div>
        <div className="flex flex-col gap-3 items-center  p-4 font-bold text-3xl text-blue-400 ">
          <div>{name}</div>
          <div>{email}</div>
        </div>
      </div>
       <div>
        <Link to={"/"}>
          <button className="bg-blue-500 text-white rounded-2xl font-bold w-35 h-14 border-4 border-blue-500  "> Go back</button>
        </Link>
      </div>
    </div>
  );
};

export default ContactDetail;
