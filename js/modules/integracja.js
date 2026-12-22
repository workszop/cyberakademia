// ============================================================
// CyberAkademia - modules/integracja.js
// Module 5: how regulations, organisation and technology fit
// together (NIST CSF 2.0, layer map, ransomware case, pitfalls,
// maturity levels). Reading material only.
// ============================================================

import { el } from '../dom.js';
import { getModule } from '../course.js';
import {
  moduleHeader, moduleFooter, section,
  propertyColumns, compareTable, caseStudy, numberedList, process,
  bullets, callout, labelled, moreInfo,
} from '../sections.js';
import { NIST_FUNCTIONS } from '../content/regulacje.js';
import { CONNECTIONS, RANSOMWARE_CASE, ANTIPATTERNS, MATURITY_LEVELS } from '../content/spiecie.js';
import { INJECT_CARDS } from '../content/symulatory.js';

// ─── Constants ────────────────────────────────────────────

const MODULE_ID = 'integracja';

// Official NIST CSF 2.0 function identifiers.
const NIST_KEYS = { govern: 'GV', identify: 'ID', protect: 'PR', detect: 'DE', respond: 'RS', recover: 'RC' };

function nistSection(meta) {
  const shortNames = {
    govern: 'Zarządzaj',
    identify: 'Poznaj sytuację',
    protect: 'Chroń',
    detect: 'Wykrywaj',
    respond: 'Reaguj',
    recover: 'Odtwarzaj',
  };
  const questions = {
    govern: 'Kto decyduje, jakie ryzyko możemy przyjąć?',
    identify: 'Bez jakich danych, usług i dostawców nie możemy pracować?',
    protect: 'Jak ograniczamy dostęp do ważnych danych?',
    detect: 'Po czym poznamy, że coś jest nie tak?',
    respond: 'Kto ograniczy szkody i powiadomi właściwe osoby?',
    recover: 'Kiedy klienci znów skorzystają z usługi?',
  };
  const items = NIST_FUNCTIONS.map((f, i) => ({
    key: String(i + 1), title: shortNames[f.id], body: el('p', {}, questions[f.id]),
  }));
  return section({ ...meta, intro: 'Te sześć pytań pomaga sprawdzić, czy o czymś nie zapomnieliśmy. To sposób organizacji pracy, nie przepis prawa.', block: 'propertyColumns' },
    propertyColumns(items, { cols: 3 }),
    moreInfo('Jak nazywa te działania NIST CSF 2.0?', NIST_FUNCTIONS.map(f =>
      el('article', {}, el('h3', {}, `${NIST_KEYS[f.id]}: ${f.name}`),
        el('p', {}, f.description), bullets(f.examples), el('p', {}, f.detail)))),
  );
}

function connectionsSection(meta) {
  const questions = {
    c1: 'Kto zastąpi osobę na dyżurze?',
    c2: 'Kto oceni, czy trzeba zgłosić incydent?',
    c3: 'Kto sprawdzi dostęp dostawcy do danych?',
    c4: 'Kto przywróci usługi po awarii?',
    c5: 'Kto odbierze dostęp po odejściu pracownika?',
    c6: 'Kto dopilnuje poprawek po teście?',
  };
  return section({ ...meta, block: 'compareTable', tone: 'tint' },
    callout({ title: 'Jest druga w nocy. System wysyła alarm.',
      text: 'Osoba na dyżurze sprawdza, co się stało, i decyduje, kogo powiadomić. Kto odbierze alarm, jeśli ta osoba zachoruje?' }),
    compareTable({
      head: ['Pytanie do zespołu', 'Co trzeba ustalić'],
      rows: CONNECTIONS.map(c => ({
        th: questions[c.id], cells: [c.organizational],
        detailLabel: `Przykład: ${c.label}`,
        detail: [
          labelled('Cel: ', c.regulatory),
          labelled('Narzędzia: ', c.technology),
          labelled('Przykład: ', c.example),
          labelled('Częsty błąd: ', c.wrongApproach),
          el('p', {}, c.regulatoryDetail, ' ', el('a', { href: '#/regulacje?s=2.2' }, 'Sprawdź zakres przepisów')),
        ],
      })),
      caption: 'Kto odpowiada za zadanie i jak pomaga technologia', minWidth: 540,
    }),
  );
}

function caseSection(meta) {
  return section({
    ...meta,
    block: 'caseStudy',
    intro: 'Prześledź jeden atak od pierwszego alarmu do ostatniej poprawki. Na każdym etapie zobaczysz, kto podejmuje decyzję, ile ma czasu i z jakich narzędzi korzysta.',
  }, caseStudy({ ...RANSOMWARE_CASE, stages: RANSOMWARE_CASE.stages.map((s, i) => ({
    ...s,
    label: INJECT_CARDS[i].at,
    situation: INJECT_CARDS[i].text,
    facts: [
      { label: 'Kto działa', value: s.who },
      { label: 'Termin', value: s.deadline },
      { label: 'Co pomaga', value: s.tools },
    ],
  })) }),
    el('p', {}, 'Chcesz przećwiczyć to z zespołem? ', el('a', { href: '#/organizacja?s=3.7' }, 'W sekcji 3.7 znajdziesz te same sytuacje i pytania dla każdego uczestnika'), '.'),
    el('a', { href: '#/technologia?s=4.7' }, 'Dlaczego reakcja na hali lub w szpitalu może być inna?'));
}

function antipatternsSection(meta) {
  const items = ANTIPATTERNS.map(a => ({
    title: a.name,
    summary: a.fix,
    detail: [
      labelled('Przykład: ', a.example),
      el('p', {}, a.description),
    ],
  }));
  return section({
    ...meta,
    block: 'numberedList',
    tone: 'wash',
  }, numberedList(items));
}

function maturitySection(meta) {
  const steps = MATURITY_LEVELS.map(m => ({
    num: m.level,
    title: m.name,
    text: labelled('Następny krok: ', m.nextStep),
    detailLabel: 'Po czym poznać ten poziom?',
    detail: [el('p', {}, m.description), bullets(m.characteristics)],
  }));
  return section({
    ...meta,
    intro: 'Uproszczona skala pomaga nazwać obecny sposób pracy i wybrać jeden następny krok. Poziom nie jest certyfikatem ani oceną zgodności z prawem.',
    block: 'process',
  }, process(steps, { direction: 'vertical' }));
}

const BUILDERS = {
  '5.1': nistSection,
  '5.2': connectionsSection,
  '5.3': caseSection,
  '5.4': antipatternsSection,
  '5.5': maturitySection,
};

// ─── Render ───────────────────────────────────────────────

export function renderIntegracja() {
  const mod = getModule(MODULE_ID);
  const sections = mod.sections.map(s => BUILDERS[s.id]({ id: s.id, title: s.title }));
  return el('div', { class: 'module-page' }, moduleHeader(MODULE_ID), ...sections, moduleFooter(MODULE_ID));
}
