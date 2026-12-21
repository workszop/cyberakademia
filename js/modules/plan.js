// ============================================================
// CyberAkademia - modules/plan.js
// Module 6: implementation plan - seven steps "od czego zacząć"
// and the priority map (quick wins vs. long-term actions).
// ============================================================

import { el } from '../dom.js';
import { getModule } from '../course.js';
import { moduleHeader, moduleFooter, section, process, compareTable, chips, bullets, eyebrow, labelled, sourceLink } from '../sections.js';
import { STEPS, PRIORITY_MAP } from '../content/sciezka.js';
import { setLeaveGuard } from '../shell.js';

// ─── Constants ────────────────────────────────────────────

const MODULE_ID = 'plan';

const INTRO_STEPS =
  'Praktyczny załącznik z przewodnika pokazuje, jak organizacja powinna wdrażać cyberbezpieczeństwo krok po kroku, we właściwej kolejności: od diagnozy regulacyjnej po ciągłe doskonalenie.';

const INTRO_PRIORITIES =
  'Część działań daje efekt po kilku dniach lub tygodniach i niewiele kosztuje. Inne to projekty na miesiące albo lata. ' +
  'Pierwsze warto zrobić od razu, drugie zaplanować z budżetem i harmonogramem.';

const PRIORITY_HEAD = ['Działanie', 'Wysiłek', 'Efekt', 'Koszt', 'Czas'];

// Sources for the regulations each step's regulatoryLink names: [source key, label]
const STEP_SOURCES = {
  1: [['kscAct', 'KSC'], ['dora', 'DORA'], ['rodoAct', 'RODO']],
  2: [['kscAct', 'KSC']],
  3: [['kscAct', 'KSC'], ['dora', 'DORA']],
  4: [['ksc', 'Harmonogram KSC']],
  5: [['nis2', 'NIS2: art. 23'], ['doraReporting', 'DORA: terminy zgłoszeń']],
  6: [['kscAct', 'KSC'], ['dora', 'DORA']],
  7: [['ksc', 'Harmonogram KSC'], ['dora', 'DORA']],
};

const LEAVE_PROMPT = 'Wpisy w arkuszu nie są zapisywane i znikną po opuszczeniu strony. Opuścić stronę?';

// ─── 6.1 Od czego zacząć ──────────────────────────────────

function stepItem(s) {
  return {
    num: s.n,
    title: s.name,
    text: el('div', { class: 'step-text' },
      el('p', {}, s.description),
      labelled('Efekt: ', s.output, 'example'),
    ),
    detail: [
      el('p', {}, s.detail),
      s.tools?.length ? [eyebrow('Narzędzia'), chips(s.tools)] : null,
      s.keyQuestions?.length ? [eyebrow('Pytania kontrolne'), bullets(s.keyQuestions)] : null,
      s.regulatoryLink ? labelled('Regulacje: ', [
        s.regulatoryLink, ' ',
        (STEP_SOURCES[s.n] || []).flatMap(([key, label]) => [sourceLink(key, label), ' · ']),
        el('a', { href: '#/regulacje?s=2.2' }, 'Porównanie i źródła przepisów'),
      ]) : null,
    ].flat().filter(Boolean),
  };
}

