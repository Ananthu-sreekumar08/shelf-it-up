
import { Routes, Route, Link } from 'react-router-dom';
import './App.css'
import Home from './pages/home'
import {Fav} from './pages/favorites';

function App() {
  return (
    <main className="app-shell">
      <nav className="navbar">
        <span className="brand">
          <span className="brand-dot" />
          Movie Shelf
        </span>
        <div className="nav-links">
          <Link to="/home" className="nav-link">Home</Link>
          <Link to="/fav" className="nav-link">Favorites</Link>
        </div>
      </nav>

      <div className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/fav" element={<Fav />} />
        </Routes>
      </div>

    </main>
  )
}

export default App
