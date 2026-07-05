import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext/AuthContext'
import DarkModeToggle from '../DarkModeToggle/DarkModeToggle'
import './Navbar.css'

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="navbar">
      <div className="navbar-inner container-fluid-app">
        <Link to="/" className="navbar-brand" aria-label="Go to dashboard home">
          <i className="bi bi-briefcase-fill navbar-brand-icon" />
          Go Business
        </Link>

        <nav className="navbar-links" aria-label="Primary">
          <Link to="/" className="navbar-link">
            <i className="bi bi-house-door-fill" />
            <span>Home</span>
          </Link>
        </nav>

        <div className="navbar-actions">
          <DarkModeToggle />
          {isAuthenticated && (
            <button type="button" className="navbar-logout" onClick={handleLogout}>
              <i className="bi bi-box-arrow-right" />
              <span>Log out</span>
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar