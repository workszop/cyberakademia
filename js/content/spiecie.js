/**
 * Moduł „Jak to działa razem”.
 * Widoczne zdania są przeznaczone dla osób, które nie pracują na co dzień
 * z bezpieczeństwem. Szczegóły techniczne i prawne są dostępne po rozwinięciu.
 */

// ─── Obowiązek, działanie i narzędzie ─────────────────────

export const CONNECTIONS = [
  {
    id: 'c1',
    label: 'Wykrywanie incydentów',
    regulatory: 'Zauważaj incydenty i oceniaj je.',
    organizational: 'W grafiku dyżurów zapisz numer telefonu do osoby zastępującej.',
    technology: 'Systemy zbierają informacje z komputerów, sieci i innych usług.',
    example: 'Alarm bez osoby, która go sprawdzi, nie chroni firmy.',
    regulatoryDetail: 'NIS2 wymaga wdrożenia środków wykrywania incydentów. DORA obejmuje zarządzanie incydentami ICT jako jeden z pięciu filarów. MTTD to średni czas od początku incydentu do jego wykrycia.',
    wrongApproach: 'Kupienie systemu monitoringu bez ustalenia, kto analizuje alarmy i co robi po ich otrzymaniu.',
  },
  {
    id: 'c2',
    label: 'Zgłaszanie incydentów',
    regulatory: 'Zgłaszaj poważne incydenty w wymaganym terminie.',
    organizational: 'Ustal, kto sprawdzi warunki zgłoszenia i kto wyśle je w terminie.',
    technology: 'System zgłoszeń porządkuje informacje i historię działań.',
    example: 'Narzędzie nie zdecyduje samo, czy incydent trzeba zgłosić.',
    regulatoryDetail: 'Terminy zależą od regulacji, rodzaju zdarzenia i jego klasyfikacji. NIS2/KSC przewiduje między innymi wczesne ostrzeżenie w 24 godziny, zgłoszenie w 72 godziny i sprawozdanie końcowe w miesiąc. DORA ma własne zasady, w tym termin liczony od sklasyfikowania poważnego incydentu. Sprawdź aktualne terminy w module Regulacje.',
    wrongApproach: 'Automatyzowanie zgłoszeń bez wcześniejszego ustalenia instrukcji i odpowiedzialności.',
  },
  {
    id: 'c3',
    label: 'Dostawcy',
    regulatory: 'Uwzględniaj ryzyko po stronie dostawców.',
    organizational: 'Porównaj dostęp dostawcy do systemów z zakresem jego umowy.',
    technology: 'Rejestr dostawców pomaga pilnować dostępu, ocen i terminów przeglądów.',
    example: 'Zaufany dostawca może stać się drogą do wielu organizacji naraz.',
    regulatoryDetail: 'NIS2 obejmuje bezpieczeństwo łańcucha dostaw, w tym relacje z bezpośrednimi dostawcami. DORA ma dodatkowe wymagania dla dostawców ICT w sektorze finansowym.',
    wrongApproach: 'Posiadanie listy dostawców bez sprawdzenia ich zabezpieczeń, dostępu i planu na wypadek zakończenia usługi.',
  },
  {
    id: 'c4',
    label: 'Ciągłość działania',
    regulatory: 'Przygotuj się na awarię i odtworzenie usług.',
    organizational: 'Ustal kolejność przywracania usług i przećwicz ją z zespołem.',
    technology: 'Kopie danych i dodatkowe serwery pomagają odzyskać dane i usługi.',
    example: 'Sama kopia nie wystarczy, jeśli nigdy nie sprawdzono jej odtworzenia.',
    regulatoryDetail: 'NIS2/KSC obejmuje ciągłość działania i odtwarzanie po incydencie. DORA wymaga planów ciągłości działania ICT oraz testowania odtwarzania.',
    wrongApproach: 'Traktowanie komunikatu „mamy backup” jako dowodu, że firma potrafi wrócić do pracy.',
  },
  {
    id: 'c5',
    label: 'Kontrola dostępu',
    regulatory: 'Dawaj każdej osobie tylko dostęp potrzebny do pracy.',
    organizational: 'Ustal, kto informuje o odejściu pracownika i kto wyłącza jego konta.',
    technology: 'Logowanie wieloetapowe i narzędzia zarządzania kontami wspierają te zasady.',
    example: 'Konto osoby, która odeszła, powinno zostać wyłączone tego samego dnia.',
    regulatoryDetail: 'NIS2, DORA i RODO obejmują kontrolę dostępu jako element ochrony informacji. Szczegółowy zakres zależy od systemu, danych i organizacji.',
    wrongApproach: 'Włączenie dodatkowego potwierdzenia tylko w jednym systemie, gdy pozostałe ważne konta nadal są słabo chronione.',
  },
  {
    id: 'c6',
    label: 'Testy odporności',
    regulatory: 'Sprawdzaj, czy zabezpieczenia działają w praktyce.',
    organizational: 'Przy każdym problemie zapisz osobę odpowiedzialną i termin poprawki.',
    technology: 'Kontrolowany test pokazuje, gdzie można wejść do systemu lub co nie zadziała podczas awarii.',
    example: 'Raport z testu nie poprawia bezpieczeństwa, dopóki ktoś nie usunie wykrytych problemów.',
    regulatoryDetail: 'NIS2 obejmuje testowanie skuteczności środków zarządzania ryzykiem. DORA przewiduje regularne testy, a dla części instytucji finansowych także zaawansowane testy co trzy lata.',
    wrongApproach: 'Zamówienie testu tylko po to, aby mieć raport, bez budżetu i terminów na poprawki.',
  },
];

