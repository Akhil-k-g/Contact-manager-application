import React from 'react'
import ContactCard from './ContactCard'

const ContactList = ({contacts}) => {
    const renderList = contacts.map((item)=>

     <ContactCard contacts={item}/>
    )
  return (
    <div>
        <h1  className="mb-4 text-2xl font-semibold text-gray-800">Contact List</h1>
        {renderList}
    </div>
  )
}

export default ContactList