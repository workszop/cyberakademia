// ============================================================
// CyberAkademia - modules/technologia.js
// Module 4: defence in depth, tools by category, Zero Trust, backup 3-2-1
// Reading material only: sections composed from js/sections.js blocks.
// ============================================================

import { el } from '../dom.js';
import { getModule } from '../course.js';
import {
  moduleHeader, moduleFooter, section,
  layerStack, numberedList, compareTable, split, propertyColumns, statStrip,
  flow, chips, callout, facts, sectionDomId, sourceLink, bullets,
  moreInfo,
} from '../sections.js';
import {
  DEFENSE_LAYERS,
  ATTACK_SCENARIOS,
  SOC_TOOLS,
  NETWORK_TOOLS,
  IDENTITY_TOOLS,
  DATA_PROTECTION,
  OFFENSIVE_TESTING,
  CLOUD_RESPONSIBILITY,
  MAIL_IDENTITY,
  API_SECRETS,
  OT_SECURITY,
} from '../content/technologia.js';
import { renderAttackPath } from '../demos/attack-path.js';
import { renderBackup as renderBackupSim } from '../demos/backup.js';
import { renderSharedResponsibility } from '../demos/shared-responsibility.js';
import { renderMfaMatrix } from '../demos/mfa-matrix.js';

// ─── Constants ────────────────────────────────────────────

const MODULE_ID = 'technologia';

// Defence layers from the network edge inwards, backup as the last line.
const LAYER_ORDER = [
  'ngfw', 'waf', 'segmentation', 'iam-layer', 'mfa', 'pam-layer',
  'edr', 'vuln-mgmt-layer', 'siem-layer', 'dlp-layer', 'backup',
];

// Tools that are already described as a layer in 4.1 (tool id → layer id).
const SEE_LAYER = {
  siem: 'siem-layer',
  'edr-tool': 'edr',
  firewall: 'ngfw',
  'waf-tool': 'waf',
  'iam-tool': 'iam-layer',
  'mfa-tool': 'mfa',
  'pam-tool': 'pam-layer',
  'dlp-protection': 'dlp-layer',
  backup321: 'backup',
};

const TOOL_PRIORITIES = {
  siem: 'Łączy alarmy z wielu systemów.',
  soar: 'Wykonuje powtarzalne reakcje szybciej.',
  'edr-tool': 'Chroni komputery i serwery.',
  'xdr-tool': 'Łączy sygnały z komputerów, sieci i chmury.',
  'ndr-tool': 'Pokazuje nietypowy ruch między urządzeniami.',
  'mdr-tool': 'Daje zewnętrzny monitoring i pomoc w reakcji.',
  firewall: 'Filtruje połączenia i blokuje niebezpieczny ruch.',
  'ids-tool': 'Wykrywa podejrzany ruch i zgłasza alarm.',
  'ips-tool': 'Wykrywa i blokuje podejrzany ruch.',
  'waf-tool': 'Chroni strony i API przed atakami.',
  'vpn-tool': 'Daje zdalny dostęp do sieci lub aplikacji.',
  'iam-tool': 'Porządkuje konta i uprawnienia.',
  'mfa-tool': 'Dodaje potwierdzenie poza hasłem.',
  'pam-tool': 'Chroni konta administratorów.',
  'zero-trust': 'Sprawdza każde żądanie dostępu.',
};

const ZERO_TRUST_PRINCIPLES = [
  { title: 'Sprawdzaj za każdym razem', sub: '', text: 'Przed każdym dostępem sprawdź użytkownika, urządzenie i potrzebny zasób.' },
  { title: 'Daj tylko potrzebny dostęp', sub: '', text: 'Uprawnienia powinny wystarczyć do wykonania zadania i niczego więcej.' },
  { title: 'Załóż możliwość przejęcia', sub: '', text: 'Jeśli coś zostanie przejęte, ogranicz dostęp i zasięg szkód.' },
];

// ─── Helpers ──────────────────────────────────────────────

const orderedLayers = () => LAYER_ORDER.map(id => DEFENSE_LAYERS.find(l => l.id === id)).filter(Boolean);
const layerById = id => DEFENSE_LAYERS.find(l => l.id === id);
const layerNum = id => LAYER_ORDER.indexOf(id) + 1;
/** Layer rows are addressable like sub-headings: '4.1.3' → #s-4-1-3 */
const layerRef = id => `4.1.${layerNum(id)}`;

/** "MFA – uwierzytelnianie wieloskładnikowe" → "MFA" */
const shortName = layer => layer.name.split(' – ')[0];

