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
    name: 'Sprawdź, które przepisy dotyczą firmy',
    description: 'Ustal, czy firmę obejmują NIS2/KSC, DORA lub RODO. Sprawdź sektor, wielkość firmy i wyjątki.',
    detail: 'Sprawdź, jakie usługi świadczy firma, w jakiej branży działa i jakie ma kody działalności (PKD). Wielkość firmy też może mieć znaczenie, ale nie zawsze. Sprawdź w ustawie, czy przepisy dotyczą Twojej firmy. W razie wątpliwości zapytaj prawnika.',
    tools: ['Symulator „Które przepisy sprawdzić najpierw?” w module Regulacje', 'Ustawa o KSC', 'Analiza DORA dla sektora finansowego', 'Porada prawna w niejasnych przypadkach'],
    keyQuestions: [
      'W jakich sektorach działa firma?',
      'Ile osób zatrudniamy i jaki mamy obrót?',
      'Czy dostarczamy usługi cyfrowe sektorowi finansowemu?',
      'Czy przetwarzamy dane osobowe?'
    ],
    output: 'Lista przepisów, które dotyczą firmy, wraz z podstawą decyzji i terminami.',
    regulatoryLink: 'NIS2/KSC, DORA i RODO mają różny zakres i różne terminy.'
  },
  {
    n: 2,
    name: 'Ustal, co jest zagrożone i czego brakuje',
    description: 'Spisz najważniejsze dane, systemy i procesy. Porównaj obecne zabezpieczenia z wymaganiami i ryzykiem.',
    detail: 'Najpierw spisz to, co firma musi chronić. Potem opisz możliwe zagrożenia, obecne zasady i zabezpieczenia oraz luki. Na końcu ułóż kolejność prac według ryzyka i wymagań. To jest porównanie obecnego stanu z potrzebnym stanem, często nazywane gap analysis.',
    tools: ['ISO/IEC 27001 jako lista wymagań', 'NIST CSF 2.0 jako mapa działań', 'CIS Controls v8 jako lista podstawowych zabezpieczeń', 'Audyt lub niezależny konsultant'],
    keyQuestions: [
      'Które dane i systemy zatrzymałyby pracę firmy?',
      'Co już działa dobrze?',
      'Czego brakuje względem wymagań?',
      'Które ryzyko może najbardziej zaszkodzić firmie?'
    ],
    output: 'Lista luk i ryzyk w kolejności ważności oraz plan pierwszych działań.',
    regulatoryLink: 'NIS2/KSC wymaga systematycznej oceny ryzyka. Porównanie luk pomaga zacząć pracę.'
  },
  {
    n: 3,
    name: 'Podziel odpowiedzialność',
    description: 'Wyznacz osobę odpowiedzialną za bezpieczeństwo, role zespołu i sposób informowania zarządu.',
    detail: 'Zarząd powinien znać swoje zadania i mieć regularną informację o stanie bezpieczeństwa. Wyznacz osobę prowadzącą ten obszar, opisz kto wykonuje zadania, kto podejmuje decyzje i kto dostaje raport. Jeśli wymaga tego RODO, wyznacz także inspektora ochrony danych.',
    tools: ['Wzór polityki bezpieczeństwa', 'Prosta tabela ról i odpowiedzialności', 'Wzór raportu dla zarządu', 'Materiały szkoleniowe dla zarządu'],
    keyQuestions: [
      'Kto podejmuje decyzję w sprawie bezpieczeństwa?',
      'Kto zastępuje tę osobę podczas jej nieobecności?',
      'Czy potrzebujemy inspektora ochrony danych?',
      'Kiedy i jak zarząd dostaje raport?'
    ],
    output: 'Nazwiska osób odpowiedzialnych, zasady bezpieczeństwa i ustalony rytm raportów.',
    regulatoryLink: 'KSC i DORA przypisują kierownictwu odpowiedzialność za zarządzanie ryzykiem, także gdy zadania wykonuje ktoś inny.'
  },
  {
    n: 4,
    name: 'Ustal zasady i wprowadź podstawowe zabezpieczenia',
    description: 'Zacznij od MFA, testowanych kopii, aktualizacji i zasad dostępu. Spisz je w jednym systemie zarządzania bezpieczeństwem.',
    detail: 'Najpierw włącz dodatkowe potwierdzenie logowania na ważnych kontach, sprawdź odtwarzanie kopii, instaluj poprawki i ogranicz dostęp. Prowadź listę urządzeń, systemów, danych i ryzyk. Ustal zasady haseł, pracy zdalnej i korzystania z prywatnych urządzeń. SZBI oznacza tu uporządkowany zestaw zasad, procedur i dowodów, a nie sam dokument.',
    tools: ['Narzędzie do dodatkowego potwierdzenia logowania (MFA)', 'System kopii zapasowych', 'Ochrona komputerów i serwerów (EDR)', 'Lista urządzeń i programów', 'CIS Controls IG1 jako lista podstaw'],
    keyQuestions: [
      'Czy ważne konta wymagają dodatkowego potwierdzenia logowania?',
      'Kiedy ostatnio odtworzyliśmy dane z kopii?',
      'Czy wiemy, jakie urządzenia i programy mamy?',
      'Ile czasu zajmuje instalacja pilnej poprawki?'
    ],
    output: 'Działające podstawowe zabezpieczenia, spis zasobów i udokumentowane zasady.',
    regulatoryLink: 'KSC 2.0 przewiduje terminy wdrożenia zależne od statusu podmiotu. ISO 27001 może pomóc zebrać dowody, ale nie zastępuje oceny wymagań KSC.'
  },
  {
    n: 5,
    name: 'Ustal, kto sprawdza alarmy i zgłasza incydenty',
    description: 'Zapewnij monitoring, instrukcje reagowania i kontakty na wypadek ataku. Ustal dyżur także poza godzinami pracy.',
    detail: 'Zdecyduj, czy na alarmy odpowie własny zespół, zewnętrzna firma czy oba zespoły razem. Przygotuj krótkie instrukcje na wypadek zaszyfrowania plików przez przestępców, próby wyłudzenia danych, wycieku i przeciążenia usługi. Zapisz, kto sprawdza alarm, kto podejmuje decyzję i kto wysyła zgłoszenie. Sprawdź, od kiedy liczyć czas. W KSC liczy się chwila wykrycia incydentu. Jeśli firma podlega tej ustawie, wcześniej zapewnij osobie wysyłającej zgłoszenia dostęp do systemu S46.',
    tools: ['Monitoring bezpieczeństwa własny lub zewnętrzny', 'Instrukcje reagowania na incydenty', 'Dostęp do systemu S46 i wzory zgłoszeń do CSIRT lub KNF', 'Lista kontaktów kryzysowych', 'Umowa wsparcia na wypadek poważnego ataku'],
    keyQuestions: [
      'Kto sprawdza alarmy poza godzinami pracy?',
      'Ile czasu może minąć od ataku do alarmu?',
      'Czy wiemy, komu i kiedy zgłosić incydent?',
      'Czy mamy instrukcję dla ransomware krok po kroku?'
    ],
    output: 'Ustalony dyżur, instrukcje dla głównych scenariuszy i gotowe kontakty do zgłoszeń.',
    regulatoryLink: 'Terminy zgłoszeń zależą od regulacji i rodzaju incydentu. Sprawdź zegar zgłoszeń w module Regulacje.'
  },
  {
    n: 6,
    name: 'Sprawdź kluczowych dostawców',
    description: 'Spisz dostawców, którzy mają dostęp do systemów lub danych. Ustal wymagania w umowach i plan na wypadek przerwy w usłudze.',
    detail: 'Zacznij od listy dostawców i zakresu ich dostępu. Kluczowych dostawców sprawdź dokładniej: poproś o dowody zabezpieczeń, zapisz obowiązek informowania o incydentach i możliwość kontroli. Ustal, jak firma będzie pracować bez ważnej usługi i czy nie zależy zbyt mocno od jednego dostawcy.',
    tools: ['Rejestr dostawców i ich dostępów', 'Krótka ankieta bezpieczeństwa', 'Klauzule bezpieczeństwa w umowach', 'Plan zastępczy dla kluczowej usługi'],
    keyQuestions: [
      'Którzy dostawcy mają dostęp do ważnych systemów lub danych?',
      'Jak sprawdzamy zabezpieczenia dostawcy?',
      'Jak będziemy pracować bez tej usługi?',
      'Czy umowa opisuje bezpieczeństwo i zgłaszanie incydentów?'
    ],
    output: 'Lista dostawców z oceną dostępu, wymagania w umowach i plan na wypadek przerwy.',
    regulatoryLink: 'NIS2/KSC i DORA obejmują ryzyko związane z dostawcami. Szczegółowy zakres zależy od statusu firmy.'
  },
  {
    n: 7,
    name: 'Ćwicz i sprawdzaj poprawki',
    description: 'Testuj ochronę, odtwarzanie kopii i plan kryzysowy. Po każdym teście zapisz poprawki i termin ich wykonania.',
    detail: 'Wybierz testy według ryzyka: kontrolowany test systemu, ćwiczenie rozmowy kryzysowej i próba odtworzenia danych. Po każdym ćwiczeniu zapisz co zadziałało, czego zabrakło, kto poprawi problem i do kiedy. Częstotliwość oraz rodzaj testu mogą wynikać z regulacji, sektora i umów.',
    tools: ['Kontrolowany test bezpieczeństwa', 'Ćwiczenie kryzysowe przy stole', 'Próba odtworzenia danych', 'Lista poprawek z właścicielami i terminami', 'Zewnętrzny audyt, jeśli jest potrzebny'],
    keyQuestions: [
      'Kiedy ostatnio sprawdziliśmy odtwarzanie danych?',
      'Czy zarząd przećwiczył decyzje w razie ransomware?',
      'Czy po ostatnim teście usunęliśmy znalezione problemy?',
      'Ile potrwa powrót najważniejszego systemu po awarii?'
    ],
    output: 'Wyniki testów, lista poprawek z terminami oraz zaktualizowane instrukcje.',
    regulatoryLink: 'NIS2, KSC i DORA wymagają regularnego sprawdzania skuteczności zabezpieczeń. Konkretne terminy zależą od zakresu przepisów.'
  },
];

