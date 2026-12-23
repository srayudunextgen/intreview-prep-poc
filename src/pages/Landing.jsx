import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BRAND } from "../brand.js";
import Icon from "../components/Icon.jsx";
import Logo from "../components/Logo.jsx";
import announcements from "../data/announcements.json";
import modules from "../data/modules.json";

const OPTIONS = ["40 km/h", "60 km/h", "90 km/h", "120 km/h"];
const ANSWER = 1;
const EXPLANATION = "Average speed is distance divided by time: 180 / 3 = 60 km/h.";

const rooms = [
  {
    id: "home",
    icon: "home",
    title: "Home",
    line: "Today’s path, assigned work, and one sitting at a time.",
    src: "/images/screens/screen-student-dashboard-desktop.png",
    alt: "Student home with today’s path, assigned modules, and practice rooms",
  },
  {
    id: "aptitude",
    icon: "aptitude",
    title: "Aptitude",
    line: "One question, then the explanation.",
    src: "/images/screens/screen-aptitude-desktop.png",
    alt: "Aptitude practice with one speed question and a show explanation control",
  },
  {
    id: "technical",
    icon: "technical",
    title: "Technical",
    line: "C, Java, Python, DBMS, OS, CN, DSA.",
    src: "/images/screens/screen-technical-desktop.png",
    alt: "Technical MCQ practice with a Python question and category filter",
  },
  {
    id: "voice",
    icon: "voice",
    title: "Voice",
    line: "Speak, then read calm notes.",
    src: "/images/screens/screen-voice-interview-desktop.png",
    alt: "Voice interview practice with a start speaking control and transcription box",
  },
  {
    id: "coding",
    icon: "coding",
    title: "Coding",
    line: "Write the approach before the solution.",
    src: "/images/screens/screen-coding-desktop.png",
    alt: "Coding challenge with sample input, editor, and approach buttons",
  },
  {
    id: "resume",
    icon: "resume",
    title: "Resume",
    line: "Edit a draft and see keyword tips.",
    src: "/images/screens/screen-resume-builder-desktop.png",
    alt: "Resume builder beside an ATS simulation and improvement tips",
  },
];

function useLandingMotion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;

    const nodes = [...document.querySelectorAll("[data-reveal]")];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
    };
  }, []);
}

