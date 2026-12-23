import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import interviews from "../../data/interviews.json";
import { createRecognizer, openMedia, speak, stopSpeak, stopStream } from "../../lib/media.js";
import { followUpFor, scoreSpokenAnswer } from "../../lib/score.js";
import { recordAttempt } from "../../lib/store.js";

function formatTime(total) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function Interview() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const recRef = useRef(null);
  const [track, setTrack] = useState("mixed");
  const [mode, setMode] = useState("practice");
  const [cameraOn, setCameraOn] = useState(true);
  const [phase, setPhase] = useState("setup");
  const [error, setError] = useState("");
  const [typedOnly, setTypedOnly] = useState(false);
  const [index, setIndex] = useState(0);
  const [followUp, setFollowUp] = useState("");
  const [answer, setAnswer] = useState("");
  const [listening, setListening] = useState(false);
  const [turns, setTurns] = useState([]);
  const [seconds, setSeconds] = useState(12 * 60);
  const [startedAt, setStartedAt] = useState(0);
  const prompts = interviews[track] || interviews.mixed;
  const current = followUp
    ? { id: `${prompts[index].id}-fu`, prompt: followUp, keywords: prompts[index].keywords, followUp: "" }
    : prompts[index];

  useEffect(() => {
    return () => {
      stopSpeak();
      recRef.current?.stop();
      stopStream(streamRef.current);
    };
  }, []);

  useEffect(() => {
    if (phase !== "live" || mode !== "test") return undefined;
    const id = setInterval(() => {
      setSeconds((n) => (n <= 1 ? 0 : n - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [phase, mode]);

  useEffect(() => {
    if (phase === "live" && mode === "test" && seconds === 0) finish(turns);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds, phase]);

  useEffect(() => {
    if (videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [phase, cameraOn]);

  async function start() {
    setError("");
    try {
      const stream = await openMedia({ video: cameraOn });
      streamRef.current = stream;
      setTypedOnly(false);
    } catch (err) {
      setTypedOnly(true);
      setError("Camera or microphone was blocked. You can type each answer and the interviewer will continue.");
    }
    setPhase("live");
    setIndex(0);
    setFollowUp("");
    setAnswer("");
    setTurns([]);
    setSeconds(12 * 60);
    setStartedAt(Date.now());
    speak(prompts[0].prompt);
  }

  function startListening() {
    setAnswer("");
    const rec = createRecognizer({
      onText: setAnswer,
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

  function submitAnswer() {
    stopListening();
    const scored = scoreSpokenAnswer(answer, current);
    const turn = {
      id: current.id,
      prompt: current.prompt,
      answer,
      score: scored.score,
      notes: scored.notes,
      explanation: scored.notes.join(" "),
    };
    const nextTurns = [...turns, turn];
    setTurns(nextTurns);

    if (!followUp) {
      const nextFollow = followUpFor(answer, prompts[index]);
      setFollowUp(nextFollow);
      setAnswer("");
      speak(nextFollow);
      return;
    }

    if (index + 1 >= prompts.length) {
      finish(nextTurns);
      return;
    }
    const nextIndex = index + 1;
    setIndex(nextIndex);
    setFollowUp("");
    setAnswer("");
    speak(prompts[nextIndex].prompt);
  }

  function finish(finalTurns) {
    stopSpeak();
    stopListening();
    stopStream(streamRef.current);
    streamRef.current = null;
    const score = finalTurns.length
      ? Math.round(finalTurns.reduce((n, row) => n + row.score, 0) / finalTurns.length)
      : 0;
    const attempt = recordAttempt({
      kind: "interview",
      room: "interview",
      title: `${track} interview`,
      score,
      max: 100,
      seconds: startedAt ? Math.round((Date.now() - startedAt) / 1000) : 0,
      detail: finalTurns,
    });
    navigate(`/results/${attempt.id}`);
  }

  if (phase === "setup") {
    return (
      <section className="page page--narrow">
        <div className="page-head">
          <h1>Interview</h1>
          <p className="page-lead">Choose a track, then start with the camera on or switch to voice only.</p>
        </div>
        <form
          className="card interview-setup"
          onSubmit={(e) => {
            e.preventDefault();
            start();
          }}
        >
          <label>
            Track
            <select value={track} onChange={(e) => setTrack(e.target.value)}>
              <option value="hr">HR</option>
              <option value="technical">Technical</option>
              <option value="mixed">Mixed</option>
            </select>
          </label>
          <label>
            Mode
            <select value={mode} onChange={(e) => setMode(e.target.value)}>
              <option value="practice">Practice</option>
              <option value="test">Test</option>
            </select>
          </label>
          <label className="choice">
            <input type="checkbox" checked={cameraOn} onChange={(e) => setCameraOn(e.target.checked)} />
            Camera on
          </label>
          {error ? <p className="status status--error">{error}</p> : null}
          <button className="btn btn--primary" type="submit">
            Start interview
          </button>
        </form>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="page-toolbar">
        <div className="page-head">
          <h1>{mode === "test" ? "Interview test" : "Interview practice"}</h1>
          <p className="page-lead">
            {followUp ? "Follow-up" : `Question ${index + 1} of ${prompts.length}`}. {track} track.
          </p>
        </div>
        {mode === "test" ? <p className="timer">{formatTime(seconds)}</p> : null}
      </div>
      {error ? <p className="status status--error">{error}</p> : null}
      <div className="interview-grid">
        <div className="camera-frame">
          {cameraOn && streamRef.current ? (
            <video ref={videoRef} autoPlay muted playsInline />
          ) : (
            <div className="camera-frame__empty">
              <p>{cameraOn ? "Camera is off or blocked." : "Voice only."}</p>
            </div>
          )}
        </div>
        <article className="card sitting">
          <h2>{current.prompt}</h2>
          {listening ? <p className="live-dot">Listening</p> : null}
          <label>
            {typedOnly ? "Your answer" : "Transcript"}
            <textarea rows={6} value={answer} onChange={(e) => setAnswer(e.target.value)} />
          </label>
          <div className="row-actions">
            {!typedOnly ? (
              <button type="button" className="btn btn--quiet" onClick={listening ? stopListening : startListening}>
                {listening ? "Stop listening" : "Start speaking"}
              </button>
            ) : null}
            <button type="button" className="btn btn--primary" onClick={submitAnswer} disabled={!answer.trim()}>
              Submit answer
            </button>
            <button type="button" className="btn btn--quiet" onClick={() => finish(turns)}>
              End interview
            </button>
          </div>
          {mode === "practice" && turns.length ? (
            <p className="page-help">Last answer scored {turns[turns.length - 1].score}.</p>
          ) : null}
        </article>
      </div>
    </section>
  );
}
