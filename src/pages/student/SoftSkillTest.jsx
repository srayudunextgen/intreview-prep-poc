import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import ModeSwitch from "../../components/ModeSwitch.jsx";
import sittings from "../../data/softskills.json";
import { createRecognizer, openMedia, speak, stopSpeak, stopStream } from "../../lib/media.js";
import { LEGACY_SITTING, metricNames, scoreItem, scoreSitting, sittingIdFor } from "../../lib/softscore.js";
import { recordAttempt } from "../../lib/store.js";

function formatTime(total) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function SoftSkillTest({ mode = "practice" }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const sittingKey = sittingIdFor(id);
  const sitting = sittings.find((row) => row.id === sittingKey);
  const isTest = mode === "test";
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const recRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [notes, setNotes] = useState("");
  const [listening, setListening] = useState(false);
  const [typedOnly, setTypedOnly] = useState(false);
  const [error, setError] = useState("");
  const [cameraReady, setCameraReady] = useState(false);
  const [seconds, setSeconds] = useState(1);
  const [started] = useState(Date.now());
  const item = sitting?.items[index];
  const practiceTo = `/soft-skills/${sittingKey}`;
  const testTo = `/soft-skills/${sittingKey}/test`;

  const currentAnswer = item ? answers[item.id] : undefined;

  useEffect(() => {
    setIndex(0);
    setAnswers({});
    setNotes("");
    setSeconds(sitting && isTest ? sitting.items.length * 90 : 1);
  }, [id, isTest, sitting]);

  useEffect(() => {
    return () => {
      stopSpeak();
      recRef.current?.stop();
      stopStream(streamRef.current);
    };
  }, []);

  useEffect(() => {
    if (!sitting?.needsCamera || LEGACY_SITTING[id]) return undefined;
    let cancelled = false;
    openMedia({ video: true })
      .then((stream) => {
        if (cancelled) {
          stopStream(stream);
          return;
        }
        streamRef.current = stream;
        setCameraReady(true);
        setTypedOnly(false);
      })
      .catch(() => {
        setTypedOnly(true);
        setError("Camera or microphone was blocked. You can type the spoken answers and continue.");
      });
    return () => {
      cancelled = true;
    };
  }, [sitting]);

  useEffect(() => {
    if (videoRef.current && streamRef.current) videoRef.current.srcObject = streamRef.current;
  }, [cameraReady, index]);

  useEffect(() => {
    if (!isTest) return undefined;
    const timer = setInterval(() => {
      setSeconds((n) => (n <= 1 ? 0 : n - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [isTest, id]);

  useEffect(() => {
    if (isTest && seconds === 0 && sitting) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds]);

  useEffect(() => {
    if (LEGACY_SITTING[id]) return undefined;
    if (item?.kind === "speak" || item?.kind === "gd") speak(item.prompt);
  }, [item, id]);

  const answered = useMemo(() => {
    if (!item) return false;
    if (item.kind === "mcq" || item.kind === "review") return typeof currentAnswer === "number";
    if (item.kind === "checklist") return Array.isArray(currentAnswer);
    return Boolean(String(currentAnswer || "").trim());
  }, [item, currentAnswer]);

  if (LEGACY_SITTING[id]) {
    return <Navigate to={isTest ? testTo : practiceTo} replace />;
  }

  if (!sitting) {
    return (
      <section className="page page--narrow">
        <div className="page-head">
          <h1>Sitting not found</h1>
        </div>
        <Link to="/soft-skills">Back to soft skills</Link>
      </section>
    );
  }

  function setAnswer(value) {
    setAnswers((all) => ({ ...all, [item.id]: value }));
    setNotes("");
  }

  function startListening() {
    const rec = createRecognizer({
      onText: (text) => setAnswer(text),
      onEnd: () => setListening(false),
    });
    if (!rec) {
      setTypedOnly(true);
      setError("Speech recognition is not available in this browser. Type the answer instead.");
      return;
    }
    recRef.current = rec;
    rec.start();
    setListening(true);
  }

  function stopListening() {
    recRef.current?.stop();
    setListening(false);
  }

  function checkPractice() {
    const result = scoreItem(item, currentAnswer);
    const scored = metricNames(sitting, item);
    setNotes([result.notes.join(" "), scored.length ? `This task scores ${scored.join(", ")}.` : ""].filter(Boolean).join(" "));
  }

  function finish() {
    stopSpeak();
    stopListening();
    stopStream(streamRef.current);
    streamRef.current = null;
    const result = scoreSitting(sitting, answers);
    const attempt = recordAttempt({
      kind: isTest ? "test" : "practice",
      room: "soft-skills",
      softSkill: sitting.id,
      title: isTest ? `${sitting.title} test` : `${sitting.title} practice`,
      score: result.score,
      max: 100,
      seconds: Math.round((Date.now() - started) / 1000),
      metrics: result.metrics,
      detail: result.detail,
    });
    navigate(`/results/${attempt.id}`);
  }

  function next() {
    if (!isTest) checkPractice();
    if (index + 1 >= sitting.items.length) {
      if (isTest) finish();
      return;
    }
    setIndex((n) => n + 1);
    setNotes("");
  }

  const scoredHere = metricNames(sitting, item);

  return (
    <section className="page">
      <div className="page-toolbar">
        <div className="page-head">
          <h1>{sitting.title}</h1>
          <p className="page-lead">
            {isTest ? "Timed sitting. Finish when the last task is done." : "Practice. Check a task when you want the notes."}{" "}
            One sitting scores every related parameter.
          </p>
        </div>
        <ModeSwitch practiceTo={practiceTo} testTo={testTo} />
      </div>
      {isTest ? <p className="timer">{formatTime(seconds)}</p> : null}
      {error ? <p className="status status--error">{error}</p> : null}

      <div className={sitting.needsCamera ? "interview-grid" : undefined}>
        {sitting.needsCamera ? (
          <div className="camera-frame">
            {cameraReady ? (
              <video ref={videoRef} autoPlay muted playsInline />
            ) : (
              <div className="camera-frame__empty">
                <p>{error ? "Camera is off or blocked." : "Opening camera."}</p>
              </div>
            )}
          </div>
        ) : null}

        <article className="card sitting">
          <p className="page-meta">
            Task {index + 1} of {sitting.items.length}
          </p>
          <h2>{item.prompt}</h2>
          {scoredHere.length ? <p className="page-help">Scores {scoredHere.join(", ")}.</p> : null}
          {item.peers ? (
            <ul className="plain-list">
              {item.peers.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          ) : null}

          {item.kind === "mcq" || item.kind === "review" ? (
            <ul className="opts">
              {item.options.map((opt, i) => (
                <li key={opt}>
                  <button
                    type="button"
                    className={currentAnswer === i ? "is-picked" : undefined}
                    onClick={() => setAnswer(i)}
                  >
                    {opt}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}

          {item.kind === "checklist" ? (
            <div className="stack">
              {item.checks.map((label, i) => {
                const picked = Array.isArray(currentAnswer) ? currentAnswer : item.checks.map(() => false);
                return (
                  <label key={label} className="choice">
                    <input
                      type="checkbox"
                      checked={Boolean(picked[i])}
                      onChange={() => {
                        const nextPicked = [...picked];
                        nextPicked[i] = !nextPicked[i];
                        setAnswer(nextPicked);
                      }}
                    />
                    {label}
                  </label>
                );
              })}
            </div>
          ) : null}

          {item.kind === "write" || item.kind === "email" || item.kind === "case" || item.kind === "speak" || item.kind === "gd" ? (
            <label>
              {item.kind === "speak" || item.kind === "gd" ? (typedOnly ? "Your answer" : "Transcript") : "Your answer"}
              <textarea
                rows={6}
                value={typeof currentAnswer === "string" ? currentAnswer : ""}
                onChange={(e) => setAnswer(e.target.value)}
              />
            </label>
          ) : null}

          {listening ? <p className="live-dot">Listening</p> : null}
          {notes ? <p className="explain">{notes}</p> : null}

          <div className="row-actions">
            {(item.kind === "speak" || item.kind === "gd") && !typedOnly ? (
              <button type="button" className="btn btn--quiet" onClick={listening ? stopListening : startListening}>
                {listening ? "Stop listening" : "Start speaking"}
              </button>
            ) : null}
            {!isTest ? (
              <button type="button" className="btn btn--quiet" onClick={checkPractice} disabled={!answered}>
                Check task
              </button>
            ) : null}
            {index + 1 < sitting.items.length ? (
              <button type="button" className="btn btn--primary" onClick={next} disabled={!answered && item.kind !== "checklist"}>
                Next task
              </button>
            ) : (
              <button type="button" className="btn btn--primary" onClick={finish} disabled={!answered && item.kind !== "checklist"}>
                Finish sitting
              </button>
            )}
          </div>
          <p className="page-help">A finished sitting stores each related parameter on Results.</p>
        </article>
      </div>
    </section>
  );
}
