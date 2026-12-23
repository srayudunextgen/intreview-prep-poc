const KEY = "preppilot-session";
const LEGACY_KEY = "cip-session";

export function readSession() {
  try {
    const raw = sessionStorage.getItem(KEY) || sessionStorage.getItem(LEGACY_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (!sessionStorage.getItem(KEY)) sessionStorage.setItem(KEY, raw);
    return session;
  } catch {
    return null;
  }
}

export function writeSession(session) {
  sessionStorage.setItem(KEY, JSON.stringify(session));
}

export function clearSession() {
  sessionStorage.removeItem(KEY);
  sessionStorage.removeItem(LEGACY_KEY);
}

const BOOKMARKS = "preppilot-bookmarks";
const LEGACY_BOOKMARKS = "cip-bookmarks";

export function readBookmarks() {
  try {
    const raw = localStorage.getItem(BOOKMARKS) || localStorage.getItem(LEGACY_BOOKMARKS);
    const ids = JSON.parse(raw || "null") || [];
    if (!localStorage.getItem(BOOKMARKS) && raw) localStorage.setItem(BOOKMARKS, JSON.stringify(ids));
    return ids;
  } catch {
    return [];
  }
}

export function writeBookmarks(ids) {
  localStorage.setItem(BOOKMARKS, JSON.stringify(ids));
}
