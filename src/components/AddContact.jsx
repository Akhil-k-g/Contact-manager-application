import React, { useState } from "react";
import {useNavigate} from "react-router-dom"
import {useForm} from 'react-hook-form'
import contactSchema from './Validation'
import {zodResolver} from '@hookform/resolvers/zod'


const AddContact = (props) => {
  const navigate = useNavigate()
 
  const {register,handleSubmit,reset,formState:{errors}} =useForm({
    resolver:zodResolver(contactSchema),
    defaultValues:{name:"",email:""}
  })
 
  const addContact = (data) => {
   
    
    const just = ({ id: Date.now(), ...data });
    props.addContactHandler(just)
    reset()
    navigate("/")
  };
  
 
  return (
    <div className="mt-8 rounded-lg bg-white p-6 shadow-md">
      <h2 className="mb-4 text-2xl font-semibold text-gray-800">Add Contact</h2>

      <form className="space-y-4" onSubmit={handleSubmit(addContact)}>
        <div>
          <label
            htmlFor=""
            className="mb-1 block text-sm font-medium text-gray-700"
          >
          
            Name
          </label>
          <input
            type="text"
           
            placeholder="Enter name"
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
           {...register("name")}
          />
           {errors.name && <p>{errors.name.message}</p> }
        </div>

        <div>
          <label
            htmlFor=""
            className="mb-1 block text-sm font-medium text-gray-700"
          >
           
            Email
          </label>
          <input
            type="email"
          
            placeholder="Enter email"
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
            {...register("email")}
          />
          {errors.email && <p>{errors.email.message}</p> }
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-blue-600 py-2 font-medium text-white hover:bg-blue-700"
        >
          
          Add Contact
        </button>
      </form>
    </div>
  );
};

export default AddContact;
