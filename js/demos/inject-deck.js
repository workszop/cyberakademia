// ============================================================
// CyberAkademia - demos/inject-deck.js
// D4: a deck of incident messages ("injects") for a tabletop
// exercise, with a prompt for each role at the table (3.7).
// ============================================================

import { el } from '../dom.js';
import { INJECT_CARDS, INJECT_ROLES } from '../content/symulatory.js';
import { simFrame, refresh } from './frame.js';

// ─── Model ────────────────────────────────────────────────

/** Fisher–Yates shuffle of 0..n-1. */
export function drawOrder(n, rand = Math.random) {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

// ─── Render ───────────────────────────────────────────────

function cardView(card) {
  return el('article', { class: 'ij-card' },
    el('p', { class: 'ij-at mono' }, card.at),
    el('p', { class: 'ij-text' }, card.text),
    el('dl', { class: 'ij-prompts' }, INJECT_ROLES.flatMap(r => [
      el('dt', { class: 'no-terms' }, r.label),
      el('dd', {}, card.prompts[r.id]),
    ])),
  );
}

function printList() {
  return el('ol', {}, INJECT_CARDS.map(c => el('li', {}, `${c.at}: ${c.text}`)));
}

export function renderInjectDeck() {
  // Cards come in timeline order; "Losuj kolejność" shuffles for a group that already knows the story
  const state = { order: INJECT_CARDS.map((_, i) => i), pos: -1 };
  const output = el('div', {});
  let root;

  const nextBtn = el('button', { type: 'button', class: 'btn' }, 'Następny komunikat');
  const resetBtn = el('button', { type: 'button', class: 'btn btn-ghost' }, 'Od początku');
  const shuffleBtn = el('button', { type: 'button', class: 'btn btn-ghost' }, 'Losuj kolejność');

  function update() {
    const total = state.order.length;
    root.dataset.card = String(state.pos + 1);
    // aria-disabled, not disabled: a disabled button would drop keyboard focus to <body>
    nextBtn.setAttribute('aria-disabled', String(state.pos >= total - 1));
    if (state.pos < 0) {
      refresh(output, el('p', {}, `Talia ma ${total} komunikatów. Prowadzący odsłania je po kolei, a każda osoba przy stole odpowiada na pytanie dla swojej roli.`));
      return;
    }
    refresh(output,
      el('p', { class: 'ij-count' }, `Komunikat ${state.pos + 1} z ${total}`),
      cardView(INJECT_CARDS[state.order[state.pos]]),
      state.pos === total - 1 ? el('p', { class: 'ap-note' }, 'Koniec talii. Czas na omówienie: co zadziałało, czego zabrakło i kto ma to poprawić.') : null,
    );
  }

  nextBtn.addEventListener('click', () => {
    if (state.pos >= state.order.length - 1) return;
    state.pos += 1; update();
  });
  resetBtn.addEventListener('click', () => { state.order = INJECT_CARDS.map((_, i) => i); state.pos = -1; update(); });
  shuffleBtn.addEventListener('click', () => { state.order = drawOrder(INJECT_CARDS.length); state.pos = 0; update(); });

  root = simFrame({
    id: 'inject-deck',
    title: 'Talia komunikatów: atak ransomware',
    lead: 'Scenariusz: firma jest podmiotem kluczowym w rozumieniu KSC i padła ofiarą ransomware. Kolejne komunikaty przychodzą w trakcie incydentu. Talia służy do ćwiczeń w grupie, nie ma w niej dobrych ani złych odpowiedzi.',
    controls: [el('div', { class: 'sim-buttons' }, nextBtn, shuffleBtn, resetBtn)],
    output,
    print: printList(),
  });
  update();
  return root;
}