function worksheet() {
  const status = el('p', { class: 'worksheet-status', role: 'status', 'aria-live': 'polite' }, 'Wpisy nie są zapisywane. Wydrukuj lub zapisz jako PDF przed opuszczeniem strony.');
  const inputs = [];
  const hasNotes = () => inputs.some(i => i.isConnected && i.value.trim());
  const fit = input => {
    input.style.height = 'auto';
    input.style.height = input.scrollHeight + 'px';
  };
  // Warn before in-app navigation and before closing or reloading the tab
  const onBeforeUnload = e => {
    if (!inputs[0]?.isConnected) { window.removeEventListener('beforeunload', onBeforeUnload); return; }
    if (hasNotes()) e.preventDefault();
  };
  let guarded = false;
  const guard = () => {
    if (guarded) return;
    guarded = true;
    setLeaveGuard(() => !hasNotes() || window.confirm(LEAVE_PROMPT));
    window.addEventListener('beforeunload', onBeforeUnload);
  };
  // Re-fit filled fields when the column width changes
  const resizer = 'ResizeObserver' in window
    ? new ResizeObserver(() => inputs.forEach(i => { if (i.value) fit(i); }))
    : null;
  const field = (step, key, title) => {
    const id = `worksheet-${step.n}-${key}`;
    const mirror = el('div', { class: 'worksheet-print-value', 'aria-hidden': 'true' });
    const input = el('textarea', { id, rows: key === 'owner' || key === 'deadline' ? 1 : 3, 'data-worksheet-field': key });
    inputs.push(input);
    input.addEventListener('input', () => {
      guard();
      mirror.textContent = input.value;
      fit(input);
      status.textContent = 'Wpis zmieniony tylko na tej stronie. Wydrukuj przed jej opuszczeniem.';
    });
    return el('div', { class: `worksheet-field worksheet-${key}` }, el('label', { for: id }, title), input, mirror);
  };
  const sheet = el('section', { class: 'implementation-worksheet', 'data-worksheet': '7-steps', 'aria-labelledby': 'worksheet-title' },
    el('div', { class: 'worksheet-head' },
      el('h3', { id: 'worksheet-title' }, 'Arkusz wdrożenia: 7 kroków'),
      el('button', { class: 'btn worksheet-print', type: 'button', 'data-action': 'print-worksheet', onclick: () => window.print() }, 'Drukuj arkusz'),
    ),
    el('p', {}, 'Zalecana praktyka. Wpisz działania dla swojej organizacji; terminy prawne ustal według jej statusu. Możesz też wydrukować pusty arkusz.'),
    status,
    el('ol', { class: 'worksheet-steps' }, STEPS.map(s => el('li', { 'data-worksheet-step': s.n },
      el('h4', {}, `${s.n}. ${s.name}`),
      el('p', { class: 'worksheet-outcome' }, 'Oczekiwany efekt: ', s.output),
      el('div', { class: 'worksheet-fields' }, field(s, 'action', 'Działanie'), field(s, 'owner', 'Właściciel'), field(s, 'deadline', 'Termin'), field(s, 'evidence', 'Dowód wykonania')),
    ))),
  );
  resizer?.observe(sheet);
  return sheet;
}

// ─── 6.2 Priorytety ───────────────────────────────────────

function priorityTable(items, caption) {
  return compareTable({
    caption,
    head: PRIORITY_HEAD,
    rows: items.map(p => ({ th: p.action, cells: [p.effort, p.impact, p.cost, p.timeToComplete] })),
    minWidth: 750,
  });
}

// ─── Render ───────────────────────────────────────────────

export function renderPlan() {
  const [s1, s2] = getModule(MODULE_ID).sections;

  return el('div', { class: 'module-page' },
    moduleHeader(MODULE_ID),

    section({ id: s1.id, title: s1.title, intro: INTRO_STEPS, block: 'process' },
      process(STEPS.map(stepItem), { direction: 'vertical' }),
      worksheet(),
    ),

    section({ id: s2.id, title: s2.title, intro: INTRO_PRIORITIES, block: 'compareTable', tone: 'tint' },
      el('h3', { class: 'sub-h' }, 'Szybkie efekty'),
      priorityTable(PRIORITY_MAP.quickWins, 'Szybkie efekty: wysiłek, efekt, koszt i czas'),
      el('h3', { class: 'sub-h' }, 'Działania długoterminowe'),
      priorityTable(PRIORITY_MAP.longTerm, 'Działania długoterminowe: wysiłek, efekt, koszt i czas'),
    ),

    moduleFooter(MODULE_ID),
  );
}
