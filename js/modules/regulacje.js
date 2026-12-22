// ============================================================
// CyberAkademia - modules/regulacje.js
// Module 2: NIS2/KSC, DORA, RODO, ISO/IEC 27001 (reading material)
// ============================================================

import { el } from '../dom.js';
import { getModule } from '../course.js';
import {
  moduleHeader, moduleFooter, section,
  split, flow, callout, bullets, eyebrow,
  compareTable, numberedList, timeline, temple, sourceLink, moreInfo,
} from '../sections.js';
import {
  REGULATIONS,
  TIMELINE_EVENTS,
  DORA_PILLARS,
  OBLIGATIONS_NIS2,
} from '../content/regulacje.js';
import { renderLawFinder } from '../demos/law-finder.js';
import { renderNotificationClock } from '../demos/notification-clock.js';

// ─── Constants ────────────────────────────────────────────

const MODULE_ID = 'regulacje';

const INTROS = {
  '2.1': 'Zacznij od sprawdzenia, czy szukać zasad w polskiej ustawie, czy w rozporządzeniu Unii Europejskiej.',
  '2.2': 'Najpierw sprawdź, czym zajmuje się firma i jakie dane przetwarza. Te przykłady nie zastępują oceny prawnej.',
  '2.3': 'Wybierz datę, żeby sprawdzić, kogo dotyczy termin.',
  '2.4': 'Jeśli ustawa obejmuje Twoją firmę jako podmiot kluczowy lub ważny, zacznij od czterech pytań.',
  '2.5': 'Jak bank może utrzymać usługi mimo awarii lub ataku? Wybierz jeden z pięciu obszarów.',
};

// Source (key in editorial.js SOURCES) for each comparison row and the key facts
const REG_SOURCES = {
  nis2: { since: 'ksc', incident: 'kscAct', fines: 'kscAct', facts: 'kscAct' },
  dora: { since: 'dora', incident: 'doraReporting', fines: 'doraFines', facts: 'dora' },
  rodo: { since: 'rodo', incident: 'rodo', fines: 'rodoAct', facts: 'rodoAct' },
  iso27001: { since: 'iso', incident: 'iso', fines: 'iso', facts: 'iso' },
};

// ─── Helpers ──────────────────────────────────────────────

const regName = id => REGULATIONS.find(r => r.id === id)?.name || '';

function regHead(reg) {
  return el('div', {},
    el('span', { class: 'cell-tag', 'data-reg': reg.id }, el('i'), reg.name),
    el('span', { class: 'cell-sub' }, reg.type),
  );
}

function sinceCell(c) {
  return [el('b', {}, c.since), c.sinceNote ? el('span', { class: 'muted-block' }, c.sinceNote) : null];
}

function incidentCell(c) {
  if (!c.incident) return el('span', { class: 'muted' }, 'nie dotyczy – to norma, nie przepis');
  return [
    c.incident,
    c.times.length ? el('div', { class: 'times' }, c.times.map(t => el('span', {}, t))) : null,
    c.incidentNote ? el('span', { class: 'muted-block' }, c.incidentNote) : null,
  ];
}

// ─── Sections ─────────────────────────────────────────────

function secDirective(s) {
  return section({ ...s, block: 'split' },
    split({
      variant: 'fork',
      root: 'Akt prawny UE',
      left: {
        eyebrow: 'Dyrektywa',
        title: 'NIS2',
        body: [
          el('p', {}, 'Dyrektywa wyznacza cele dla państw. W Polsce sprawdź ustawę o krajowym systemie cyberbezpieczeństwa (KSC).'),
          flow(['Dyrektywa NIS2', 'Ustawa o KSC', 'Organizacja']),
        ],
      },
      right: {
        eyebrow: 'Rozporządzenie',
        title: 'DORA i RODO',
        body: [
          el('p', {}, 'Rozporządzenie działa bezpośrednio w całej UE. RODO uzupełnia krajowa ustawa o ochronie danych osobowych.'),
          flow(['Rozporządzenie DORA / RODO', 'Organizacja']),
        ],
      },
    }),
    callout({
      tone: 'key',
      iconName: 'layers',
      title: 'Czy jedna organizacja może podlegać kilku regulacjom jednocześnie?',
      text: 'Tak. Bank może podlegać DORA i RODO, a szpital NIS2/KSC i RODO. Regulacje się uzupełniają. W razie nakładania się przepisów trzeba sprawdzić, który z nich ma pierwszeństwo.',
    }),
  );
}

