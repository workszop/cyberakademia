/**
 * SYMULATORY - dane do symulatorów (js/demos/)
 * Modele są uproszczone i ilustracyjne. Nie oceniają czytelnika.
 */

// ── Ścieżka ataku (4.1) ─────────────────────────────────────────────────────

// Warstwy, które czytelnik może włączać i wyłączać (id z DEFENSE_LAYERS)
export const ATTACK_DEFENCES = [
  { id: 'ngfw', label: 'NGFW' },
  { id: 'edr', label: 'EDR' },
  { id: 'segmentation', label: 'Segmentacja' },
  { id: 'mfa', label: 'MFA' },
  { id: 'pam-layer', label: 'PAM' },
  { id: 'vuln-mgmt-layer', label: 'Patching' },
  { id: 'siem-layer', label: 'SIEM' },
  { id: 'backup', label: 'Backup 3-2-1' },
];

// Kroki odpowiadają kolejno ATTACK_SCENARIOS[].attackChain
export const ATTACK_PATHS = {
  'ransomware-attack': {
    steps: [
      { stoppedBy: [], limitedBy: ['ngfw'] },
      { stoppedBy: [], limitedBy: ['ngfw', 'edr'] },
      { stoppedBy: ['edr'], limitedBy: ['segmentation'] },
      { stoppedBy: [], limitedBy: ['mfa', 'pam-layer'] },
      { stoppedBy: [], limitedBy: ['backup'] },
    ],
    note: 'Backup ogranicza skutki ataku: pozwala odtworzyć dane bez płacenia okupu, jeśli kopia przetrwała atak, a odtwarzanie było wcześniej sprawdzone.',
  },
  'phishing-bec': {
    steps: [
      { stoppedBy: [], limitedBy: [] },
      { stoppedBy: [], limitedBy: [] },
      { stoppedBy: [], limitedBy: [] },
      { stoppedBy: [], limitedBy: [] },
    ],
    procedural: 'Ten atak zatrzymuje procedura: duży przelew na nowy rachunek potwierdza się telefonicznie, pod numerem znanym wcześniej, a nie podanym w e-mailu.',
    note: 'SPF, DKIM i DMARC chronią prawdziwą domenę firmy, ale nie domenę tylko do niej podobną. MFA, IAM i SIEM pomagają w odmianie ataku, w której przestępca przejmuje prawdziwą skrzynkę prezesa.',
  },
  'apt-intrusion': {
    steps: [
      { stoppedBy: ['vuln-mgmt-layer'], limitedBy: ['ngfw'] },
      { stoppedBy: [], limitedBy: ['edr'] },
      { stoppedBy: [], limitedBy: ['segmentation', 'siem-layer', 'edr'] },
      { stoppedBy: [], limitedBy: ['pam-layer'] },
      { stoppedBy: [], limitedBy: ['ngfw', 'siem-layer'] },
    ],
    note: 'Żadna warstwa nie zatrzyma APT w 100%. Załatana brama VPN zamyka to wejście, ale grupa APT szuka wtedy innego.',
  },
  'supply-chain-scenario': {
    steps: [
      { stoppedBy: [], limitedBy: [] },
      { stoppedBy: [], limitedBy: [] },
      { stoppedBy: [], limitedBy: [] },
      { stoppedBy: ['edr'], limitedBy: ['siem-layer'] },
      { stoppedBy: [], limitedBy: ['segmentation', 'ngfw'] },
    ],
    note: 'Pierwsze trzy kroki dzieją się u dostawcy, poza zasięgiem Twoich zabezpieczeń. Dlatego NIS2 i DORA wymagają oceny bezpieczeństwa dostawców.',
  },
};

// ── Podział odpowiedzialności w chmurze (4.5) ───────────────────────────────
// Według modelu odpowiedzialności Microsoft (źródło: cloudShared w editorial.js).
// o = Twoja organizacja, s = wspólnie, p = dostawca; kolejność: onprem, iaas, paas, saas

