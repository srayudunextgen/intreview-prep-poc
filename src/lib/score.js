const FILLERS = ["um", "uh", "like", "basically", "actually", "you know"];

export function scoreWrittenAnswer(text, rubric = []) {
  const clean = (text || "").trim();
  const words = clean.split(/\s+/).filter(Boolean);
  const lower = clean.toLowerCase();
  const hits = rubric.filter((word) => lower.includes(word.toLowerCase()));
  let score = 0;
  if (words.length >= 40) score += 35;
  else if (words.length >= 20) score += 22;
  else if (words.length >= 8) score += 10;
  if (hits.length) score += Math.min(40, hits.length * 12);
  if (/[.!?]/.test(clean) && words.length >= 12) score += 15;
  if (/\b(first|then|finally|because|so)\b/i.test(clean)) score += 10;
  return {
    score: Math.min(100, score),
    words: words.length,
    hits,
    notes: writtenNotes(words.length, hits, rubric),
  };
}

function writtenNotes(count, hits, rubric) {
  const notes = [];
  if (count < 20) notes.push("Add a specific example so the answer can be followed.");
  else notes.push("The answer is long enough to follow.");
  if (rubric.length && hits.length === 0) notes.push("Name the situation, the action, and what changed.");
  else if (rubric.length && hits.length === rubric.length) notes.push("The answer included the points this task asked for.");
  else if (hits.length) notes.push("The answer included some of the points this task asked for. Add the missing detail.");
  return notes;
}

export function scoreSpokenAnswer(text, prompt) {
  const clean = (text || "").trim();
  const words = clean.split(/\s+/).filter(Boolean);
  const lower = clean.toLowerCase();
  const fillerCount = FILLERS.reduce((n, word) => n + (lower.match(new RegExp(`\\b${word}\\b`, "g")) || []).length, 0);
  const keywords = (prompt.keywords || []).filter((word) => lower.includes(word.toLowerCase()));
  let score = 20;
  if (words.length >= 50) score += 30;
  else if (words.length >= 25) score += 20;
  else if (words.length >= 12) score += 10;
  score += Math.min(30, keywords.length * 10);
  if (/\b(i|we)\b/i.test(clean) && /\b(built|led|fixed|learned|owned)\b/i.test(clean)) score += 10;
  score -= Math.min(15, fillerCount * 3);
  if (/[.!?]/.test(clean)) score += 10;
  return {
    score: Math.max(0, Math.min(100, score)),
    words: words.length,
    fillerCount,
    keywords,
    notes: spokenNotes(words.length, keywords, prompt.keywords || [], fillerCount),
  };
}

function spokenNotes(count, keywords, expected, fillerCount) {
  const notes = [];
  if (count < 25) notes.push("Give one concrete example and the result.");
  else notes.push("The answer has enough detail to follow.");
  if (expected.length && keywords.length === expected.length) {
    notes.push("The answer covered the points this question asked for.");
  } else if (keywords.length) {
    notes.push("The answer covered some of the points this question asked for. Add the missing detail.");
  } else {
    notes.push("Name the project, your part, and the result.");
  }
  if (fillerCount > 2) notes.push("Pause instead of filling the gap with um or like.");
  else notes.push("Pace stayed steady.");
  return notes;
}

export function followUpFor(text, prompt) {
  if ((text || "").trim().split(/\s+/).length < 25) return "What would you do differently if you started that again?";
  return prompt.followUp || "What did you learn from that, and how would you use it in this role?";
}

export function scoreResume(resume) {
  const checks = [
    { id: "name", ok: resume.name.trim().length > 1, label: "Name is filled in" },
    { id: "summary", ok: resume.summary.trim().length > 40, label: "Summary is more than one short line" },
    { id: "education", ok: resume.education.trim().length > 3, label: "Education is listed" },
    { id: "skills", ok: resume.skills.split(",").filter((s) => s.trim()).length >= 3, label: "At least three skills are named" },
    { id: "project", ok: resume.project.trim().length > 20, label: "A project is described" },
    { id: "verb", ok: /\b(built|led|wrote|designed|owned|shipped)\b/i.test(resume.project), label: "The project line starts with a verb" },
  ];
  const passed = checks.filter((c) => c.ok).length;
  return {
    score: Math.round((passed / checks.length) * 100),
    checks,
  };
}

export function runCodingTests(source, fnName, tests) {
  const results = [];
  let fn;
  try {
    fn = new Function(`${source}\nreturn typeof ${fnName} === "function" ? ${fnName} : null;`)();
  } catch (error) {
    return {
      passed: 0,
      total: tests.length,
      results: tests.map((test) => ({ ...test, ok: false, error: error.message })),
      error: error.message,
    };
  }
  if (typeof fn !== "function") {
    return {
      passed: 0,
      total: tests.length,
      results: tests.map((test) => ({ ...test, ok: false, error: `Define a function named ${fnName}.` })),
      error: `Define a function named ${fnName}.`,
    };
  }
  for (const test of tests) {
    try {
      const actual = fn(...structuredClone(test.args));
      const ok = JSON.stringify(actual) === JSON.stringify(test.expected);
      results.push({ ...test, ok, actual });
    } catch (error) {
      results.push({ ...test, ok: false, error: error.message });
    }
  }
  return {
    passed: results.filter((r) => r.ok).length,
    total: tests.length,
    results,
  };
}