function subHeading(num, text) {
  return el('h3', { class: 'sub-h no-terms', id: sectionDomId(num), tabindex: '-1' }, el('span', { class: 'mono' }, num), ' ', text);
}

/** In-page link; the shell scrolls to the target (section, sub-heading or layer row) and focuses it. */
function localLink(id, label) {
  return el('a', { href: `#/technologia?s=${id}`, class: 'local-reference' }, label);
}

function toolHead(name, full) {
  return el('span', {}, name);
}

function listText(arr, sep = ', ') {
  return Array.isArray(arr) && arr.length ? arr.join(sep) : '';
}

/** Cross-reference to a 4.1 layer, used instead of repeating its description. */
function seeLayer(toolId) {
  const layerId = SEE_LAYER[toolId];
  if (!layerId) return null;
  return { label: 'Zob. 4.1', value: localLink(layerRef(layerId), `Warstwa ${String(layerNum(layerId)).padStart(2, '0')}: ${layerById(layerId).name}. Co blokuje, a czego nie.`) };
}

function prosCons(t) {
  return [
    { label: 'Zalety', value: listText(t.pros, '; ') },
    { label: 'Ograniczenia', value: listText(t.cons, '; ') },
  ];
}

// ─── Render: 4.1 ──────────────────────────────────────────

function renderLayers(meta) {
  const scenarios = ATTACK_SCENARIOS.map(sc => ({
    title: sc.name,
    summary: sc.description,
    detail: [
      flow(sc.attackChain),
      sc.blockedBy.length ? el('div', {},
        el('p', {}, el('b', {}, 'Zatrzymują lub ograniczają:')),
        chips(sc.blockedBy.map(id => layerById(id)).filter(Boolean).map(shortName)),
      ) : null,
      el('p', {}, sc.explanation),
    ],
  }));

  return section({
    id: meta.id,
    title: meta.title,
    block: 'layerStack',
    intro: 'Nie ma jednego narzędzia, które zatrzyma każdy atak. Łączymy warstwy: od sieci, przez konta i urządzenia, po dane. Każda warstwa ogranicza inne ryzyko.',
  },
    renderAttackPath(),
    moreInfo('Pokaż 11 warstw obrony',
      layerStack(orderedLayers().map(l => ({
        id: sectionDomId(layerRef(l.id)),
        title: l.name,
        category: l.category,
        text: l.description,
        blocks: l.blocks,
        notBlocks: l.doesNotBlock,
      }))),
    ),
    moreInfo('Jak działa każda warstwa?', facts(orderedLayers().map(l => ({
      label: l.name,
      value: l.detail,
    })))),
    el('h3', { class: 'sub-h' }, 'Przykłady ataków'),
    el('p', { class: 'intro' }, 'Wybierz przykład, aby zobaczyć, co może zatrzymać atak, a co tylko ogranicza szkody.'),
    numberedList(scenarios),
  );
}

// ─── Render: 4.2 ──────────────────────────────────────────

function socTable() {
  return compareTable({
    caption: 'Narzędzia do wykrywania i reagowania',
    head: ['Narzędzie', 'Co robi', 'Najważniejsze'],
    rows: SOC_TOOLS.map(t => ({
      th: toolHead(t.name, t.full),
      cells: [t.description, TOOL_PRIORITIES[t.id] || 'Pomaga zespołowi wykrywać i obsługiwać incydenty.'],
      detail: facts([
        { label: 'Pełna nazwa', value: t.full },
        { label: 'Przykłady', value: listText(t.examples) },
        SEE_LAYER[t.id] ? seeLayer(t.id) : { label: 'Jak działa', value: t.howItWorks },
        { label: 'Obraz działania', value: t.analogy },
        ...prosCons(t),
      ]),
    })),
  });
}

function networkTable() {
  return compareTable({
    caption: 'Narzędzia sieciowe',
    head: ['Narzędzie', 'Co robi', 'Kiedy pomaga'],
    rows: NETWORK_TOOLS.map(t => ({
      th: toolHead(t.name, t.full),
      cells: [t.description, TOOL_PRIORITIES[t.id] || listText(t.useCases, '; ')],
      detail: facts([
        { label: 'Pełna nazwa', value: t.full },
        { label: 'Przykłady', value: listText(t.examples) },
        SEE_LAYER[t.id] ? seeLayer(t.id) : { label: 'Jak działa', value: t.detail },
        { label: 'Zastosowania', value: listText(t.useCases, '; ') },
      ]),
    })),
  });
}