export const CLOUD_MODELS = [
  { value: 'onprem', label: 'Własna serwerownia', hint: 'Wszystko, od budynku po dane, utrzymuje organizacja.' },
  { value: 'iaas', label: 'IaaS', hint: 'Np. maszyny wirtualne w chmurze. Dostawca daje sprzęt i centrum danych.' },
  { value: 'paas', label: 'PaaS', hint: 'Np. baza danych lub platforma aplikacji jako usługa. Dostawca prowadzi też system operacyjny.' },
  { value: 'saas', label: 'SaaS', hint: 'Np. poczta i pakiet biurowy w chmurze. Dostawca prowadzi gotową aplikację.' },
];

export const RESPONSIBILITY_ROWS = [
  { label: 'Dane i ich klasyfikacja', owners: 'oooo' },
  { label: 'Konta i tożsamości', owners: 'oooo' },
  { label: 'Urządzenia użytkowników', owners: 'oooo' },
  { label: 'Aplikacje', owners: 'oosp' },
  { label: 'Kontrole sieciowe', owners: 'oosp' },
  { label: 'Infrastruktura tożsamości (katalog, logowanie)', owners: 'ooss' },
  { label: 'System operacyjny', owners: 'oopp' },
  { label: 'Serwery, sieć fizyczna, centrum danych', owners: 'oppp' },
];

// ── Odporność MFA na ataki (4.6) ────────────────────────────────────────────
// y = chroni, p = częściowo, n = nie chroni; kolejność metod jak w MFA_METHODS

export const MFA_METHODS = [
  { id: 'password', label: 'Samo hasło' },
  { id: 'sms', label: 'Kod SMS' },
  { id: 'totp', label: 'Kod z aplikacji (TOTP)' },
  { id: 'push', label: 'Powiadomienie push' },
  { id: 'fido2', label: 'Klucz FIDO2 / passkey' },
];

export const MFA_ATTACKS = [
  {
    id: 'stuffing',
    label: 'Hasła z wycieków',
    description: 'Przestępca próbuje logować się hasłami wykradzionymi z innych serwisów (credential stuffing).',
    ratings: 'nyyyy',
    why: [
      'Hasło z wycieku wystarcza do zalogowania.',
      'Samo hasło nie wystarcza, potrzebny jest jeszcze kod z telefonu.',
      'Bez kodu z aplikacji hasło nic nie daje.',
      'Logowanie trzeba zatwierdzić na telefonie użytkownika.',
      'Logowanie wymaga klucza, którego przestępca nie ma.',
    ],
  },
  {
    id: 'simswap',
    label: 'Przejęcie numeru (SIM swap)',
    description: 'Przestępca przekonuje operatora, żeby przeniósł numer ofiary na jego kartę SIM.',
    ratings: 'nnyyy',
    why: [
      'Bez drugiego czynnika nic nie zatrzymuje przestępcy, który zna hasło.',
      'Kody SMS trafiają na przejęty numer.',
      'Kody powstają w aplikacji na urządzeniu użytkownika, a nie w sieci operatora.',
      'Powiadomienie trafia do aplikacji na urządzeniu, a nie na numer telefonu.',
      'Klucz jest związany z urządzeniem, a nie z numerem telefonu.',
    ],
  },
  {
    id: 'aitm',
    label: 'Phishing przez pośrednika (AiTM)',
    description: 'Fałszywa strona na bieżąco przekazuje do prawdziwej wszystko, co wpisze użytkownik, i przejmuje zalogowaną sesję.',
    ratings: 'nnnny',
    why: [
      'Hasło trafia prosto do przestępcy.',
      'Użytkownik wpisuje kod na fałszywej stronie, a ta od razu przekazuje go dalej.',
      'Kod z aplikacji przechodzi przez fałszywą stronę tak samo jak kod SMS.',
      'Użytkownik zatwierdza logowanie, które sam rozpoczął na fałszywej stronie.',
      'Klucz sprawdza adres strony i nie zaloguje się na fałszywej domenie.',
    ],
  },
  {
    id: 'fatigue',
    label: 'Zasypywanie prośbami (MFA fatigue)',
    description: 'Przestępca zna hasło i wysyła dziesiątki próśb o zatwierdzenie logowania, aż zmęczony użytkownik je zatwierdzi.',
    ratings: 'nyypy',
    why: [
      'Przestępca zna hasło, więc loguje się od razu.',
      'Użytkownik musiałby sam przekazać kod przestępcy; kliknięcie nie wystarczy.',
      'Kod trzeba przepisać, nie da się go zatwierdzić jednym kliknięciem.',
      'Jedno nieuważne kliknięcie wpuszcza przestępcę. Dopasowanie numeru (wpisanie w telefonie liczby z ekranu logowania) mocno ogranicza to ryzyko.',
      'Klucza trzeba fizycznie użyć przy logowaniu, więc nie ma prośby do zatwierdzenia.',
    ],
  },
];

