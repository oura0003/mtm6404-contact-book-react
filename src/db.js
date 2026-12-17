import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyCJxUgTMUsI0huc-GMvRfvEUsMeJxikcsg",
  authDomain: "contact-book-react-635c0.firebaseapp.com",
  projectId: "contact-book-react-635c0",
  storageBucket: "contact-book-react-635c0.firebasestorage.app",
  messagingSenderId: "1097903575535",
  appId: "1:1097903575535:web:1c058e85015e4da059261a"
}

// Initialize Firebase & Firestore
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export default db