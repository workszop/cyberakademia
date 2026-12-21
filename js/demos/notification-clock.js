// ============================================================
// CyberAkademia - demos/notification-clock.js
// D2: incident reporting deadlines under KSC/NIS2, DORA and RODO
// on one time axis from detection (2.2).
// ============================================================

import { el } from '../dom.js';
import { sourceLink } from '../sections.js';
import { CLOCK_SCENARIOS, CLOCK_NOTES } from '../content/symulatory.js';
import { simFrame, choice, slider, refresh, formatHours } from './frame.js';

export { CLOCK_SCENARIOS };

// ─── Constants ────────────────────────────────────────────

const MONTH_H = 720;
const TIME_STOPS = [0, 2, 4, 6, 12, 24, 48, 72, 96, 168, 336, 720, 792, 840];
const STATUS_CLASS = { open: 'open', passed: 'passed', 'no-fixed-term': 'none' };

// ─── Model ────────────────────────────────────────────────

const REGIMES = {
  ksc: () => [
    { authority: 'CSIRT', report: 'Wczesne ostrzeżenie', dueH: 24, anchor: '24 h od powzięcia wiedzy' },
    { authority: 'CSIRT', report: 'Zgłoszenie incydentu', dueH: 72, anchor: '72 h od powzięcia wiedzy' },
    { authority: 'CSIRT', report: 'Sprawozdanie końcowe', dueH: 72 + MONTH_H, anchor: 'miesiąc od zgłoszenia' },
  ],
  dora: c => {
    const initial = Math.min(c + 4, 24);
    const intermediate = initial + 72;
    return [
      { authority: 'KNF', report: 'Wstępne powiadomienie', dueH: initial, anchor: '4 h od sklasyfikowania jako poważny, najpóźniej 24 h od powzięcia wiedzy' },
      { authority: 'KNF', report: 'Sprawozdanie śródokresowe', dueH: intermediate, anchor: '72 h od wstępnego powiadomienia' },
      { authority: 'KNF', report: 'Sprawozdanie końcowe', dueH: intermediate + MONTH_H, anchor: 'miesiąc od sprawozdania śródokresowego' },
    ];
  },
  rodo: () => [
    { authority: 'UODO', report: 'Zgłoszenie naruszenia', dueH: 72, anchor: 'w miarę możliwości 72 h od stwierdzenia naruszenia' },
    { authority: 'Osoby, których dane dotyczą', report: 'Zawiadomienie', dueH: null, anchor: 'bez zbędnej zwłoki, gdy ryzyko jest wysokie' },
  ],
};

/** Each report is assumed sent at the last moment its term allows. */
export function deadlines(scenarioId, { classifiedAtH = 2 } = {}) {
  const s = CLOCK_SCENARIOS.find(x => x.id === scenarioId);
  if (!s) throw new Error(`Unknown clock scenario: ${scenarioId}`);
  return s.regimes.flatMap(r => REGIMES[r](classifiedAtH).map(d => ({ ...d, regime: r })));
}

export function statusAt(dueH, tH) {
  if (dueH === null) return { state: 'no-fixed-term', leftH: null };
  return tH <= dueH ? { state: 'open', leftH: dueH - tH } : { state: 'passed', leftH: null };
}

// ─── Render ───────────────────────────────────────────────

function statusText(st) {
  if (st.state === 'no-fixed-term') return 'bez liczby godzin';
  if (st.state === 'passed') return 'termin minął';
  return st.leftH === 0 ? 'termin teraz' : `zostało ${formatHours(st.leftH)}`;
}

function printList() {
  return el('div', {}, CLOCK_SCENARIOS.map(s => el('p', {},
    el('b', {}, `${s.label}: `),
    deadlines(s.id).map(d => `${d.authority}, ${d.report.toLowerCase()}: ${d.anchor}`).join('; ') + '.')));
}

export function renderNotificationClock() {
  const state = { scenario: 'szpital', stop: 5, classifiedAtH: 2 };
  const output = el('div', {});
  let root;

  const classifySlider = slider({
    label: 'Sklasyfikowanie jako poważny incydent',
    min: 0, max: 24, value: state.classifiedAtH, format: v => `T+${formatHours(v)}`,
    onInput: v => { state.classifiedAtH = v; update(); },
  });

  function update() {
    const s = CLOCK_SCENARIOS.find(x => x.id === state.scenario);
    const t = TIME_STOPS[state.stop];
    const list = deadlines(s.id, { classifiedAtH: state.classifiedAtH });
    root.dataset.scenario = s.id;
    root.dataset.t = String(t);
    classifySlider.hidden = !s.regimes.includes('dora');
    refresh(output,
      el('p', {}, s.assumption),
      el('ol', { class: 'nc-rows' }, list.map(d => {
        const st = statusAt(d.dueH, t);
        return el('li', { class: 'nc-row', 'data-state': st.state },
          el('span', { class: 'nc-who' }, el('b', {}, d.authority), el('span', {}, d.report)),
          el('span', { class: 'nc-when' }, d.dueH === null ? '–' : `T+${formatHours(d.dueH)}`, el('small', {}, d.anchor)),
          el('span', { class: `st st-${STATUS_CLASS[st.state]}` }, statusText(st)),
        );
      })),
      s.regimes.map(r => el('p', { class: 'ap-note' }, CLOCK_NOTES[r])),
    );
  }

  root = simFrame({
    id: 'notification-clock',
    title: 'Zegar zgłoszeń',
    lead: 'Wybierz incydent i przesuwaj czas. T+0 to chwila, w której organizacja dowiaduje się o incydencie (przepisy mówią o powzięciu wiedzy). Zobaczysz, które zgłoszenia biegną równolegle i ile czasu zostało do każdego terminu.',
    controls: [
      choice({ name: 'nc-scenario', legend: 'Incydent', options: CLOCK_SCENARIOS.map(s => ({ value: s.id, label: s.label })), value: state.scenario, onChange: v => { state.scenario = v; update(); } }),
      slider({ label: 'Czas od powzięcia wiedzy', min: 0, max: TIME_STOPS.length - 1, value: state.stop, format: i => `T+${formatHours(TIME_STOPS[i])}`, onInput: v => { state.stop = v; update(); } }),
      classifySlider,
    ],
    output,
    extra: el('p', { class: 'source-note' }, 'Terminy według tekstów przepisów: ', sourceLink('nis2'), ' · ', sourceLink('doraReporting'), ' · ', sourceLink('rodo')),
    print: printList(),
  });
  update();
  return root;
}
