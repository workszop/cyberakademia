/**
 * SYMULATORY - dane do symulatorów (js/demos/)
 * Modele są uproszczone i ilustracyjne. Nie oceniają czytelnika.
 */

// ── Ścieżka ataku (4.1) ─────────────────────────────────────────────────────

// Warstwy, które czytelnik może włączać i wyłączać (id z DEFENSE_LAYERS)
export const ATTACK_DEFENCES = [
  { id: 'ngfw', label: 'Zapora sieciowa' },
  { id: 'edr', label: 'Ochrona komputerów' },
  { id: 'segmentation', label: 'Podział sieci' },
  { id: 'mfa', label: 'Dodatkowe potwierdzenie logowania' },
  { id: 'pam-layer', label: 'Ochrona kont administratorów' },
  { id: 'vuln-mgmt-layer', label: 'Poprawki systemu' },
  { id: 'siem-layer', label: 'Analiza zdarzeń' },
  { id: 'backup', label: 'Kopie zapasowe' },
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
    note: 'Kopia pomoże odzyskać dane, jeśli przetrwała atak i wcześniej sprawdzono odtwarzanie.',
  },
  'phishing-bec': {
    steps: [
      { stoppedBy: [], limitedBy: [] },
      { stoppedBy: [], limitedBy: [] },
      { stoppedBy: [], limitedBy: [] },
      { stoppedBy: [], limitedBy: [] },
    ],
    procedural: 'Przed dużym przelewem na nowy rachunek zadzwoń pod znany wcześniej numer, nie ten z wiadomości.',
    note: 'Adres podobny do firmowego może należeć do oszusta. To inna sytuacja niż przejęcie prawdziwej skrzynki.',
  },
  'apt-intrusion': {
    steps: [
      { stoppedBy: ['vuln-mgmt-layer'], limitedBy: ['ngfw'] },
      { stoppedBy: [], limitedBy: ['edr'] },
      { stoppedBy: [], limitedBy: ['segmentation', 'siem-layer', 'edr'] },
      { stoppedBy: [], limitedBy: ['pam-layer'] },
      { stoppedBy: [], limitedBy: ['ngfw', 'siem-layer'] },
    ],
    note: 'Poprawka zamyka tę drogę do systemu. Nie wyklucza jednak innych prób włamania.',
  },
  'supply-chain-scenario': {
    steps: [
      { stoppedBy: [], limitedBy: [] },
      { stoppedBy: [], limitedBy: [] },
      { stoppedBy: [], limitedBy: [] },
      { stoppedBy: ['edr'], limitedBy: ['siem-layer'] },
      { stoppedBy: [], limitedBy: ['segmentation', 'ngfw'] },
    ],
    note: 'Pierwsze trzy zdarzenia mają miejsce u dostawcy. Zabezpieczenia w Twojej firmie jeszcze ich nie widzą.',
  },
};

// ── Podział odpowiedzialności w chmurze (4.5) ───────────────────────────────
// Według modelu odpowiedzialności Microsoft (źródło: cloudShared w editorial.js).
// o = Twoja organizacja, s = wspólnie, p = dostawca; kolejność: onprem, iaas, paas, saas

export const CLOUD_MODELS = [
  { value: 'onprem', label: 'Własna serwerownia', hint: 'Wszystko, od budynku po dane, utrzymuje organizacja.' },
  { value: 'iaas', label: 'Infrastruktura (IaaS)', hint: 'Np. maszyny wirtualne w chmurze. Dostawca daje sprzęt i centrum danych.' },
  { value: 'paas', label: 'Platforma (PaaS)', hint: 'Np. baza danych lub platforma aplikacji jako usługa. Dostawca prowadzi też system operacyjny.' },
  { value: 'saas', label: 'Gotowa aplikacja (SaaS)', hint: 'Np. poczta i pakiet biurowy w chmurze. Dostawca prowadzi gotową aplikację.' },
];

export const RESPONSIBILITY_ROWS = [
  { label: 'Dane i ich klasyfikacja', owners: 'oooo' },
  { label: 'Konta i tożsamości', owners: 'oooo' },
  { label: 'Urządzenia użytkowników', owners: 'oooo' },
  { label: 'Aplikacje', owners: 'oosp' },
  { label: 'Zabezpieczenia sieci', owners: 'oosp' },
  { label: 'System logowania i spis użytkowników', owners: 'ooss' },
  { label: 'System operacyjny', owners: 'oopp' },
  { label: 'Serwery, sieć fizyczna, centrum danych', owners: 'oppp' },
];

// ── Odporność MFA na ataki (4.6) ────────────────────────────────────────────
// y = chroni, p = częściowo, n = nie chroni; kolejność metod jak w MFA_METHODS

