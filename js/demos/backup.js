// ============================================================
// CyberAkademia - demos/backup.js
// D7: backup settings against an RPO/RTO target, then a simulated
// ransomware attack (4.4). Illustrative numbers, not a calculator.
// ============================================================

import { el } from '../dom.js';
import { simFrame, choice, toggle, slider, refresh, formatHours } from './frame.js';

// ─── Constants ────────────────────────────────────────────

// Illustrative restore times: a rehearsed restore vs. a first attempt
const RESTORE_TESTED_H = 12;
const RESTORE_UNTESTED_H = 36;

const INTERVALS = [
  { value: '1', label: 'co godzinę' },
  { value: '4', label: 'co 4 h' },
  { value: '12', label: 'co 12 h' },
  { value: '24', label: 'raz na dobę' },
  { value: '168', label: 'raz w tygodniu' },
];

// ─── Model ────────────────────────────────────────────────

/**
 * Worst case after ransomware: online copies are encrypted with the data;
 * an offline copy loses the work since the last backup.
 */
export function backupOutcome({ intervalH, rpoH, rtoH, offline, tested }) {
  if (!offline) {
    return { recoverable: false, lostH: null, restoreH: null, restoreCertain: false, meetsRpo: null, meetsRto: null };
  }
  const lostH = intervalH;
  const restoreH = tested ? RESTORE_TESTED_H : RESTORE_UNTESTED_H;
  return { recoverable: true, lostH, restoreH, restoreCertain: tested, meetsRpo: lostH <= rpoH, meetsRto: restoreH <= rtoH };
}

// ─── Render ───────────────────────────────────────────────

const fact = (label, value, status, statusText) => el('div', { class: 'sim-fact' },
  el('small', {}, label),
  el('b', {}, value),
  status ? el('span', { class: `st st-${status}` }, statusText) : null,
);

function targetLine(actualH, targetH, name) {
  return actualH <= targetH
    ? ['yes', `mieści się w celu ${name} (${formatHours(targetH)})`]
    : ['no', `cel ${name} przekroczony o ${formatHours(actualH - targetH)}`];
}

export function renderBackup() {
  const state = { intervalH: 24, rpoH: 4, rtoH: 24, offline: true, tested: false, ran: false };
  const output = el('div', {});
  let root;

  function update() {
    root.dataset.ran = String(state.ran);
    if (!state.ran) {
      delete root.dataset.recoverable;
      refresh(output, el('p', {}, 'Ustaw kopie i cele, a potem uruchom atak.'));
      return;
    }
    const r = backupOutcome(state);
    root.dataset.recoverable = String(r.recoverable);
    if (!r.recoverable) {
      refresh(output,
        el('p', { class: 'ap-summary' }, 'Kopie były dostępne z sieci, więc ransomware zaszyfrował je razem z danymi.'),
        el('p', {}, 'Odtworzenie z kopii nie jest możliwe. Zostaje odbudowa systemów i danych z innych źródeł, która zwykle trwa znacznie dłużej niż cel RTO.'),
      );
      return;
    }
    const [rpoStatus, rpoText] = targetLine(r.lostH, state.rpoH, 'RPO');
    const [rtoStatus, rtoText] = targetLine(r.restoreH, state.rtoH, 'RTO');
    refresh(output,
      el('p', { class: 'ap-summary' }, 'Kopia offline przetrwała atak, więc dane da się odtworzyć.'),
      el('div', { class: 'sim-facts' },
        fact('Utracone dane (w najgorszym razie)', `${formatHours(r.lostH)} pracy`, rpoStatus, rpoText),
        fact('Czas odtworzenia (szacunek)', `około ${formatHours(r.restoreH)}`, rtoStatus, rtoText),
      ),
      r.restoreCertain ? null : el('p', { class: 'ap-note' }, 'Odtwarzania nikt wcześniej nie sprawdzał, więc wynik jest niepewny: kopia może okazać się niekompletna, a procedura dłuższa, niż zakładano.'),
    );
  }

  const set = key => v => { state[key] = v; update(); };
  const runBtn = el('button', { type: 'button', class: 'btn' }, 'Symuluj atak ransomware');
  runBtn.addEventListener('click', () => { state.ran = true; update(); });

  const controls = [
    choice({ name: 'bk-interval', legend: 'Kopia zapasowa', options: INTERVALS, value: String(state.intervalH), onChange: v => set('intervalH')(Number(v)) }),
    slider({ label: 'Cel RPO: dopuszczalna utrata danych', min: 1, max: 72, value: state.rpoH, format: formatHours, onInput: set('rpoH') }),
    slider({ label: 'Cel RTO: dopuszczalny przestój', min: 4, max: 72, step: 4, value: state.rtoH, format: formatHours, onInput: set('rtoH') }),
    el('div', { class: 'sim-toggles' },
      toggle({ label: 'Kopia offline lub niezmienialna', checked: state.offline, onChange: set('offline') }),
      toggle({ label: 'Odtwarzanie sprawdzone w teście', checked: state.tested, onChange: set('tested') }),
    ),
    runBtn,
  ];

  root = simFrame({
    id: 'backup',
    title: 'Kopie zapasowe pod atakiem',
    lead: 'Ustaw, jak często powstaje kopia, jakie są cele RPO i RTO oraz czy kopia jest odizolowana i sprawdzona. Potem uruchom atak ransomware i zobacz, co organizacja traci.',
    controls,
    output,
    print: 'Symulator kopii zapasowych działa w przeglądarce. Zasady 3-2-1 i 3-2-1-1-0 oraz pojęcia RPO i RTO opisuje tekst tej sekcji.',
  });
  update();
  return root;
}
