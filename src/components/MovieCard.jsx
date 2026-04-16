import { Link } from 'react-router-dom'
import './MovieCard.css'

const FALLBACK = 'https://via.placeholder.com/300x450/12121a/505070?text=No+Poster'

export default function MovieCard({ movie }) {
  const poster = movie.Poster !== 'N/A' ? movie.Poster : FALLBACK

  return (
    <Link to={`/movie/${movie.imdbID}`} className="movie-card">
      <div className="card-poster-wrap">
        <img src={poster} alt={movie.Title} loading="lazy" />
        <div className="card-overlay">
          <span className="card-view">View Details →</span>
        </div>
        <span className="card-type">{movie.Type}</span>
      </div>
      <div className="card-info">
        <h3 className="card-title">{movie.Title}</h3>
        <span className="card-year">{movie.Year}</span>
      </div>
    </Link>
  )
}
