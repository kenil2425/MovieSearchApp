import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchMovieDetail } from '../hooks/useMovies'
import './MovieDetail.css'

const FALLBACK = 'https://via.placeholder.com/300x450/12121a/505070?text=No+Poster'

export default function MovieDetail() {
  const { id }    = useParams()
  const navigate  = useNavigate()
  const [movie,   setMovie]   = useState(null)
  const [loading, setLoading] = useState(true)
  const [inList,  setInList]  = useState(false)

  useEffect(() => {
    setLoading(true)
    fetchMovieDetail(id).then(data => {
      setMovie(data)
      setLoading(false)
      // Check watchlist
      const wl = JSON.parse(localStorage.getItem('cine-watchlist') || '[]')
      setInList(wl.some(m => m.imdbID === id))
    })
  }, [id])

  const toggleWatchlist = () => {
    const wl = JSON.parse(localStorage.getItem('cine-watchlist') || '[]')
    if (inList) {
      localStorage.setItem('cine-watchlist', JSON.stringify(wl.filter(m => m.imdbID !== id)))
      setInList(false)
    } else {
      localStorage.setItem('cine-watchlist', JSON.stringify([...wl, {
        imdbID: movie.imdbID, Title: movie.Title,
        Year: movie.Year, Poster: movie.Poster, Type: movie.Type,
      }]))
      setInList(true)
    }
  }

  if (loading) return (
    <div className="detail-loading">
      <div className="detail-shimmer shimmer" />
    </div>
  )
  if (!movie || movie.Response === 'False') return (
    <div className="detail-error">
      <p>Movie not found.</p>
      <button onClick={() => navigate(-1)}>← Go Back</button>
    </div>
  )

  const poster  = movie.Poster !== 'N/A' ? movie.Poster : FALLBACK
  const rating  = movie.imdbRating !== 'N/A' ? movie.imdbRating : null
  const genres  = movie.Genre !== 'N/A' ? movie.Genre.split(', ') : []
  const actors  = movie.Actors !== 'N/A' ? movie.Actors.split(', ') : []

  return (
    <div className="detail-page">
      {/* Backdrop blur from poster */}
      <div className="detail-backdrop" style={{ backgroundImage: `url(${poster})` }} />

      <div className="detail-inner">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>

        <div className="detail-layout">
          {/* Poster */}
          <div className="detail-poster-wrap">
            <img src={poster} alt={movie.Title} className="detail-poster" />
            <button className={`watchlist-btn ${inList ? 'watchlist-btn--added' : ''}`} onClick={toggleWatchlist}>
              {inList ? '✓ In Watchlist' : '+ Add to Watchlist'}
            </button>
          </div>

          {/* Info */}
          <div className="detail-info">
            <div className="detail-meta">
              <span className="meta-type">{movie.Type}</span>
              <span className="meta-year">{movie.Year}</span>
              <span className="meta-rated">{movie.Rated}</span>
              <span className="meta-runtime">{movie.Runtime}</span>
            </div>

            <h1 className="detail-title">{movie.Title}</h1>

            {rating && (
              <div className="detail-rating">
                <span className="rating-star">★</span>
                <span className="rating-num">{rating}</span>
                <span className="rating-max">/10</span>
                <span className="rating-votes">({movie.imdbVotes} votes)</span>
              </div>
            )}

            <div className="detail-genres">
              {genres.map(g => <span key={g} className="genre-tag">{g}</span>)}
            </div>

            <p className="detail-plot">{movie.Plot}</p>

            <div className="detail-credits">
              {movie.Director !== 'N/A' && (
                <div className="credit-row">
                  <span className="credit-label">Director</span>
                  <span className="credit-val">{movie.Director}</span>
                </div>
              )}
              {actors.length > 0 && (
                <div className="credit-row">
                  <span className="credit-label">Cast</span>
                  <div className="actors">
                    {actors.map(a => <span key={a} className="actor-chip">{a}</span>)}
                  </div>
                </div>
              )}
              {movie.Language !== 'N/A' && (
                <div className="credit-row">
                  <span className="credit-label">Language</span>
                  <span className="credit-val">{movie.Language}</span>
                </div>
              )}
              {movie.Awards !== 'N/A' && (
                <div className="credit-row">
                  <span className="credit-label">Awards</span>
                  <span className="credit-val awards">{movie.Awards}</span>
                </div>
              )}
            </div>

            {/* Ratings from different sources */}
            {movie.Ratings?.length > 0 && (
              <div className="ratings-row">
                {movie.Ratings.map(r => (
                  <div key={r.Source} className="rating-chip">
                    <span className="rating-chip-src">{r.Source.replace('Internet Movie Database', 'IMDb')}</span>
                    <span className="rating-chip-val">{r.Value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
