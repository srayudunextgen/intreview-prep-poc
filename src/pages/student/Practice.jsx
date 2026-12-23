import { useMemo, useState } from "react";
import questions from "../../data/questions.json";
import { readBookmarks, writeBookmarks } from "../../lib/session.js";

export default function Practice({ type, title }) {
  const pool = useMemo(() => questions.filter((q) => q.type === type), [type]);
  const categories = useMemo(() => [...new Set(pool.map((q) => q.category))], [pool]);
  const [category, setCategory] = useState("All");
  const filtered = category === "All" ? pool : pool.filter((q) => q.category === category);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [open, setOpen] = useState(false);
  const [bookmarks, setBookmarks] = useState(readBookmarks);
  const q = filtered[index];

  if (!q) {
    return (
      <section className="student-page">
        <div className="student-head">
          <h1>{title}</h1>
        </div>
        <div className="student-empty">
          <h2>No questions in this set yet</h2>
          <p>Ask your teacher to add some, or try another category.</p>
        </div>
      </section>
    );
  }

  function choose(i) {
    setPicked(i);
    setOpen(false);
  }

  function next() {
    setIndex((n) => (n + 1) % filtered.length);
    setPicked(null);
    setOpen(false);
  }

  function toggleBookmark() {
    const nextIds = bookmarks.includes(q.id) ? bookmarks.filter((id) => id !== q.id) : [...bookmarks, q.id];
    setBookmarks(nextIds);
    writeBookmarks(nextIds);
  }

  const feedback = !q.options?.length
    ? "Write in your own words. The notes below are a guide, not a mark."
    : picked == null
      ? "Choose the answer that feels closest. You can read why afterwards."
      : picked === q.answer
        ? "Nice attempt. That matches the explanation."
        : "Let’s improve together. Read the explanation, then try the next one.";

  return (
    <section className="student-page practice-page">
      <div className="student-head">
        <h1>{title}</h1>
        <p className="student-lead">Sit with one question. Read the explanation when you are ready.</p>
      </div>
      {type === "technical" ? (
        <div className="student-filters">
          <label>
            Category
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setIndex(0);
                setPicked(null);
              }}
            >
              <option>All</option>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
      ) : null}
      <div className="student-progress">
        <p className="student-meta">
          Question {index + 1} of {filtered.length}
        </p>
        <p className="student-meta">
          {q.category}, {q.difficulty}
        </p>
      </div>
      <article className="q-card student-sitting">
        <h2>{q.prompt}</h2>
        {q.options?.length ? (
          <ul className="practice__opts">
            {q.options.map((opt, i) => (
              <li key={opt}>
                <button type="button" className={picked === i ? "is-picked" : undefined} onClick={() => choose(i)}>
                  {opt}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <label>
            Your notes
            <textarea rows={5} placeholder="Write the answer in your own words." />
          </label>
        )}
        <p className="student-help" role="status">
          {feedback}
        </p>
        <div className="row-actions">
          <button type="button" className="btn btn--quiet" onClick={() => setOpen((v) => !v)}>
            {open ? "Hide explanation" : "Show explanation"}
          </button>
          <button type="button" className="btn btn--quiet" onClick={toggleBookmark}>
            {bookmarks.includes(q.id) ? "Remove bookmark" : "Bookmark"}
          </button>
          <button type="button" className="btn btn--primary" onClick={next}>
            Next question
          </button>
        </div>
        {open ? <p className="explain">{q.explanation}</p> : null}
      </article>
    </section>
  );
}
