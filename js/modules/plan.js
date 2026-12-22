// ============================================================
// CyberAkademia - modules/plan.js
// Module 6: implementation plan - seven steps "od czego zacząć"
// and the priority map (quick wins vs. long-term actions).
// ============================================================

import { el } from '../dom.js';
import { getModule } from '../course.js';
import { moduleHeader, moduleFooter, section, compareTable, chips, bullets, eyebrow, labelled, sourceLink } from '../sections.js';
import { STEPS, PRIORITY_MAP } from '../content/sciezka.js';
import { setLeaveGuard } from '../shell.js';
import { loadEntries, saveEntry, clearEntries } from '../worksheet.js';

// ─── Constants ────────────────────────────────────────────

const MODULE_ID = 'plan';

const INTRO_STEPS =
  'To przykładowy plan, nie lista wymogów prawnych. Dopasuj kolejność i terminy do swojej firmy.';

const INTRO_PRIORITIES =
  'Wybierz działania, które ograniczą najważniejsze ryzyka w Twojej firmie. Rozwiń wiersz, aby porównać koszty i nakład pracy.';

const PRIORITY_HEAD = ['Działanie', 'Oczekiwany efekt'];

// Sources for the regulations each step's regulatoryLink names: [source key, label]
const STEP_SOURCES = {
  1: [['kscAct', 'KSC'], ['dora', 'DORA'], ['rodoAct', 'RODO']],
  2: [['kscAct', 'KSC']],
  3: [['kscAct', 'KSC'], ['dora', 'DORA']],
  4: [['ksc', 'Harmonogram KSC']],
  5: [['kscReporting', 'KSC: art. 11 i 44'], ['doraReporting', 'DORA: terminy zgłoszeń']],
  6: [['kscAct', 'KSC'], ['dora', 'DORA']],
  7: [['ksc', 'Harmonogram KSC'], ['dora', 'DORA']],
};

const LEAVE_PROMPT = 'Przeglądarka nie zapisała wpisów w arkuszu i znikną one po opuszczeniu strony. Opuścić stronę?';
const CLEAR_PROMPT = 'Usunąć wszystkie wpisy z arkusza? Tego nie da się cofnąć.';

const STATUS = {
  empty: 'Wpisy zapiszą się tylko w tej przeglądarce. Nie trafią na żaden serwer.',
  restored: 'Wpisy przywrócone z tej przeglądarki. Na wspólnym komputerze wyczyść je po pracy.',
  saved: 'Wpisy zapisane w tej przeglądarce.',
  failed: 'Przeglądarka nie pozwala zapisać wpisów. Wydrukuj arkusz lub zapisz go jako PDF przed opuszczeniem strony.',
  cleared: 'Arkusz jest pusty.',
};

// ─── 6.1 Od czego zacząć ──────────────────────────────────

