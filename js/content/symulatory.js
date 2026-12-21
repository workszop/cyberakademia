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
