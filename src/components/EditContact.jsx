import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import api from "../api/contacts";
const EditContact = (props) => {
  const { id } = useParams();
  const navigation = useNavigate();

  const [value, setValue] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    const editvalue = async () => {
      const response = await api.get(`/contact/${id}`);
      setValue(response.data);
    };
    editvalue();
  }, []);

  const editContacts = (e) => {
    e.preventDefault();
    if (value.name === "" || value.email === "") {
      alert("all fields are required");
      return;
    }

    props.updateContactHandler(value);
    navigation("/");
  };

  return (
    <div className="mt-8 rounded-lg bg-white p-6 shadow-md">
      <h2 className="mb-4 text-2xl font-semibold text-gray-800">
        Edit Contact
      </h2>

      <form className="space-y-4" onSubmit={editContacts}>
        <div>
          <label
            htmlFor="name"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Name
          </label>
          <input
            type="text"
            value={value.name}
            name="name"
            placeholder="Enter name"
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
            onChange={(e) => setValue({ ...value, name: e.target.value })}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Email
          </label>
          <input
            type="email"
            value={value.email}
            name="email"
            placeholder="Enter email"
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
            onChange={(e) => setValue({ ...value, email: e.target.value })}
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-blue-600 py-2 font-medium text-white hover:bg-blue-700"
        >
          Edit
        </button>
      </form>
    </div>
  );
};

export default EditContact;
