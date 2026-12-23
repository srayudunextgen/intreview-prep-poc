import { useEffect, useId, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/Logo.jsx";
import { writeSession } from "../lib/session.js";
import "../styles/landing.css";
import "../styles/auth.css";

const COPY = {
  student: {
    door: "Student",
    loginTitle: "Student login",
    signupTitle: "Student sign up",
    loginPath: "/student-login",
    signupPath: "/student-signup",
    demoName: "College student",
    demoEmail: "student@demo.stillroom",
    dashboard: "/student-dashboard",
  },
  teacher: {
    door: "Teacher",
    loginTitle: "Teacher login",
    signupTitle: "Teacher sign up",
    loginPath: "/teacher-login",
    signupPath: "/teacher-signup",
    demoName: "Placement teacher",
    demoEmail: "teacher@demo.stillroom",
    dashboard: "/teacher-dashboard",
  },
};

const DEMO_PASSWORD = "demo";

export default function Auth({ role, mode }) {
  const navigate = useNavigate();
  const copy = COPY[role] ?? COPY.student;
  const isSignup = mode === "signup";
  const title = isSignup ? copy.signupTitle : copy.loginTitle;
  const nameId = useId();
  const emailId = useId();
  const passwordId = useId();
  const errorId = useId();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setName("");
    setEmail("");
    setPassword("");
    setShowPassword(false);
    setError("");
  }, [role, mode]);

  function fillDemo() {
    if (isSignup) setName(copy.demoName);
    setEmail(copy.demoEmail);
    setPassword(DEMO_PASSWORD);
    setError("");
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!email.includes("@") || password.length < 4 || (isSignup && name.trim().length < 2)) {
      setError(
        isSignup
          ? "Check the name, email, and a password of at least four characters."
          : "Check the email and a password of at least four characters."
      );
      return;
    }
    writeSession({
      role,
      name: name.trim() || copy.demoName,
      email,
    });
    navigate(copy.dashboard);
  }

  return (
    <main className="auth-page">
      <section className="auth-preview" aria-label="Interview preview">
        <div className="preview">
          <div className="preview__bar">
            <span>Interview room</span>
            <span className="timer">Ready</span>
          </div>
          <div className="preview__stage">
            <div className="preview__cam">
              <p>Camera preview sits here once the sitting starts.</p>
            </div>
            <div className="preview__ask">
              <p className="page-meta">Next question</p>
              <h2>Tell me about a project you are proud of.</h2>
            </div>
          </div>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-wrap">
          <Logo to="/landing" />
          <h1>{title}</h1>
          <p className="page-lead">Use your college email. The shortcut fills a {copy.door.toLowerCase()} account.</p>

          <nav className="auth-roles" aria-label="Choose a role">
            {isSignup ? (
              <>
                <Link className={role === "student" ? "is-current" : undefined} to="/student-signup">
                  Student sign up
                </Link>
                <Link className={role === "teacher" ? "is-current" : undefined} to="/teacher-signup">
                  Teacher sign up
                </Link>
              </>
            ) : (
              <>
                <Link className={role === "student" ? "is-current" : undefined} to="/student-login">
                  Student login
                </Link>
                <Link className={role === "teacher" ? "is-current" : undefined} to="/teacher-login">
                  Teacher login
                </Link>
              </>
            )}
          </nav>

          <form className="auth-form" onSubmit={onSubmit} noValidate>
            {isSignup ? (
              <label htmlFor={nameId}>
                Name
                <input id={nameId} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              </label>
            ) : null}

            <label htmlFor={emailId}>
              Email
              <input
                id={emailId}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </label>

            <div className="auth-field">
              <label htmlFor={passwordId}>Password</label>
              <span className="auth-secret">
                <input
                  id={passwordId}
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={isSignup ? "new-password" : "current-password"}
                />
                <button
                  className="auth-toggle"
                  type="button"
                  onClick={() => setShowPassword((open) => !open)}
                  aria-pressed={showPassword}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </span>
            </div>

            <button className="auth-fill" type="button" onClick={fillDemo}>
              Use college account
            </button>

            <p className="status status--error" id={errorId} role="alert">
              {error}
            </p>

            <button className="btn btn--primary" type="submit">
              {isSignup ? "Create account" : "Continue"}
            </button>
          </form>

          <p>
            {isSignup ? (
              <Link to={copy.loginPath}>Already have a {copy.door.toLowerCase()} account</Link>
            ) : (
              <Link to={copy.signupPath}>Need a {copy.door.toLowerCase()} account</Link>
            )}
          </p>
        </div>
      </section>
    </main>
  );
}
