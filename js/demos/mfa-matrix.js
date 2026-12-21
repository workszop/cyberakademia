// ============================================================
// CyberAkademia - demos/mfa-matrix.js
// D6: pick an attack on an account and compare how each kind
// of sign-in holds up against it (4.6).
// ============================================================

import { el } from '../dom.js';
import { MFA_ATTACKS, MFA_METHODS } from '../content/symulatory.js';
import { simFrame, choice, refresh } from './frame.js';

export { MFA_ATTACKS, MFA_METHODS };

// ─── Constants ────────────────────────────────────────────

const RATING = { y: 'yes', p: 'partial', n: 'no' };
const RATING_LABEL = { yes: 'chroni', partial: 'częściowo', no: 'nie chroni' };

// ─── Model ────────────────────────────────────────────────

export function mfaRow(attackId) {
  const attack = MFA_ATTACKS.find(a => a.id === attackId);
  if (!attack) throw new Error(`Unknown attack: ${attackId}`);
  return MFA_METHODS.map((m, i) => ({ method: m.id, label: m.label, rating: RATING[attack.ratings[i]], why: attack.why[i] }));
}

// ─── Render ───────────────────────────────────────────────

function printTable() {
  return el('table', { class: 'sr-print-table' },
    el('thead', {}, el('tr', {}, el('th', {}, 'Atak'), MFA_METHODS.map(m => el('th', {}, m.label)))),
    el('tbody', {}, MFA_ATTACKS.map(a => el('tr', {},
      el('th', {}, a.label),
      mfaRow(a.id).map(r => el('td', {}, RATING_LABEL[r.rating]))))),
  );
}

export function renderMfaMatrix() {
  const state = { attack: 'aitm' };
  const output = el('div', {});
  let root;

  function update() {
    const attack = MFA_ATTACKS.find(a => a.id === state.attack);
    root.dataset.attack = attack.id;
    refresh(output,
      el('p', {}, attack.description),
      el('ul', { class: 'mfa-rows' }, mfaRow(attack.id).map(r => el('li', { class: 'mfa-row', 'data-rating': r.rating },
        el('b', { class: 'no-terms' }, r.label),
        el('span', { class: `st st-${r.rating}` }, RATING_LABEL[r.rating]),
        el('span', { class: 'mfa-why' }, r.why),
      ))),
    );
  }

  root = simFrame({
    id: 'mfa-matrix',
    title: 'Które logowanie wytrzyma atak',
    lead: 'Wybierz atak na konto i porównaj, jak radzą sobie z nim różne sposoby logowania.',
    controls: [choice({
      name: 'mfa-attack',
      legend: 'Atak',
      options: MFA_ATTACKS.map(a => ({ value: a.id, label: a.label })),
      value: state.attack,
      onChange: v => { state.attack = v; update(); },
    })],
    output,
    print: printTable(),
  });
  update();
  return root;
}
