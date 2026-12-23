import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import Icon from "./Icon.jsx";
import Logo from "./Logo.jsx";
import RequireSession from "./RequireSession.jsx";
import { clearSession, readSession } from "../lib/session.js";
import "../styles/app.css";
import "../styles/student.css";

const links = [
  ["/student-dashboard", "Home", "home"],
  ["/aptitude", "Aptitude", "aptitude"],
  ["/technical", "Technical", "technical"],
  ["/hr", "HR", "hr"],
  ["/coding", "Coding", "coding"],
  ["/voice-interview", "Voice interview", "voice"],
  ["/resume-builder", "Resume", "resume"],
  ["/skill-gap", "Skill gap", "skill"],
  ["/resources", "Guides", "guides"],
  ["/bookmarks", "Bookmarks", "bookmark"],
  ["/assigned", "Assigned", "assigned"],
];

function StudentApp() {
  const navigate = useNavigate();
  const location = useLocation();
  const session = readSession();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    function onKey(e) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  function signOut() {
    clearSession();
    navigate("/landing");
  }

  return (
    <div className={`student-shell${menuOpen ? " is-menu-open" : ""}`}>
      <a className="skip" href="#app-main">
        Skip to content
      </a>
      <header className="student-top">
        <Logo to="/student-dashboard" compact />
        <button
          type="button"
          className="student-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="student-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>
      {menuOpen ? (
        <button
          type="button"
          className="student-scrim"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        />
      ) : null}
      <aside className="student-side" id="student-nav">
        <div className="student-side__brand">
          <Logo to="/student-dashboard" compact />
        </div>
        <nav aria-label="Student">
          {links.map(([to, label, icon]) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? "is-active" : undefined)}>
              <Icon name={icon} />
              {label}
            </NavLink>
          ))}
        </nav>
        <button type="button" className="student-side__out" onClick={signOut}>
          <Icon name="logout" />
          Sign out
        </button>
      </aside>
      <div className="app-main student-main" id="app-main">
        <p className="student-welcome">
          Welcome back{session?.name ? `, ${session.name}` : ""}. Take one question at a time.
        </p>
        <Outlet />
      </div>
    </div>
  );
}

export default function StudentShell() {
  return (
    <RequireSession role="student">
      <StudentApp />
    </RequireSession>
  );
}
