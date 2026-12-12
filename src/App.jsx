import { useEffect, useState } from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Redirect from "./pages/Redirect.jsx";
import NotFound from "./pages/NotFound.jsx";

const STORAGE_KEY = "lab8-short-links";

function loadLinks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export default function App() {
  // All shortened links live in React state (and are saved to localStorage
  // so they still work after a page refresh).
  const [links, setLinks] = useState(loadLinks);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
    } catch {
      /* storage unavailable – links stay in memory only */
    }
  }, [links]);

  const addLink = (link) => setLinks((prev) => [link, ...prev]);
  const deleteLink = (code) =>
    setLinks((prev) => prev.filter((l) => l.code !== code));

  return (
    <div className="app">
      <header className="navbar">
        <span className="logo">🔗 ShortLink</span>
        <nav>
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/about">About Us</NavLink>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={
              <Home links={links} addLink={addLink} deleteLink={deleteLink} />
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/s/:code" element={<Redirect links={links} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="footer">CPIT-405 · Lab 8 · React.js</footer>
    </div>
  );
}