// ── Macierz ryzyka 5×5 (1.3) ────────────────────────────────────────────────
// l = prawdopodobieństwo, i = skutek (1–5). Wartości ilustracyjne.
// mitigated: pozycja po wdrożeniu kontroli (strategia „obniżaj”).

export const RISK_POSITIONS = {
  podatnosc: { short: 'Krytyczna podatność bez poprawki', inherent: { l: 4, i: 4 }, mitigated: { l: 2, i: 4 } },
  ransomware: { short: 'Ransomware: odtworzenie za 5 mln PLN', inherent: { l: 3, i: 5 }, mitigated: { l: 2, i: 3 } },
  legacy: { short: 'Stary system bez wsparcia', inherent: { l: 3, i: 4 }, mitigated: { l: 2, i: 4 } },
  'chmura-medyczna': { short: 'Dane medyczne w niezbadanej chmurze', inherent: { l: 3, i: 5 }, mitigated: { l: 2, i: 4 } },
  phishing: { short: 'Kliknięcie w link phishingowy', inherent: { l: 5, i: 3 }, mitigated: { l: 3, i: 3 } },
};

// ── Zegar zgłoszeń incydentu (2.2) ──────────────────────────────────────────
// Terminy sprawdzone 21.12.2026 w tekstach: NIS2 art. 23 ust. 4, rozporządzenie
// delegowane 2025/301 art. 5, RODO art. 33 i 34. T+0 = wykrycie incydentu.

export const CLOCK_SCENARIOS = [
  {
    id: 'bank',
    label: 'Awaria systemu w banku',
    assumption: 'Założenie: bank jest podmiotem finansowym w rozumieniu DORA, a awaria została sklasyfikowana jako poważny incydent związany z ICT. Zgłoszenia trafiają do KNF według DORA, która w tym zakresie ma pierwszeństwo przed NIS2 i KSC.',
    regimes: ['dora'],
  },
  {
    id: 'szpital',
    label: 'Ransomware w szpitalu',
    assumption: 'Założenie: szpital jest podmiotem kluczowym lub ważnym w rozumieniu KSC, a atak zaszyfrował dane pacjentów. Incydent zgłasza się do właściwego CSIRT według KSC, a naruszenie ochrony danych osobno do UODO według RODO.',
    regimes: ['ksc', 'rodo'],
  },
  {
    id: 'laptop',
    label: 'Kradzież niezaszyfrowanego laptopa',
    assumption: 'Założenie: firma nie podlega KSC ani DORA, a na laptopie były niezaszyfrowane dane klientów. Obowiązki zgłoszenia wynikają tylko z RODO.',
    regimes: ['rodo'],
  },
];

export const CLOCK_NOTES = {
  ksc: 'Jeśli incydent wciąż trwa, gdy mija termin sprawozdania końcowego, w tym terminie składa się sprawozdanie z postępów, a końcowe w ciągu miesiąca od zakończenia obsługi incydentu.',
  dora: 'Wstępne powiadomienie trzeba złożyć w 4 h od sklasyfikowania incydentu jako poważny, ale nie później niż 24 h od powzięcia wiedzy o incydencie. Kolejne terminy liczą się od poprzedniego zgłoszenia. Przesuń suwak klasyfikacji i zobacz, jak to zmienia termin wstępnego powiadomienia.',
  rodo: 'Zgłoszenie do UODO po 72 h nadal jest wymagane, ale musi wyjaśniać przyczyny opóźnienia. Osoby, których dane dotyczą, zawiadamia się bez zbędnej zwłoki, gdy naruszenie może powodować wysokie ryzyko dla ich praw i wolności. Przepis nie podaje liczby godzin.',
};

