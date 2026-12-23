import { useEffect, useId, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import Logo from "../components/Logo.jsx";
import { BRAND } from "../brand.js";
import { writeSession } from "../lib/session.js";
import "../styles/auth.css";

const COPY = {
  student: {
    door: "Student",
    icon: "student",
    loginTitle: "Student login",
    signupTitle: "Student sign up",
    line: "Practise the interview. Keep the nerves outside the room.",
    loginPath: "/student-login",
    signupPath: "/student-signup",
    demoName: "Sample Student",
    demoEmail: "student@demo.stillroom",
    dashboard: "/student-dashboard",
  },
  teacher: {
    door: "Teacher",
    icon: "teacher",
    loginTitle: "Teacher login",
    signupTitle: "Teacher sign up",
    line: "Set the week’s work. Students practise at their own pace.",
    loginPath: "/teacher-login",
    signupPath: "/teacher-signup",
    demoName: "Sample Teacher",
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
  const hintId = useId();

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
      <section className="auth-page__room" aria-label="Quiet room">
        <img
          className="auth-page__photo"
          src={BRAND.room}
          alt="A quiet room with a wooden desk, a chair, and two notebooks by a window"
          width="1600"
          height="900"
        />
        <p className="auth-page__line">{copy.line}</p>
      </section>

      <section className="auth-page__panel">
        <div className="auth-page__form-wrap">
          <Logo to="/landing" />

          <p className="auth-page__door">
            <Icon name={copy.icon} size={20} />
            <span>{copy.door} door</span>
          </p>

          <h1>{title}</h1>
          <p className="auth-page__lead">This demo keeps your session in the browser only.</p>

          <nav className="auth-page__roles" aria-label="Choose a door">
            {isSignup ? (
              <>
                <Link
                  className={role === "student" ? "is-current" : undefined}
                  to="/student-signup"
                  aria-current={role === "student" ? "page" : undefined}
                >
                  <Icon name="student" size={18} />
                  Student sign up
                </Link>
                <Link
                  className={role === "teacher" ? "is-current" : undefined}
                  to="/teacher-signup"
                  aria-current={role === "teacher" ? "page" : undefined}
                >
                  <Icon name="teacher" size={18} />
                  Teacher sign up
                </Link>
              </>
            ) : (
              <>
                <Link
                  className={role === "student" ? "is-current" : undefined}
                  to="/student-login"
                  aria-current={role === "student" ? "page" : undefined}
                >
                  <Icon name="student" size={18} />
                  Student login
                </Link>
                <Link
                  className={role === "teacher" ? "is-current" : undefined}
                  to="/teacher-login"
                  aria-current={role === "teacher" ? "page" : undefined}
                >
                  <Icon name="teacher" size={18} />
                  Teacher login
                </Link>
              </>
            )}
          </nav>

          <form className="auth-page__form" onSubmit={onSubmit} noValidate>
            {isSignup ? (
              <label htmlFor={nameId}>
                Name
                <input
                  id={nameId}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  aria-invalid={error ? "true" : undefined}
                  aria-describedby={error ? `${hintId} ${errorId}` : hintId}
                />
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
                placeholder="name@example.com"
                aria-invalid={error ? "true" : undefined}
                aria-describedby={error ? `${hintId} ${errorId}` : hintId}
              />
            </label>

            <div className="auth-page__field">
              <label htmlFor={passwordId}>Password</label>
              <span className="auth-page__secret">
                <input
                  id={passwordId}
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  aria-invalid={error ? "true" : undefined}
                  aria-describedby={error ? `${hintId} ${errorId}` : hintId}
                />
                <button
                  className="auth-page__toggle"
                  type="button"
                  onClick={() => setShowPassword((open) => !open)}
                  aria-pressed={showPassword}
                  aria-controls={passwordId}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </span>
            </div>

            <p className="auth-page__hint" id={hintId}>
              Demo: any email with @ and a password of 4 or more characters.
            </p>
            <button className="auth-page__fill" type="button" onClick={fillDemo}>
              Use demo details
            </button>

            <p className="auth-page__error" id={errorId} role="alert">
              {error}
            </p>

            <button className="auth-page__submit" type="submit">
              {isSignup ? "Create account" : "Continue"}
            </button>
          </form>

          <p className="auth-page__switch">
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