function identityTable() {
  return compareTable({
    caption: 'Narzędzia tożsamości i dostępu',
    head: ['Narzędzie', 'Do czego służy', 'Przykłady'],
    rows: IDENTITY_TOOLS.map(t => {
      let pairs;
      if (t.id === 'zero-trust') {
        pairs = [
          { label: 'Pełna nazwa', value: t.full },
          { label: 'Filary', value: listText(t.pillars, '; ') },
          { label: 'Zob. 4.3', value: localLink('4.3', 'Stary model a Zero Trust i trzy zasady podejścia.') },
        ];
      } else if (t.id === 'pam-tool') {
        // Vault, JIT and session recording are in 4.1 – keep only what 4.1 lacks.
        pairs = [
          { label: 'Pełna nazwa', value: t.full },
          { label: 'Ponadto', value: 'Zasada czterech oczu przy krytycznych operacjach (multi-party approval) i automatyczne wykrywanie kont uprzywilejowanych (discovery).' },
          { label: 'Rola w Zero Trust', value: t.zeroTrustRelation },
          seeLayer(t.id),
        ];
      } else {
        // IAM and MFA: their own detail (lifecycle, factor types) is not repeated in 4.1.
        pairs = [
          { label: 'Pełna nazwa', value: t.full },
          { label: 'Jak działa', value: t.detail },
          { label: 'Rola w Zero Trust', value: t.zeroTrustRelation },
          seeLayer(t.id),
        ];
      }
      return {
        th: toolHead(t.name, t.full),
        cells: [t.description, t.priority || 'Porządkuje dostęp do zasobów organizacji.'],
        detail: facts(pairs),
      };
    }),
  });
}

function dataTable() {
  const [encryption, backup, dlp] = ['encryption', 'backup321', 'dlp-protection'].map(id => DATA_PROTECTION.find(t => t.id === id));
  return compareTable({
    caption: 'Ochrona danych',
    head: ['Obszar', 'Do czego służy', 'Najważniejsze'],
    rows: [
      {
        th: toolHead(encryption.name),
        cells: [
          'Chroni dane zapisane i przesyłane.',
          'Dwa różne cele: ochrona nośnika oraz ochrona przesyłu.',
        ],
        detail: facts(encryption.types.map(ty => ({
          label: ty.name,
          value: `${ty.description} ${ty.standards} ${ty.regulatoryReq}`,
        }))),
      },
      {
        th: toolHead(backup.name),
        cells: [backup.description, '3 kopie, 2 nośniki, 1 kopia poza siedzibą; offline lub niezmienialność jako osobne zabezpieczenie; testy odtwarzania.'],
        detail: facts([
          { label: 'Zob. 4.4', value: localLink('4.4', 'Zasada 3-2-1, rozszerzenie 3-2-1-1-0 oraz RPO i RTO.') },
          seeLayer(backup.id),
        ]),
      },
      {
        th: toolHead(dlp.name),
        cells: [dlp.description, dlp.prerequisites],
        detail: facts([
          { label: 'Kanały', value: listText(dlp.channels, '; ') },
          { label: 'Regulacje', value: dlp.regulatoryLink },
          seeLayer(dlp.id),
        ]),
      },
    ],
  });
}

function offensiveTable() {
  const byId = id => OFFENSIVE_TESTING.find(t => t.id === id);
  const pentest = byId('pentest');
  const red = byId('red-team');
  const blue = byId('blue-team');
  const tlpt = byId('tlpt');
  return compareTable({
    caption: 'Testowanie ofensywne',
    head: ['Forma', 'Na czym polega', 'Najważniejsze'],
    rows: [
      {
        th: toolHead(pentest.name),
        cells: [pentest.description, 'Black box, white box albo grey box; zakres określa umowa.'],
        detail: facts([
          ...pentest.types.map(ty => ({ label: ty.name, value: ty.description })),
          { label: 'Zakres', value: pentest.scope },
          { label: 'Częstotliwość', value: pentest.frequency },
          { label: 'Regulacje', value: pentest.regulatoryLink },
        ]),
      },
      {
        th: toolHead(red.name),
        cells: [red.description, red.vspentest],
        detail: facts([
          { label: 'Jak działa', value: red.detail },
          { label: 'Regulacje', value: red.regulatoryLink },
        ]),
      },
      {
        th: toolHead(blue.name),
        cells: [blue.description, 'Metryki: MTTD (czas wykrycia) i MTTC (czas opanowania).'],
        detail: facts([
          { label: 'Jak działa', value: blue.detail },
          { label: 'Purple team', value: blue.purpleTeam },
        ]),
      },
      {
        th: toolHead(tlpt.name, tlpt.full),
        cells: [tlpt.description, 'DORA: co najmniej raz na 3 lata dla instytucji wyznaczonych przez nadzór.'],
        detail: facts([
          { label: 'Jak działa', value: tlpt.detail },
          { label: 'TIBER-EU', value: tlpt.tiber },
          { label: 'Regulacje', value: tlpt.regulatoryLink },
        ]),
      },
    ],
  });
}

