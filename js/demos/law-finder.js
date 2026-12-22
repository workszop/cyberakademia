// ============================================================
// CyberAkademia - demos/law-finder.js
// D9: which acts to check first, given the sector, size and data
// of a company (2.2). It lists laws to check; it gives no verdict.
// ============================================================

import { el } from '../dom.js';
import { sourceLink } from '../sections.js';
import { LAW_SECTORS, LAW_SIZES, LAW_TEXTS, LAW_STATUS } from '../content/symulatory.js';
import { simFrame, choice, toggle, refresh } from './frame.js';

// ─── Constants ────────────────────────────────────────────

const STATUS_CLASS = { check: 'yes', maybe: 'partial', unlikely: 'none' };
const LAWS = [
  { id: 'ksc', name: 'KSC (polskie przepisy NIS2)', source: 'kscScope' },
  { id: 'dora', name: 'DORA', source: 'dora' },
  { id: 'rodo', name: 'RODO', source: 'rodo' },
];

// ─── Model ────────────────────────────────────────────────

function kscCase({ sector, size, supplier }) {
  const group = LAW_SECTORS.find(s => s.id === sector).group;
  if (group === 'finance') return ['maybe', 'finance'];
  if (group === 'public') return ['check', 'public'];
  if (group === 'none') return supplier ? ['maybe', 'supplier'] : ['unlikely', 'none'];
  return size === 'small' ? ['maybe', 'small'] : ['check', group];
}

function doraCase({ sector, supplier }) {
  if (LAW_SECTORS.find(s => s.id === sector).group === 'finance') return ['check', 'finance'];
  return supplier ? ['maybe', 'supplier'] : ['unlikely', 'none'];
}

/** @returns {{ law: string, status: 'check'|'maybe'|'unlikely', why: string }[]} */
export function lawsToCheck({ sector, size, personal, supplier }) {
  if (!LAW_SECTORS.some(s => s.id === sector)) throw new Error(`Unknown sector: ${sector}`);
  const cases = {
    ksc: kscCase({ sector, size, supplier }),
    dora: doraCase({ sector, supplier }),
    rodo: personal ? ['check', 'yes'] : ['unlikely', 'no'],
  };
  return LAWS.map(({ id }) => ({ law: id, status: cases[id][0], why: LAW_TEXTS[id][cases[id][1]] }));
}

// ─── Render ───────────────────────────────────────────────

function printList() {
  return el('ul', {}, LAW_SECTORS.map(s => el('li', {}, `${s.label}: ${s.examples}.`)));
}

export function renderLawFinder() {
  const state = { sector: 'essential', size: 'large', personal: true, supplier: false };
  const output = el('div', {});
  let root;

  function update() {
    root.dataset.sector = state.sector;
    root.dataset.size = state.size;
    refresh(output,
      el('p', {}, el('b', {}, 'Wybrana branża: '), LAW_SECTORS.find(s => s.id === state.sector).examples, '.'),
      el('ul', { class: 'lf-rows' }, lawsToCheck(state).map(r => {
        const law = LAWS.find(l => l.id === r.law);
        return el('li', { class: 'lf-row', 'data-law': r.law, 'data-status': r.status },
          el('b', { class: 'no-terms' }, law.name),
          el('span', { class: `st st-${STATUS_CLASS[r.status]}` }, LAW_STATUS[r.status]),
          el('span', { class: 'lf-why' }, r.why, ' ', sourceLink(law.source)));
      })),
      el('p', { class: 'ap-note' }, 'To punkt wyjścia do rozmowy z prawnikiem, a nie rozstrzygnięcie. O objęciu ustawą decyduje dokładny rodzaj działalności opisany w załącznikach.'),
    );
  }
  const set = key => value => { state[key] = value; update(); };

  root = simFrame({
    id: 'law-finder',
    title: 'Które przepisy sprawdzić najpierw?',
    lead: 'Opisz firmę, a zobaczysz, od których przepisów zacząć.',
    controls: [
      choice({ name: 'lf-sector', legend: 'Branża', options: LAW_SECTORS.map(s => ({ value: s.id, label: s.label })), value: state.sector, onChange: set('sector') }),
      choice({ name: 'lf-size', legend: 'Wielkość', options: LAW_SIZES, value: state.size, onChange: set('size') }),
      el('div', { class: 'sim-toggle-list' },
        toggle({ label: 'Mamy dane klientów lub pracowników', checked: state.personal, onChange: set('personal') }),
        toggle({ label: 'Świadczymy usługi IT bankom lub firmom objętym KSC', checked: state.supplier, onChange: set('supplier') })),
    ],
    output,
    print: printList(),
  });
  update();
  return root;
}
