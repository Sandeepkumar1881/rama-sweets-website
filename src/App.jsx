import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import Gallery from './pages/Gallery.jsx'
import Visit from './pages/Visit.jsx'
import './App.css'

function App() {
  return (
    <div className="app-root">
      <header className="site-header">
        <div className="container header-inner">
          <div className="branding">
            <img
              src="/assets/logo-83d6a5d0-bb6e-405b-bbbc-7dea83ea96fc.png"
              alt="Rama Sweets & Restaurant logo"
              className="logo"
            />
            <div className="brand-text">
              <h1>Rama Sweets &amp; Restaurant</h1>
              <p className="tagline">
                The Tasting Counter 2.0 · 100% Pure Veg
              </p>
            </div>
          </div>
          <div className="header-right">
            <div className="rating-pill">
              <span className="rating-score">4.2★</span>
              <span className="rating-text">26 verified local reviews</span>
            </div>
            <nav className="main-nav">
              <NavLink to="/" end>
                Home
              </NavLink>
              <NavLink to="/menu">Menu &amp; Specials</NavLink>
              <NavLink to="/gallery">Photos &amp; Reviews</NavLink>
              <NavLink to="/visit">Visit &amp; Contact</NavLink>
            </nav>
            <a href="tel:8789204117" className="btn btn-primary">
              Call to Reserve
            </a>
          </div>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/visit" element={<Visit />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <p>
              &copy; {new Date().getFullYear()} Rama Sweets &amp; Restaurant ·
              Badri Chowk, Khunti
            </p>
            <p className="footer-sub">
              Hygienic, affordable, 100% pure vegetarian restaurant in Khunti,
              Jharkhand.
            </p>
          </div>
          <div className="footer-actions">
            <a href="tel:8789204117" className="btn btn-outline">
              Call 8789204117
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
