// ============================================================
// CyberAkademia - modules/fundamenty.js
// Module 1: CIA triad, most common threats, risk management.
// Reading material only: games became examples and tables.
// ============================================================

import { el } from '../dom.js';
import { getModule } from '../course.js';
import {
  moduleHeader, moduleFooter, section, propertyColumns, compareTable,
  numberedList, callout, bullets, eyebrow, labelled, sourceLink, moreInfo,
} from '../sections.js';
import { CIA_TRIAD, CIA_SCENARIOS, RISK_RESPONSES, RISK_SCENARIOS, AI_THREATS } from '../content/fundamenty.js';
import { THREATS } from '../content/threats.js';
import { renderRiskMatrix } from '../demos/risk-matrix.js';

// ─── Constants ────────────────────────────────────────────

const MODULE_ID = 'fundamenty';
const CIA_ORDER = ['C', 'I', 'A'];
const EXAMPLES_PER_PROPERTY = 2;

const INTRO_CIA =
  'Wyobraź sobie listę wypłat. Czy widzą ją tylko właściwe osoby? Czy kwoty i numery kont są poprawne? Czy da się ją otworzyć w dniu przelewów?';

const INTRO_THREATS =
  'Sześć zagrożeń powtarza się w wielu organizacjach. W tabeli zobaczysz, jak dochodzi do ataku, co się dzieje i co sprawdzić najpierw.';

const INTRO_RISK =
  'Ryzyka nie da się wyzerować. Oceń szansę zdarzenia i jego skutek, a potem wybierz: obniż, przenieś koszt, zaakceptuj albo unikaj działania.';

// ─── Helpers ──────────────────────────────────────────────

const label = text => el('div', { class: 'label' }, text);

/** "Naruszenie = wyciek danych. …" → "Wyciek danych. …" */
function violationText(raw) {
  const t = raw.replace(/^Naruszenie\s*=\s*/, '');
  return t.charAt(0).toUpperCase() + t.slice(1);
}

// ─── 1.1 Triada CIA ───────────────────────────────────────

function ciaColumn(key) {
  const p = CIA_TRIAD[key];
  const examples = CIA_SCENARIOS.filter(s => s.answer === key).slice(0, EXAMPLES_PER_PROPERTY);
  const detail = [
    labelled('Angielska nazwa: ', p.name),
    label('Pytania kontrolne'),
    bullets(p.questions || []),
    label('Pełna lista zabezpieczeń'),
    bullets(p.controls),
    label('Więcej przykładów'),
    examples.map(s => labelled(`${s.text} `, s.explanation, 'example')),
  ];
  return {
    key: String(CIA_ORDER.indexOf(key) + 1),
    title: p.namePL,
    sub: null,
    body: [
      el('p', {}, p.description),
      label('Naruszenie'),
      el('p', {}, violationText(p.violationExample)),
      label('Najważniejsze zabezpieczenia'),
      bullets(p.primaryControls || p.controls.slice(0, 3)),
      moreInfo('Jak to sprawdzić?', detail),
    ].flat(2).filter(Boolean),
  };
}

// ─── 1.2 Najczęstsze zagrożenia ───────────────────────────

function threatRows() {
  return THREATS.map(t => {
    return {
      th: el('div', { class: 'threat-row-head' },
        el('b', {}, t.name),
        el('span', { class: 'threat-summary' }, t.visible || t.front),
      ),
      detailLabel: `Szczegóły zagrożenia: ${t.name}`,
      cells: [t.entryPointShort || t.entryPoint, t.effectShort || t.effect, t.defenseShort || t.defense],
      detail: [
        labelled('Jak rozpoznać: ', t.detailLabel ? `${t.detailLabel}. ${t.front}` : t.front),
        labelled('Jak dochodzi do ataku: ', t.entryPoint),
        labelled('Pełny skutek: ', t.effect),
        labelled('Narusza: ', t.cia),
        labelled('Techniczna obrona: ', t.defense),
        labelled('Przykład: ', t.example, 'example'),
      ].filter(Boolean),
    };
  });
}

// ─── 1.3 Ryzyko ───────────────────────────────────────────

function riskItems() {
  return RISK_RESPONSES.map(r => {
    const cases = RISK_SCENARIOS.filter(s => s.correctResponse === r.id);
    return {
      title: r.name,
      summary: r.short || r.description,
      detail: [
        labelled('Kiedy wybrać: ', r.whenToUse),
        eyebrow('Przykłady'),
        bullets(r.examples),
        labelled('Koszt: ', r.cost),
        cases.length ? eyebrow('Przykład z praktyki') : null,
        ...cases.map(s => labelled(`${s.risk}. `, s.explanation, 'example')),
      ].filter(Boolean),
    };
  });
}

// ─── Render ───────────────────────────────────────────────

export function renderFundamenty() {
  const [s1, s2, s3, s4] = getModule(MODULE_ID).sections;

  return el('div', { class: 'module-page' },
    moduleHeader(MODULE_ID),

    section({ id: s1.id, title: s1.title, intro: INTRO_CIA, block: 'propertyColumns' },
      propertyColumns(CIA_ORDER.map(ciaColumn)),
    ),

    section({ id: s2.id, title: s2.title, intro: INTRO_THREATS, block: 'compareTable', tone: 'tint' },
      compareTable({
        caption: 'Najczęstsze zagrożenia: jak dochodzi do ataku, co się dzieje i co sprawdzić',
        head: ['Zagrożenie', 'Jak dochodzi do ataku', 'Co się dzieje', 'Co może pomóc'],
        rows: threatRows(),
        minWidth: 750,
      }),
    ),

    section({ id: s3.id, title: s3.title, intro: INTRO_RISK, block: 'numberedList' },
      callout({
        tone: 'key',
        iconName: 'bar-chart-2',
        title: 'Ryzyko = prawdopodobieństwo × skutek',
        text: 'Im większa szansa zdarzenia i im dotkliwszy skutek, tym wyższe ryzyko. Wybierz jedną z czterech odpowiedzi.',
      }),
      renderRiskMatrix(),
      numberedList(riskItems()),
    ),

    section({ id: s4.id, title: s4.title, intro: AI_THREATS.intro, block: 'propertyColumns', tone: 'tint' },
      propertyColumns(AI_THREATS.columns.map(c => ({
        key: c.key, title: c.title, sub: null,
        body: el('div', {},
          el('p', {}, c.body[0]),
          c.technicalTerm ? moreInfo(`${c.technicalTerm}: dodatkowy kontekst`, c.body.slice(1).map(t => el('p', {}, t))) : c.body.slice(1).map(t => el('p', {}, t)),
        ),
      }))),
      callout({ tone: 'key', iconName: 'check-circle', title: AI_THREATS.startTitle, text: AI_THREATS.start }),
      el('p', { class: 'source-note' }, AI_THREATS.sourceNote, sourceLink('owaspLlm')),
    ),

    moduleFooter(MODULE_ID),
  );
}
