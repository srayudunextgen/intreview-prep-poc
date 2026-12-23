import { Link } from "react-router-dom";
import { BRAND } from "../brand.js";
import Logo from "../components/Logo.jsx";
import "../styles/landing.css";

const rooms = [
  {
    title: "Aptitude",
    line: "Quantitative, logical, and verbal questions.",
    image: "/images/screens/screen-aptitude.png",
    alt: "Aptitude practice screen with a percent question and four answers",
    hasTest: true,
  },
  {
    title: "Technical",
    line: "C, Java, Python, DBMS, OS, networks, and DSA.",
    image: "/images/screens/screen-technical.png",
    alt: "Technical practice screen with a Python question and four answers",
    hasTest: true,
  },
  {
    title: "Coding",
    line: "Write JavaScript, then run it against test cases.",
    image: "/images/screens/screen-coding.png",
    alt: "Coding challenge screen with a problem statement and an editor",
    hasTest: true,
  },
  {
    title: "HR",
    line: "Write the answer, then take a timed HR paper.",
    image: "/images/screens/screen-hr.png",
    alt: "HR practice screen with a behavioural question and an answer box",
    hasTest: true,
  },
  {
    title: "Resume",
    line: "Edit the draft and check the placement checklist.",
    image: "/images/screens/screen-resume.png",
    alt: "Resume builder with a draft on the left and a checklist on the right",
    hasTest: false,
  },
  {
    title: "Skill gap",
    line: "A baseline that writes the next practice path.",
    image: "/images/screens/screen-skill-gap.png",
    alt: "Skill gap screen with a DSA practice path after the baseline",
    hasTest: false,
  },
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
            <div className="hero__copy">
              <h1>Prepare for the campus drive, then take the interview.</h1>
              <p className="lead">
                PrepPilot is where students practise each room, take a timed test, and answer an AI interviewer.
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
            <figure className="hero__photo">
              <img
                src="/images/stillroom-interview-sit.jpg"
                alt="A student taking a practice interview at a laptop in a quiet room"
                width="1600"
                height="900"
              />
            </figure>
          </div>
        </section>

        <section className="section section--product" aria-labelledby="product-title">
          <div className="container">
            <div className="section__intro">
              <h2 id="product-title">The rooms, on screen</h2>
              <p className="lead">The same home students open after login: next practice, scores, and assigned work.</p>
            </div>
            <figure className="shot shot--wide">
              <img
                src="/images/screens/screen-dashboard.png"
                alt="Student home with the next practice, last scores, assigned modules, and announcements"
                width="1120"
                height="720"
              />
            </figure>
          </div>
        </section>

        <section className="section section--tint" id="practice">
          <div className="container">
            <div className="section__intro">
              <h2>How practice works</h2>
              <p className="lead">Three steps, in the same order a campus drive uses.</p>
            </div>
            <div className="steps" id="tests">
              <article className="step">
                <figure className="step__photo">
                  <img
                    src="/images/stillroom-practice-desk.jpg"
                    alt="A student writing notes beside a laptop during untimed practice"
                    width="1200"
                    height="900"
                    loading="lazy"
                  />
                </figure>
                <h3>Practice</h3>
                <p>Open one room. Answer without a clock. Read the explanation, then try the next question.</p>
              </article>
              <article className="step">
                <figure className="step__photo">
                  <img
                    src="/images/stillroom-coding-desk.jpg"
                    alt="A student working through a coding practice on a laptop"
                    width="1200"
                    height="900"
                    loading="lazy"
                  />
                </figure>
                <h3>Test</h3>
                <p>Take the same room with a timer. No hints until you submit. The score goes to Results.</p>
              </article>
              <article className="step">
                <figure className="step__photo">
                  <img
                    src="/images/stillroom-video-answer.jpg"
                    alt="A student speaking an interview answer toward a laptop camera"
                    width="1200"
                    height="900"
                    loading="lazy"
                  />
                </figure>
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
              {rooms.map((room) => (
                <article className="room-card" key={room.title}>
                  <figure className="room-card__shot">
                    <img src={room.image} alt={room.alt} width="1120" height="720" loading="lazy" />
                  </figure>
                  <h3>{room.title}</h3>
                  <p>{room.line}</p>
                  <div className="row-actions">
                    <Link className="btn btn--quiet" to="/student-login">
                      Practice
                    </Link>
                    {room.hasTest ? (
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
            <figure className="interview-block__photo">
              <img
                src="/images/stillroom-video-answer.jpg"
                alt="A student looking at the laptop camera while answering an interview question"
                width="1200"
                height="900"
                loading="lazy"
              />
            </figure>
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
          </div>
        </section>

        <section className="section" id="teachers">
          <div className="container teacher-block">
            <figure className="teacher-block__photo">
              <img
                src="/images/stillroom-teacher-desk.jpg"
                alt="A teacher reviewing student work on a laptop at a desk"
                width="1200"
                height="900"
                loading="lazy"
              />
            </figure>
            <div>
              <h2>For teachers</h2>
              <p className="lead">Set the week’s modules and notes. Students read the same work on Assigned.</p>
              <p className="teacher-block__copy">
                Create a question, assign a module, or publish an announcement. Engagement reads the sessions students actually completed.
              </p>
              <div className="hero__actions">
                <Link className="btn btn--primary" to="/teacher-login">
                  Teacher login
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--close">
          <div className="container close-block">
            <figure className="close-block__photo">
              <img
                src="/images/stillroom-quiet-room.jpg"
                alt="An empty desk and chair by a window in a quiet practice room"
                width="1600"
                height="900"
                loading="lazy"
              />
            </figure>
            <div>
              <h2>Practise here, then take the drive.</h2>
              <p className="lead">Students and teachers use PrepPilot from the first practice question to the interview report.</p>
              <div className="hero__actions">
                <Link className="btn btn--primary" to="/student-login">
                  Student login
                </Link>
                <Link className="btn btn--quiet" to="/teacher-login">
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
