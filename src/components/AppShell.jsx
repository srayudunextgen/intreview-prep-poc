import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { clearSession, readSession } from "../lib/session.js";
import Icon from "./Icon.jsx";
import Logo from "./Logo.jsx";
import RequireSession from "./RequireSession.jsx";

export default function AppShell({ role, links, home, loginPath, label }) {
  return (
    <RequireSession role={role}>
      <Chrome role={role} links={links} home={home} loginPath={loginPath} label={label} />
    </RequireSession>
  );
}

function Chrome({ role, links, home, loginPath, label }) {
  const navigate = useNavigate();
  const location = useLocation();
  const session = readSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const mainId = `${role}-main`;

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
    navigate(loginPath);
  }

  return (
    <div className={`app-shell${menuOpen ? " is-menu-open" : ""}`}>
      <a className="skip" href={`#${mainId}`}>
        Skip to content
      </a>
      <header className="app-top">
        <Logo to={home} compact />
        <button
          type="button"
          className="app-menu-btn"
          aria-expanded={menuOpen}
          aria-controls={`${role}-nav`}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>
      {menuOpen ? (
        <button type="button" className="app-scrim" aria-label="Close menu" onClick={() => setMenuOpen(false)} />
      ) : null}
      <aside className="app-side" id={`${role}-nav`}>
        <Logo to={home} compact />
        <p className="app-side__role">{label}</p>
        <nav aria-label={label}>
          {links.map(([to, text, icon]) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? "is-active" : undefined)}>
              <Icon name={icon} />
              {text}
            </NavLink>
          ))}
        </nav>
        <div className="app-side__foot">
          <p className="app-side__who">{session?.name || label}</p>
          <button type="button" className="app-side__out" onClick={signOut}>
            <Icon name="logout" />
            Sign out
          </button>
        </div>
      </aside>
      <div className="app-main" id={mainId}>
        <Outlet />
      </div>
    </div>
  );
}
