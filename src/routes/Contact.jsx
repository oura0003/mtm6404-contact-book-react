import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { doc, getDoc, deleteDoc } from 'firebase/firestore'
import db from '../db.js'

function Contact() {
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
          setContact(document.data())
        }
      })
  }, [params.id])

  function deleteHandler() {
    deleteDoc(doc(db, 'contacts', params.id))
      .then(() => navigate('/'))
  }

  return (
    <div className="details-page">

      <Link to="/" className="back-link">
        ← Back to Contacts
      </Link>

      <div className="details-card">

        <div className="profile-header">

          <div className="profile-avatar" aria-hidden="true">
            {contact.firstName.charAt(0)}
            {contact.lastName.charAt(0)}
          </div>

          <h1>
            {contact.firstName} {contact.lastName}
          </h1>

          <p>Contact information</p>

        </div>

        <div className="details-info">

          <div className="info-row">
            <h2>Email Address</h2>
            <p>{contact.email}</p>
          </div>

          <div className="info-row">
            <h2>Phone Number</h2>
            <p>{contact.phone || 'Not provided'}</p>
          </div>

          <div className="info-row">
            <h2>City</h2>
            <p>{contact.city || 'Not provided'}</p>
          </div>

        </div>

        <div className="details-actions">

          <Link
            to={`/edit/${params.id}`}
            className="edit-btn"
          >
            Edit Contact
          </Link>

          <button
            onClick={deleteHandler}
            className="delete-btn"
          >
            Delete Contact
          </button>

        </div>

      </div>

    </div>
  )
}

export default Contact