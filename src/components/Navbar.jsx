import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <span className="logo-icon">🎬</span>
        <span className="logo-name">Cine<span>Search</span></span>
      </Link>
      <div className="nav-links">
        <Link to="/" className="nav-link">Search</Link>
        <Link to="/watchlist" className="nav-link">Watchlist</Link>
      </div>
    </nav>
  )
}
