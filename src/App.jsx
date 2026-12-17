import { Outlet, Link } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <div className="app">

      <header>
        <div className="header-content">

          <Link to="/" className="logo">
            ContactBook
          </Link>

          <nav>
            <Link to="/" className="nav-link">
              All Contacts
            </Link>

            <Link to="/new" className="add-btn">
              + Add Contact
            </Link>
          </nav>

        </div>
      </header>

      <main>
        <Outlet />
      </main>

    </div>
  )
}

export default App