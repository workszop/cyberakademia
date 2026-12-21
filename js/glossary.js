// ============================================================
// CyberAkademia - glossary.js
// Accessible glossary definitions + text enrichment
// ============================================================

import { GLOSSARY } from './content/glossary.js';

/**
 * Initialise global glossary tooltip behavior.
 * Attaches listeners to the document (delegation) so they work
 * for dynamically-rendered content too.
 */
export function initGlossary() {
  const tip = document.getElementById('tooltip');
  if (!tip) return;

  let activeTarget = null;
  let pinned = false;
  let hideTimer;
  tip.hidden = true;

  function showTip(target) {
    if (!target || target.closest('[inert]')) return;
    const term = target.dataset.term;
    const entry = GLOSSARY[term];
    if (!entry) return;
    clearTimeout(hideTimer);
    if (activeTarget !== target) {
      hideTip();
      pinned = false;
    }
    activeTarget = target;
    const title = document.createElement('strong');
    title.textContent = term;
    tip.replaceChildren(title, document.createTextNode(`: ${entry.short}`));
    tip.hidden = false;
    tip.setAttribute('aria-hidden', 'false');
    tip.classList.add('visible');
    target.setAttribute('aria-describedby', tip.id);
    positionTip();
  }

  function hideTip() {
    clearTimeout(hideTimer);
    activeTarget?.removeAttribute('aria-describedby');
    tip.classList.remove('visible');
    tip.setAttribute('aria-hidden', 'true');
    tip.hidden = true;
    activeTarget = null;
    pinned = false;
  }

  function positionTip() {
    if (!activeTarget) return;
    const viewport = window.visualViewport;
    const minX = (viewport?.offsetLeft || 0) + 8;
    const minY = (viewport?.offsetTop || 0) + 8;
    const maxX = minX + (viewport?.width || innerWidth) - 16;
    const maxY = minY + (viewport?.height || innerHeight) - 16;
    tip.style.maxWidth = `${Math.min(320, maxX - minX)}px`;
    tip.style.maxHeight = `${maxY - minY}px`;
    const anchor = activeTarget.getBoundingClientRect();
    const box = tip.getBoundingClientRect();
    const top = anchor.bottom + 8 + box.height <= maxY ? anchor.bottom + 8 : anchor.top - box.height - 8;
    tip.style.left = `${Math.max(minX, Math.min(anchor.left, maxX - box.width))}px`;
    tip.style.top = `${Math.max(minY, Math.min(top, maxY - box.height))}px`;
  }

  function deferHide() {
    if (pinned || activeTarget === document.activeElement) return;
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hideTip, 180);
  }

  document.addEventListener('mouseover', e => {
    const target = e.target.closest('[data-term]');
    if (target) showTip(target);
    else if (tip.contains(e.target)) clearTimeout(hideTimer);
  });
  document.addEventListener('mouseout', e => {
    if (activeTarget?.contains(e.relatedTarget) || (e.relatedTarget && tip.contains(e.relatedTarget))) return;
    if (activeTarget?.contains(e.target) || tip.contains(e.target)) deferHide();
  });
  document.addEventListener('focusin', e => {
    const target = e.target.closest('[data-term]');
    if (target) showTip(target);
    else hideTip();
  });
  document.addEventListener('focusout', e => {
    if (e.target === activeTarget && !tip.contains(e.relatedTarget)) hideTip();
  });
  function toggleTip(target) {
    if (target === activeTarget && pinned) hideTip();
    else { showTip(target); pinned = true; }
  }
  document.addEventListener('click', e => {
    const target = e.target.closest('[data-term]');
    if (target) toggleTip(target);
    else if (!tip.contains(e.target)) hideTip();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && activeTarget) {
      hideTip();
      e.preventDefault();
      e.stopImmediatePropagation();
    } else if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-term]')) {
      e.preventDefault();
      toggleTip(e.target);
    }
  });
  window.addEventListener('hashchange', hideTip);
  window.addEventListener('resize', hideTip);
  // A focused term keeps its definition while scrolling (focus itself scrolls a term
  // below the fold into view); a hovered one closes
  document.addEventListener('scroll', e => {
    if (tip.contains(e.target)) return;
    const anchor = activeTarget === document.activeElement ? activeTarget.getBoundingClientRect() : null;
    if (anchor && anchor.bottom > 0 && anchor.top < innerHeight) positionTip();
    else hideTip();
  }, { passive: true, capture: true });
  window.visualViewport?.addEventListener('resize', hideTip);
}

// Combined word-boundary regex for all glossary terms (longest-first so
// multi-word/keys win over substrings). Lookarounds avoid matching inside
// larger words (e.g. won't match "SOC" inside "SOComething").
const TERM_PATTERN = (() => {
  const escaped = Object.keys(GLOSSARY)
    .sort((a, b) => b.length - a.length)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return new RegExp(`(?<![\\p{L}\\p{N}_])(${escaped.join('|')})(?![\\p{L}\\p{N}_])`, 'gu');
})();

// ─── Meaning in parentheses at the first occurrence ───────

// Terms already explained on the current page
let explained = new Set();

/**
 * Forgets the terms whose meaning was shown inside `root`, before a block
 * (timeline, temple) replaces that part, so the new content explains them again.
 */
export function forgetExplained(root) {
  root.querySelectorAll('[data-term-meaning]').forEach(n => explained.delete(n.dataset.termMeaning));
}

// Spots too tight for an inserted explanation (labels, tags, table headers)
const NO_ROOM = 'th, dt, label, .chip, .node, .mono, .eyebrow, .cell-tag, .cell-sub, .times, .tl-label, .tl-detail-date, .stat, .ls-cat, .pillar, .split-sub, .step-meta, .prop-sub';