// ─── Studium przypadku ───────────────────────────────────

export const RANSOMWARE_CASE = {
  title: 'Firma traci dostęp do plików',
  intro: 'Przykład pokazuje trzy decyzje podczas ataku. To materiał do rozmowy, a nie uniwersalna instrukcja dla każdego systemu.',
  stages: [
    {
      title: 'Zauważenie ataku',
      situation: 'Na serwerze pojawia się wiele zmian plików, a program ochronny zgłasza podejrzany proces.',
      decision: 'Zespół odłącza serwer od sieci zgodnie z firmową instrukcją.',
      explanation: 'Odcięcie połączenia może ograniczyć przejście ataku do kolejnych systemów. Dalsze kroki zależą od planu organizacji i potrzeby zachowania śladów.',
      detailLabel: 'Dlaczego ta decyzja?',
      avoid: 'Nie restartuj pochopnie serwera i nie czekaj bezczynnie na rozwój sytuacji.',
    },
    {
      title: 'Ocena szkód',
      situation: 'Serwer jest odizolowany, część plików jest niedostępna, a kopia zapasowa znajduje się poza siecią.',
      decision: 'Zespół ustala zasięg ataku i usuwa jego przyczynę, zanim przywróci dane.',
      explanation: 'Odtwarzanie przed usunięciem źródła ataku może doprowadzić do ponownego zainfekowania systemów. Okup nie gwarantuje odzyskania danych.',
      detailLabel: 'Dlaczego ta decyzja?',
      avoid: 'Nie przywracaj danych w ciemno i nie zakładaj, że kopia jest poprawna, dopóki jej nie sprawdzisz.',
    },
    {
      title: 'Wnioski',
      situation: 'Analiza wskazuje, że atak zaczął się od wiadomości wysłanej do pracownika.',
      decision: 'Firma wzmacnia ochronę kont i ćwiczy rozpoznawanie fałszywych wiadomości.',
      explanation: 'Dodatkowe potwierdzenie przy logowaniu oraz praktyczne ćwiczenia mogą ograniczyć skutki przejęcia hasła. Potrzebne są też procedury potwierdzania nietypowych próśb.',
      detailLabel: 'Co sprawdzić po ćwiczeniu?',
      avoid: 'Nie zastępuj ćwiczeń jednym przypomnieniem e-mailem ani całkowitą blokadą pracy działu.',
    },
  ],
};

// ─── Typowe błędy ────────────────────────────────────────