function renderTools(meta) {
  const intro = text => el('p', { class: 'intro' }, text);
  return section({
    id: meta.id,
    title: meta.title,
    block: 'compareTable',
    tone: 'tint',
    intro: 'Zacznij od problemu, nie od nazwy produktu. Wybierz pytanie, aby porównać narzędzia.',
  },
    moreInfo('Kto zauważy podejrzane zdarzenie?',
      subHeading('4.2.1', 'Wykrywanie i reagowanie (SOC)'),
      intro('Jedne narzędzia zbierają informacje, inne pomagają zespołowi reagować. Dyżur można też zlecić zewnętrznemu zespołowi.'),
      socTable(),
    ),
    moreInfo('Które połączenia dopuścić?',
      subHeading('4.2.2', 'Narzędzia sieciowe'),
      intro('Kontrolują ruch wchodzący do sieci, wychodzący z niej i krążący wewnątrz: od bramy, przez wykrywanie i blokowanie włamań, po ochronę stron i bezpieczny dostęp zdalny.'),
      networkTable(),
    ),
    moreInfo('Kto ma dostęp i na jak długo?',
      subHeading('4.2.3', 'Tożsamość i dostęp'),
      intro('Tu decydujemy, kto ma dostęp do czego i na jak długo. IAM porządkuje konta, MFA dodaje potwierdzenie poza hasłem, a PAM chroni konta administratorów.'),
      identityTable(),
    ),
    moreInfo('Jak chronić dane?',
      subHeading('4.2.4', 'Ochrona danych'),
      intro('Szyfrowanie chroni dane zapisane i przesyłane, kopie pomagają je odzyskać, a DLP pilnuje ich wysyłania. Najpierw określ, które dane są wrażliwe.'),
      dataTable(),
    ),
    moreInfo('Jak sprawdzić, czy ochrona działa?',
      subHeading('4.2.5', 'Kontrolowane testy ataku'),
      intro('Przed testem ustal jego zakres i kto odpowiada za poprawki.'),
      offensiveTable(),
    ),
    callout({
      title: API_SECRETS.title,
      iconName: 'key',
      text: [el('p', {}, API_SECRETS.text), bullets(API_SECRETS.points), el('p', { class: 'source-note' }, 'Zalecana praktyka. ', sourceLink('owaspSecrets'))],
    }),
  );
}

// ─── Render: 4.3 ──────────────────────────────────────────

function renderZeroTrust(meta) {
  const zt = IDENTITY_TOOLS.find(t => t.id === 'zero-trust');
  return section({
    id: meta.id,
    title: meta.title,
    block: 'split',
    intro: 'Zero Trust to sposób kontroli dostępu, nie produkt. Każde żądanie sprawdzamy, niezależnie od miejsca, z którego pochodzi.',
  },
    split({
      variant: 'versus',
      left: {
        eyebrow: 'Stary model',
        title: 'Zaufana sieć',
        sub: 'Po wejściu do sieci dostęp jest szeroki',
        tone: 'muted',
        body: el('p', {}, 'Jedno przejęte konto lub urządzenie może otworzyć drogę do wielu systemów.'),
      },
      right: {
        eyebrow: 'Nowy model',
        title: 'Zero Trust',
        sub: 'Każdy dostęp jest sprawdzany osobno',
        body: el('p', {}, 'Użytkownik dostaje tylko taki dostęp, jaki jest potrzebny do zadania.'),
      },
    }),
    moreInfo('Szczegóły różnicy między modelami', el('ul', {},
      el('li', {}, zt.oldModel.description),
      el('li', {}, zt.oldModel.weakness),
      el('li', {}, zt.newModel.description),
      el('li', {}, zt.newModel.benefit),
    )),
    el('h3', { class: 'sub-h' }, 'Trzy zasady'),
    propertyColumns(ZERO_TRUST_PRINCIPLES.map((p, i) => ({
      key: String(i + 1),
      title: p.title,
      sub: p.sub,
      body: el('p', {}, p.text),
    })), { cols: 3 }),
  );
}

// ─── Render: 4.4 ──────────────────────────────────────────

