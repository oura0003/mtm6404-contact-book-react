import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { collection, addDoc } from 'firebase/firestore'
import db from '../db.js'

function NewContact() {
  const navigate = useNavigate()

  const [contact, setContact] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: ''
  })

  function changeHandler(e) {
    setContact({
      ...contact,
      [e.target.name]: e.target.value
    })
  }

  function submitHandler(e) {
    e.preventDefault()

    const c = collection(db, 'contacts')

    addDoc(c, contact)
      .then(doc => {
        navigate('/contact/' + doc.id)
      })
  }

  return (
    <div className="form-page">

      <Link to="/" className="back-link">
        ← Back to Contacts
      </Link>

      <div className="form-heading">
        <h1>Add Contact</h1>
        <p>Enter the details of your new contact.</p>
      </div>

      <form
        className="contact-form"
        onSubmit={submitHandler}
      >

        <div>
          <label htmlFor="firstName">First Name</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={contact.firstName}
            onChange={changeHandler}
            required
          />
        </div>

        <div>
          <label htmlFor="lastName">Last Name</label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={contact.lastName}
            onChange={changeHandler}
            required
          />
        </div>

        <div>
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={contact.email}
            onChange={changeHandler}
            required
          />
        </div>

        <div>
          <label htmlFor="phone">Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={contact.phone}
            onChange={changeHandler}
          />
        </div>

        <div>
          <label htmlFor="city">City</label>
          <input
            type="text"
            id="city"
            name="city"
            value={contact.city}
            onChange={changeHandler}
          />
        </div>

        <div className="form-actions">

          <button type="submit" className="save-btn">
            Save Contact
          </button>

          <Link to="/" className="cancel-btn">
            Cancel
          </Link>

        </div>

      </form>

    </div>
  )
}

export default NewContact