export const ANTIPATTERNS = [
  {
    id: 'ap1',
    name: 'Najpierw narzędzia',
    description: 'Kupowanie systemu przed ustaleniem, jaki problem ma rozwiązać i kto będzie z niego korzystać.',
    example: 'System generuje wiele alarmów, ale nikt ich nie sprawdza, bo nie ma dyżuru ani instrukcji.',
    fix: 'Najpierw ustal ryzyko, odpowiedzialność i proces. Narzędzie wybierz na końcu.',
  },
  {
    id: 'ap2',
    name: 'Zgodność tylko na papierze',
    description: 'Dokumenty istnieją, ale nie zmieniają codziennej pracy ani sposobu ochrony.',
    example: 'Polityka haseł jest zatwierdzona, lecz system jej nie wymusza, a dostawcy nie są sprawdzani.',
    fix: 'Połącz zasadę z osobą odpowiedzialną, zabezpieczeniem i dowodem, że zasada działa.',
  },
  {
    id: 'ap3',
    name: 'Działy pracują osobno',
    description: 'Zarząd, IT, bezpieczeństwo i dział prawny podejmują decyzje bez wspólnego obrazu ryzyka.',
    example: 'Nowy system zaczyna przetwarzać dane klientów bez wcześniejszej rozmowy o ochronie i dostępie.',
    fix: 'Włącz bezpieczeństwo i ochronę danych od początku projektu. Ustal, kto podejmuje decyzję.',
  },
  {
    id: 'ap4',
    name: 'Zapomniani dostawcy',
    description: 'Firma chroni własne systemy, ale nie sprawdza dostępu i zabezpieczeń po stronie dostawców.',
    example: 'Dostawca programu księgowego ma szeroki dostęp do sieci, choć nikt nie ocenił jego zabezpieczeń.',
    fix: 'Ogranicz dostęp dostawców, zapisz wymagania w umowie i regularnie sprawdzaj ich realizację.',
  },
];

// ─── Uproszczona skala dojrzałości ───────────────────────

export const MATURITY_LEVELS = [
  {
    level: 1,
    name: 'Reagujemy dopiero po awarii',
    description: 'Firma reaguje dopiero po awarii lub ataku. Nie ma ustalonych zasad ani jednej osoby odpowiedzialnej za bezpieczeństwo.',
    characteristics: ['Decyzje podejmowane są doraźnie', 'Brak spisanych zasad i listy ważnych systemów', 'Kopie zapasowe i dostęp nie są regularnie sprawdzane'],
    nextStep: 'Wskaż osobę odpowiedzialną, włącz dodatkowe potwierdzenie logowania i sprawdź odtwarzanie kopii.',
  },
  {
    level: 2,
    name: 'Mamy podstawowe zabezpieczenia',
    description: 'Firma ma podstawowe zasady i zabezpieczenia, ale nie ćwiczy regularnie reakcji na incydenty.',
    characteristics: ['Najważniejsze konta mają dodatkowe potwierdzenie logowania', 'Kopie są wykonywane, lecz nie zawsze testowane', 'Zasady istnieją, ale nie wszystkie są stosowane'],
    nextStep: 'Spisz instrukcje reagowania, ustal dyżury i zacznij regularnie sprawdzać kopie oraz luki.',
  },
  {
    level: 3,
    name: 'Wiemy, kto co robi',
    description: 'Firma ma opisane role, procesy i regularny monitoring. Wyniki testów prowadzą do konkretnych poprawek.',
    characteristics: ['Role i decyzje są zapisane', 'Alarmy są monitorowane według ustalonego procesu', 'Firma ćwiczy odtwarzanie i testuje ważne systemy', 'Ryzyko dostawców jest oceniane'],
    nextStep: 'Mierz wyniki, ćwicz realistyczne scenariusze i regularnie aktualizuj plan poprawy.',
  },
  {
    level: 4,
    name: 'Mierzymy wyniki i poprawiamy plan',
    description: 'Firma szuka ryzyka zanim stanie się incydentem, mierzy wyniki i stale poprawia sposób ochrony.',
    characteristics: ['Decyzje opierają się na aktualnej ocenie ryzyka', 'Zespół aktywnie szuka śladów ataku', 'Ćwiczenia obejmują zarząd i zespoły techniczne', 'Wyniki są porównywane w czasie'],
    nextStep: 'Kontynuuj cykl: zmierz, przećwicz, popraw i sprawdź ponownie.',
  },
];