function renderBackup(meta) {
  const backup = DATA_PROTECTION.find(t => t.id === 'backup321');
  const [r3, r2, r1] = backup.rules;
  const testing = backup.extensions.find(e => e.name === 'Testowanie odtwarzania');
  const ext = backup.extensions.find(e => e.name === '3-2-1-1-0');
  return section({
    id: meta.id,
    title: meta.title,
    block: 'statStrip',
    intro: 'Kopie pomagają odzyskać dane po awarii lub ransomware. Nie chronią przed wyciekiem i nie gwarantują szybkiego powrotu do pracy. Odtwarzanie trzeba wcześniej sprawdzić.',
  },
    statStrip([
      { value: '3', label: 'kopie danych', sub: r3.explanation },
      { value: '2', label: 'różne nośniki', sub: r2.explanation },
      { value: '1', label: 'kopia poza siedzibą', sub: r1.explanation },
    ]),
    el('p', { class: 'source-note' }, 'Zalecana praktyka, nie samodzielny przepis prawa. ', sourceLink('backup')),
    callout({ title: 'Kopia bez testu odtwarzania nie wystarcza', text: testing.description, tone: 'warn', iconName: 'alert-triangle' }),
    moreInfo('Co dodaje zasada 3-2-1-1-0?', ext.description, ext.caveat, sourceLink('backupExtension')),
    el('h3', { class: 'sub-h' }, 'Dwa cele odtwarzania'),
    facts([
      { label: 'Maksymalna utrata danych (RPO)', value: backup.rtoRpo.rpo.text },
      { label: 'Maksymalny przestój (RTO)', value: backup.rtoRpo.rto.text },
    ]),
    renderBackupSim(),
  );
}

// ─── Render: 4.5 ──────────────────────────────────────────

function renderCloud(meta) {
  const c = CLOUD_RESPONSIBILITY;
  return section({ id: meta.id, title: meta.title, block: 'responsibilityMatrix', tone: 'tint', intro: 'Dostawca chmury przejmuje część pracy, ale nie całą odpowiedzialność. Dane, konta i urządzenia użytkowników pozostają po stronie organizacji w każdym modelu.' },
    renderSharedResponsibility(),
    moreInfo('Co sprawdzić przed wyborem usługi?', bullets(c.yours)),
    el('p', { class: 'source-note' }, c.sourceNote, sourceLink('cloudShared')),
  );
}

// ─── Render: 4.6 ──────────────────────────────────────────

function renderMailIdentity(meta) {
  const m = MAIL_IDENTITY;
  return section({ id: meta.id, title: meta.title, block: 'mfaMatrix', intro: 'Napastnik może podszyć się pod firmę albo przejąć prawdziwą skrzynkę. Domena i konto wymagają różnych zabezpieczeń.' },
    moreInfo('Jak sprawdza się nadawcę wiadomości?', facts(m.domain)),
    callout({ title: m.lookalikeTitle, text: m.lookalike, tone: 'warn', iconName: 'alert-triangle' }),
    el('h3', { class: 'sub-h' }, m.accountTitle),
    renderMfaMatrix(),
    el('p', {}, m.phishingResistant),
    el('p', { class: 'source-note' }, m.sourceNote, sourceLink('cisaMfa'), ' · ', sourceLink('dmarc')),
  );
}

// ─── Render: 4.7 ──────────────────────────────────────────

function renderOt(meta) {
  const o = OT_SECURITY;
  const side = (eyebrowText, d, tone) => ({ eyebrow: eyebrowText, title: d.title, sub: d.sub, tone, body: bullets(d.points) });
  return section({ id: meta.id, title: meta.title, block: 'split', tone: 'tint', intro: 'W fabryce, wodociągach i szpitalu system informatyczny może sterować fizycznym procesem i wpływać na bezpieczeństwo ludzi. Zasady znane z biura trzeba tam stosować ostrożnie.' },
    split({ variant: 'versus', left: side('IT', o.it, 'muted'), right: side('OT', o.ot) }),
    moreInfo('Jak chronić urządzenia przemysłowe?', bullets(o.practice)),
    callout({ title: o.irTitle, text: o.ir, tone: 'warn', iconName: 'alert-triangle' }),
    el('p', { class: 'source-note' }, o.sourceNote, sourceLink('nist80082')),
  );
}

// ─── Page ─────────────────────────────────────────────────

export function renderTechnologia() {
  const mod = getModule(MODULE_ID);
  const renderers = {
    '4.1': renderLayers,
    '4.2': renderTools,
    '4.3': renderZeroTrust,
    '4.4': renderBackup,
    '4.5': renderCloud,
    '4.6': renderMailIdentity,
    '4.7': renderOt,
  };
  return el('div', { class: 'module-page' },
    moduleHeader(MODULE_ID),
    ...mod.sections.map(s => renderers[s.id](s)),
    moduleFooter(MODULE_ID),
  );
}
