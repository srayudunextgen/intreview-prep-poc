import { Link } from "react-router-dom";
import Logo from "../components/Logo.jsx";

export default function NotFound() {
  return (
    <main className="container not-found">
      <Logo to="/landing" />
      <h1>Page not found</h1>
      <p className="lead">That address is not part of PrepPilot. Go back to the landing page or open your dashboard.</p>
      <div className="row-actions">
        <Link className="btn btn--primary" to="/landing">
          Landing
        </Link>
        <Link className="btn btn--quiet" to="/student-login">
          Student login
        </Link>
      </div>
    </main>
  );
}
