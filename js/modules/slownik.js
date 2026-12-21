// ============================================================
// CyberAkademia - modules/slownik.js
// Glossary: every acronym and term, A–Z with a live filter
// ============================================================

import { el } from '../dom.js';
import { icon } from '../icons.js';
import { getAllTerms } from '../glossary.js';
import { getModule } from '../course.js';
import { eyebrow } from '../sections.js';
import { pluralPl, TERM_FORMS } from '../text.js';

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');

// ─── Helpers ──────────────────────────────────────────────

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');
}

function letterOf(term) {
  return term.charAt(0).toUpperCase();
}

// ─── Render ───────────────────────────────────────────────

function termEntry(t) {
  const detail = [
    t.full ? el('p', { class: 'te-full' }, t.full) : null,
    t.long ? el('p', {}, t.long) : null,
  ].filter(Boolean);
  return el('article', {
    class: 'term-entry no-terms', id: `t-${t.term}`, 'data-term-entry': t.term,
    'data-term-tier': t.tier || 'reference', 'data-term-group': t.group || 'inne',
  },
    el('div', { class: 'te-head' },
      el('h3', { class: 'te-term mono' }, t.term),
    ),
    el('p', { class: 'te-short' }, t.short),
    detail.length ? el('details', { class: 'te-more' }, el('summary', {}, 'Szczegóły'), detail) : null,
  );
}

export function renderSlownik() {
  const mod = getModule('slownik');
  const terms = getAllTerms();
  const searchText = new Map(terms.map(t => [
    t.term,
    normalize(`${t.term} ${t.full || ''} ${t.short} ${t.long || ''} ${t.group || ''} ${(t.aliases || []).join(' ')}`),
  ]));
  const letters = [...new Set(terms.map(t => letterOf(t.term)))];
  const coreCount = terms.filter(t => t.tier === 'core').length;
  let showReference = false;

  const count = el('span', { class: 'gl-count', 'aria-live': 'polite' }, '');
  const empty = el('p', { class: 'gl-empty', hidden: true }, 'Nie znaleziono pojęcia. Spróbuj krótszej nazwy lub skrótu.');

  const groups = letters.map(letter => el('section', { class: 'gl-group', id: `l-${letter}`, 'data-letter': letter },
    el('div', { class: 'gl-letter mono', 'aria-hidden': 'true' }, letter),
    el('div', { class: 'gl-terms' }, terms.filter(t => letterOf(t.term) === letter).map(termEntry)),
  ));

  const input = el('input', {
    type: 'search',
    class: 'gl-input',
    placeholder: 'Filtruj: skrót, nazwa albo słowo z definicji',
    'aria-label': 'Filtruj pojęcia',
  });

  const referenceToggle = el('button', {
    type: 'button', class: 'btn btn-ghost gl-toggle', 'aria-pressed': 'false',
  }, `Pokaż pozostałe (${terms.length - coreCount})`);

  const letterBar = el('nav', { class: 'gl-letters', 'aria-label': 'Litery' },
    letters.map(letter => el('a', { href: `#/slownik`, 'data-jump': letter, 'aria-label': `Litera ${letter}` }, letter)));

  const tools = el('div', { class: 'gl-tools' },
    el('label', { class: 'gl-search' }, icon('search', 18), input),
    count,
    referenceToggle,
    letterBar,
  );

  function applyFilter() {
    const q = normalize(input.value.trim());
    referenceToggle.hidden = Boolean(q);
    let visible = 0;
    groups.forEach(g => {
      let inGroup = 0;
      g.querySelectorAll('[data-term-entry]').forEach(entry => {
        const matches = !q || searchText.get(entry.dataset.termEntry).includes(q);
        const inDefaultView = showReference || entry.dataset.termTier === 'core' || Boolean(q);
        const show = matches && inDefaultView;
        entry.hidden = !show;
        if (show) inGroup++;
      });
      g.hidden = inGroup === 0;
      visible += inGroup;
      // A letter whose group is filtered out has nowhere to jump to
      const jump = letterBar.querySelector(`[data-jump="${g.dataset.letter}"]`);
      jump.hidden = g.hidden;
    });
    count.textContent = q || showReference
      ? (visible === terms.length ? pluralPl(visible, TERM_FORMS) : `${visible} z ${terms.length} pojęć`)
      : `${visible} z ${terms.length} pojęć`;
    empty.hidden = visible > 0;
  }

  referenceToggle.addEventListener('click', () => {
    showReference = !showReference;
    referenceToggle.setAttribute('aria-pressed', String(showReference));
    referenceToggle.textContent = showReference
      ? 'Pokaż tylko najważniejsze'
      : `Pokaż pozostałe (${terms.length - coreCount})`;
    applyFilter();
  });

  input.addEventListener('input', applyFilter);
  letterBar.addEventListener('click', e => {
    const a = e.target.closest('[data-jump]');
    if (!a) return;
    e.preventDefault();
    const group = document.getElementById(`l-${a.dataset.jump}`);
    if (!group || group.hidden) return;
    // Clear the sticky topbar and filter bar, whatever their height after wrapping
    const topbar = document.getElementById('topbar')?.getBoundingClientRect().height || 0;
    group.style.scrollMarginTop = `${topbar + tools.getBoundingClientRect().height + 8}px`;
    group.scrollIntoView({ behavior: REDUCED_MOTION.matches ? 'instant' : 'smooth', block: 'start' });
  });

  const page = el('div', { class: 'module-page glossary-page' },
    el('header', { class: 'mod-head gl-head' },
      el('div', { class: 'mod-head-main' },
        eyebrow('Materiały', 'layer-text'),
        el('h1', {}, mod.fullTitle),
        el('p', { class: 'lead' }, mod.lead),
      ),
    ),
    tools,
    empty,
    el('div', { class: 'gl-list' }, groups),
  );
  applyFilter();
  return page;
}
