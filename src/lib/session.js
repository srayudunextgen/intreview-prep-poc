const KEY = "cip-session";

export function readSession() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "null");
  } catch {
    return null;
  }
}

export function writeSession(session) {
  sessionStorage.setItem(KEY, JSON.stringify(session));
}

export function clearSession() {
  sessionStorage.removeItem(KEY);
}

const BOOKMARKS = "cip-bookmarks";

export function readBookmarks() {
  try {
    return JSON.parse(localStorage.getItem(BOOKMARKS) || "null") || ["q-tech-3", "q-code-1"];
  } catch {
    return ["q-tech-3", "q-code-1"];
  }
}

export function writeBookmarks(ids) {
  localStorage.setItem(BOOKMARKS, JSON.stringify(ids));
}
