import { useState, useCallback } from 'react'

// ── FREE OMDB API KEY ────────────────────────────────────
// This is a free demo key — works for testing
// Get your own free key at: https://www.omdbapi.com/apikey.aspx
const API_KEY = 'trilogy'  // fallback demo key
const BASE    = `https://www.omdbapi.com`

export function useMovieSearch() {
  const [movies,  setMovies]  = useState([])
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)
  const [query,   setQuery]   = useState('')
  const [total,   setTotal]   = useState(0)
  const [page,    setPage]    = useState(1)
  const [type,    setType]    = useState('') // movie | series | episode | ''

  const search = useCallback(async (q = query, p = 1, t = type) => {
    if (!q.trim()) return
    setLoading(true)
    setError(null)
    if (p === 1) setMovies([])

    try {
      const params = new URLSearchParams({
        apikey: API_KEY,
        s: q.trim(),
        page: p,
        ...(t ? { type: t } : {}),
      })
      const res  = await fetch(`${BASE}/?${params}`)
      const data = await res.json()

      if (data.Response === 'False') {
        setError(data.Error || 'No results found.')
        setMovies([])
        setTotal(0)
      } else {
        setMovies(prev => p === 1 ? data.Search : [...prev, ...data.Search])
        setTotal(parseInt(data.totalResults, 10))
        setPage(p)
      }
    } catch {
      setError('Network error. Please try again.')
    }
    setLoading(false)
  }, [query, type])

  const loadMore = () => search(query, page + 1, type)

  return { movies, loading, error, query, setQuery, total, search, loadMore, page, type, setType }
}

export async function fetchMovieDetail(id) {
  const params = new URLSearchParams({ apikey: API_KEY, i: id, plot: 'full' })
  const res  = await fetch(`${BASE}/?${params}`)
  return res.json()
}
