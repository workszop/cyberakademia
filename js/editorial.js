// ─── Provenance and organizational takeaways ───

export const SOURCES = {
  original: { label: 'Przewodnik źródłowy (PDF, 9.06.2026)', url: './cyberbezpieczenstwo-w-organizacjach_2026_06_09.md.pdf' },
  ksc: { label: 'Ministerstwo Cyfryzacji: harmonogram KSC', url: 'https://www.gov.pl/web/cyfryzacja/nowelizacja-ustawy-o-krajowym-systemie-cyberbezpieczenstwa-zaczyna-obowiazywac' },
  kscAct: { label: 'KSC: nowelizacja, Dz.U. 2026 poz. 252', url: 'https://eli.gov.pl/eli/DU/2026/252/ogl/pol' },
  kscReporting: { label: 'KSC: art. 11, 12c i 44, Dz.U. 2026 poz. 252', url: 'https://eli.gov.pl/eli/DU/2026/252/ogl/pol' },
  kscScope: { label: 'KSC: art. 5 i załączniki, Dz.U. 2026 poz. 252', url: 'https://eli.gov.pl/eli/DU/2026/252/ogl/pol' },
  nis1: { label: 'NIS: dyrektywa 2016/1148', url: 'https://eur-lex.europa.eu/eli/dir/2016/1148/oj/pol' },
  nis2: { label: 'NIS2: art. 23 i 34', url: 'https://eur-lex.europa.eu/eli/dir/2022/2555/oj/pol' },
  dora: { label: 'DORA: rozporządzenie 2022/2554', url: 'https://eur-lex.europa.eu/eli/reg/2022/2554/oj/pol' },
  doraReporting: { label: 'DORA: terminy, art. 5 rozporządzenia 2025/301', url: 'https://eur-lex.europa.eu/eli/reg_del/2025/301/oj/pol' },
  doraFines: { label: 'Polskie kary DORA: art. 18zm (PDF)', url: 'https://eli.gov.pl/api/acts/DU/2006/1119/text/U/D20061119Lj.pdf#page=80' },
  rodo: { label: 'UODO: art. 33 i 34 RODO', url: 'https://bip.uodo.gov.pl/pl/525/2584' },
  rodoAct: { label: 'RODO: art. 83', url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj/pol' },
  iso: { label: 'ISO: ISO/IEC 27001', url: 'https://www.iso.org/standard/27001' },
  backup: { label: 'CISA: zasada 3-2-1 (PDF)', url: 'https://www.cisa.gov/sites/default/files/publications/data_backup_options.pdf' },
  cloudShared: { label: 'Microsoft Learn: podział odpowiedzialności w chmurze', url: 'https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility' },
  cisaMfa: { label: 'CISA: MFA odporne na phishing (PDF)', url: 'https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf' },
  dmarc: { label: 'DMARC: RFC 9989', url: 'https://www.rfc-editor.org/info/rfc9989' },
  owaspSecrets: { label: 'OWASP: zarządzanie sekretami', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html' },
  nist80061: { label: 'NIST SP 800-61r3: reagowanie na incydenty', url: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final' },
  nist800161: { label: 'NIST SP 800-161r1: ryzyko łańcucha dostaw', url: 'https://csrc.nist.gov/pubs/sp/800/161/r1/final' },
  cisaSbom: { label: 'CISA: SBOM', url: 'https://www.cisa.gov/sbom' },
  nis2SupplyChain: { label: 'NIS2: art. 21 ust. 2 lit. d', url: 'https://eur-lex.europa.eu/eli/dir/2022/2555/oj/pol' },
  doraThirdParty: { label: 'DORA: art. 28 i 30', url: 'https://eur-lex.europa.eu/eli/reg/2022/2554/oj/pol' },
  owaspLlm: { label: 'OWASP Top 10 dla aplikacji LLM', url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/' },
  nist80082: { label: 'NIST SP 800-82r3: bezpieczeństwo OT', url: 'https://csrc.nist.gov/pubs/sp/800/82/r3/final' },
  backupExtension: { label: 'Veeam: praktyka 3-2-1-1-0', url: 'https://www.veeam.com/blog/321-backup-rule.html' },
};

export const MODULE_NOTES = {
  fundamenty: {
    takeaways: ['Które dane i usługi są niezbędne do pracy?', 'Co się stanie, jeśli ktoś ujawni, zmieni lub zablokuje te dane?'],
    sources: ['original', 'owaspLlm'],
  },
  regulacje: {
    takeaways: ['Które przepisy dotyczą naszej firmy i skąd to wiemy?', 'Kto sprawdzi, czy zdarzenie trzeba zgłosić, komu i w jakim terminie?'],
    sources: ['original', 'ksc', 'kscAct', 'nis2', 'dora', 'doraReporting', 'doraFines', 'rodo', 'rodoAct', 'iso'],
    checked: 'Sprawdzenie punktowe 22.12.2026: terminy i adresaci zgłoszeń KSC (art. 11, 12c, 44), odpowiedzialność kierownika (art. 8c), kary (art. 73 i 35 nowelizacji) oraz art. 5, 26 i 27 DORA. Pozostała treść pochodzi z przewodnika i wskazanych aktów; nie przeszła pełnego przeglądu prawnego.',
  },
  organizacja: {
    takeaways: ['Kto podejmuje decyzje po godzinach pracy?', 'Co poprawiliśmy po ostatnim ćwiczeniu?'],
    sources: ['original', 'nist80061', 'nist800161', 'cisaSbom', 'nis2SupplyChain', 'doraThirdParty'],
  },
  technologia: {
    takeaways: ['Przed czym chronią nas obecne zabezpieczenia, a czego nie zapewniają?', 'Ile czasu zajęło ostatnie próbne odtworzenie danych?'],
    sources: ['original', 'backup', 'backupExtension', 'cloudShared', 'cisaMfa', 'dmarc', 'owaspSecrets', 'nist80082'],
    checked: 'Sprawdzenie punktowe 6.10.2026: zasada 3-2-1, w tym kopia poza siedzibą. Offline lub niezmienialność to osobne zabezpieczenie, opisane w rozszerzeniu 3-2-1-1-0.',
  },
  integracja: {
    takeaways: ['Kto sprawdzi alarm i zdecyduje, co dalej?', 'Po czym poznamy, że usługi znów działają?'],
    sources: ['original'],
  },
  plan: {
    takeaways: ['Kto odpowiada za pierwszy krok i do kiedy go wykona?', 'Kiedy sprawdzimy wyniki i poprawimy plan?'],
    sources: ['original', 'ksc'],
    checked: 'Harmonogram KSC sprawdzony punktowo 6.10.2026. Siedem kroków to zalecana praktyka wdrożeniowa, nie uniwersalny katalog obowiązków prawnych.',
  },
};
