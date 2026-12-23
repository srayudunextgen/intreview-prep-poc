import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import ModeSwitch from "../../components/ModeSwitch.jsx";
import { readBookmarks, writeBookmarks } from "../../lib/session.js";
import { recordAttempt } from "../../lib/store.js";
import useCollege from "../../lib/useCollege.js";
import { scoreWrittenAnswer } from "../../lib/score.js";

function formatTime(total) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function Sitting({ type, title, mode }) {
  const college = useCollege();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const wantedId = params.get("q");
  const pool = useMemo(() => college.questions.filter((q) => q.type === type), [college.questions, type]);
  const categories = useMemo(() => [...new Set(pool.map((q) => q.category))], [pool]);
  const isTest = mode === "test";
  const [category, setCategory] = useState("All");
  const filtered = category === "All" ? pool : pool.filter((q) => q.category === category);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState("");
  const [answers, setAnswers] = useState({});
  const [bookmarks, setBookmarks] = useState(readBookmarks);
  const [seconds, setSeconds] = useState(Math.max(filtered.length, 1) * 60);
  const [started] = useState(Date.now());
  const q = filtered[index];
  const practiceTo = `/${type === "technical" ? "technical" : type}`;
  const testTo = `${practiceTo}/test`;

  useEffect(() => {
    const startAt = wantedId ? Math.max(0, filtered.findIndex((item) => item.id === wantedId)) : 0;
    setIndex(startAt === -1 ? 0 : startAt);
    setPicked(null);
    setOpen(false);
    setNotes("");
    setAnswers({});
    setSeconds(Math.max(filtered.length, 1) * (isTest ? 60 : 0));
  }, [category, type, isTest, filtered.length, wantedId]);

  useEffect(() => {
    if (!isTest) return undefined;
    const id = setInterval(() => {
      setSeconds((n) => {
        if (n <= 1) {
          clearInterval(id);
          return 0;
        }
        return n - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isTest, category]);

  useEffect(() => {
    if (isTest && seconds === 0 && filtered.length) submitSitting("test");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds]);

  if (!q) {
    return (
      <section className="page page--narrow">
        <div className="page-head">
          <h1>{title}</h1>
        </div>
        <div className="empty">
          <h2>No questions in this set yet</h2>
          <p>Ask your teacher to add some, or try another category.</p>
        </div>
      </section>
    );
  }

  function choose(i) {
    setPicked(i);
    setOpen(false);
    setAnswers((all) => ({ ...all, [q.id]: i }));
  }

  function saveNotes(value) {
    setNotes(value);
    setAnswers((all) => ({ ...all, [q.id]: value }));
  }

  function go(nextIndex) {
    const bounded = Math.max(0, Math.min(filtered.length - 1, nextIndex));
    setIndex(bounded);
    const nextQ = filtered[bounded];
    const saved = answers[nextQ.id];
    if (nextQ.options?.length) setPicked(typeof saved === "number" ? saved : null);
    else setNotes(typeof saved === "string" ? saved : "");
    setOpen(false);
  }

  function nextPractice() {
    const nextIndex = (index + 1) % filtered.length;
    const nextQ = filtered[nextIndex];
    const saved = answers[nextQ.id];
    setIndex(nextIndex);
    if (nextQ.options?.length) setPicked(typeof saved === "number" ? saved : null);
    else setNotes(typeof saved === "string" ? saved : "");
    setOpen(false);
  }

  function toggleBookmark() {
    const nextIds = bookmarks.includes(q.id) ? bookmarks.filter((id) => id !== q.id) : [...bookmarks, q.id];
    setBookmarks(nextIds);
    writeBookmarks(nextIds);
  }

  function submitSitting(kind) {
    let score = 0;
    const review = filtered.map((item) => {
      if (item.options?.length) {
        const ok = answers[item.id] === item.answer;
        if (ok) score += 1;
        return {
          id: item.id,
          prompt: item.prompt,
          answer: answers[item.id] == null ? "No answer" : item.options[answers[item.id]],
          ok,
          explanation: item.explanation,
        };
      }
      const written = scoreWrittenAnswer(answers[item.id] || "", item.rubric || []);
      score += written.score / 100;
      return {
        id: item.id,
        prompt: item.prompt,
        answer: answers[item.id] || "",
        ok: written.score >= 60,
        explanation: written.notes.join(" "),
      };
    });
    const max = filtered.length;
    const percent = Math.round((score / max) * 100);
    const attempt = recordAttempt({
      kind,
      room: type,
      title: kind === "test" ? `${title} test` : `${title} practice`,
      score: percent,
      max: 100,
      seconds: Math.round((Date.now() - started) / 1000),
      detail: review,
    });
    navigate(`/results/${attempt.id}`);
  }

  const feedback = !q.options?.length
    ? "Write in your own words. The notes below are a guide, not a mark."
    : picked == null
      ? "Choose the answer that feels closest."
      : picked === q.answer
        ? "That matches the explanation."
        : "Read the explanation, then try the next one.";

  return (
    <section className="page page--narrow">
      <div className="page-toolbar">
        <div className="page-head">
          <h1>{title}</h1>
          <p className="page-lead">
            {isTest ? "Timed sitting. Submit when you are done." : "Untimed practice. Read the explanation when you want it."}
          </p>
        </div>
        <ModeSwitch practiceTo={practiceTo} testTo={testTo} />
      </div>

      {type === "technical" && !isTest ? (
        <label>
          Category
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
            }}
          >
            <option>All</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      ) : null}

      <div className="page-toolbar">
        <p className="page-meta">
          Question {index + 1} of {filtered.length}
        </p>
        <p className="page-meta">
          {q.category}, {q.difficulty}
        </p>
        {isTest ? <p className="timer">{formatTime(seconds)}</p> : null}
      </div>

      {isTest ? (
        <div className="palette" aria-label="Question palette">
          {filtered.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className={`${i === index ? "is-current" : ""} ${answers[item.id] != null && answers[item.id] !== "" ? "is-answered" : ""}`}
              onClick={() => go(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      ) : null}

      <article className="card sitting">
        <h2>{q.prompt}</h2>
        {q.options?.length ? (
          <ul className="opts">
            {q.options.map((opt, i) => (
              <li key={opt}>
                <button
                  type="button"
                  className={[
                    picked === i ? "is-picked" : "",
                    !isTest && open && i === q.answer ? "is-correct" : "",
                    !isTest && open && picked === i && picked !== q.answer ? "is-wrong" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => choose(i)}
                >
                  {opt}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <label>
            Your answer
            <textarea rows={6} value={notes} onChange={(e) => saveNotes(e.target.value)} />
          </label>
        )}
        {!isTest ? (
          <p className="page-help" role="status">
            {feedback}
          </p>
        ) : null}
        <div className="row-actions">
          {!isTest ? (
            <>
              <button type="button" className="btn btn--quiet" onClick={() => setOpen((v) => !v)}>
                {open ? "Hide explanation" : "Show explanation"}
              </button>
              <button type="button" className="btn btn--quiet" onClick={toggleBookmark}>
                {bookmarks.includes(q.id) ? "Remove bookmark" : "Bookmark"}
              </button>
              <button type="button" className="btn btn--quiet" onClick={nextPractice}>
                Next question
              </button>
              <button type="button" className="btn btn--primary" onClick={() => submitSitting("practice")}>
                Finish practice
              </button>
            </>
          ) : (
            <>
              <button type="button" className="btn btn--quiet" onClick={() => go(index - 1)} disabled={index === 0}>
                Previous
              </button>
              <button
                type="button"
                className="btn btn--quiet"
                onClick={() => go(index + 1)}
                disabled={index === filtered.length - 1}
              >
                Next
              </button>
              <button type="button" className="btn btn--primary" onClick={() => submitSitting("test")}>
                Submit test
              </button>
            </>
          )}
        </div>
        {!isTest && open ? <p className="explain">{q.explanation}</p> : null}
      </article>
      {isTest ? (
        <p className="page-help">
          Answers stay on this sitting until you submit. <Link to="/results">Open results</Link>
        </p>
      ) : null}
    </section>
  );
}
