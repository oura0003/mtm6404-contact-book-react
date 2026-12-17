import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import db from '../db.js'

function EditContact() {
  const params = useParams()
  const navigate = useNavigate()

  const [contact, setContact] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: ''
  })

  useEffect(() => {
    getDoc(doc(db, 'contacts', params.id))
      .then(document => {
        if (document.exists()) {
          setContact({
            firstName: document.data().firstName,
            lastName: document.data().lastName,
            email: document.data().email,
            phone: document.data().phone || '',
            city: document.data().city || ''
          })
        }
      })
  }, [params.id])

  function changeHandler(e) {
    setContact({
      ...contact,
      [e.target.name]: e.target.value
    })
  }

  function submitHandler(e) {
    e.preventDefault()

    updateDoc(doc(db, 'contacts', params.id), contact)
      .then(() => {
        navigate('/contact/' + params.id)
      })
  }

  return (
    <div className="form-page">

      <Link
        to={`/contact/${params.id}`}
        className="back-link"
      >
        ← Back to Contact
      </Link>

      <div className="form-heading">
        <h1>Edit Contact</h1>
        <p>Update your contact's information.</p>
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
            Save Changes
          </button>

          <Link
            to={`/contact/${params.id}`}
            className="cancel-btn"
          >
            Cancel
          </Link>

        </div>

      </form>

    </div>
  )
}

export default EditContact