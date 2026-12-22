// ============================================================
// CyberAkademia - course.js
// Single source of truth for course structure: modules, groups,
// layers, section lists. Used by the shell, Start, footers and store.
// ============================================================

// ─── Layers ───────────────────────────────────────────────

export const LAYERS = {
  base:  { id: 'base',  name: 'Podstawy' },
  reg:   { id: 'reg',   name: 'Regulacje' },
  org:   { id: 'org',   name: 'Organizacja' },
  tech:  { id: 'tech',  name: 'Technologia' },
  synth: { id: 'synth', name: 'W praktyce' },
  ref:   { id: 'ref',   name: 'Materiały' },
};

// ─── Modules ──────────────────────────────────────────────

const MODULES = [
  {
    id: 'fundamenty',
    num: 1,
    route: '#/fundamenty',
    title: 'Fundamenty',
    fullTitle: 'Fundamenty cyberbezpieczeństwa',
    layer: 'base',
    icon: 'shield',
    time: { basic: 5, full: 15 },
    lead: 'Gdy firma traci dostęp do plików, praca może stanąć. Co jeszcze może się zdarzyć i jak ocenić skutki?',
    desc: 'Co możemy stracić?',
    sections: [
      { id: '1.1', title: 'Co może się stać z danymi?' },
      { id: '1.2', title: 'Jak rozpoznać zagrożenie?' },
      { id: '1.3', title: 'Którym ryzykiem zająć się najpierw?' },
      { id: '1.4', title: 'Co może pójść nie tak przy użyciu AI?' },
    ],
  },
  {
    id: 'regulacje',
    num: 2,
    route: '#/regulacje',
    title: 'Regulacje',
    fullTitle: 'Przepisy i normy',
    layer: 'reg',
    icon: 'clipboard-list',
    time: { basic: 7, full: 17 },
    lead: 'Sprawdź, które wymagania mogą dotyczyć Twojej firmy i kiedy trzeba zgłosić incydent.',
    desc: 'Które przepisy nas dotyczą?',
    sections: [
      { id: '2.1', title: 'Gdzie szukać wymagań dla firmy?' },
      { id: '2.2', title: 'Które zasady dotyczą firmy?' },
      { id: '2.3', title: 'Które daty są ważne dla firmy?' },
      { id: '2.4', title: 'Co sprawdzić w ramach NIS2 i KSC?' },
      { id: '2.5', title: 'DORA: zasady dla sektora finansowego' },
      { id: '2.6', title: 'Kto dba o bezpieczeństwo, a kto o ochronę danych?' },
    ],
  },
  {
    id: 'organizacja',
    num: 3,
    route: '#/organizacja',
    title: 'Organizacja',
    fullTitle: 'Ludzie i podział zadań',
    layer: 'org',
    icon: 'building-2',
    time: { basic: 6, full: 22 },
    lead: 'Alarm pojawia się w środku nocy. Kto go sprawdzi, kto podejmie decyzję i kto poinformuje klientów?',
    desc: 'Kto podejmuje decyzje?',
    sections: [
      { id: '3.1', title: 'Kto podejmuje decyzje?' },
      { id: '3.2', title: 'Kto sprawdza alarmy?' },
      { id: '3.3', title: 'Własny zespół czy usługa zewnętrzna?' },
      { id: '3.4', title: 'Jak reagować na incydent?' },
      { id: '3.5', title: 'Jak uporządkować pracę nad bezpieczeństwem?' },
      { id: '3.6', title: 'Co zespół robi regularnie?' },
      { id: '3.7', title: 'Co powiedzieć w czasie kryzysu?' },
      { id: '3.8', title: 'Co jeśli dostawca przestanie działać?' },
    ],
  },
  {
    id: 'technologia',
    num: 4,
    route: '#/technologia',
    title: 'Technologia',
    fullTitle: 'Jak działają zabezpieczenia',
    layer: 'tech',
    icon: 'cpu',
    time: { basic: 8, full: 28 },
    lead: 'Zobacz, które zabezpieczenia pomagają wykryć problem, które ograniczają szkody, a które pozwalają wrócić do pracy.',
    desc: 'Co dają zabezpieczenia?',
    sections: [
      { id: '4.1', title: 'Dlaczego jedno zabezpieczenie nie wystarczy?' },
      { id: '4.2', title: 'Jakie zadanie ma wykonać narzędzie?' },
      { id: '4.3', title: 'Czy wystarczy być w firmowej sieci?' },
      { id: '4.4', title: 'Czy odzyskamy dane na czas?' },
      { id: '4.5', title: 'Kto za co odpowiada w chmurze?' },
      { id: '4.6', title: 'Jak chronić pocztę i konta?' },
      { id: '4.7', title: 'Kiedy odłączenie urządzenia zagraża ludziom?' },
    ],
  },
  {
    id: 'integracja',
    num: 5,
    route: '#/integracja',
    title: 'Reakcja na atak',
    fullTitle: 'Jak to działa razem',
    layer: 'synth',
    icon: 'layers',
    time: { basic: 8, full: 15 },
    lead: 'Prześledź decyzje zespołu od pierwszego alarmu do przywrócenia pracy. Sprawdź, jak przepisy, ludzie i narzędzia łączą się w praktyce.',
    desc: 'Jak firma reaguje na atak?',
    sections: [
      { id: '5.1', title: 'Czy pamiętamy o całym cyklu?' },
      { id: '5.2', title: 'Jak połączyć obowiązek, osobę i narzędzie?' },
      { id: '5.3', title: 'Przykład: ktoś zaszyfrował firmowe pliki' },
      { id: '5.4', title: 'Jak naprawić typowe błędy?' },
      { id: '5.5', title: 'Na jakim etapie jest firma?' },
    ],
  },
  {
    id: 'plan',
    num: 6,
    route: '#/plan',
    title: 'Plan wdrożenia',
    fullTitle: 'Plan wdrożenia',
    layer: 'synth',
    icon: 'map',
    time: { basic: 3, full: 9 },
    lead: 'Wybierz pierwsze działania. W arkuszu zapisz, kto je wykona, do kiedy i jak sprawdzicie wynik.',
    desc: 'Co zrobimy najpierw?',
    sections: [
      { id: '6.1', title: 'Co zrobimy najpierw?' },
      { id: '6.2', title: 'Co można zacząć teraz, a co wymaga budżetu?' },
    ],
  },
  {
    id: 'slownik',
    num: null,
    route: '#/slownik',
    title: 'Słownik',
    fullTitle: 'Słownik cyberbezpieczeństwa',
    layer: 'ref',
    icon: 'book-open',
    time: null,
    lead: 'Wpisz skrót lub słowo, żeby znaleźć wyjaśnienie.',
    desc: 'Pojęcia z kursu od A do Z.',
    sections: [],
  },
];

