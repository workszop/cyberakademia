// ============================================================
// CyberAkademia - modules/home.js
// Start: the course as a map of three layers + "Następny krok"
// ============================================================

import { el } from '../dom.js';
import { icon } from '../icons.js';
import { getModule, COURSE_MODULES, LAYERS, readingTime } from '../course.js';
import { getModuleProgress, getCourseProgress, getNextSection, subscribe } from '../store.js';
import { eyebrow } from '../sections.js';

// ─── Helpers ──────────────────────────────────────────────

function progressLine(mod) {
  const p = getModuleProgress(mod.id);
  const label = p.read === 0 ? 'Do przejrzenia'
    : p.read === p.total ? 'Przejrzany'
    : `${p.read} z ${p.total} sekcji`;
  return el('div', { class: 'st-meta' },
    el('span', { class: 'mono' }, `Moduł ${mod.num} · ${readingTime(mod)}`),
    el('span', { class: 'mini', 'aria-hidden': 'true' }, el('i', { style: { '--p': String(p.pct) } })),
    el('span', { class: 'go' }, label, icon('arrow-right', 14)),
  );
}

// ─── Render: blocks ───────────────────────────────────────

function stratum(mod, { label } = {}) {
  const layer = LAYERS[mod.layer];
  return el('a', { class: 'stratum', href: mod.route, 'data-layer': mod.layer, 'data-module': mod.id },
    el('div', { class: 'st-label' },
      el('span', { class: 'eyebrow' }, label || layer.name),
      el('strong', {}, mod.title),
    ),
    el('div', { class: 'st-body' },
      el('p', {}, mod.desc),
    ),
    progressLine(mod),
  );
}

function progressStrip() {
  const c = getCourseProgress();
  return el('div', { class: 'progress-strip', 'data-course-progress': String(c.pct) },
    el('span', { class: 'ps-summary' }, `Przejrzane: ${c.read} z ${c.total} sekcji (${c.pct}%)`),
    el('div', { class: 'ps-bar', style: { '--cols': String(COURSE_MODULES.length) }, role: 'progressbar', 'aria-label': 'Postęp lektury kursu',
      'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(c.pct),
      'aria-valuetext': `${c.read} z ${c.total} sekcji` },
      COURSE_MODULES.map(m => el('span', { class: 'ps-seg', 'data-layer': m.layer, title: m.title },
        el('i', { style: { '--p': String(getModuleProgress(m.id).pct) } })))),
  );
}

function nextPanel() {
  const next = getNextSection();
  if (!next) {
    return el('div', { class: 'next-panel', 'data-next-section': 'done' },
      el('div', {}, el('h2', {}, 'Wszystkie sekcje przejrzane'),
        el('p', {}, 'Wróć do wybranego modułu na mapie lub sprawdź pojęcie w Słowniku.')),
      el('a', { class: 'btn', href: '#/slownik' }, 'Otwórz Słownik', icon('arrow-right', 16)),
    );
  }
  const { module: mod, section: sec } = next;
  const started = getCourseProgress().read > 0;
  return el('div', { class: 'next-panel', 'data-layer': mod.layer, 'data-next-section': `${mod.id}:${sec.id}` },
    el('div', {},
      eyebrow(started ? 'Kontynuuj lekturę' : 'Zacznij od podstaw'),
      el('h2', {}, `${mod.title}: ${sec.title}`),
      el('p', {}, `Moduł ${mod.num} z ${COURSE_MODULES.length} · ${readingTime(mod)}`)),
    el('a', { class: 'btn', href: `${mod.route}?s=${sec.id}` }, started ? 'Czytaj dalej' : 'Zacznij kurs', icon('arrow-right', 16)),
  );
}

// ─── Progress refresh ─────────────────────────────────────

/** Progress changed (e.g. in another tab): patch the Start page in place if it is shown. */
function refreshHome() {
  const root = document.querySelector('#app .start');
  if (!root) return;
  root.querySelector('.next-panel')?.replaceWith(nextPanel());
  root.querySelector('.progress-strip')?.replaceWith(progressStrip());
  root.querySelectorAll('.stratum[data-module]').forEach(a => {
    a.querySelector('.st-meta')?.replaceWith(progressLine(getModule(a.dataset.module)));
  });
}

subscribe(refreshHome);

// ─── Render: page ─────────────────────────────────────────

export function renderHome() {
  const fund = getModule('fundamenty');
  const integracja = getModule('integracja');
  const plan = getModule('plan');
  const slownik = getModule('slownik');
  const head = el('header', { class: 'start-head' },
    el('div', {},
      eyebrow('Kurs dla osób zarządzających firmą i zespołem'),
      el('h1', {}, 'CyberAkademia – ', el('em', {}, 'od regulacji do technologii')),
      el('p', { class: 'lead' },
        'Poznaj cyberbezpieczeństwo z trzech perspektyw: ',
        el('b', { class: 't-reg' }, 'regulacji'), ', ',
        el('b', { class: 't-org' }, 'organizacji'), ' i ',
        el('b', { class: 't-tech' }, 'technologii'),
        '. Zrozum obowiązki, zasady działania i narzędzia, które wspólnie budują bezpieczeństwo organizacji.')),
    nextPanel(),
    progressStrip(),
    el('div', { class: 'start-details' },
      el('p', {}, 'Nie potrzebujesz wiedzy technicznej. Dodatkowe wyjaśnienia możesz pominąć.'),
      el('p', {}, 'Sekcja liczy się jako przejrzana, gdy dotrzesz do jej końca.')));

  const map = el('section', { class: 'map', 'aria-labelledby': 'map-h' },
    el('div', { class: 'map-head' }, el('h2', { id: 'map-h' }, 'Mapa kursu')),
    el('div', { class: 'synth-row' },
      stratum(fund, { label: 'Na początek' }),
      stratum(getModule('regulacje'), { label: 'Warstwa 1' }),
      stratum(getModule('organizacja'), { label: 'Warstwa 2' }),
      stratum(getModule('technologia'), { label: 'Warstwa 3' }),
      stratum(integracja),
      stratum(plan)),
    el('a', { class: 'ref-tile', href: slownik.route, 'data-layer': 'ref' },
      icon('book-open', 20), el('span', {}, el('b', {}, 'Słownik'), slownik.desc), icon('arrow-right', 16)));

  const side = el('aside', { class: 'side' },
    el('div', { class: 'howto' },
      el('h3', {}, 'Zastosuj w swojej firmie'),
      el('p', {}, 'Wybierz działanie, osobę odpowiedzialną i termin. Arkusz zapisuje się w tej przeglądarce i możesz go wydrukować.')),
    el('a', { class: 'btn btn-ghost', href: '#/plan?s=worksheet' }, 'Przejdź do arkusza', icon('arrow-right', 16)),
    el('p', {}, 'Dotknij podkreślonego pojęcia lub najedź na nie kursorem, żeby zobaczyć wyjaśnienie.'));

  return el('div', { class: 'start' }, head, el('div', { class: 'start-body' }, map, side));
}
