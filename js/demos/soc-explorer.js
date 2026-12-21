// ============================================================
// CyberAkademia - demos/soc-explorer.js
// D3: four sliders describe the organisation; the explorer shows
// which SOC model fits best and what it trades off (3.3).
// ============================================================

import { el } from '../dom.js';
import { SOC_MODELS } from '../content/organizacja.js';
import { SOC_FACTORS, SOC_WEIGHTS } from '../content/symulatory.js';
import { bullets } from '../sections.js';
import { simFrame, slider, refresh } from './frame.js';

// ─── Model ────────────────────────────────────────────────

export function socFit(values) {
  return Object.entries(SOC_WEIGHTS)
    .map(([id, w]) => ({ id, score: SOC_FACTORS.reduce((sum, f) => sum + w[f.id] * (values[f.id] - 3), 0) }))
    .sort((a, b) => b.score - a.score);
}

// ─── Render ───────────────────────────────────────────────

const MAX_SCORE = 9; // largest |score| the weights can produce

export function renderSocExplorer() {
  const state = Object.fromEntries(SOC_FACTORS.map(f => [f.id, 3]));
  const output = el('div', {});
  let root;

  function update() {
    const fit = socFit(state);
    const tie = fit[0].score === fit[1].score;
    const best = SOC_MODELS.find(m => m.id === fit[0].id);
    root.dataset.best = tie ? 'none' : best.id;
    refresh(output,
      el('ul', { class: 'soc-bars' }, fit.map(r => {
        const m = SOC_MODELS.find(x => x.id === r.id);
        const pct = Math.round((Math.max(-MAX_SCORE, Math.min(MAX_SCORE, r.score)) + MAX_SCORE) / (2 * MAX_SCORE) * 100);
        return el('li', { class: 'soc-bar', 'data-model': r.id },
          el('span', { class: 'soc-name' }, m.name),
          el('span', { class: 'soc-track', 'aria-hidden': 'true' }, el('span', { style: { width: `${pct}%` } })),
        );
      })),
      tie
        ? el('p', {}, 'Przy tych ustawieniach żaden model nie ma wyraźnej przewagi. Przesuń suwaki, żeby opisać organizację.')
        : el('div', { class: 'soc-best' },
          el('p', { class: 'ap-summary' }, `W tym uproszczonym modelu najbliżej jest: ${best.name}`),
          el('div', { class: 'soc-pc' },
            el('div', {}, el('small', {}, 'Zalety'), bullets(best.pros.slice(0, 2))),
            el('div', {}, el('small', {}, 'Wady'), bullets(best.cons.slice(0, 2))),
          ),
        ),
    );
  }

  root = simFrame({
    id: 'soc-explorer',
    title: 'Który model SOC pasuje',
    lead: 'Ustaw cztery cechy organizacji. Paski pokazują, który model jest bliższy tym założeniom. To punkt wyjścia do rozmowy, nie werdykt zakupowy.',
    controls: SOC_FACTORS.map(f => slider({
      label: f.label, min: 1, max: 5, value: 3,
      format: v => (v <= 2 ? f.low : v >= 4 ? f.high : 'średnio'),
      onInput: v => { state[f.id] = v; update(); },
    })),
    output,
    print: 'Symulator doboru modelu SOC działa w przeglądarce. Porównanie modeli zawiera tabela poniżej.',
  });
  update();
  return root;
}
