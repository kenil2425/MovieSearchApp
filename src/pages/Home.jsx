import { useState } from 'react'
import { useMovieSearch } from '../hooks/useMovies'
import MovieCard from '../components/MovieCard'
import './Home.css'

const TRENDING = ['Avengers', 'Batman', 'Spider-Man', 'Inception', 'Interstellar', 'Joker']

export default function Home() {
  const { movies, loading, error, query, setQuery, total, search, loadMore, page, type, setType } = useMovieSearch()
  const [input, setInput] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    setQuery(input)
    search(input, 1, type)
  }

  const handleTrending = (term) => {
    setInput(term)
    setQuery(term)
    search(term, 1, type)
  }

  const hasMore = movies.length < total

  return (
    <div className="home">
      {/* Hero */}
      <div className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <h1 className="hero-title">FIND ANY<br /><span>MOVIE.</span></h1>
          <p className="hero-sub">Search millions of movies, series & episodes</p>

          <form className="search-form" onSubmit={handleSearch}>
            <div className="search-box">
              <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                type="text"
                placeholder="Search movies, series..."
                value={input}
                onChange={e => setInput(e.target.value)}
                autoFocus
              />
              {input && (
                <button type="button" className="clear-btn" onClick={() => { setInput('') }}>✕</button>
              )}
            </div>
            <button type="submit" className="search-btn">Search</button>
          </form>

          {/* Type filter */}
          <div className="type-filters">
            {['', 'movie', 'series', 'episode'].map(t => (
              <button
                key={t}
                className={`type-btn ${type === t ? 'type-btn--active' : ''}`}
                onClick={() => { setType(t); if (query) search(query, 1, t) }}
              >
                {t === '' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="main-content">
        {/* Trending suggestions */}
        {movies.length === 0 && !loading && (
          <div className="trending">
            <p className="trending-label">🔥 Trending Searches</p>
            <div className="trending-chips">
              {TRENDING.map(t => (
                <button key={t} className="trending-chip" onClick={() => handleTrending(t)}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="error-box">
            <span>😕</span> {error}
          </div>
        )}

        {/* Results */}
        {movies.length > 0 && (
          <>
            <div className="results-header">
              <p className="results-count">
                Showing <strong>{movies.length}</strong> of <strong>{total}</strong> results for "<em>{query}</em>"
              </p>
            </div>
            <div className="movies-grid">
              {movies.map(m => <MovieCard key={m.imdbID} movie={m} />)}
              {/* Loading skeleton cards */}
              {loading && Array(4).fill(0).map((_, i) => (
                <div key={i} className="skeleton-card">
                  <div className="skeleton-poster shimmer" />
                  <div className="skeleton-info">
                    <div className="skeleton-line shimmer" style={{ width: '80%' }} />
                    <div className="skeleton-line shimmer" style={{ width: '40%' }} />
                  </div>
                </div>
              ))}
            </div>
            {hasMore && !loading && (
              <div className="load-more-wrap">
                <button className="load-more-btn" onClick={loadMore}>
                  Load More
                </button>
              </div>
            )}
          </>
        )}

        {/* Initial skeleton */}
        {loading && movies.length === 0 && (
          <div className="movies-grid">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="skeleton-card">
                <div className="skeleton-poster shimmer" />
                <div className="skeleton-info">
                  <div className="skeleton-line shimmer" style={{ width: '80%' }} />
                  <div className="skeleton-line shimmer" style={{ width: '40%' }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
