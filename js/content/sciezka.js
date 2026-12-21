/**
 * SCIEZKA - 7 kroków "od czego zacząć" (ścieżka wdrożenia)
 * Źródło: "Cyberbezpieczeństwo w organizacjach - przewodnik porządkujący"
 *
 * Załącznik praktyczny: jak organizacja powinna wdrażać cyberbezpieczeństwo
 * krok po kroku, we właściwej kolejności.
 */

export const STEPS = [
  {
    n: 1,
    name: 'Zdiagnozuj status regulacyjny',
    description: 'Czy podlegamy NIS2/KSC i/lub DORA? Sprawdź sektor (kody PKD), wielkość podmiotu, wyjątki.',
    detail: 'Decydują: sektor (kody PKD, np. energia: 35.1x, transport: 49-52, zdrowie: 86-87, IT: 62-63), wielkość (podmioty kluczowe: duże, czyli co najmniej 250 pracowników albo ponad 50 mln EUR obrotu i 43 mln EUR sumy bilansowej; podmioty ważne: od średniej wielkości, czyli co najmniej 50 pracowników albo ponad 10 mln EUR obrotu i 10 mln EUR sumy bilansowej; bez względu na wielkość m.in. dostawcy DNS, rejestry domen najwyższego poziomu, kwalifikowani dostawcy usług zaufania) i specjalne wykluczenia (organy bezpieczeństwa narodowego, organy ścigania). Ostateczna kwalifikacja wymaga analizy ustawy lub porady prawnej. Istnieją bezpłatne testery weryfikacji po numerze NIP.',
    tools: ['Tester NIP (strona UKNF/CERT Polska)', 'Analiza ustawy o KSC', 'Analiza DORA dla sektora finansowego', 'Porada prawna dla skomplikowanych przypadków'],
    keyQuestions: [
      'W jakich sektorach PKD działa firma?',
      'Ile pracowników? Jaki roczny obrót?',
      'Czy jesteśmy dostawcą ICT dla sektora finansowego? (DORA)',
      'Czy przetwarzamy dane osobowe? (zawsze RODO)'
    ],
    output: 'Dokument statusu regulacyjnego: lista obowiązujących regulacji, kategoria podmiotu (kluczowy/ważny/nieobjęty), harmonogram terminów.',
    regulatoryLink: 'NIS2/KSC, DORA i RODO mają różne kryteria zakresu i różne terminy.'
  },
  {
    n: 2,
    name: 'Oceń ryzyko i zbadaj luki (gap analysis)',
    description: 'Zidentyfikuj aktywa, zagrożenia i obecny poziom bezpieczeństwa. Porównaj z wymaganiami.',
    detail: 'Gap analysis to ocena różnicy między obecnym stanem bezpieczeństwa a wymaganym. Krok 1: inwentaryzacja aktywów – co mamy do ochrony (systemy, dane, procesy). Krok 2: ocena zagrożeń – co nam grozi (ransomware, phishing, insider, APT). Krok 3: ocena obecnych kontroli – co już mamy (polityki, narzędzia, procesy). Krok 4: identyfikacja luk – czego brakuje względem wymagań NIS2/DORA/ISO 27001. Krok 5: priorytetyzacja – co naprawić najpierw (wg ryzyka i wymagań regulacyjnych).',
    tools: ['Framework ISO/IEC 27001 (wymagania SZBI)', 'NIST CSF 2.0 (ocena dojrzałości)', 'CIS Controls v8 (techniczne baseline)', 'Zewnętrzny audyt/konsultant (obiektywna ocena)'],
    keyQuestions: [
      'Jakie mamy aktywa krytyczne (systemy, dane)?',
      'Co w bezpieczeństwie już robimy dobrze?',
      'Jakie są największe luki względem wymagań NIS2/DORA?',
      'Co jest największym ryzykiem dla naszej działalności?'
    ],
    output: 'Raport gap analysis: lista luk z priorytetami, macierz ryzyk (prawdopodobieństwo × skutek), rekomendacje działań.',
    regulatoryLink: 'NIS2/KSC wymaga systematycznego szacowania ryzyka. Gap analysis to punkt startowy dla wdrożenia SZBI.'
  },
  {
    n: 3,
    name: 'Zbuduj strukturę zarządzania (governance)',
    description: 'Powołaj CISO (lub odpowiedzialną osobę), zdefiniuj role, uzyskaj zaangażowanie zarządu.',
    detail: 'NIS2 i DORA wprost wymagają zaangażowania zarządu w cyberbezpieczeństwo, więc nie jest to kwestia wyboru. Minimalne kroki: (1) Powołanie osoby odpowiedzialnej za cyberbezpieczeństwo (CISO lub menedżer bezpieczeństwa, zależnie od wielkości organizacji). (2) Formalne przypisanie ról i odpowiedzialności (RACI). (3) Zatwierdzenie polityki bezpieczeństwa przez zarząd. (4) Regularne raportowanie zarządowi (np. kwartalny raport stanu bezpieczeństwa). (5) Szkolenie zarządu z cyberbezpieczeństwa (wymagane przez NIS2). (6) Powołanie DPO (jeśli wymagany przez RODO).',
    tools: ['Wzór polityki bezpieczeństwa informacji', 'Szablon RACI dla ról bezpieczeństwa', 'Materiały szkoleniowe dla zarządu', 'Wzór raportu bezpieczeństwa dla zarządu'],
    keyQuestions: [
      'Kto odpowiada za cyberbezpieczeństwo (z imienia i nazwiska)?',
      'Czy zarząd rozumie swoje obowiązki wg NIS2/DORA?',
      'Czy DPO jest wymagany i czy jest powołany?',
      'Jak bezpieczeństwo jest raportowane do zarządu?'
    ],
    output: 'Powołany CISO/menedżer bezpieczeństwa, zatwierdzona polityka bezpieczeństwa, RACI ról bezpieczeństwa, harmonogram raportowania do zarządu.',
    regulatoryLink: 'NIS2 Art. 20: zarząd zatwierdza środki zarządzania ryzykiem i odpowiada osobiście. DORA: zarząd odpowiada za ramy zarządzania ryzykiem ICT.'
  },
  {
    n: 4,
    name: 'Wdróż SZBI i podstawowe kontrole techniczne',
    description: 'System Zarządzania Bezpieczeństwem Informacji + podstawowe „cyber hygiene”: MFA, backup, EDR, patching.',
    detail: 'Wdrożenie SZBI to największy krok i wymaga czasu oraz zasobów. Zacznij od „cyber hygiene”, która daje efekt od razu: (1) MFA wszędzie, szczególnie na kontach administratorów, w poczcie, VPN i aplikacjach biznesowych. (2) Backup 3-2-1 z testami odtwarzania. (3) EDR zamiast antywirusa na wszystkich stacjach i serwerach. (4) Zarządzanie podatnościami: regularny patching z SLA (krytyczne: 24-72 h). (5) Segmentacja sieci: co najmniej podział na sieć użytkowników, serwery i sieć zarządzania. (6) Polityki: hasła, BYOD, praca zdalna, klasyfikacja danych. Równolegle: dokumentacja SZBI wg ISO 27001 (polityki, procedury, rejestry ryzyk, aktywa).',
    tools: ['Microsoft Defender for Endpoint / inny EDR', 'Narzędzie MFA (Microsoft Authenticator, Duo)', 'System backupu (Veeam, Azure Backup)', 'Skaner podatności (Tenable, Qualys)', 'CIS Controls IG1 jako minimalna lista kontrolna'],
    keyQuestions: [
      'Czy MFA jest włączone dla wszystkich kont administracyjnych?',
      'Czy backup jest regularnie testowany (test odtwarzania)?',
      'Czy mamy aktualny rejestr aktywów (hardware + software)?',
      'Ile czasu zajmuje nam wdrożenie krytycznego patcha?'
    ],
    output: 'Wdrożone podstawowe kontrole (MFA, EDR, backup), udokumentowany SZBI (polityki, procedury), rejestr aktywów i ryzyk.',
    regulatoryLink: 'KSC 2.0: wdrożenie obowiązków, w tym SZBI, do 3.04.2027 dla podmiotów spełniających kryteria w dniu wejścia nowelizacji w życie. Dla późniejszej kwalifikacji terminy liczy się odrębnie. Certyfikacja ISO 27001 może dostarczyć dowodów, ale nie zastępuje oceny wszystkich wymagań KSC.'
  },
  {
    n: 5,
    name: 'Uruchom monitoring i reagowanie na incydenty',
    description: 'SOC lub MSSP/MDR, playbooki IR, procesy zgłaszania incydentów do CSIRT/KNF.',
    detail: 'Bez monitoringu organizacja nie widzi ataków, a bez procesu IR nie spełni wymagań regulacyjnych (NIS2/KSC: 24 h i 72 h; DORA: 4 h od sklasyfikowania incydentu jako poważny, najpóźniej 24 h od powzięcia wiedzy o nim). Kroki: (1) Wybór modelu SOC: własny (duże organizacje), MSSP/MDR (MŚP, szybki start), hybrydowy (przejściowo). (2) Konfiguracja SIEM (lub zapewnienie przez MSSP). (3) Wdrożenie SOAR dla automatyzacji podstawowych odpowiedzi. (4) Opracowanie playbooków IR dla minimum: ransomware, phishing/BEC, kradzież danych, atak DDoS. (5) Procedury zgłaszania incydentów do CSIRT (NIS2) lub KNF (DORA) z przypisanymi rolami i wzorami zgłoszeń. (6) Kontakt z właściwym CSIRT: warto go nawiązać przed incydentem, a nie w jego trakcie.',
    tools: ['SIEM (Microsoft Sentinel, Splunk lub przez MSSP)', 'SOAR (opcjonalnie na początku)', 'Playbooki IR (szablony ENISA, CERT Polska)', 'Wzory zgłoszeń incydentów do CSIRT NASK/GOV', 'Retainer z firmą Incident Response (na wypadek poważnego ataku)'],
    keyQuestions: [
      'Kto monitoruje alerty bezpieczeństwa poza godzinami pracy?',
      'Ile czasu zajmie nam wykrycie ataku (MTTD)?',
      'Czy wiemy, jak zgłosić incydent do CSIRT w 24 h?',
      'Czy mamy playbook dla ransomware, który mówi, co robić krok po kroku?'
    ],
    output: 'Działający monitoring 24/7 (własny lub MSSP), playbooki IR dla kluczowych scenariuszy, procedury zgłaszania incydentów z przypisanymi rolami.',
    regulatoryLink: 'NIS2/KSC: wczesne ostrzeżenie w 24 h, zgłoszenie incydentu w 72 h, sprawozdanie końcowe w ciągu miesiąca od zgłoszenia (do CSIRT). DORA: wstępne powiadomienie w 4 h od sklasyfikowania incydentu jako poważny (najpóźniej 24 h od powzięcia wiedzy o nim), sprawozdanie śródokresowe w 72 h, sprawozdanie końcowe w ciągu miesiąca (do KNF).'
  },
  {
    n: 6,
    name: 'Zarządzaj ryzykiem dostawców i łańcuchem dostaw',
    description: 'Ocena bezpieczeństwa kluczowych dostawców ICT, wymogi w umowach, nadzór, plany wyjścia.',
    detail: 'NIS2 (art. 21) i DORA wprost wymagają zarządzania ryzykiem dostawców. Kroki: (1) Inwentaryzacja dostawców ICT: kto ma dostęp do systemów lub danych? (2) Klasyfikacja wg krytyczności: kluczowi (np. dostawca ERP, chmura) i standardowi. (3) Ocena bezpieczeństwa kluczowych dostawców: kwestionariusz, certyfikaty (ISO 27001), wyniki audytów. (4) Wymogi bezpieczeństwa w umowach – klauzule: prawo do audytu, SLA bezpieczeństwa, obowiązek informowania o incydentach, plany wyjścia (exit plan). (5) Monitoring ciągły: regularne przeglądy, powiadomienia o incydentach u dostawcy. (6) Dla sektora finansowego (DORA): szczególna uwaga na koncentrację ryzyka (zbyt wiele zależności od jednego dostawcy chmury).',
    tools: ['Rejestr dostawców z oceną ryzyka (Excel/GRC)', 'Kwestionariusz bezpieczeństwa dostawców', 'Standardowe klauzule bezpieczeństwa w umowach ICT', 'Platforma GRC (opcjonalnie), np. ServiceNow, OneTrust'],
    keyQuestions: [
      'Kto z dostawców ma dostęp do naszych krytycznych systemów lub danych?',
      'Czy wiemy, jak zabezpieczony jest nasz dostawca ERP/chmury?',
      'Co robimy, gdy kluczowy dostawca przestanie działać (plan wyjścia)?',
      'Czy umowy z dostawcami ICT zawierają klauzule bezpieczeństwa?'
    ],
    output: 'Rejestr dostawców z klasyfikacją ryzyka, wymagania bezpieczeństwa w umowach kluczowych dostawców, procedura oceny nowych dostawców.',
    regulatoryLink: 'NIS2/KSC Art. 21 pkt 2d: bezpieczeństwo łańcucha dostaw jako obowiązkowy element SZBI. DORA Art. 28-44: zarządzanie ryzykiem zewnętrznych dostawców ICT, jeden z 5 filarów.'
  },
  {
    n: 7,
    name: 'Testuj, audytuj i stale doskonal',
    description: 'Regularne testy penetracyjne, audyt SZBI, ćwiczenia kryzysowe, aktualizacja planów po wnioskach.',
    detail: 'Cyberbezpieczeństwo to ciągły proces doskonalenia, który nie kończy się razem z projektem. (1) Testy penetracyjne: minimum raz w roku dla systemów krytycznych i przy każdej istotnej zmianie infrastruktury. Zewnętrzni testerzy, zakres zgodny z ryzykiem, wnioski wdrażane z SLA. (2) Audyt SZBI: wewnętrzny (co rok) i zewnętrzny (certyfikacja ISO 27001 co 3 lata lub wymagany przez KSC). (3) Ćwiczenia tabletop: symulacje kryzysowe z zarządem (scenariusze: ransomware, wyciek danych, DDoS), minimum raz w roku. (4) Testy odtwarzania DR: minimum raz w roku dla krytycznych systemów, żeby sprawdzić, czy backup naprawdę działa. (5) TLPT: co 3 lata w sektorze finansowym objętym DORA. (6) Lessons learned: wnioski z każdego incydentu, ćwiczenia lub audytu trafiają do polityk, playbooków i konfiguracji.',
    tools: ['Firmy wykonujące testy penetracyjne (z certyfikatami CREST/OSCE)', 'Standard TIBER-EU dla TLPT (sektor finansowy)', 'Szablony ćwiczeń tabletop (ENISA, BSI)', 'Narzędzia skanowania podatności (Tenable, Qualys)', 'Platforma GRC do śledzenia wniosków i działań naprawczych'],
    keyQuestions: [
      'Kiedy ostatnio testowaliśmy, czy możemy odtworzyć dane z backupu?',
      'Czy zarząd wie, co robić w przypadku ataku ransomware (ćwiczenie tabletop)?',
      'Kiedy był ostatni test penetracyjny? Czy wnioski zostały wdrożone?',
      'Jak długo trwałoby przywrócenie naszego systemu ERP po awarii?'
    ],
    output: 'Raporty z testów penetracyjnych z udokumentowanymi wnioskami, certyfikacja ISO 27001 (opcjonalnie), wyniki ćwiczeń tabletop, zaktualizowane plany i playbooki.',
    regulatoryLink: 'KSC 2.0: pierwszy audyt podmiotu kluczowego w ciągu 24 miesięcy od wejścia ustawy w życie (do 3.04.2028), potem co najmniej raz na 3 lata. DORA: TLPT co 3 lata dla instytucji wskazanych przez organ nadzoru. NIS2: regularne przeglądy i testy skuteczności środków.'
  },
];

