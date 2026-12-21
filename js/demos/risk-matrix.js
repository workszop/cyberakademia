// ============================================================
// CyberAkademia - demos/risk-matrix.js
// D1: put a risk on a 5×5 likelihood × impact grid and apply one
// of the four responses (1.3). Shows the effect of each response;
// it does not say which one the reader should have picked.
// ============================================================

import { el } from '../dom.js';
import { RISK_SCENARIOS, RISK_RESPONSES } from '../content/fundamenty.js';
import { RISK_POSITIONS } from '../content/symulatory.js';
import { simFrame, choice, refresh } from './frame.js';

// ─── Constants ────────────────────────────────────────────

const STRATEGIES = ['none', ...RISK_RESPONSES.map(r => r.id)];
const STRATEGY_LABEL = { none: 'Bez decyzji', obniżać: 'Obniżaj', przenosić: 'Przenoś', akceptować: 'Akceptuj', unikać: 'Unikaj' };
const BAND_STATUS = { niskie: 'yes', średnie: 'partial', wysokie: 'no', krytyczne: 'no' };

const AVOID_NOTE = 'Unikanie oznacza rezygnację z działania, które tworzy ryzyko: z wdrożenia, usługi albo sposobu pracy. Razem z ryzykiem znikają korzyści, dla których to działanie podejmowano.';

const TRANSFER_NOTE = 'Ubezpieczenie przenosi koszt finansowy, ale nie zmienia prawdopodobieństwa. Przestój, utrata danych i zaufania nadal dotykają organizację, dlatego punkt na siatce stoi w miejscu.';

// ─── Model ────────────────────────────────────────────────

export function band(score) {
  if (score >= 20) return 'krytyczne';
  if (score >= 10) return 'wysokie';
  if (score >= 5) return 'średnie';
  return 'niskie';
}

export function riskAfter(scenarioId, strategy) {
  const pos = RISK_POSITIONS[scenarioId];
  if (!pos) throw new Error(`Unknown risk scenario: ${scenarioId}`);
  if (!STRATEGIES.includes(strategy)) throw new Error(`Unknown strategy: ${strategy}`);
  if (strategy === 'unikać') return { l: null, i: null, score: 0, band: null, removed: true, financialTransferred: false };
  const { l, i } = strategy === 'obniżać' ? pos.mitigated : pos.inherent;
  return { l, i, score: l * i, band: band(l * i), removed: false, financialTransferred: strategy === 'przenosić' };
}

// ─── Render ───────────────────────────────────────────────

function grid(before, after) {
  const cells = [];
  for (let l = 5; l >= 1; l--) {
    for (let i = 1; i <= 5; i++) {
      const isNow = after && !after.removed && after.l === l && after.i === i;
      const wasHere = before.l === l && before.i === i;
      cells.push(el('div', { class: 'rm-cell', 'data-band': band(l * i) },
        wasHere && !isNow ? el('span', { class: 'rm-dot rm-ghost' }) : null,
        isNow ? el('span', { class: 'rm-dot' }) : null));
    }
  }
  return el('div', { class: 'rm-wrap', 'aria-hidden': 'true' },
    el('span', { class: 'rm-y' }, 'Prawdopodobieństwo ↑'),
    el('div', { class: 'rm-grid' }, cells),
    el('span', { class: 'rm-x' }, 'Skutek →'),
  );
}

export function renderRiskMatrix() {
  const state = { scenario: RISK_SCENARIOS[0].id, strategy: 'none' };
  const output = el('div', {});
  let root;

  function update() {
    const before = riskAfter(state.scenario, 'none');
    const r = riskAfter(state.scenario, state.strategy);
    const response = RISK_RESPONSES.find(x => x.id === state.strategy);
    root.dataset.scenario = state.scenario;
    root.dataset.strategy = state.strategy;
    root.dataset.score = String(r.score);
    const position = r.removed
      ? el('p', { class: 'ap-summary' }, 'Ryzyko znika z siatki razem z działaniem, które je tworzyło.')
      : el('p', { class: 'ap-summary' },
        `Prawdopodobieństwo ${r.l} z 5, skutek ${r.i} z 5, wynik ${r.score}. Poziom ryzyka: `,
        el('span', { class: `st st-${BAND_STATUS[r.band]}` }, r.band));
    refresh(output,
      el('div', { class: 'rm-layout' },
        grid(before, r),
        el('div', { class: 'rm-text' },
          el('p', {}, RISK_SCENARIOS.find(s => s.id === state.scenario).risk + '.'),
          position,
          response ? el('p', {}, response.description) : el('p', {}, 'Stan wyjściowy, zanim organizacja podejmie decyzję. Wybierz odpowiedź na ryzyko.'),
          r.financialTransferred ? el('p', { class: 'ap-note' }, TRANSFER_NOTE) : null,
          r.removed ? el('p', { class: 'ap-note' }, AVOID_NOTE) : null,
          state.strategy === 'obniżać' ? el('p', { class: 'rm-legend' }, 'Pusty krąg pokazuje pozycję przed decyzją.') : null,
        ),
      ),
    );
  }

  root = simFrame({
    id: 'risk-matrix',
    title: 'Macierz ryzyka',
    lead: 'Wybierz ryzyko i jedną z czterech odpowiedzi. Zobaczysz, jak każda z nich zmienia położenie ryzyka na siatce: prawdopodobieństwo w pionie, skutek w poziomie.',
    controls: [
      choice({ name: 'rm-risk', legend: 'Ryzyko', options: RISK_SCENARIOS.map(s => ({ value: s.id, label: RISK_POSITIONS[s.id].short })), value: state.scenario, onChange: v => { state.scenario = v; update(); } }),
      choice({ name: 'rm-strategy', legend: 'Odpowiedź na ryzyko', options: STRATEGIES.map(v => ({ value: v, label: STRATEGY_LABEL[v] })), value: state.strategy, onChange: v => { state.strategy = v; update(); } }),
    ],
    output,
    print: 'Symulator macierzy ryzyka działa w przeglądarce. Cztery odpowiedzi na ryzyko opisuje lista poniżej.',
  });
  update();
  return root;
}