function worksheet() {
  const status = el('p', { class: 'worksheet-status', role: 'status', 'aria-live': 'polite' });
  const saved = loadEntries();
  const inputs = [];
  let unsaved = false;

  const setStatus = key => { if (status.textContent !== STATUS[key]) status.textContent = STATUS[key]; };
  const hasNotes = () => inputs.some(i => i.value.trim());
  const atRisk = () => unsaved && inputs[0]?.isConnected && hasNotes();
  const fit = input => {
    input.style.height = 'auto';
    input.style.height = input.scrollHeight + 'px';
  };
  // Only when the browser refused to store the entries: warn before in-app
  // navigation and before closing or reloading the tab
  const onBeforeUnload = e => {
    if (!inputs[0]?.isConnected) { window.removeEventListener('beforeunload', onBeforeUnload); return; }
    if (atRisk()) e.preventDefault();
  };
  let guarded = false;
  const guard = () => {
    if (guarded) return;
    guarded = true;
    setLeaveGuard(() => !atRisk() || window.confirm(LEAVE_PROMPT));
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
    input.value = mirror.textContent = saved[id] || '';
    inputs.push(input);
    input.addEventListener('input', () => {
      mirror.textContent = input.value;
      fit(input);
      unsaved = !saveEntry(id, input.value);
      if (unsaved) guard();
      setStatus(unsaved ? 'failed' : 'saved');
      clearBtn.hidden = !hasNotes();
    });
    return el('div', { class: `worksheet-field worksheet-${key}` }, el('label', { for: id }, title), input, mirror);
  };
  const clearBtn = el('button', { type: 'button', class: 'btn btn-ghost worksheet-clear', 'data-action': 'clear-worksheet', hidden: true }, 'Wyczyść');
  clearBtn.addEventListener('click', () => {
    if (!window.confirm(CLEAR_PROMPT)) return;
    if (!clearEntries()) { setStatus('failed'); return; }
    unsaved = false;
    inputs.forEach(input => {
      input.value = '';
      input.nextElementSibling.textContent = '';
      input.style.height = '';
    });
    setStatus('cleared');
    // Move focus first: hiding the focused button would drop it to <body>
    toggleFields.focus();
    clearBtn.hidden = true;
  });
  const toggleFields = el('button', { type: 'button', class: 'btn', 'aria-controls': 'worksheet-steps' });
  const setOpen = open => {
    toggleFields.setAttribute('aria-expanded', String(open));
    toggleFields.textContent = open ? 'Zwiń pola arkusza' : 'Wypełnij arkusz';
    sheet.dataset.editing = String(open);
    if (open) inputs.forEach(input => { if (input.value) fit(input); });
  };
  toggleFields.addEventListener('click', () => setOpen(toggleFields.getAttribute('aria-expanded') !== 'true'));
  const sheet = el('div', { id: 'worksheet', class: 'implementation-worksheet', 'data-worksheet': '7-steps', 'data-editing': 'false', 'aria-labelledby': 'worksheet-title' },
    el('div', { class: 'worksheet-head' },
      el('h3', { id: 'worksheet-title' }, 'Arkusz wdrożenia: 7 kroków'),
      toggleFields,
      el('button', { class: 'btn worksheet-print', type: 'button', 'data-action': 'print-worksheet', onclick: () => window.print() }, 'Drukuj arkusz'),
      clearBtn,
    ),
    status,
    el('ol', { class: 'worksheet-steps', id: 'worksheet-steps' }, STEPS.map(s => {
      const detail = el('details', { class: 'worksheet-step-detail' },
        el('summary', {}, 'Jak to sprawdzić?'),
        el('p', { class: 'worksheet-detail-copy' }, s.detail),
        s.keyQuestions?.length ? el('div', { class: 'worksheet-detail-questions' },
          el('b', {}, 'Pytania kontrolne'),
          bullets(s.keyQuestions),
        ) : null,
        s.tools?.length ? el('div', { class: 'worksheet-detail-tools' },
          eyebrow('Przydatne materiały'),
          chips(s.tools),
        ) : null,
        s.regulatoryLink ? labelled('Zakres prawny: ', [
          s.regulatoryLink, ' ',
          (STEP_SOURCES[s.n] || []).flatMap(([key, label]) => [sourceLink(key, label), ' · ']),
          el('a', { href: '#/regulacje?s=2.2' }, 'Terminy i źródła'),
        ]) : null,
      );
      const fields = el('div', { class: 'worksheet-fields' },
          field(s, 'action', 'Co zrobimy?'),
          field(s, 'owner', 'Kto odpowiada?'),
          field(s, 'deadline', 'Do kiedy?'),
          field(s, 'evidence', 'Po czym poznamy, że gotowe?'),
      );
      return el('li', { 'data-worksheet-step': s.n },
        el('h4', {}, `${s.n}. ${s.name}`),
        el('p', { class: 'worksheet-description' }, s.description),
        el('p', { class: 'worksheet-outcome' }, 'Rezultat: ', s.output),
        detail, fields,
      );
    })),
  );
  // Saved entries reopen the worksheet, so the reader sees them at once
  setOpen(hasNotes());
  setStatus(hasNotes() ? 'restored' : 'empty');
  clearBtn.hidden = !hasNotes();
  resizer?.observe(sheet);
  return sheet;
}

// ─── 6.2 Priorytety ───────────────────────────────────────

function priorityTable(items, caption) {
  return compareTable({
    caption,
    head: PRIORITY_HEAD,
    rows: items.map(p => ({
      th: p.action,
      cells: [p.impact],
      detail: [
        el('p', {}, `Nakład pracy: ${p.effort}.`),
        el('p', {}, `Koszt: ${p.cost}.`),
      ],
    })),
    minWidth: 640,
  });
}

// ─── Render ───────────────────────────────────────────────

export function renderPlan() {
  const [s1, s2] = getModule(MODULE_ID).sections;

  return el('div', { class: 'module-page' },
    moduleHeader(MODULE_ID),

    section({ id: s1.id, title: s1.title, intro: INTRO_STEPS, block: 'process' },
      worksheet(),
    ),

    section({ id: s2.id, title: s2.title, intro: INTRO_PRIORITIES, block: 'compareTable', tone: 'tint' },
      el('h3', { class: 'sub-h' }, 'Możesz zacząć teraz'),
      priorityTable(PRIORITY_MAP.quickWins, 'Pierwsze działania i ich efekty'),
      el('h3', { class: 'sub-h' }, 'Większe projekty'),
      priorityTable(PRIORITY_MAP.longTerm, 'Projekty wymagające budżetu i przygotowania'),
    ),

    moduleFooter(MODULE_ID),
  );
}
