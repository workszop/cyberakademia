// ============================================================
// CyberAkademia - demos/attack-path.js
// D5: switch defence layers on and off and follow an attack
// chain step by step (4.1). Three outcomes per step, as in the
// text of 4.1: a layer can stop or only limit an attack.
// ============================================================

import { el } from '../dom.js';
import { ATTACK_SCENARIOS } from '../content/technologia.js';
import { ATTACK_DEFENCES, ATTACK_PATHS } from '../content/symulatory.js';
import { simFrame, choice, toggle, refresh } from './frame.js';

// ─── Constants ────────────────────────────────────────────

export const DEFENCE_IDS = ATTACK_DEFENCES.map(d => d.id);

const STATUS_LABEL = {
  stopped: 'może zatrzymać',
  limited: 'ogranicza',
  passes: 'przechodzi',
  unreached: 'nie dochodzi',
};

// ─── Model ────────────────────────────────────────────────

/**
 * Walks the chain: the first step an active layer can stop ends the attack,
 * later steps are not reached; otherwise active layers only limit a step.
 */
export function attackOutcome(scenarioId, activeIds) {
  const path = ATTACK_PATHS[scenarioId];
  if (!path) throw new Error(`Unknown attack scenario: ${scenarioId}`);
  let stoppedAt = null;
  const steps = path.steps.map((step, i) => {
    if (stoppedAt !== null) return { status: 'unreached', by: [] };
    const stops = step.stoppedBy.filter(id => activeIds.has(id));
    if (stops.length) { stoppedAt = i; return { status: 'stopped', by: stops }; }
    const limits = step.limitedBy.filter(id => activeIds.has(id));
    return limits.length ? { status: 'limited', by: limits } : { status: 'passes', by: [] };
  });
  return { steps, stoppedAt };
}

// ─── Render ───────────────────────────────────────────────

const labelOf = id => ATTACK_DEFENCES.find(d => d.id === id)?.label || id;

function summary(result) {
  if (result.stoppedAt !== null) return `Atak może zostać zatrzymany w kroku ${result.stoppedAt + 1}.`;
  if (result.steps.some(s => s.status === 'limited')) return 'Atak dochodzi do końca, ale włączone warstwy ograniczają jego zasięg i skutki.';
  return 'Atak dochodzi do końca bez przeszkód.';
}

export function renderAttackPath() {
  const state = { scenario: ATTACK_SCENARIOS[0].id, active: new Set(DEFENCE_IDS) };
  const output = el('div', {});
  let root;

  function update() {
    const sc = ATTACK_SCENARIOS.find(s => s.id === state.scenario);
    const path = ATTACK_PATHS[sc.id];
    const result = attackOutcome(sc.id, state.active);
    root.dataset.scenario = sc.id;
    root.dataset.active = DEFENCE_IDS.filter(id => state.active.has(id)).join(',');
    root.dataset.outcome = result.stoppedAt === null ? 'through' : `stopped@${result.stoppedAt + 1}`;
    refresh(output,
      el('p', { class: 'ap-summary' }, summary(result)),
      el('ol', { class: 'ap-steps' }, result.steps.map((s, i) => el('li', { class: 'ap-step', 'data-status': s.status },
        el('span', { class: 'ap-num' }, String(i + 1)),
        el('span', {}, sc.attackChain[i],
          s.by.length ? el('span', { class: 'ap-by' }, s.by.map(labelOf).join(', ')) : null),
        el('span', { class: `st st-${s.status}` }, STATUS_LABEL[s.status]),
      ))),
      path.procedural ? el('p', { class: 'ap-note' }, el('b', {}, 'Kontrola proceduralna, poza warstwami: '), path.procedural) : null,
      path.note ? el('p', { class: 'ap-note' }, path.note) : null,
    );
  }

  const controls = [
    choice({
      name: 'ap-scenario',
      legend: 'Atak',
      options: ATTACK_SCENARIOS.map(s => ({ value: s.id, label: s.name })),
      value: state.scenario,
      onChange: v => { state.scenario = v; update(); },
    }),
    el('div', { class: 'sim-toggles' },
      el('span', { class: 'sim-group-label' }, 'Włączone zabezpieczenia'),
      el('div', { class: 'sim-toggle-list' }, ATTACK_DEFENCES.map(d => toggle({
        label: d.label,
        checked: true,
        onChange: on => { if (on) state.active.add(d.id); else state.active.delete(d.id); update(); },
      }))),
    ),
  ];

  root = simFrame({
    id: 'attack-path',
    title: 'Ścieżka ataku',
    lead: 'Wybierz atak i wyłączaj kolejne zabezpieczenia. Zobaczysz, na którym kroku atak może zostać zatrzymany, gdzie warstwy tylko ograniczają szkody, a gdzie atak przechodzi.',
    controls,
    output,
    print: 'Symulator ścieżki ataku działa w przeglądarce. Opis każdego ataku i warstw, które go przerywają, jest na liście poniżej.',
  });
  update();
  return root;
}