// ── Mapa priorytetów (szybkie efekty i działania długoterminowe) ──────────

export const PRIORITY_MAP = {
  quickWins: [
    {
      action: 'Włącz MFA dla wszystkich kont administracyjnych i poczty e-mail',
      effort: 'Niski',
      impact: 'Bardzo wysoki: mocno ogranicza ataki z użyciem przejętych haseł',
      cost: 'Często bezpłatne (wbudowane w Microsoft 365, Google Workspace)',
      timeToComplete: '1–2 tygodnie'
    },
    {
      action: 'Przetestuj odtwarzanie z backupu',
      effort: 'Niski',
      impact: 'Wysoki: dowiesz się, czy backup naprawdę działa, zanim będzie potrzebny',
      cost: 'Czas IT',
      timeToComplete: '1 dzień'
    },
    {
      action: 'Wdróż EDR na stacjach roboczych i serwerach',
      effort: 'Średni',
      impact: 'Bardzo wysoki: wykrywa i blokuje nowoczesne ataki, które antywirus przepuszcza',
      cost: 'Licencja na każde urządzenie (np. Microsoft Defender for Endpoint jest w pakiecie M365 E5)',
      timeToComplete: '2–4 tygodnie'
    },
    {
      action: 'Ustal, czy firmę obejmują regulacje (NIS2/KSC, DORA)',
      effort: 'Niski',
      impact: 'Wysoki: bez tego nie wiesz, jakie masz terminy i kary',
      cost: 'Czas prawnika lub CISO',
      timeToComplete: '1–2 tygodnie'
    },
    {
      action: 'Spisz kluczowych dostawców ICT z dostępem do sieci lub danych',
      effort: 'Niski',
      impact: 'Średni: punkt wyjścia do zarządzania ryzykiem w łańcuchu dostaw',
      cost: 'Czas IT i zakupów',
      timeToComplete: '1 tydzień'
    },
  ],
  longTerm: [
    {
      action: 'Wdrożenie pełnego SZBI wg ISO/IEC 27001',
      effort: 'Bardzo wysoki',
      impact: 'Bardzo wysoki: podstawa dojrzałego programu bezpieczeństwa',
      cost: 'Od kilkudziesięciu do kilkuset tysięcy PLN (zależnie od wielkości organizacji)',
      timeToComplete: '12–24 miesiące'
    },
    {
      action: 'Uruchomienie SOC (własnego lub MSSP)',
      effort: 'Wysoki',
      impact: 'Bardzo wysoki: monitoring 24/7 i szybkie wykrywanie ataków',
      cost: 'Własny SOC: kilka mln PLN rocznie; MSSP: od kilkudziesięciu tys. PLN miesięcznie',
      timeToComplete: '3–12 miesięcy'
    },
    {
      action: 'Wdrożenie architektury Zero Trust',
      effort: 'Bardzo wysoki',
      impact: 'Bardzo wysoki: zmienia cały model bezpieczeństwa',
      cost: 'Zależny od skali (projekt wieloletni)',
      timeToComplete: '2–5 lat (stopniowe wdrożenie)'
    },
    {
      action: 'Certyfikacja ISO/IEC 27001',
      effort: 'Wysoki',
      impact: 'Wysoki: zewnętrzne potwierdzenie skuteczności SZBI, uznawane przez regulatorów',
      cost: 'Audyt certyfikacyjny: od kilku do kilkudziesięciu tys. PLN',
      timeToComplete: '12–18 miesięcy po wdrożeniu SZBI'
    },
  ],
};
