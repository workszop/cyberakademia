// ============================================================
// CyberAkademia - modules/organizacja.js
// Module 3: roles, SOC, incident response, governance, processes.
// Reading material only; data sourced from js/content/organizacja.js
// ============================================================

import { el } from '../dom.js';
import { getModule } from '../course.js';
import {
  moduleHeader, moduleFooter, section, eyebrow, bullets, callout,
  compareTable, process, numberedList, hierarchy, labelled, facts, sourceLink, moreInfo,
} from '../sections.js';
import {
  ROLES,
  SOC_COMPONENTS,
  SOC_MODELS,
  IR_PHASES,
  PROCESSES,
  GOVERNANCE_FRAMEWORKS,
  CRISIS_COMMS,
  SUPPLIER_RISK,
} from '../content/organizacja.js';
import { renderInjectDeck } from '../demos/inject-deck.js';
import { renderSocExplorer } from '../demos/soc-explorer.js';

// ─── Constants ────────────────────────────────────────────

const MODULE_ID = 'organizacja';

// Tiers of the role hierarchy, derived from ROLES[].reports_to
const ROLE_TIERS = [
  { title: 'Nadzór', ids: ['zarzad'] },
  { title: 'Raportują do zarządu', ids: ['ciso', 'cso-cio-cto', 'dpo'] },
  { title: 'Raportują do CISO', ids: ['analitycy'] },
];

// Groups of SOC components (the zones of the former "Zbuduj swój SOC")
const SOC_GROUPS = [
  { id: 'people', label: 'Ludzie' },
  { id: 'processes', label: 'Procesy' },
  { id: 'technology', label: 'Technologia' },
];

const INTROS = {
  '3.1': 'Jasny podział odpowiedzialności ułatwia decyzję i eskalację problemu.',
  '3.2': 'SOC łączy ludzi, ustalone działania i narzędzia do wykrywania oraz obsługi zagrożeń.',
  '3.3': 'Wybór modelu zależy od potrzeb, budżetu i tego, jaką kontrolę nad działaniem chcesz zachować.',
  '3.4': 'Siedem etapów prowadzi od przygotowania do odtworzenia usług i wyciągnięcia wniosków.',
  '3.5': 'Ramy pracy porządkują bezpieczeństwo, ale same nie są przepisami prawa.',
  '3.6': 'Regularne procesy łączą ludzi, decyzje i narzędzia.',
  '3.7': 'W kryzysie najważniejsze są fakty, jeden rzecznik i przewidywalny rytm informacji.',
  '3.8': 'Ocena dostawcy obejmuje dostęp, dowody bezpieczeństwa, umowę i plan na zmianę usługi.',
};

// ─── Render: sections ─────────────────────────────────────

function renderRoles(s) {
  const levels = ROLE_TIERS.map(tier => ({
    title: tier.title,
    items: tier.ids
      .map(id => ROLES.find(r => r.id === id))
      .filter(Boolean)
      .map(r => ({
        title: r.name,
        text: r.summary || r.responsibility,
        detail: [
          r.reports_to ? labelled('Raportuje do: ', r.reports_to) : null,
          bullets(r.keyActions),
          r.trap ? callout({ title: 'Pułapka', text: r.trap, tone: 'warn', iconName: 'alert-triangle' }) : null,
        ].filter(Boolean),
      })),
  }));
  return section({ ...s, intro: INTROS[s.id], block: 'hierarchy' }, hierarchy(levels));
}

function renderSocComponents(s) {
  const summaries = {
    people: 'Jedna osoba odbiera alarm, a w trudniejszych przypadkach prosi o pomoc specjalistę.',
    processes: 'Instrukcje mówią, co zrobić po wykryciu konkretnego typu problemu.',
    technology: 'Narzędzia zbierają sygnały, pomagają je łączyć i ograniczają skutki ataku.',
  };
  const prompts = ['Jak podzielić dyżury?', 'Jakie instrukcje przygotować?', 'Jakie narzędzia pomagają zespołowi?'];
  const groups = SOC_GROUPS.flatMap((g, index) => [
    el('h3', { class: 'sub-h' }, g.label),
    el('p', { class: 'group-summary' }, summaries[g.id]),
    moreInfo(prompts[index],
      SOC_COMPONENTS[g.id].map(c => el('article', {}, el('h4', {}, c.name), el('p', {}, c.description), el('p', {}, c.detail)))),
  ]);
  return section({ ...s, intro: INTROS[s.id], block: 'numberedList', tone: 'tint' },
    callout({
      title: 'Ktoś loguje się z nowego urządzenia o 2:00 w nocy.',
      text: 'Czy pracownik jest w podróży, czy ktoś przejął jego konto? Sam alarm tego nie rozstrzyga.',
      iconName: 'eye',
    }),
    groups,
  );
}

function renderSocModels(s) {
  const table = compareTable({
    caption: 'Porównanie modeli SOC',
    head: ['Model', 'Zalety', 'Wady', 'Dla kogo'],
    rows: SOC_MODELS.map(m => ({
      th: el('b', {}, m.name),
      cells: [bullets(m.pros), bullets(m.cons), [m.bestFor, m.relatedConcept ? labelled('Warto wiedzieć: ', m.relatedConcept) : null]],
    })),
  });
  const shortTradeoffs = facts([
    { label: 'Własny zespół', value: 'Firma ma większą kontrolę, ale sama organizuje dyżury i zastępstwa.' },
    { label: 'Usługa zewnętrzna', value: 'Można zacząć szybciej. Trzeba ustalić, do czego dostawca ma dostęp.' },
    { label: 'Model mieszany', value: 'Firma i dostawca dzielą pracę. Potrzebują jasnych zasad przekazywania alarmów.' },
  ]);
  return section({ ...s, intro: INTROS[s.id], block: 'compareTable' },
    shortTradeoffs,
    moreInfo('Sprawdź model na przykładzie', renderSocExplorer()),
    moreInfo('Pełne porównanie zalet i ograniczeń', table),
  );
}

