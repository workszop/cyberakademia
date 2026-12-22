// ============================================================
// CyberAkademia - worksheet.js
// Worksheet entries (6.1) kept in this browser's localStorage.
// Separate key from reading progress, so either can be cleared alone.
// ============================================================

const KEY = 'cyberakademia_worksheet_v1';

function storage() {
  try { return window.localStorage; } catch { return null; }
}

/** Saved entries as { fieldId: text }; {} when nothing usable is stored. */
export function loadEntries() {
  try {
    const data = JSON.parse(storage()?.getItem(KEY) || '{}');
    if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
    return Object.fromEntries(Object.entries(data).filter(([, v]) => typeof v === 'string' && v));
  } catch {
    return {};
  }
}

/**
 * Saves one field on top of what is stored now, so a second tab keeps its own edits.
 * Returns false when the browser refuses to store it.
 */
export function saveEntry(id, text) {
  const ls = storage();
  if (!ls) return false;
  const entries = loadEntries();
  if (text) entries[id] = text;
  else delete entries[id];
  try {
    ls.setItem(KEY, JSON.stringify(entries));
    return true;
  } catch {
    return false;
  }
}

/** Removes all entries. Returns false when the browser refuses. */
export function clearEntries() {
  try {
    const ls = storage();
    if (!ls) return false;
    ls.removeItem(KEY);
    return true;
  } catch {
    return false;
  }
}
