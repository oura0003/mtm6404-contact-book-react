import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore'
import db from '../db.js'

function Contacts() {
  const [contacts, setContacts] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    const q = query(collection(db, 'contacts'), orderBy('lastName'))

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = []

      snapshot.forEach((doc) => {
        data.push({
          id: doc.id,
          firstName: doc.data().firstName,
          lastName: doc.data().lastName,
          email: doc.data().email,
          phone: doc.data().phone,
          city: doc.data().city
        })
      })

      setContacts(data)
    })

    return unsubscribe
  }, [])

  const filteredContacts = contacts.filter((contact) => {
    const fullName = contact.firstName + ' ' + contact.lastName

    return fullName.toLowerCase().includes(search.toLowerCase())
  })

  return (
    <div className="contacts-page">

      <div className="page-heading">
        <h1>My Contacts</h1>
        <span className="contact-count">
          {contacts.length} contacts
        </span>
      </div>

      <p className="subtitle">
        Find and manage your contacts in one place.
      </p>

      <div className="search-container">
        <input
          type="search"
          placeholder="Search by first or last name..."
          aria-label="Search contacts"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <ul className="contact-list">

        {filteredContacts.map((contact) => (
          <li key={contact.id}>

            <Link
              to={`/contact/${contact.id}`}
              className="contact-card"
            >

              <div className="avatar" aria-hidden="true">
                {contact.firstName.charAt(0)}
                {contact.lastName.charAt(0)}
              </div>

              <div className="contact-info">
                <h2>
                  {contact.firstName} {contact.lastName}
                </h2>

                <p>{contact.email}</p>
              </div>

              <span className="arrow" aria-hidden="true">
                ›
              </span>

            </Link>

          </li>
        ))}

      </ul>

      {filteredContacts.length === 0 && (
        <p className="empty-message">
          No contacts found.
        </p>
      )}

    </div>
  )
}

export default Contacts