export default function Landing() {
  const [picked, setPicked] = useState(null);
  const [open, setOpen] = useState(false);
  const [roomId, setRoomId] = useState(rooms[0].id);
  const [handoff, setHandoff] = useState("teacher");
  useLandingMotion();

  const room = useMemo(() => rooms.find((item) => item.id === roomId) ?? rooms[0], [roomId]);

  const feedback =
    picked == null
      ? "Choose the answer that feels closest. You can read why afterwards."
      : picked === ANSWER
        ? "Nice attempt. That matches the explanation."
        : "Let’s improve together. Read the explanation, then try the next one.";

  function moveRoom(delta) {
    const index = rooms.findIndex((item) => item.id === roomId);
    const next = rooms[(index + delta + rooms.length) % rooms.length];
    setRoomId(next.id);
  }

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="mast">
        <div className="mast__pill">
          <Logo to="/landing" />
          <nav className="mast__nav" aria-label="Page">
            <a href="#practice">Practice</a>
            <a href="#week">This week</a>
            <Link to="/student-login">Student login</Link>
            <Link to="/teacher-login">Teacher login</Link>
          </nav>
        </div>
      </header>
      <main id="main">
        <section className="hero hero--counter" aria-labelledby="hero-title">
          <div className="container hero__grid">
            <div className="hero__copy">
              <h1 id="hero-title">Practice Interviews. Build Confidence.</h1>
              <p className="lead">No pressure. Just learning.</p>
              <div className="hero__actions">
                <Link className="btn btn--primary" to="/student-login">
                  Student login
                </Link>
                <Link className="btn btn--quiet" to="/teacher-login">
                  Teacher login
                </Link>
              </div>
            </div>
            <figure
              className="hero__slot"
              data-slot="hero"
              data-kind="product"
              data-alt="A student answering one aptitude question, with the explanation still closed"
            >
              <div className="practice">
                <h2 className="practice__q">A train covers 180 km in 3 hours. What is its average speed?</h2>
                <ul className="practice__opts">
                  {OPTIONS.map((opt, i) => (
                    <li key={opt}>
                      <button
                        type="button"
                        className={picked === i ? "is-picked" : undefined}
                        aria-pressed={picked === i}
                        onClick={() => {
                          setPicked(i);
                          setOpen(false);
                        }}
                      >
                        {opt}
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="practice__note" role="status">
                  {feedback}
                </p>
                <button
                  type="button"
                  className="btn btn--quiet practice__explain"
                  aria-expanded={open}
                  onClick={() => setOpen((v) => !v)}
                >
                  {open ? "Hide explanation" : "Show explanation"}
                </button>
                {open ? <p className="explain">{EXPLANATION}</p> : null}
              </div>
            </figure>
          </div>
        </section>

        <section className="section" id="practice">
          <div className="container">
            <div className="section__intro">
              <h2>One question at a time</h2>
              <p className="lead">Students open a room, answer, then read why.</p>
            </div>
            <div className="bento" data-reveal>
              <div className="bento__rooms room-tabs" role="tablist" aria-label="Practice rooms">
                {rooms.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`tab-${item.id}`}
                    aria-selected={roomId === item.id}
                    aria-controls="room-panel"
                    className={roomId === item.id ? "is-active" : undefined}
                    onClick={() => setRoomId(item.id)}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowRight") {
                        event.preventDefault();
                        moveRoom(1);
                      }
                      if (event.key === "ArrowLeft") {
                        event.preventDefault();
                        moveRoom(-1);
                      }
                    }}
                  >
                    <Icon name={item.icon} />
                    <span>{item.title}</span>
                  </button>
                ))}
              </div>
              <div
                className="bento__shot room-panel"
                role="tabpanel"
                id="room-panel"
                aria-labelledby={`tab-${room.id}`}
              >
                <p className="room-panel__line">{room.line}</p>
                <figure className="capture capture--shot" key={room.id}>
                  <img src={room.src} width="2880" height="1800" alt={room.alt} />
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--tint" id="week">
          <div className="container">
            <div className="section__intro">
              <h2>Two ways into the week</h2>
              <p className="lead">Students practise. Teachers set the work those students then see.</p>
            </div>
            <div className="bento bento--week">
              <article className="flow bento__student">
                <h3>Students</h3>
                <ol className="steps">
                  <li>
                    <Icon name="student" />
                    <span>Log in and open today’s practice.</span>
                  </li>
                  <li>
                    <Icon name="aptitude" />
                    <span>Take one question, then read the explanation.</span>
                  </li>
                  <li>
                    <Icon name="assigned" />
                    <span>Open Assigned for the week’s modules and notes.</span>
                  </li>
                </ol>
                <Link className="text-link" to="/student-login">
                  Open the student door
                </Link>
              </article>
              <article className="flow bento__teacher">
                <h3>Teachers</h3>
                <ol className="steps">
                  <li>
                    <Icon name="assign" />
                    <span>Set the week’s modules for a group.</span>
                  </li>
                  <li>
                    <Icon name="announce" />
                    <span>Publish an announcement the class can read.</span>
                  </li>
                  <li>
                    <Icon name="engagement" />
                    <span>See time spent and modules completed, not marks.</span>
                  </li>
                </ol>
                <Link className="text-link" to="/teacher-login">
                  Open the teacher door
                </Link>
              </article>
              <div className="handoff bento__handoff">
                <div className="handoff__switch" role="tablist" aria-label="Who is looking">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={handoff === "teacher"}
                    className={handoff === "teacher" ? "is-active" : undefined}
                    onClick={() => setHandoff("teacher")}
                  >
                    Teacher sets the week
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={handoff === "student"}
                    className={handoff === "student" ? "is-active" : undefined}
                    onClick={() => setHandoff("student")}
                  >
                    Student Assigned screen
                  </button>
                </div>
                <article className="frame" key={handoff}>
                  <h3>{handoff === "teacher" ? "Teacher sets the week" : "Student Assigned screen"}</h3>
                  <p className="frame__lead">
                    {handoff === "teacher"
                      ? "The same modules and notes land on Assigned."
                      : "Students read the week the teacher just set."}
                  </p>
                  <table>
                    <thead>
                      <tr>
                        <th>Module</th>
                        <th>Group</th>
                        <th>When</th>
                      </tr>
                    </thead>
                    <tbody>
                      {modules.map((m) => (
                        <tr key={m.id}>
                          <td>{m.title}</td>
                          <td>{m.group}</td>
                          <td>{m.due}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <ul className="notes">
                    {announcements.map((a) => (
                      <li key={a.id}>
                        <strong>{a.title}.</strong> {a.body}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section close" aria-label="A quiet room">
          <div className="container bento bento--close">
            <figure className="room bento__room">
              <img
                src={BRAND.room}
                width="1600"
                height="900"
                alt="A quiet room with a wooden desk, a chair, and two notebooks by a window"
              />
            </figure>
            <div className="bento__close">
              <h2>{BRAND.line}</h2>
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
      <footer className="foot">
        <div className="container">
          <Logo to="/landing" />
          <nav aria-label="Footer">
            <a href="#practice">About</a>
            <a href="#contact">Contact</a>
            <Link to="/student-signup">Student sign up</Link>
            <Link to="/teacher-signup">Teacher sign up</Link>
          </nav>
          <p id="contact">
            Write to <span className="fill" data-fill="email">college email to be announced</span>
          </p>
        </div>
      </footer>
    </>
  );
}
