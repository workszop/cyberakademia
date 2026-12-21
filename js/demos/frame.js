// ============================================================
// CyberAkademia - demos/frame.js
// Shared frame and controls for the simulators. A simulator shows
// what happens if the reader changes an input; it never grades the
// reader. Models stay pure; this file only builds DOM.
// ============================================================

import { el } from '../dom.js';
import { enrichGlossaryDom, forgetExplained } from '../glossary.js';

// ─── Constants ────────────────────────────────────────────

const MODEL_NOTE = 'Model uproszczony, do zrozumienia zależności.';

let uid = 0;
const nextId = prefix => `${prefix}-${++uid}`;

// ─── Helpers ──────────────────────────────────────────────

/** 4 → '4 h', 24 → '1 dzień', 72 → '3 dni', 54 → '2 dni 6 h' */
export function formatHours(h) {
  if (h < 24) return `${h} h`;
  const days = Math.floor(h / 24);
  const rest = h % 24;
  const d = days === 1 ? '1 dzień' : `${days} dni`;
  return rest ? `${d} ${rest} h` : d;
}

/** Replaces the content of a result area and marks glossary terms in it again. */
export function refresh(target, ...children) {
  forgetExplained(target);
  target.replaceChildren(...children.flat().filter(Boolean));
  enrichGlossaryDom(target);
}

// ─── Controls ─────────────────────────────────────────────

/** Radio group shown as segmented buttons. */
export function choice({ name, legend, options, value, onChange }) {
  const group = nextId(name);
  return el('fieldset', { class: 'sim-choice' },
    el('legend', {}, legend),
    el('div', { class: 'sim-seg' }, options.map(o => {
      const input = el('input', { type: 'radio', name: group, value: o.value, checked: o.value === value });
      input.addEventListener('change', () => { if (input.checked) onChange(o.value); });
      return el('label', {}, input, el('span', {}, o.label));
    })),
  );
}

/** Checkbox with a visible label. */
export function toggle({ label, checked, onChange }) {
  const input = el('input', { type: 'checkbox', checked });
  input.addEventListener('change', () => onChange(input.checked));
  return el('label', { class: 'sim-toggle' }, input, el('span', {}, label));
}

/** Range input with its formatted value next to the label. */
export function slider({ label, min, max, step = 1, value, format = String, onInput }) {
  const id = nextId('sim-range');
  const out = el('output', { for: id }, format(value));
  const input = el('input', { type: 'range', id, min: String(min), max: String(max), step: String(step), value: String(value), 'aria-valuetext': format(value) });
  input.addEventListener('input', () => {
    const v = Number(input.value);
    out.textContent = format(v);
    input.setAttribute('aria-valuetext', format(v));
    onInput(v);
  });
  return el('div', { class: 'sim-slider' },
    el('label', { for: id }, label, ' ', out),
    input,
  );
}

// ─── Frame ────────────────────────────────────────────────

/**
 * Simulator panel: caption, controls, live result, model note, print fallback.
 * Controls are built once; only `output` is re-rendered, so focus stays put.
 */
export function simFrame({ id, title, lead, controls, output, print, extra }) {
  output.classList.add('sim-out');
  output.setAttribute('aria-live', 'polite');
  return el('figure', { class: 'sim', 'data-sim': id },
    el('figcaption', { class: 'sim-head' },
      el('span', { class: 'sim-kicker no-terms' }, 'Symulator'),
      el('b', {}, title),
      lead ? el('p', {}, lead) : null,
    ),
    el('div', { class: 'sim-controls no-terms' }, controls),
    output,
    extra || null,
    el('p', { class: 'sim-note' }, MODEL_NOTE),
    el('p', { class: 'sim-print' }, print),
  );
}
