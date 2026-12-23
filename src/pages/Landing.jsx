import { Link } from "react-router-dom";
import { BRAND } from "../brand.js";
import Logo from "../components/Logo.jsx";
import "../styles/landing.css";

const rooms = [
  ["Aptitude", "Quantitative, logical, and verbal questions.", "/aptitude", "/aptitude/test"],
  ["Technical", "C, Java, Python, DBMS, OS, networks, and DSA.", "/technical", "/technical/test"],
  ["Coding", "Write JavaScript, then run it against test cases.", "/coding", "/coding/test"],
  ["HR", "Write the answer, then sit a timed HR paper.", "/hr", "/hr/test"],
  ["Resume", "Edit the draft and check the placement checklist.", "/resume-builder", "/resume-builder"],
  ["Skill gap", "A baseline that writes the next practice path.", "/skill-gap", "/skill-gap"],
];

export default function Landing() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container site-header__bar">
          <Logo to="/landing" />
          <nav className="site-nav" aria-label="Site">
            <a href="#practice">Practice</a>
            <a href="#tests">Tests</a>
            <a href="#interview">Interviews</a>
            <a href="#teachers">For teachers</a>
            <Link to="/student-login">Student login</Link>
          </nav>
        </div>
      </header>
      <main id="main">
        <section className="hero">
          <div className="container hero__grid">
            <div>
              <h1>Sit the interview before the campus drive.</h1>
              <p className="lead">
                Practise each room, take a timed test, then answer an AI interviewer on camera.
              </p>
              <div className="hero__actions">
                <Link className="btn btn--primary" to="/student-login">
                  Student login
                </Link>
                <Link className="btn btn--quiet" to="/teacher-login">
                  Teacher login
                </Link>
              </div>
            </div>
            <aside className="preview" aria-label="Interview preview">
              <div className="preview__bar">
                <span>Mixed interview</span>
                <span className="timer">12:00</span>
              </div>
              <div className="preview__stage">
                <div className="preview__cam">
                  <p>Camera on. Look at the lens when you start.</p>
                </div>
                <div className="preview__ask">
                  <p className="page-meta">Question 1 of 4</p>
                  <h2>Tell me about a project you are proud of.</h2>
                  <p className="page-help">The interviewer listens, then asks a follow-up from your answer.</p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="section section--tint" id="practice">
          <div className="container">
            <div className="section__intro">
              <h2>How a sitting works</h2>
              <p className="lead">Three steps, in the same order a campus drive uses.</p>
            </div>
            <div className="steps" id="tests">
              <article className="step">
                <h3>Practice</h3>
                <p>Open one room. Answer without a clock. Read the explanation, then try the next question.</p>
              </article>
              <article className="step">
                <h3>Test</h3>
                <p>Sit the same room with a timer. No hints until you submit. The score goes to Results.</p>
              </article>
              <article className="step">
                <h3>Interview</h3>
                <p>Turn the camera on. Answer out loud. The interviewer scores the answer and asks a follow-up.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section__intro">
              <h2>Rooms</h2>
              <p className="lead">Each room has practice first, then a test when you want the clock.</p>
            </div>
            <div className="rooms">
              {rooms.map(([title, line, practice, test]) => (
                <article className="room-row" key={title}>
                  <h3>{title}</h3>
                  <p>{line}</p>
                  <div className="row-actions">
                    <Link className="btn btn--quiet" to="/student-login">
                      Practice
                    </Link>
                    {practice !== test ? (
                      <Link className="btn btn--ghost" to="/student-login">
                        Test
                      </Link>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--tint" id="interview">
          <div className="container interview-block">
            <div>
              <h2>AI video interview</h2>
              <p className="lead">
                Choose HR, technical, or mixed. The interviewer speaks the question, records your answer, and writes a report.
              </p>
              <ul className="plain-list">
                <li>Camera and microphone, or voice only.</li>
                <li>Live transcript while you speak.</li>
                <li>A follow-up tied to what you actually said.</li>
                <li>A report with score, notes, and the transcript.</li>
              </ul>
            </div>
            <div className="card">
              <p className="page-meta">Report after the sitting</p>
              <h3>What the report holds</h3>
              <p>Each answer, the transcript, notes on length and structure, and the follow-up that was asked. Practice mode shows notes after each question. Test mode holds the report until the end.</p>
            </div>
          </div>
        </section>

        <section className="section" id="teachers">
          <div className="container teacher-block">
            <div>
              <h2>For teachers</h2>
              <p className="lead">Set the week’s modules and notes. Students read the same work on Assigned.</p>
            </div>
            <div className="card">
              <p>Create a question, assign a module, or publish an announcement. Engagement reads the sittings students actually completed.</p>
              <div className="hero__actions">
                <Link className="btn btn--primary" to="/teacher-login">
                  Teacher login
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container site-footer__grid">
          <div>
            <Logo to="/landing" />
            <p>{BRAND.contact}</p>
          </div>
          <nav aria-label="Footer">
            <a href="#practice">Practice</a>
            <a href="#interview">Interviews</a>
            <Link to="/student-signup">Student sign up</Link>
            <Link to="/teacher-signup">Teacher sign up</Link>
          </nav>
        </div>
      </footer>
    </>
  );
}