function renderIrCycle(s) {
  const questions = ['Co przygotować przed incydentem?','Komu przekazać alarm?','Jak ustalić skalę zdarzenia?','Jak ograniczyć szkody?','Co trzeba usunąć?','Jak sprawdzić, czy usługi działają?','Jak wykorzystać wnioski?'];
  const steps = IR_PHASES.map((p, i) => ({
    num: i + 1,
    title: p.name,
    text: p.summary || p.description,
    detailLabel: questions[i],
    detail: [
      el('p', {}, p.detail),
      p.regulatoryLink ? labelled('Wymóg: ', p.regulatoryLink) : null,
    ].filter(Boolean),
  }));
  return section({ ...s, intro: INTROS[s.id], block: 'process' }, el('p', {}, 'Terminy zgłoszeń mogą już biec w czasie analizy. ', el('a', { href: '#/regulacje?s=2.2' }, 'Sprawdź zegar zgłoszeń')), process(steps, { direction: 'vertical' }));
}

function renderGovernance(s) {
  const table = compareTable({
    caption: 'Porównanie ram ładu',
    head: ['Rama', 'Opis', 'Kiedy użyć', 'Mocne strony'],
    rows: GOVERNANCE_FRAMEWORKS.map(fw => ({
      th: el('b', {}, fw.name),
      cells: [[fw.description, fw.relation ? el('p', {}, fw.relation) : null], fw.useCase, bullets(fw.strengths)],
    })),
  });
  const shortTradeoffs = facts(GOVERNANCE_FRAMEWORKS.map(fw => ({
    label: fw.name,
    value: fw.summary,
  })));
  return section({ ...s, intro: INTROS[s.id], block: 'compareTable', tone: 'wash' },
    shortTradeoffs,
    moreInfo('Porównaj trzy podejścia', table),
  );
}

function renderProcesses(s) {
  const items = PROCESSES.map(p => ({
    title: p.name,
    summary: p.summary || p.description,
    detailLabel: 'Co obejmuje ten proces?',
    detail: [
      el('p', {}, p.fullDescription),
      p.regulatoryReq ? labelled('Wymóg regulacyjny: ', p.regulatoryReq) : null,
      p.keyMetrics?.length ? el('div', {}, eyebrow('Mierniki'), bullets(p.keyMetrics)) : null,
    ].filter(Boolean),
  }));
  return section({ ...s, intro: INTROS[s.id], block: 'numberedList' }, numberedList(items));
}

function renderCrisisComms(s) {
  const c = CRISIS_COMMS;
  return section({ ...s, intro: 'Przykład komunikatu: „Usługa nie działa. Sprawdzamy przyczynę. Kolejną informację podamy o 14:00”.', block: 'injectDeck', tone: 'tint' },
    facts(c.principles.slice(0, 4).map(p => ({ label: p.title, value: p.summary }))),
    moreInfo('Dla zespołu kryzysowego', facts(c.principles.slice(4).map(p => ({ label: p.title, value: p.summary })))),
    moreInfo(c.exerciseTitle,
      el('p', {}, c.exercise),
      renderInjectDeck(),
    ),
    el('p', { class: 'source-note' }, c.sourceNote, sourceLink('nist80061')),
  );
}

function renderSupplierRisk(s) {
  const r = SUPPLIER_RISK;
  const primary = [r.items[0], r.items[1], r.items[2], r.items[5]].filter(Boolean);
  const secondary = [r.items[3], r.items[4]].filter(Boolean);
  const secondaryDetails = el('div', { class: 'detail-stack' }, secondary.map(item =>
    moreInfo(item.title,
      el('p', {}, item.summary),
      item.detail ? el('p', {}, item.detail) : null,
    ),
  ));
  return section({ ...s, intro: 'Sprawdź, od których usług zależy praca firmy i czy masz plan na wypadek ich utraty.', block: 'numberedList' },
    numberedList(primary),
    el('p', {}, r.intro),
    secondaryDetails,
    el('p', { class: 'source-note' }, r.sourceNote,
      sourceLink('nis2SupplyChain'), ' · ', sourceLink('doraThirdParty'), ' · ', sourceLink('nist800161'), ' · ', sourceLink('cisaSbom')),
  );
}

const RENDERERS = {
  '3.1': renderRoles,
  '3.2': renderSocComponents,
  '3.3': renderSocModels,
  '3.4': renderIrCycle,
  '3.5': renderGovernance,
  '3.6': renderProcesses,
  '3.7': renderCrisisComms,
  '3.8': renderSupplierRisk,
};

// ─── Render: page ─────────────────────────────────────────

export function renderOrganizacja() {
  const mod = getModule(MODULE_ID);
  const sections = mod.sections.map(s => RENDERERS[s.id]({ id: s.id, title: s.title }));
  return el('div', { class: 'module-page' }, moduleHeader(MODULE_ID), ...sections, moduleFooter(MODULE_ID));
}
