// ============================================================
// CyberAkademia - demos/shared-responsibility.js
// D8: who is responsible for which layer in on-premises, IaaS,
// PaaS and SaaS (4.5).
// ============================================================

import { el } from '../dom.js';
import { CLOUD_MODELS, RESPONSIBILITY_ROWS } from '../content/symulatory.js';
import { simFrame, choice, refresh } from './frame.js';

// ─── Constants ────────────────────────────────────────────

export const MODELS = CLOUD_MODELS;

const OWNER = { o: 'org', s: 'shared', p: 'provider' };
const OWNER_LABEL = { org: 'Twoja organizacja', shared: 'wspólnie', provider: 'dostawca' };

// ─── Model ────────────────────────────────────────────────

export function responsibility(model) {
  const col = MODELS.findIndex(m => m.value === model);
  if (col === -1) throw new Error(`Unknown cloud model: ${model}`);
  const rows = RESPONSIBILITY_ROWS.map(r => ({ label: r.label, owner: OWNER[r.owners[col]] }));
  const counts = { org: 0, shared: 0, provider: 0 };
  rows.forEach(r => { counts[r.owner] += 1; });
  return { model, rows, counts };
}

// ─── Render ───────────────────────────────────────────────

function printTable() {
  return el('table', { class: 'sr-print-table' },
    el('thead', {}, el('tr', {}, el('th', {}, 'Warstwa'), MODELS.map(m => el('th', {}, m.label)))),
    el('tbody', {}, RESPONSIBILITY_ROWS.map((r, i) => el('tr', {},
      el('th', {}, r.label),
      MODELS.map(m => el('td', {}, OWNER_LABEL[responsibility(m.value).rows[i].owner]))))),
  );
}

export function renderSharedResponsibility() {
  const state = { model: 'saas' };
  const output = el('div', {});
  let root;

  function update() {
    const r = responsibility(state.model);
    const meta = MODELS.find(m => m.value === state.model);
    root.dataset.model = state.model;
    const total = r.rows.length;
    refresh(output,
      el('p', {}, meta.hint),
      el('p', { class: 'ap-summary' }, `Po Twojej stronie: ${r.counts.org} z ${total} warstw.`
        + (r.counts.shared ? ` Wspólnie z dostawcą: ${r.counts.shared}.` : '')
        + (r.counts.provider ? ` Po stronie dostawcy: ${r.counts.provider}.` : '')),
      el('ol', { class: 'sr-rows' }, r.rows.map(row => el('li', { class: 'sr-row', 'data-owner': row.owner },
        el('span', {}, row.label),
        el('span', { class: 'sr-owner' }, OWNER_LABEL[row.owner]),
      ))),
    );
  }

  root = simFrame({
    id: 'shared-responsibility',
    title: 'Kto za co odpowiada',
    lead: 'Przełączaj modele i patrz, które warstwy przechodzą na dostawcę. Dane, konta i urządzenia użytkowników zostają po Twojej stronie w każdym modelu.',
    controls: [choice({ name: 'sr-model', legend: 'Model', options: MODELS, value: state.model, onChange: v => { state.model = v; update(); } })],
    output,
    print: printTable(),
  });
  update();
  return root;
}
