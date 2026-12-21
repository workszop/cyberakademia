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
