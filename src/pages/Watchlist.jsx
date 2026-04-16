import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import MovieCard from '../components/MovieCard'
import './Watchlist.css'

export default function Watchlist() {
  const [watchlist, setWatchlist] = useState([])

  useEffect(() => {
    const wl = JSON.parse(localStorage.getItem('cine-watchlist') || '[]')
    setWatchlist(wl)
  }, [])

  const remove = (id) => {
    const updated = watchlist.filter(m => m.imdbID !== id)
    localStorage.setItem('cine-watchlist', JSON.stringify(updated))
    setWatchlist(updated)
  }

  if (watchlist.length === 0) return (
    <div className="watchlist-empty">
      <div className="empty-icon">🎬</div>
      <h2>Your watchlist is empty</h2>
      <p>Search for movies and add them to your watchlist</p>
      <Link to="/" className="btn-search">Search Movies</Link>
    </div>
  )

  return (
    <div className="watchlist-page">
      <div className="watchlist-header">
        <h1 className="watchlist-title">My Watchlist</h1>
        <span className="watchlist-count">{watchlist.length} movies</span>
      </div>
      <div className="watchlist-grid">
        {watchlist.map(m => (
          <div key={m.imdbID} className="watchlist-item">
            <MovieCard movie={m} />
            <button className="remove-btn" onClick={() => remove(m.imdbID)}>✕ Remove</button>
          </div>
        ))}
      </div>
    </div>
  )
}