// ─── Groups (sidebar order) ───────────────────────────────

export const GROUPS = [
  { id: 'podstawy',  title: 'Podstawy',     modules: ['fundamenty'] },
  { id: 'warstwy',   title: 'Trzy warstwy', modules: ['regulacje', 'organizacja', 'technologia'], relations: ['wymusza', 'sięga po'] },
  { id: 'synteza',   title: 'W praktyce',      modules: ['integracja', 'plan'] },
  { id: 'materialy', title: 'Materiały',    modules: ['slownik'] },
];

// ─── Routes ───────────────────────────────────────────────

export const START_ROUTE = '#/';

const ROUTE_ALIASES = {
  '#/spiecie': '#/integracja',
  '#/sciezka': '#/plan',
};

/**
 * Reading time in minutes (about 180 words a minute): 'basic' is the text visible
 * on opening the page, 'full' includes every expandable part. Simulators are extra.
 */
export function readingTime(mod, { full = false } = {}) {
  if (!mod.time) return '';
  return full
    ? `podstawy ok. ${mod.time.basic} min, ze szczegółami ok. ${mod.time.full} min`
    : `ok. ${mod.time.basic} min`;
}

// Modules that count toward reading progress (have sections).
export const COURSE_MODULES = MODULES.filter(m => m.sections.length > 0);

// ─── Lookups ──────────────────────────────────────────────

export function getModule(id) {
  return MODULES.find(m => m.id === id) || null;
}

export function getModuleByRoute(route) {
  return MODULES.find(m => m.route === route) || null;
}

export function getGroupOf(moduleId) {
  return GROUPS.find(g => g.modules.includes(moduleId)) || null;
}

/** Previous / next module in course order (Słownik excluded). */
export function getNeighbours(moduleId) {
  const i = COURSE_MODULES.findIndex(m => m.id === moduleId);
  if (i === -1) return { prev: null, next: null };
  return { prev: COURSE_MODULES[i - 1] || null, next: COURSE_MODULES[i + 1] || null };
}

/** Normalises a hash like '#/regulacje?s=2.3' → { route, params }. */
export function parseHash(hash) {
  const raw = hash && hash.startsWith('#/') ? hash : START_ROUTE;
  const [path, query = ''] = raw.split('?');
  const route = ROUTE_ALIASES[path] || path;
  const params = Object.fromEntries(new URLSearchParams(query));
  return { route, params };
}