function secCompare(s) {
  const row = (th, fn) => ({ th, cells: REGULATIONS.map(fn) });
  // ISO 27001 sets no reporting deadlines or fines: those cells state an absence, not a sourced fact
  const sourced = (r, field, content) => r.id === 'iso27001' && field !== 'since' ? content : [content, el('span', { class: 'cell-source' },
    sourceLink(REG_SOURCES[r.id][field]),
    r.id === 'dora' && field === 'fines' ? [' · ', sourceLink('dora', 'Dostawcy ICT: art. 35 DORA')] : null)];
  const summaries = {
    nis2: 'Wybrane sektory, np. energetyka i ochrona zdrowia. Sprawdź wielkość organizacji i wyjątki zapisane w ustawie.',
    dora: 'Usługi finansowe. Sprawdź, jak firma chroni ciągłość usług i jakie ma umowy z dostawcami technologii.',
    rodo: 'Dane osobowe. Sprawdź, czy naruszenie może zagrozić osobom, których dane dotyczą.',
    iso27001: 'Dobrowolna norma, nie przepis. Pomaga ustalić zasady ochrony informacji i sprawdzać, czy działają.',
  };
  const shortCards = REGULATIONS.map(r => ({
    title: r.name,
    summary: summaries[r.id],
    detail: [el('p', {}, r.description), bullets(r.keyFacts), sourceLink(REG_SOURCES[r.id].facts)],
  }));
  const referenceTable = compareTable({
      caption: 'Porównanie regulacji',
      minWidth: 760,
      mobileMode: 'columns',
      head: ['Cecha', ...REGULATIONS.map(regHead)],
      rows: [
        row('Zakres', r => r.scope),
        row('Czego dotyczy', r => r.topic),
        row('Forma prawna', r => r.legalForm),
        row('Od kiedy', r => sourced(r, 'since', sinceCell(r.compare))),
        row('Zgłaszanie incydentów', r => sourced(r, 'incident', incidentCell(r.compare))),
        row('Kary', r => sourced(r, 'fines', r.compare.fines || el('span', { class: 'muted' }, 'brak – norma dobrowolna'))),
      ],
    });
  return section({ ...s, block: 'numberedList', tone: 'tint' },
    renderLawFinder(),
    numberedList(shortCards),
    renderNotificationClock(),
    moreInfo('Porównaj zakres, terminy zgłoszeń, kary i źródła', referenceTable),
  );
}

function secTimeline(s) {
  return section({ ...s, block: 'timeline' },
    timeline(TIMELINE_EVENTS.map(ev => ({
      date: ev.date,
      label: ev.label,
      description: ev.description,
      tag: ev.tag || regName(ev.regulation),
      important: ev.important,
      source: ev.source,
    }))),
  );
}

function secObligations(s) {
  return section({ ...s, block: 'numberedList', tone: 'tint' },
    numberedList(OBLIGATIONS_NIS2.map(o => ({
      title: o.name,
      summary: o.description,
      detail: o.detail,
    }))),
  );
}

function secDoraPillars(s) {
  return section({ ...s, block: 'temple' },
    temple({
      roof: 'Jak zapewnić ciągłość usług finansowych?',
      roofSub: 'DORA · rozporządzenie UE 2022/2554',
      pillars: DORA_PILLARS.map(p => ({ title: p.name, text: p.description, detail: p.detail })),
      base: 'Stosowane od 17 stycznia 2025 roku',
    }),
  );
}

function secDpoCiso(s) {
  return section({ ...s, block: 'split', tone: 'wash' },
    split({
      variant: 'versus',
      left: {
        eyebrow: 'Bezpieczeństwo informacji',
        title: 'Osoba kierująca bezpieczeństwem (CISO)',
        body: el('ul', {},
          el('li', {}, 'Prowadzi program cyberbezpieczeństwa'),
          el('li', {}, 'Nadzoruje ludzi, procesy i narzędzia'),
          el('li', {}, 'Informuje zarząd o ryzyku'),
          el('li', {}, 'CISO nie jest funkcją wymaganą przez RODO'),
        ),
      },
      right: {
        eyebrow: 'Dane osobowe',
        title: 'Inspektor ochrony danych (IOD)',
        body: el('ul', {},
          el('li', {}, 'Doradza w sprawach ochrony danych osobowych'),
          el('li', {}, 'Kontaktuje się z Urzędem Ochrony Danych Osobowych'),
          el('li', {}, 'Działa niezależnie'),
          el('li', {}, 'Jest wymagany przez RODO w określonych przypadkach'),
        ),
      },
    }),
    callout({
      tone: 'warn',
      iconName: 'alert-triangle',
      title: 'Czy jedna osoba może pełnić obie funkcje?',
      text: 'Trzeba wykluczyć konflikt interesów. Przykład konfliktu: inspektor miałby niezależnie oceniać własne decyzje.',
    }),
  );
}

const BUILDERS = {
  '2.1': secDirective,
  '2.2': secCompare,
  '2.3': secTimeline,
  '2.4': secObligations,
  '2.5': secDoraPillars,
  '2.6': secDpoCiso,
};

// ─── Render ───────────────────────────────────────────────

export function renderRegulacje() {
  const mod = getModule(MODULE_ID);
  const sections = mod.sections.map(s => BUILDERS[s.id]({ id: s.id, title: s.title, intro: INTROS[s.id] }));
  return el('div', { class: 'module-page' }, moduleHeader(MODULE_ID), ...sections, moduleFooter(MODULE_ID));
}
