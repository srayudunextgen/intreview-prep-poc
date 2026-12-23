import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { clearSession, readSession } from "../lib/session.js";
import Icon from "./Icon.jsx";
import Logo from "./Logo.jsx";
import RequireSession from "./RequireSession.jsx";
import "../styles/teacher.css";

const links = [
  ["/teacher-dashboard", "Home", "home"],
  ["/create-question", "Create", "create"],
  ["/manage-questions", "Manage", "manage"],
  ["/assign-modules", "Assign", "assign"],
  ["/announcements", "Announcements", "announce"],
  ["/engagement", "Engagement", "engagement"],
  ["/teacher-resources", "Resources", "resources"],
];

function TeacherChrome() {
  const navigate = useNavigate();
  const session = readSession();
  const [navOpen, setNavOpen] = useState(false);

  function signOut() {
    clearSession();
    navigate("/teacher-login");
  }

  return (
    <div className="teacher-shell">
      <a className="skip" href="#teacher-main">
        Skip to content
      </a>
      <header className="teacher-bar">
        <Logo to="/teacher-dashboard" compact />
        <button
          type="button"
          className="teacher-bar__menu"
          aria-expanded={navOpen}
          aria-controls="teacher-nav"
          onClick={() => setNavOpen((open) => !open)}
        >
          <Icon name="manage" />
          Menu
        </button>
      </header>
      <aside className={`teacher-side${navOpen ? " is-open" : ""}`} id="teacher-nav">
        <div className="teacher-side__brand">
          <Logo to="/teacher-dashboard" />
          <p className="teacher-side__role">Teacher</p>
        </div>
        <nav aria-label="Teacher">
          {links.map(([to, label, icon]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => (isActive ? "is-active" : undefined)}
              onClick={() => setNavOpen(false)}
            >
              <Icon name={icon} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="teacher-side__foot">
          <p className="teacher-side__who">{session?.name || "Sample Teacher"}</p>
          <button type="button" className="teacher-side__out" onClick={signOut}>
            <Icon name="logout" />
            Sign out
          </button>
        </div>
      </aside>
      <div className="teacher-main" id="teacher-main">
        <Outlet />
      </div>
    </div>
  );
}

export default function TeacherShell() {
  return (
    <RequireSession role="teacher">
      <TeacherChrome />
    </RequireSession>
  );
}
