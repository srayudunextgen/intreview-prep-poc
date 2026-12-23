import { useState } from "react";

const prompts = [
  "Tell me about a project you are proud of.",
  "Describe a time you learned something quickly.",
  "Why do you want this role?",
];

export default function VoiceInterview() {
  const [recording, setRecording] = useState(false);
  const [text, setText] = useState("");
  const [done, setDone] = useState(false);
  const [prompt] = useState(prompts[0]);

  function toggle() {
    if (recording) {
      setRecording(false);
      setText(
        "I built a campus event app with two classmates. I owned the schedule screen and learned to explain trade-offs simply."
      );
      setDone(true);
    } else {
      setRecording(true);
      setDone(false);
      setText("");
    }
  }

  return (
    <section className="student-page voice">
      <div className="student-head">
        <h1>Voice interview practice</h1>
        <p className="student-lead">Speak, then read the notes. This is a simulation with sample transcription.</p>
      </div>
      <article className="q-card student-sitting student-voice">
        <h2>{prompt}</h2>
        <p className="student-help">Follow-up, if you want one: What would you do differently next time?</p>
        <button type="button" className={`mic ${recording ? "is-live" : ""}`} onClick={toggle} aria-pressed={recording}>
          {recording ? "Stop" : "Start speaking"}
        </button>
        {recording ? (
          <p className="rec-indicator" role="status">
            Listening. Take your time.
          </p>
        ) : null}
        <label>
          Transcription
          <textarea rows={5} value={text} onChange={(e) => setText(e.target.value)} />
        </label>
        {done ? (
          <dl className="feedback student-feedback">
            <div>
              <dt>Clarity</dt>
              <dd>The project and your part are easy to follow.</dd>
            </div>
            <div>
              <dt>Confidence</dt>
              <dd>The pace is steady. A short pause before the result would help.</dd>
            </div>
            <div>
              <dt>Structure</dt>
              <dd>Situation, action, then what you learned. That order works.</dd>
            </div>
            <div>
              <dt>Keywords used</dt>
              <dd>project, classmates, schedule, trade-offs</dd>
            </div>
          </dl>
        ) : (
          <p className="student-help">Start speaking when you are ready. You can edit the sample transcription afterwards.</p>
        )}
      </article>
    </section>
  );
}
