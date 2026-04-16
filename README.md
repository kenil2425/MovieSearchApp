# 🎬 CineSearch — Movie Search App

A sleek dark-mode movie search app built with **React 18 + Vite**, powered by the **OMDB API**. Search millions of movies, view full details, and save favourites to a watchlist — all with a cinematic dark UI.

---

## 🚀 Live Demo

👉 **[View Live Demo](#)** ← Replace with your Vercel link

---

## ✨ Features

- 🔍 **Movie Search** — search millions of movies, series & episodes
- 🏷️ **Type Filter** — filter by Movie, Series, or Episode
- 📄 **Load More** — paginated results, load more on demand
- 🎬 **Movie Detail Page** — full info: plot, cast, director, ratings, awards
- ⭐ **Multi-source Ratings** — IMDb, Rotten Tomatoes, Metacritic
- 📋 **Watchlist** — save movies via localStorage, remove anytime
- 🔥 **Trending Suggestions** — quick search chips on homepage
- ⚡ **Loading Skeletons** — shimmer placeholders while fetching
- 🌌 **Cinematic Backdrop** — blurred poster background on detail page
- 📱 **Fully Responsive** — works on mobile, tablet, desktop

---

## 🛠️ Tech Stack

| Layer       | Technology                  |
|-------------|-----------------------------|
| Framework   | React 18                    |
| Routing     | React Router v6             |
| Bundler     | Vite 5                      |
| Styling     | Plain CSS + CSS Variables   |
| Fonts       | Bebas Neue + DM Sans        |
| API         | OMDB API (omdbapi.com)      |
| Persistence | localStorage (Watchlist)    |

---

## 📁 Project Structure

```
movieapp/
├── index.html
├── vite.config.js
├── package.json
├── .gitignore
└── src/
    ├── main.jsx
    ├── App.jsx / App.css
    ├── hooks/
    │   └── useMovies.js          ← OMDB API + search + pagination
    ├── styles/
    │   └── global.css            ← dark theme CSS variables
    ├── components/
    │   ├── Navbar.jsx/.css
    │   └── MovieCard.jsx/.css
    └── pages/
        ├── Home.jsx/.css         ← search + filters + grid
        ├── MovieDetail.jsx/.css  ← full movie info + watchlist
        └── Watchlist.jsx/.css    ← saved movies
```

---

## ⚙️ Getting Started

```bash
# 1. Clone
git clone https://github.com/kenil2425/movieapp.git
cd movieapp

# 2. Install
npm install

# 3. Start
npm run dev

# 4. Open
# http://localhost:5173
```

### Get a FREE OMDB API key (optional)
- Go to https://www.omdbapi.com/apikey.aspx
- Free tier: 1000 requests/day
- Add it in src/hooks/useMovies.js: const API_KEY = 'your_key'

---

## 🧠 Key Concepts Used

### Custom Hook
```js
export function useMovieSearch() {
  const search = useCallback(async (q, page, type) => {
    const res  = await fetch(`${BASE}/?apikey=${API_KEY}&s=${q}&page=${page}`)
    const data = await res.json()
    setMovies(prev => page === 1 ? data.Search : [...prev, ...data.Search])
  }, [])
}
```

### Watchlist with localStorage
```js
const wl = JSON.parse(localStorage.getItem('cine-watchlist') || '[]')
localStorage.setItem('cine-watchlist', JSON.stringify([...wl, movie]))
```

### Cinematic Backdrop
```css
.detail-backdrop {
  filter: blur(40px) brightness(0.15) saturate(1.5);
}
```

---

## 💼 Interview Talking Points

- Custom hook with useCallback for API logic
- Pagination with load more and appended results
- localStorage watchlist without a backend
- React Router v6 dynamic routes with useParams
- CSS backdrop-filter for cinematic effect
- Loading skeletons for better UX

---

## 👨‍💻 Author

**Kenil Daslaniya** — Frontend Developer
- 📧 Kenil18042002@gmail.com
- 🐙 github.com/kenil2425

---

⭐ Give it a star if you found it helpful!
