import seedAnnouncements from "../data/announcements.json";
import seedModules from "../data/modules.json";
import seedQuestions from "../data/questions.json";
import seedStudents from "../data/students.json";

const KEY = "preppilot-college";
const LEGACY_KEY = "stillroom-college";
const EVENT = "preppilot-college";
const VERSION = 2;

const emptyResume = {
  name: "",
  summary: "",
  education: "",
  skills: "",
  project: "",
  role: "",
  interests: [],
};

function seed() {
  return {
    version: VERSION,
    questions: seedQuestions,
    modules: seedModules,
    announcements: seedAnnouncements,
    students: seedStudents,
    attempts: [],
    resume: emptyResume,
    resources: [],
    skillGap: null,
  };
}

function rewriteDemoEmails(students) {
  if (!Array.isArray(students)) return students;
  return students.map((row) => ({
    ...row,
    email: typeof row.email === "string" ? row.email.replace("@demo.stillroom", "@demo.preppilot") : row.email,
  }));
}

function rewriteNoteText(text) {
  if (typeof text !== "string") return text;
  return text
    .replace(/\s*Used: [^.]*\./g, " The answer covered the points this question asked for.")
    .replace(/\s*Covered: [^.]*\./g, " The answer included the points this task asked for.")
    .replace(/\s+/g, " ")
    .trim();
}

function rewriteSitCopy(text) {
  if (typeof text !== "string") return text;
  return text
    .replace(/Interview sitting/g, "Interview session")
    .replace(/Writing sitting/g, "Writing session")
    .replace(/interview sitting/g, "interview session")
    .replace(/writing sitting/g, "writing session")
    .replace(/\bSittings\b/g, "Sessions")
    .replace(/\bsittings\b/g, "sessions")
    .replace(/\bSitting\b/g, "Session")
    .replace(/\bsitting\b/g, "session")
    .replace(/\bsit still\b/gi, "stay still")
    .replace(/\btake still\b/gi, "stay still")
    .replace(/\bsit idle\b/gi, "stay idle")
    .replace(/\bSit facing\b/g, "Face")
    .replace(/\bsit facing\b/g, "face")
    .replace(/\bSit the\b/g, "Take the")
    .replace(/\bsit the\b/g, "take the")
    .replace(/\bSit a\b/g, "Take a")
    .replace(/\bsit a\b/g, "take a")
    .replace(/\bSit five\b/g, "Answer five")
    .replace(/\bsit five\b/g, "answer five")
    .replace(/\bSit aptitude\b/g, "Take aptitude")
    .replace(/\bsit aptitude\b/g, "take aptitude")
    .replace(/\bSit verbal\b/g, "Take verbal")
    .replace(/\bsit verbal\b/g, "take verbal");
}

function rewriteAttempts(attempts) {
  if (!Array.isArray(attempts)) return [];
  return attempts.map((attempt) => ({
    ...attempt,
    title: rewriteSitCopy(attempt.title),
    detail: Array.isArray(attempt.detail)
      ? attempt.detail.map((row) => {
          if (!row || typeof row !== "object") return row;
          return {
            ...row,
            prompt: rewriteSitCopy(row.prompt),
            answer: rewriteSitCopy(row.answer),
            explanation: rewriteNoteText(row.explanation),
            notes: Array.isArray(row.notes) ? row.notes.map(rewriteNoteText) : rewriteNoteText(row.notes),
          };
        })
      : attempt.detail,
  }));
}

function rewriteSkillGap(skillGap) {
  if (!skillGap || typeof skillGap !== "object") return skillGap;
  return {
    ...skillGap,
    dailyPath: Array.isArray(skillGap.dailyPath)
      ? skillGap.dailyPath.map((row) => ({ ...row, task: rewriteSitCopy(row.task) }))
      : skillGap.dailyPath,
  };
}

function normalize(parsed) {
  return {
    ...seed(),
    ...parsed,
    questions: parsed.questions?.length ? parsed.questions : seedQuestions,
    modules: (parsed.modules ?? seedModules).map((row) => ({ ...row, title: rewriteSitCopy(row.title) })),
    announcements: (parsed.announcements ?? seedAnnouncements).map((row) => ({
      ...row,
      title: rewriteSitCopy(row.title),
      body: rewriteSitCopy(row.body),
    })),
    students: rewriteDemoEmails(parsed.students ?? seedStudents),
    attempts: rewriteAttempts(parsed.attempts ?? []),
    resume: {
      ...emptyResume,
      ...(parsed.resume || {}),
      summary: rewriteSitCopy((parsed.resume || {}).summary || ""),
      interests: Array.isArray(parsed.resume?.interests) ? parsed.resume.interests : [],
    },
    skillGap: rewriteSkillGap(parsed.skillGap ?? null),
    resources: parsed.resources ?? [],
  };
}

export function readCollege() {
  try {
    let raw = localStorage.getItem(KEY);
    if (!raw) raw = localStorage.getItem(LEGACY_KEY);
    if (!raw) {
      const data = seed();
      localStorage.setItem(KEY, JSON.stringify(data));
      return data;
    }
    const parsed = JSON.parse(raw);
    if (parsed.version !== VERSION) {
      const data = seed();
      localStorage.setItem(KEY, JSON.stringify(data));
      return data;
    }
    const data = normalize(parsed);
    localStorage.setItem(KEY, JSON.stringify(data));
    return data;
  } catch {
    return seed();
  }
}

export function writeCollege(next) {
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(EVENT));
  return next;
}

export function updateCollege(updater) {
  return writeCollege(updater(readCollege()));
}

export function recordAttempt(attempt) {
  const row = {
    id: `att-${Date.now()}`,
    at: new Date().toISOString(),
    ...attempt,
  };
  updateCollege((college) => ({
    ...college,
    attempts: [row, ...college.attempts].slice(0, 80),
  }));
  return row;
}

export function questionsByType(type) {
  return readCollege().questions.filter((q) => q.type === type);
}