export const MFA_METHODS = [
  { id: 'password', label: 'Samo hasło' },
  { id: 'sms', label: 'Kod SMS' },
  { id: 'totp', label: 'Kod z aplikacji' },
  { id: 'push', label: 'Potwierdzenie w telefonie' },
  { id: 'fido2', label: 'Klucz bezpieczeństwa lub klucz dostępu' },
];

export const MFA_ATTACKS = [
  {
    id: 'stuffing',
    label: 'Hasła z wycieków',
    description: 'Przestępca próbuje logować się hasłami wykradzionymi z innych serwisów.',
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
    label: 'Przejęcie numeru telefonu',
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
    label: 'Fałszywa strona logowania',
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
    label: 'Seria próśb o potwierdzenie',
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
  podatnosc: { short: 'Poważna luka w programie', inherent: { l: 4, i: 4 }, mitigated: { l: 2, i: 4 } },
  ransomware: { short: 'Kosztowna utrata dostępu do plików', inherent: { l: 3, i: 5 }, mitigated: { l: 2, i: 3 } },
  legacy: { short: 'Stary system bez wsparcia', inherent: { l: 3, i: 4 }, mitigated: { l: 2, i: 4 } },
  'chmura-medyczna': { short: 'Dane medyczne w niesprawdzonej usłudze chmurowej', inherent: { l: 3, i: 5 }, mitigated: { l: 2, i: 4 } },
  phishing: { short: 'Kliknięcie w fałszywy link', inherent: { l: 5, i: 3 }, mitigated: { l: 3, i: 3 } },
};

// ── Zegar zgłoszeń incydentu (2.2) ──────────────────────────────────────────
// Terminy sprawdzone 22.12.2026 w tekstach: KSC art. 11, 12b i 44, rozporządzenie
// delegowane 2025/301 art. 5, RODO art. 33 i 34. T+0 = wykrycie incydentu.

export const CLOCK_SCENARIOS = [
  {
    id: 'bank',
    label: 'Awaria systemu w banku',
    assumption: 'W tym przykładzie bank sklasyfikował awarię jako poważny incydent informatyczny. Zgłasza go do KNF według DORA, a nie ponownie według KSC.',
    regimes: ['dora'],
  },
  {
    id: 'szpital',
    label: 'Zaszyfrowane pliki w szpitalu',
    assumption: 'W tym przykładzie szpital należy do grupy podmiotów kluczowych i stosuje już zasady z ustawy o KSC. Napastnicy zaszyfrowali dane pacjentów. Zakładamy, że szpital musi zgłosić incydent do CSIRT, a naruszenie danych do UODO.',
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
  ksc: 'Wyślij zgłoszenie przez S46 do zespołu CSIRT dla swojej branży. Dopóki nie ogłosi gotowości, zgłoszenia przyjmuje zwykle CSIRT NASK, GOV lub MON. Jeśli w dniu składania sprawozdania nadal pracujecie nad incydentem, opisz dotychczasowe postępy. Na sprawozdanie końcowe masz miesiąc od zakończenia tych prac.',
  dora: 'W tym przykładzie bank uznaje awarię za poważny incydent w pierwszej dobie. Od tej decyzji ma 4 h na powiadomienie KNF. Musi też zdążyć przed upływem 24 h od chwili, gdy dowiedział się o awarii. Kolejne terminy liczy od wysłania poprzedniego zgłoszenia.',
  rodo: 'Zakładamy, że naruszenie wymaga zgłoszenia. Zgłoś je bez zbędnej zwłoki. Po 72 h wyjaśnij też przyczynę opóźnienia. Osoby zagrożone powiadamia się osobno, gdy ryzyko dla ich praw lub wolności jest wysokie.',
};

// ── Talia komunikatów do ćwiczenia sztabowego (3.7) ─────────────────────────
// Scenariusz: ransomware w firmie, która jest podmiotem kluczowym w rozumieniu KSC.

export const INJECT_ROLES = [
  { id: 'zarzad', label: 'Zarząd' },
  { id: 'ciso', label: 'Osoba kierująca bezpieczeństwem' },
  { id: 'dpo', label: 'Inspektor ochrony danych' },
  { id: 'komunikacja', label: 'Komunikacja' },
  { id: 'prawnik', label: 'Dział prawny' },
];

export const INJECT_CARDS = [
  {
    at: 'T+0 h',
    text: 'Zespół bezpieczeństwa zgłasza, że na kilkunastu serwerach pliki mają nowe rozszerzenie, a w katalogach pojawiła się notatka z żądaniem okupu.',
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
    text: 'Kopie zapasowe dostępne z sieci też są zaszyfrowane. Ostatnia kopia odłączona od sieci ma sześć dni.',
    prompts: {
      zarzad: 'Które procesy firma musi utrzymać ręcznie albo w trybie awaryjnym przez kilka dni?',
      ciso: 'Ile potrwa odtworzenie z kopii odłączonej od sieci i czy ktoś to kiedyś sprawdzał?',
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
    text: 'Odtwarzanie z kopii odłączonej od sieci zatrzymuje się w połowie: część plików jest uszkodzona.',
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
  { id: 'coverage', label: 'Kiedy potrzebujemy nadzoru?', low: 'w godzinach pracy', high: 'całodobowo' },
  { id: 'sensitivity', label: 'Wrażliwość danych', low: 'niska', high: 'bardzo wysoka' },
];

export const SOC_WEIGHTS = {
  inhouse: { size: 1, budget: 1.5, coverage: -0.5, sensitivity: 1.5 },
  mssp: { size: -1, budget: -1, coverage: 1.5, sensitivity: -1 },
  hybrid: { size: 0.5, budget: 0, coverage: 1, sensitivity: 0.5 },
};

// ── Które przepisy sprawdzić najpierw? (2.2) ────────────────────────────────
// Branże według załączników nr 1 i 2 do ustawy o KSC (Dz.U. 2026 poz. 252)
// i art. 2 DORA. Bez progów wielkości: odsyłamy do art. 5 ustawy.

export const LAW_SECTORS = [
  { id: 'essential', group: 'essential', label: 'Energia, transport, zdrowie, woda, infrastruktura cyfrowa', examples: 'energia, transport, ochrona zdrowia, woda pitna i ścieki, infrastruktura cyfrowa, zarządzanie usługami informatycznymi i telekomunikacyjnymi, przestrzeń kosmiczna' },
  { id: 'important', group: 'important', label: 'Produkcja, żywność, chemia, odpady, poczta', examples: 'wybrane rodzaje produkcji, żywność, chemikalia, odpady, usługi pocztowe, platformy handlowe i wyszukiwarki, badania naukowe' },
  { id: 'finance', group: 'finance', label: 'Finanse', examples: 'banki, ubezpieczyciele, instytucje płatnicze, firmy inwestycyjne' },
  { id: 'public', group: 'public', label: 'Administracja publiczna', examples: 'urzędy, samorządy i inne podmioty publiczne' },
  { id: 'other', group: 'none', label: 'Inna', examples: 'np. handel stacjonarny, gastronomia, usługi dla ludności' },
];

export const LAW_SIZES = [
  { value: 'small', label: 'Mikro lub mała' },
  { value: 'large', label: 'Średnia lub duża' },
];

export const LAW_STATUS = {
  check: 'sprawdź najpierw',
  maybe: 'może dotyczyć',
  unlikely: 'raczej nie dotyczy',
};

export const LAW_TEXTS = {
  ksc: {
    essential: 'Ta branża jest w załączniku nr 1 do ustawy. Sprawdź w nim rodzaj działalności, a w art. 5 wielkość firmy i wyjątki.',
    important: 'Ta branża jest w załączniku nr 2 do ustawy. Sprawdź w nim rodzaj działalności, a w art. 5 wielkość firmy i wyjątki.',
    small: 'Sprawdź, czy ustawa obejmuje firmy tej wielkości. W niektórych przypadkach wielkość nie ma znaczenia, np. gdy firma świadczy usługi DNS, które łączą nazwy stron z ich adresami w sieci.',
    public: 'Załączniki wymieniają rodzaje podmiotów publicznych. Tu wielkość zwykle nie decyduje.',
    finance: 'Banki i infrastruktura rynków finansowych też są w załączniku nr 1. Ryzyko informatyczne i zgłaszanie incydentów reguluje jednak przede wszystkim DORA.',
    supplier: 'Branży nie ma w załącznikach, ale klient objęty ustawą może wpisać do umowy wymagania bezpieczeństwa.',
    none: 'Tej branży nie ma w załącznikach. Sprawdź jeszcze wyjątki w art. 5 i to, czy firma nie prowadzi dodatkowej działalności.',
  },
  dora: {
    finance: 'Sprawdź w art. 2 DORA, czy na liście jest Twój rodzaj instytucji finansowej. Niektóre mniejsze instytucje mają mniej obowiązków albo w ogóle nie podlegają tym przepisom.',
    supplier: 'To instytucja finansowa odpowiada za przestrzeganie DORA. Dlatego w umowie z dostawcą usług informatycznych lub telekomunikacyjnych określa, czego od niego wymaga (art. 30).',
    none: 'DORA dotyczy sektora finansowego i jego dostawców usług informatycznych i telekomunikacyjnych.',
  },
  rodo: {
    yes: 'RODO obowiązuje niezależnie od branży i wielkości firmy. Naruszenie danych osobowych może wymagać zgłoszenia do UODO.',
    no: 'Sprawdź to jeszcze raz: dane osobowe to także lista pracowników, adresy e-mail klientów i nagrania z kamer.',
  },
};