// The explanation fits only before a space or punctuation, not in 'NIS2/KSC' or 'SIEM-a'
const ROOM_AFTER = /^($|[\s.,;:!?])/;
// Part of a longer name: 'NIST CSF', 'ISO 27001', 'DORA Art. 10'
const NAME_CONTINUES = /^\s+[\dA-ZĄĆĘŁŃÓŚŹŻ]/;

const count = (text, ch) => text.split(ch).length - 1;

/** Text of the siblings before `node` within its parent. */
function textBefore(node) {
  let text = '';
  for (let n = node.previousSibling; n; n = n.previousSibling) text = n.textContent + text;
  return text;
}

/** Adds ' (meaning)' after the term unless the text around it already explains it or has no room. */
function explain(span) {
  const term = span.dataset.term;
  const entry = GLOSSARY[term];
  const meaning = entry?.meaning;
  if (!meaning || explained.has(term)) return;
  // Reference terms stay compact in the reading flow. Their tooltip and the
  // glossary page still provide the definition without another parenthesis.
  if (entry.tier === 'reference') { explained.add(term); return; }
  // A term used as a definition-list label is being defined right there
  if (span.closest('dt')) { explained.add(term); return; }
  if (span.closest(NO_ROOM)) return;
  const before = textBefore(span);
  const after = span.nextSibling?.nodeType === Node.TEXT_NODE ? span.nextSibling.nodeValue : '';
  // The meaning is already spelled out here: 'System Zarządzania … (ISMS)', 'NGFW – zapora …'
  if (span.parentElement.textContent.replace(/\u00A0/g, ' ').toLowerCase().includes(meaning.toLowerCase())) {
    explained.add(term);
    return;
  }
  // A bracket already follows ('CSIRT (NASK, …)', 'DPO (IOD)'): wait for a later occurrence
  if (/^\s*\(/.test(after)) return;
  const insideBrackets = count(before, '(') > count(before, ')');
  const insideQuote = count(before, '„') > count(before, '”');
  const inGroup = /[/-]$/.test(before) || !ROOM_AFTER.test(after) || NAME_CONTINUES.test(after)
    || (/^\s*$/.test(after) && span.nextSibling?.nextSibling?.classList?.contains('term'));
  if (insideBrackets || insideQuote || inGroup) return;
  const note = document.createElement('span');
  note.className = 'term-meaning no-terms';
  note.dataset.termMeaning = term;
  note.textContent = ` (${meaning})`;
  span.after(note);
  explained.add(term);
}

/** Explains each term once per page: visible text first, then collapsed details. */
function explainFirstOccurrences(root) {
  const spans = [...root.querySelectorAll('.term')];
  const visible = spans.filter(s => s.getClientRects().length);
  const collapsed = spans.filter(s => !s.getClientRects().length);
  [...visible, ...collapsed].forEach(explain);
}

/**
 * Walks the DOM under `root` and wraps every glossary term found in a text
 * node with a keyboard-accessible definition trigger, then adds the meaning in
 * parentheses at the first occurrence of each term on the page.
 * Skips text already inside .term, headings, scripts, styles, SVG.
 *
 * The router calls it with { newPage: true } after each route mounts; blocks
 * that rebuild part of the page (timeline, temple) call it on that part.
 *
 * @param {HTMLElement} root
 * @param {{ newPage?: boolean }} [options]
 */
export function enrichGlossaryDom(root, { newPage = false } = {}) {
  if (!root) return;
  if (newPage) explained = new Set();

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const p = node.parentElement;
      if (!p) return NodeFilter.FILTER_REJECT;
      // Don't enrich inside already-wrapped terms, code, headings, or non-text containers
      if (p.closest('.term, code, pre, script, style, svg, h1, h2, h3, h4, h5, h6, .no-terms, .eyebrow, .chip, a, button, summary, input, textarea, select, [contenteditable], [role="button"], [role="link"]')) {
        return NodeFilter.FILTER_REJECT;
      }
      TERM_PATTERN.lastIndex = 0;
      return TERM_PATTERN.test(node.nodeValue)
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT;
    },
  });

  // Collect first (mutating during walk invalidates the walker)
  const targets = [];
  let node;
  while ((node = walker.nextNode())) targets.push(node);

  targets.forEach((textNode) => {
    const text = textNode.nodeValue;
    const frag = document.createDocumentFragment();
    let last = 0;
    let m;
    TERM_PATTERN.lastIndex = 0;
    while ((m = TERM_PATTERN.exec(text))) {
      if (m.index > last) {
        frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      }
      const span = document.createElement('span');
      span.className = 'term';
      span.dataset.term = m[1];
      span.textContent = m[1];
      span.tabIndex = 0;
      span.setAttribute('role', 'button');
      span.setAttribute('aria-label', `Wyjaśnienie pojęcia: ${m[1]}`);
      frag.appendChild(span);
      last = m.index + m[1].length;
    }
    if (last < text.length) {
      frag.appendChild(document.createTextNode(text.slice(last)));
    }
    textNode.parentNode.replaceChild(frag, textNode);
  });

  // Blocks enrich their first detail before mounting; the page pass explains it
  if (root.isConnected) explainFirstOccurrences(root);
}

/**
 * Returns all glossary entries as a sorted array.
 * @returns {{ term: string, full: string, short: string, long?: string, tier?: string, group?: string, aliases?: string[] }[]}
 */
export function getAllTerms() {
  return Object.entries(GLOSSARY)
    .map(([term, entry]) => ({ term, ...entry }))
    .sort((a, b) => a.term.localeCompare(b.term));
}