// ── Talia komunikatów do ćwiczenia sztabowego (3.7) ─────────────────────────
// Scenariusz: ransomware w firmie, która jest podmiotem kluczowym w rozumieniu KSC.

export const INJECT_ROLES = [
  { id: 'zarzad', label: 'Zarząd' },
  { id: 'ciso', label: 'CISO' },
  { id: 'dpo', label: 'IOD (DPO)' },
  { id: 'komunikacja', label: 'Komunikacja' },
  { id: 'prawnik', label: 'Dział prawny' },
];

export const INJECT_CARDS = [
  {
    at: 'T+0 h',
    text: 'SOC zgłasza, że na kilkunastu serwerach pliki mają nowe rozszerzenie, a w katalogach pojawiła się notatka z żądaniem okupu.',
    prompts: {
      zarzad: 'Kto podejmuje decyzje w tym incydencie i kiedy zbiera się zespół kryzysowy?',
      ciso: 'Co izolujecie od razu, a co zostawiacie włączone, żeby zachować ślady do analizy?',
      dpo: 'Czy na zaszyfrowanych serwerach są dane osobowe i skąd to wiecie?',
      komunikacja: 'Co mówicie pracownikom, zanim ktoś z zewnątrz zacznie pytać?',
      prawnik: 'Od którego momentu liczycie terminy zgłoszeń i kto zapisuje godziny decyzji?',
    },
  },
  {
    at: 'T+2 h',
    text: 'Kopie zapasowe dostępne z sieci też są zaszyfrowane. Ostatnia kopia offline ma sześć dni.',
    prompts: {
      zarzad: 'Które procesy firma musi utrzymać ręcznie albo w trybie awaryjnym przez kilka dni?',
      ciso: 'Ile potrwa odtworzenie z kopii offline i czy ktoś to kiedyś sprawdzał?',
      dpo: 'Których danych z ostatnich sześciu dni może nie dać się odtworzyć?',
      komunikacja: 'Jak wytłumaczyć klientom opóźnienia bez zgadywania przyczyny?',
      prawnik: 'Co umowy z klientami mówią o opóźnieniach i przerwach w usługach?',
    },
  },
  {
    at: 'T+5 h',
    text: 'Dziennikarz lokalnego portalu dzwoni do recepcji: „Słyszeliśmy, że padły wam systemy. To atak hakerski?”',
    prompts: {
      zarzad: 'Kto jest jedynym rzecznikiem firmy w tej sprawie?',
      ciso: 'Jakich informacji technicznych nie wolno teraz ujawnić, bo pomogłyby przestępcom?',
      dpo: 'Czy wiecie już coś pewnego o danych klientów, czy to za wcześnie?',
      komunikacja: 'Jak brzmi pierwsze zdanie dla dziennikarza i kiedy obiecujecie kolejną informację?',
      prawnik: 'Które sformułowania w oświadczeniu mogą później zaszkodzić firmie w sporze?',
    },
  },
  {
    at: 'T+20 h',
    text: 'Termin wczesnego ostrzeżenia do CSIRT mija za 4 godziny. Zespół techniczny wciąż nie wie, jak przestępcy weszli do sieci.',
    prompts: {
      zarzad: 'Czy zatwierdzacie zgłoszenie z niepełnymi informacjami?',
      ciso: 'Co wiecie na pewno, a co jest na razie hipotezą?',
      dpo: 'Czy równolegle przygotowujecie zgłoszenie naruszenia do UODO?',
      komunikacja: 'Czy zespół rozumie, że zgłoszenie to obowiązek, a nie przyznanie się do winy?',
      prawnik: 'Kto podpisuje zgłoszenie i jak dokumentujecie godzinę wysłania?',
    },
  },
  {
    at: 'T+30 h',
    text: 'Przestępcy publikują na swojej stronie próbkę skradzionych plików: skany umów i listę klientów z adresami e-mail.',
    prompts: {
      zarzad: 'Czy to zmienia waszą ocenę skali incydentu i skład zespołu kryzysowego?',
      ciso: 'Jak sprawdzicie, czy próbka naprawdę pochodzi z waszych systemów?',
      dpo: 'Czy trzeba zawiadomić klientów, których dane wyciekły, i co ma się znaleźć w zawiadomieniu?',
      komunikacja: 'Klienci mogą się o tym dowiedzieć z mediów. Co publikujecie w ciągu godziny?',
      prawnik: 'Kto w firmie może zdecydować o jakimkolwiek kontakcie z przestępcami i na jakiej podstawie?',
    },
  },
  {
    at: 'T+48 h',
    text: 'Odtwarzanie z kopii offline zatrzymuje się w połowie: część plików jest uszkodzona.',
    prompts: {
      zarzad: 'Jaki jest plan awaryjny i ile kosztuje każdy kolejny dzień przestoju?',
      ciso: 'Czy da się odbudować systemy z innych źródeł i ile to potrwa?',
      dpo: 'Czy trwała utrata danych zmienia zgłoszenie do UODO?',
      komunikacja: 'Jak korygujecie wcześniej podany termin przywrócenia usług?',
      prawnik: 'Za dobę mija termin zgłoszenia incydentu do CSIRT. Co w nim uzupełniacie po tej informacji?',
    },
  },
  {
    at: 'T+72 h',
    text: 'Główny dostawca usług IT pyta, czy ma odciąć połączenie z waszą siecią, i prosi o oficjalną informację na piśmie.',
    prompts: {
      zarzad: 'Kto rozmawia z dostawcami i partnerami biznesowymi?',
      ciso: 'Jakie wskaźniki ataku przekazujecie partnerom, żeby mogli sprawdzić swoje systemy?',
      dpo: 'Czy dostawca przetwarza dane w waszym imieniu i czy sam musi coś zgłosić?',
      komunikacja: 'Jeden komunikat dla wszystkich partnerów czy osobne wersje?',
      prawnik: 'Co umowa z dostawcą mówi o obowiązkach obu stron w razie incydentu?',
    },
  },
  {
    at: 'T+7 dni',
    text: 'Systemy działają. Zarząd prosi o wnioski z incydentu na najbliższe posiedzenie rady nadzorczej.',
    prompts: {
      zarzad: 'Które decyzje z ostatniego tygodnia podjęlibyście dziś inaczej?',
      ciso: 'Jakie zmiany techniczne zatrzymałyby ten atak wcześniej albo ograniczyły jego skutki?',
      dpo: 'Czy naruszenie jest opisane w wewnętrznym rejestrze i kto pilnuje zawiadomień klientów?',
      komunikacja: 'Co mówicie publicznie o wnioskach, a co zostaje wewnątrz firmy?',
      prawnik: 'Kiedy mija termin sprawozdania końcowego do CSIRT i kto je przygotowuje?',
    },
  },
];

// ── Dobór modelu SOC (3.3) ──────────────────────────────────────────────────
// Wagi ilustracyjne: wynik = Σ waga × (wartość suwaka − 3). Dodatnia waga oznacza,
// że wysoka wartość czynnika przemawia za danym modelem.

export const SOC_FACTORS = [
  { id: 'size', label: 'Wielkość organizacji', low: 'mała', high: 'duża' },
  { id: 'budget', label: 'Budżet na bezpieczeństwo', low: 'skromny', high: 'duży' },
  { id: 'coverage', label: 'Potrzeba monitoringu 24/7', low: 'w godzinach pracy', high: 'całodobowo' },
  { id: 'sensitivity', label: 'Wrażliwość danych', low: 'niska', high: 'bardzo wysoka' },
];

export const SOC_WEIGHTS = {
  inhouse: { size: 1, budget: 1.5, coverage: -0.5, sensitivity: 1.5 },
  mssp: { size: -1, budget: -1, coverage: 1.5, sensitivity: -1 },
  hybrid: { size: 0.5, budget: 0, coverage: 1, sensitivity: 0.5 },
};
