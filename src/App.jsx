import { Routes, Route } from 'react-router-dom'
import Navbar       from './components/Navbar'
import Home         from './pages/Home'
import MovieDetail  from './pages/MovieDetail'
import Watchlist    from './pages/Watchlist'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/movie/:id"  element={<MovieDetail />} />
          <Route path="/watchlist"  element={<Watchlist />} />
          <Route path="*"           element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
      <p style={{ fontFamily: 'var(--font-head)', fontSize: '5rem', color: 'var(--accent)' }}>404</p>
      <p style={{ color: 'var(--ink2)', marginTop: '1rem' }}>Page not found.</p>
      <a href="/" style={{ color: 'var(--accent)', marginTop: '1rem', display: 'inline-block' }}>← Back to Home</a>
    </div>
  )
}
