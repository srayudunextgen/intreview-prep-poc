import { scoreSpokenAnswer, scoreWrittenAnswer } from "./score.js";

const FILLERS = ["um", "uh", "like", "basically", "actually", "you know"];

export const LEGACY_SITTING = {
  "communication-clarity": "interview",
  "fluency-confidence": "interview",
  "presentation-skills": "interview",
  "teamwork-leadership": "interview",
  "interview-readiness": "interview",
  "body-language": "interview",
  "grammar-vocabulary": "writing",
  "email-writing": "writing",
};

export function sittingIdFor(id) {
  return LEGACY_SITTING[id] || id;
}

export function bandFor(score, scale) {
  if (scale === "Low / Medium / High") {
    if (score >= 70) return "High";
    if (score >= 40) return "Medium";
    return "Low";
  }
  if (scale === "Rating (1–5)" || scale === "Rating") {
    return `${Math.max(1, Math.min(5, Math.round(score / 20)))} / 5`;
  }
  return `${score}%`;
}

export function scoreGrammar(text) {
  const clean = (text || "").trim();
  const notes = [];
  let score = 40;
  if (!clean) return { score: 0, notes: ["Write the paragraph before submitting."] };

  const sentences = clean.split(/(?<=[.!?])\s+/).filter(Boolean);
  const capped = sentences.filter((line) => /^[A-Z]/.test(line)).length;
  if (sentences.length && capped === sentences.length) {
    score += 15;
    notes.push("Sentences start with a capital letter.");
  } else {
    notes.push("Start each sentence with a capital letter.");
  }
  if (/[.!?]$/.test(clean)) {
    score += 10;
    notes.push("The paragraph ends with a full stop.");
  } else {
    notes.push("End the paragraph with a full stop.");
  }
  if (/\b(a)\s+[aeiou]/i.test(clean)) notes.push("Check a versus an before a vowel sound.");
  else score += 10;
  if (/\b(don't|doesn't|isn't|aren't|can't)\b/i.test(clean) || !/\b(dont|doesnt|isnt|arent|cant)\b/i.test(clean)) {
    score += 10;
  } else {
    notes.push("Use apostrophes in contractions such as don't.");
  }
  if (/\b(their|there|they're|its|it's)\b/i.test(clean)) score += 5;
  if (clean.split(/\s+/).length >= 40) score += 10;
  else notes.push("Write at least forty words so the paragraph can be checked.");
  return { score: Math.min(100, score), notes };
}

export function scoreEmail(text, rubric = []) {
  const clean = (text || "").trim();
  const lower = clean.toLowerCase();
  const notes = [];
  let score = 0;
  if (/\b(dear|hello|hi)\b/i.test(clean)) {
    score += 20;
    notes.push("A greeting is present.");
  } else notes.push("Open with a greeting such as Dear or Hello.");
  if (clean.split(/\s+/).filter(Boolean).length >= 35) {
    score += 20;
    notes.push("The note is long enough to state the ask.");
  } else notes.push("Add the reason and the ask in full sentences.");
  if (/\b(regards|thank you|thanks|sincerely)\b/i.test(clean)) {
    score += 20;
    notes.push("A close is present.");
  } else notes.push("Close with Thank you or Regards.");
  const hits = rubric.filter((word) => lower.includes(word.toLowerCase()));
  score += Math.min(30, hits.length * 10);
  if (rubric.length && hits.length === rubric.length) notes.push("The note named the request, the date or case, and the next step.");
  else if (hits.length) notes.push("The note named part of the request. Add the date or case and the next step.");
  else notes.push("Name the request, the date or case, and the next step.");
  if (/[.!?]/.test(clean)) score += 10;
  return { score: Math.min(100, score), notes, hits };
}

export function scoreChecklist(picked, checks) {
  const total = checks.length || 1;
  const count = picked.filter(Boolean).length;
  const score = Math.round((count / total) * 100);
  return {
    score,
    notes: [`Confirmed ${count} of ${total} etiquette points.`],
  };
}

export function scoreGd(text, item) {
  const spoken = scoreSpokenAnswer(text, item);
  const lower = (text || "").toLowerCase();
  const notes = [...spoken.notes];
  let score = spoken.score;
  if (/\b(agree|add|also|however|because)\b/i.test(lower)) {
    score = Math.min(100, score + 10);
    notes.push("The turn responds to the discussion.");
  } else {
    notes.push("Acknowledge a point already made, then add yours.");
  }
  return { score, notes };
}

function fillerCount(text) {
  const lower = (text || "").toLowerCase();
  return FILLERS.reduce((n, word) => n + ((lower.match(new RegExp(`\\b${word}\\b`, "g")) || []).length), 0);
}

function keywordHits(text, words = []) {
  const lower = (text || "").toLowerCase();
  return words.filter((word) => lower.includes(word.toLowerCase()));
}

function scoreClarity(text, item) {
  const spoken = scoreSpokenAnswer(text, item);
  const notes = [];
  let score = spoken.score;
  const hits = keywordHits(text, item.keywords || []);
  if (hits.length >= 2) notes.push("A listener can follow the point.");
  else notes.push("Name the point, one example, and the result.");
  if (fillerCount(text) > 3) score = Math.max(0, score - 5);
  return { score: Math.min(100, score), notes: [...spoken.notes, ...notes] };
}

function scoreFluency(text) {
  const clean = (text || "").trim();
  const words = clean.split(/\s+/).filter(Boolean);
  const fillers = fillerCount(clean);
  const notes = [];
  let score = 30;
  if (words.length >= 50) score += 30;
  else if (words.length >= 25) score += 20;
  else if (words.length >= 12) score += 10;
  else notes.push("Speak a full answer so pace can be judged.");
  if (fillers <= 1) {
    score += 25;
    notes.push("Pace stayed steady.");
  } else if (fillers <= 3) {
    score += 12;
    notes.push("A few filler words appeared.");
  } else {
    notes.push("Pause instead of filling the gap with um or like.");
  }
  if (/\b(i|we)\b/i.test(clean)) score += 15;
  return { score: Math.min(100, score), notes };
}

function scorePresentation(text, item) {
  const spoken = item.kind === "speak" || item.kind === "gd" ? scoreSpokenAnswer(text, item) : scoreWrittenAnswer(text, item.keywords || item.rubric || []);
  const hits = keywordHits(text, item.keywords || ["problem", "example", "result"]);
  const notes = [...spoken.notes];
  let score = spoken.score;
  if (hits.length >= 2) {
    score = Math.min(100, score + 8);
    notes.push("The talk has a clear open, example, or close.");
  } else {
    notes.push("Open with the problem, give one example, and close with the result.");
  }
  return { score, notes };
}

function scoreReadiness(text, item) {
  const spoken = item.kind === "speak" ? scoreSpokenAnswer(text, item) : scoreWrittenAnswer(text, item.keywords || item.rubric || []);
  const notes = [...spoken.notes];
  let score = spoken.score;
  if (/\b(thank|question|learn|role)\b/i.test(text || "")) score = Math.min(100, score + 6);
  return { score, notes };
}

function scoreTeamwork(text, item) {
  const base = item.kind === "gd" ? scoreGd(text, item) : item.kind === "speak" ? scoreSpokenAnswer(text, item) : scoreWrittenAnswer(text, item.keywords || item.rubric || []);
  const notes = [...base.notes];
  let score = base.score;
  if (/\b(team|listen|together|priority|agree)\b/i.test(text || "")) {
    score = Math.min(100, score + 8);
    notes.push("The answer stays with the group.");
  } else {
    notes.push("Name what the group did, not only your own part.");
  }
  return { score, notes };
}

function scoreEtiquette(text, item) {
  if (item.kind === "checklist") {
    return scoreChecklist(Array.isArray(text) ? text : [], item.checks || []);
  }
  if (item.kind === "mcq" || item.kind === "review") {
    const ok = text === item.answer;
    return { score: ok ? 100 : 0, notes: [ok ? "That matches the explanation." : item.explanation] };
  }
  const spoken = scoreSpokenAnswer(text, item);
  const notes = [...spoken.notes];
  let score = spoken.score;
  if (/\b(good morning|good afternoon|hello|hi|thank)\b/i.test(text || "")) {
    score = Math.min(100, score + 10);
    notes.push("The greeting or close is present.");
  } else {
    notes.push("Greet the panel, then stop when the answer is done.");
  }
  return { score, notes };
}

function scoreGrammarTask(text, item, answer) {
  if (item.kind === "mcq" || item.kind === "review") {
    const ok = answer === item.answer;
    return { score: ok ? 100 : 0, notes: [ok ? "That matches the explanation." : item.explanation] };
  }
  if (item.kind === "email" || item.kind === "case") {
    const email = scoreEmail(text, item.rubric || []);
    const grammar = scoreGrammar(text);
    return {
      score: Math.round((email.score + grammar.score) / 2),
      notes: [...email.notes, ...grammar.notes],
    };
  }
  const written = scoreWrittenAnswer(text, item.rubric || []);
  if (!item.grammar) return written;
  const grammar = scoreGrammar(text);
  return {
    score: Math.round((written.score + grammar.score) / 2),
    notes: [...written.notes, ...grammar.notes],
  };
}

function scoreEmailTask(text, item) {
  return scoreEmail(text, item.rubric || []);
}

function scoreForMetric(metricId, item, answer) {
  const text = typeof answer === "string" ? answer : "";
  if (metricId === "communication-clarity") return scoreClarity(text, item);
  if (metricId === "fluency-confidence") return scoreFluency(text);
  if (metricId === "presentation-skills") return scorePresentation(text, item);
  if (metricId === "interview-readiness") return scoreReadiness(text, item);
  if (metricId === "teamwork-leadership") return scoreTeamwork(text, item);
  if (metricId === "body-language") return scoreEtiquette(item.kind === "checklist" ? answer : text, item);
  if (metricId === "grammar-vocabulary") return scoreGrammarTask(text, item, answer);
  if (metricId === "email-writing") return scoreEmailTask(text, item);
  return scoreItem(item, answer);
}

export function scoreItem(item, answer) {
  if (item.kind === "mcq" || item.kind === "review") {
    const ok = answer === item.answer;
    return {
      score: ok ? 100 : 0,
      ok,
      notes: [ok ? "That matches the explanation." : item.explanation],
      answerText: answer == null ? "No answer" : item.options[answer],
    };
  }
  if (item.kind === "checklist") {
    const picked = Array.isArray(answer) ? answer : [];
    const result = scoreChecklist(picked, item.checks || []);
    return {
      score: result.score,
      ok: result.score >= 60,
      notes: result.notes,
      answerText: (item.checks || []).filter((_, i) => picked[i]).join("; ") || "None confirmed",
    };
  }
  if (item.kind === "email" || item.kind === "case") {
    const result = scoreEmail(answer || "", item.rubric || []);
    return {
      score: result.score,
      ok: result.score >= 60,
      notes: result.notes,
      answerText: answer || "",
    };
  }
  if (item.kind === "gd") {
    const result = scoreGd(answer || "", item);
    return {
      score: result.score,
      ok: result.score >= 60,
      notes: result.notes,
      answerText: answer || "",
    };
  }
  if (item.kind === "speak") {
    const result = scoreSpokenAnswer(answer || "", item);
    return {
      score: result.score,
      ok: result.score >= 60,
      notes: result.notes,
      answerText: answer || "",
      fillerCount: fillerCount(answer),
    };
  }
  const written = scoreWrittenAnswer(answer || "", item.rubric || []);
  let score = written.score;
  const notes = [...written.notes];
  if (item.grammar) {
    const grammar = scoreGrammar(answer || "");
    score = Math.round((written.score + grammar.score) / 2);
    notes.push(...grammar.notes);
  }
  return {
    score,
    ok: score >= 60,
    notes,
    answerText: answer || "",
  };
}

export function metricNames(sitting, item) {
  const ids = item.metrics || [];
  return (sitting.metrics || []).filter((row) => ids.includes(row.id)).map((row) => row.parameter);
}

export function scoreSitting(sitting, answers) {
  const detail = sitting.items.map((item) => {
    const result = scoreItem(item, answers[item.id]);
    const metricScores = {};
    for (const metricId of item.metrics || []) {
      metricScores[metricId] = scoreForMetric(metricId, item, answers[item.id]).score;
    }
    return {
      id: item.id,
      prompt: item.prompt,
      answer: result.answerText,
      ok: result.ok,
      score: result.score,
      explanation: result.notes.join(" "),
      category: metricNames(sitting, item).join(", "),
      metricScores,
    };
  });

  const metrics = (sitting.metrics || []).map((metric) => {
    const rows = detail.filter((row) => row.metricScores[metric.id] != null);
    const score = rows.length ? Math.round(rows.reduce((n, row) => n + row.metricScores[metric.id], 0) / rows.length) : 0;
    return {
      id: metric.id,
      parameter: metric.parameter,
      scale: metric.scale,
      score,
      band: bandFor(score, metric.scale),
      ok: score >= 60,
    };
  });

  const score = metrics.length ? Math.round(metrics.reduce((n, row) => n + row.score, 0) / metrics.length) : 0;
  return { score, metrics, detail };
}