// ── Mapa priorytetów (szybkie efekty i działania długoterminowe) ──────────

export const PRIORITY_MAP = {
  quickWins: [
    {
      action: 'Włącz dodatkowe potwierdzenie logowania na ważnych kontach i poczcie',
      effort: 'Niski',
      impact: 'Ogranicza skutki kradzieży haseł',
      cost: 'Często zawarte w używanej usłudze pocztowej; sprawdź warunki licencji',
    },
    {
      action: 'Sprawdź, czy da się odtworzyć dane z kopii',
      effort: 'Niski',
      impact: 'Poznasz rzeczywisty czas powrotu do pracy',
      cost: 'Czas osoby odpowiedzialnej za systemy',
    },
    {
      action: 'Włącz ochronę komputerów i serwerów',
      effort: 'Średni',
      impact: 'Pomaga wykrywać podejrzane zachowania urządzeń',
      cost: 'Licencja na urządzenie lub element używanego pakietu',
    },
    {
      action: 'Ustal, które przepisy dotyczą firmy',
      effort: 'Niski',
      impact: 'Poznasz obowiązki i terminy',
      cost: 'Czas osoby odpowiedzialnej lub konsultacja prawna',
    },
    {
      action: 'Spisz dostawców, którzy mają dostęp do systemów lub danych',
      effort: 'Niski',
      impact: 'Pokaże, od kogo zależy działanie firmy',
      cost: 'Czas osób od systemów i zakupów',
    },
  ],
  longTerm: [
    {
      action: 'Uporządkowanie zasad bezpieczeństwa według ISO/IEC 27001',
      effort: 'Bardzo wysoki',
      impact: 'Łączy zasady, role i dowody ich działania',
      cost: 'Zależny od wielkości firmy i zakresu prac',
    },
    {
      action: 'Zapewnienie stałego monitoringu bezpieczeństwa',
      effort: 'Wysoki',
      impact: 'Alarm może zostać sprawdzony także poza godzinami pracy',
      cost: 'Zespół wewnętrzny lub opłata za usługę zewnętrzną',
    },
    {
      action: 'Ograniczenie dostępu do tego, co potrzebne w danym zadaniu',
      effort: 'Bardzo wysoki',
      impact: 'Ogranicza zasięg szkód po przejęciu konta',
      cost: 'Zależny od liczby systemów i sposobu pracy',
    },
    {
      action: 'Niezależna certyfikacja zasad bezpieczeństwa',
      effort: 'Wysoki',
      impact: 'Zewnętrzny audyt potwierdza zgodność z wybraną normą',
      cost: 'Koszt przygotowania i audytu zależny od zakresu',
    },
  ],
};
