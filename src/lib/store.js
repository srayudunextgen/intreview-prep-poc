import seedAnnouncements from "../data/announcements.json";
import seedModules from "../data/modules.json";
import seedQuestions from "../data/questions.json";
import seedStudents from "../data/students.json";

const KEY = "stillroom-college";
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

export function readCollege() {
  try {
    const raw = localStorage.getItem(KEY);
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
    return {
      ...seed(),
      ...parsed,
      questions: parsed.questions?.length ? parsed.questions : seedQuestions,
      modules: parsed.modules ?? seedModules,
      announcements: parsed.announcements ?? seedAnnouncements,
      students: parsed.students ?? seedStudents,
      attempts: parsed.attempts ?? [],
      resume: {
        ...emptyResume,
        ...(parsed.resume || {}),
        interests: Array.isArray(parsed.resume?.interests) ? parsed.resume.interests : [],
      },
      resources: parsed.resources ?? [],
    };
  } catch {
    return seed();
  }
}

export function writeCollege(next) {
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("stillroom-college"));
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
