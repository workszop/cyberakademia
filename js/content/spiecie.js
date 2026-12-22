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

// Opisy sytuacji i godziny pochodzą z INJECT_CARDS (symulatory.js), w tej samej
// kolejności: 3.7 zadaje pytania, a tu jest jedna możliwa odpowiedź.
export const RANSOMWARE_CASE = {
  title: 'Firma traci dostęp do plików',
  intro: 'W tym przykładzie firma przechowuje dane osobowe klientów i należy do grupy podmiotów kluczowych według ustawy o KSC. Zobacz, jak reaguje na atak. W innej firmie decyzje mogą być inne.',
  stages: [
    {
      title: 'Alarm i odcięcie serwerów',
      decision: 'Zespół odłącza zaatakowane serwery od sieci, ale nie wyłącza zasilania. Osoba kierująca bezpieczeństwem zwołuje zespół kryzysowy i zapisuje godzinę wykrycia.',
      who: 'dyżurny, osoba kierująca bezpieczeństwem, zarząd',
      deadline: 'od wykrycia ataku firma ma 24 h na wczesne ostrzeżenie i 72 h na zgłoszenie incydentu (KSC)',
      tools: 'program na serwerze (EDR) odłącza go od sieci, a zapisy z różnych systemów (SIEM) pomagają ustalić, gdzie zaczął się atak',
      explanation: 'Po odłączeniu serwera od sieci napastnikowi trudniej dostać się do innych urządzeń. Gdy serwer pozostaje włączony, zespół może zbadać ślady ataku w jego pamięci. W szpitalu lub na hali najpierw sprawdź, czy odłączenie nie zagrozi ludziom.',
      detailLabel: 'Dlaczego nie wyłączać serwera?',
      avoid: 'Nie restartuj pochopnie serwera i nie czekaj bezczynnie na rozwój sytuacji.',
    },
    {
      title: 'Kopie zapasowe też są zaszyfrowane',
      decision: 'Zarząd ustala, jak firma ma wykonywać najważniejsze zadania bez dostępu do systemów. Zespół IT zabezpiecza kopię, która była poza siecią. Nie podłącza jej do zaatakowanych urządzeń.',
      who: 'zarząd, zespół IT, inspektor ochrony danych',
      deadline: 'utrata dostępu do danych osobowych też może wymagać zgłoszenia do UODO. Jeśli tak, firma zgłasza naruszenie w miarę możliwości w ciągu 72 h od jego stwierdzenia (RODO)',
      tools: 'plan ciągłości działania, kopia odłączona od sieci',
      explanation: 'Ostatnia dostępna kopia ma sześć dni. Firma może więc stracić wszystko, co zapisano przez te sześć dni. Jeszcze przed atakiem warto ustalić, z jak długiego okresu firma może sobie pozwolić na utratę danych. Ten limit to RPO.',
      detailLabel: 'Ile danych może stracić firma?',
      avoid: 'Nie przywracaj danych, dopóki nie wiesz, czy napastnik wciąż jest w sieci.',
    },
    {
      title: 'Dzwoni dziennikarz',
      decision: 'Rozmawia tylko wyznaczona osoba. Potwierdza problem z systemami, mówi, co działa, i podaje godzinę następnej informacji.',
      who: 'komunikacja, dział prawny, zarząd',
      deadline: 'nie ma ustawowego terminu na odpowiedź dziennikarzowi. Jeśli jednak incydent zakłóca usługę, KSC wymaga poinformowania jej użytkowników',
      tools: 'gotowy szablon komunikatu i lista kontaktów dostępna poza firmową siecią',
      explanation: 'Zgadywanie przyczyny albo skali zwykle kończy się sprostowaniem. Komunikat musi się zgadzać z tym, co firma zgłasza do CSIRT i UODO.',
      detailLabel: 'Dlaczego nie podawać przyczyny?',
      avoid: 'Nie obiecuj, że dane są bezpieczne, jeśli jeszcze tego nie wiesz.',
    },
    {
      title: 'Co zgłosić, gdy nie znamy przyczyny?',
      decision: 'Firma wysyła wczesne ostrzeżenie przez system S46. Opisuje, co już wie, i zaznacza, że wciąż sprawdza, jak napastnik dostał się do sieci.',
      who: 'osoba kierująca bezpieczeństwem, dział prawny',
      deadline: 'wczesne ostrzeżenie najpóźniej 24 h od wykrycia incydentu (KSC)',
      tools: 'system S46, dziennik incydentu z godzinami decyzji',
      explanation: 'Wczesne ostrzeżenie ma dać znać, że trwa poważny incydent. Szczegóły firma uzupełnia w zgłoszeniu i sprawozdaniu.',
      detailLabel: 'Czy można zgłosić bez pełnych informacji?',
      avoid: 'Nie czekaj ze zgłoszeniem na koniec analizy.',
    },
    {
      title: 'Wyciek danych klientów',
      decision: 'Zespół sprawdza, czy próbka jest prawdziwa. Inspektor ochrony danych ocenia ryzyko dla klientów, a firma zawiadamia osoby, którym wyciek może poważnie zaszkodzić.',
      who: 'inspektor ochrony danych, komunikacja, dział prawny',
      deadline: 'zgłoszenie do UODO w miarę możliwości w 72 h od stwierdzenia naruszenia; zawiadomienie osób bez zbędnej zwłoki, gdy ryzyko jest wysokie (RODO)',
      tools: 'zapisy zdarzeń i system ochrony przed wyciekiem danych (DLP) pomagają ustalić, które pliki ktoś wysłał poza firmę',
      explanation: 'Kopia zapasowa nie pomaga, gdy dane już wyciekły. Zapłata okupu nie gwarantuje ani odzyskania plików, ani usunięcia skradzionych kopii.',
      detailLabel: 'Czy okup rozwiązuje problem?',
      avoid: 'Nie kontaktuj się z przestępcami bez decyzji zarządu i porady prawnej.',
    },
    {
      title: 'Nie udaje się przywrócić danych z kopii',
      decision: 'Zespół odbudowuje najważniejsze systemy od zera i odtwarza tylko sprawdzone pliki. Zarząd podaje klientom nowy, ostrożny termin.',
      who: 'zespół IT, zarząd, komunikacja',
      deadline: 'zostają 24 h na zgłoszenie incydentu do CSIRT (KSC)',
      tools: 'osobna sieć do bezpiecznego przywracania danych i lista systemów w kolejności, w jakiej trzeba je uruchomić',
      explanation: 'Ten etap pokazuje, dlaczego odtwarzanie trzeba ćwiczyć. Uszkodzoną kopię lepiej znaleźć podczas testu niż dwa dni po ataku.',
      detailLabel: 'Czego zabrakło przed atakiem?',
      avoid: 'Nie zakładaj, że kopia jest poprawna, dopóki jej nie sprawdzisz.',
    },
    {
      title: 'Zgłoszenie i pytanie dostawcy',
      decision: 'Firma zgłasza incydent przez S46. Pisze dostawcy, co już potwierdziła i jakich śladów ataku ma szukać. Połączenie pozostaje wyłączone, dopóki obie strony go nie sprawdzą.',
      who: 'osoba kierująca bezpieczeństwem, dział prawny, opiekun umowy',
      deadline: 'zgłoszenie incydentu najpóźniej 72 h od wykrycia (KSC)',
      tools: 'system S46, umowa z dostawcą, lista śladów ataku',
      explanation: 'Dostawca może dzięki temu sprawdzić własne systemy. Umowa powinna wcześniej wskazywać osoby kontaktowe i czas powiadomienia.',
      detailLabel: 'Po co informować dostawcę?',
      avoid: 'Nie przywracaj połączenia tylko dlatego, że druga strona naciska.',
    },
    {
      title: 'Wnioski i poprawki',
      decision: 'Analiza wskazuje, że atak zaczął się od wiadomości do pracownika. Firma wzmacnia ochronę kont, odłącza jedną kopię od sieci na stałe i wyznacza termin testu odtwarzania.',
      who: 'zarząd, osoba kierująca bezpieczeństwem, osoby odpowiedzialne za poprawki',
      deadline: 'sprawozdanie końcowe w ciągu miesiąca od zgłoszenia incydentu; jeśli obsługa jeszcze trwa, najpierw sprawozdanie z postępu (KSC)',
      tools: 'logowanie z kluczem bezpieczeństwa zamiast kodu, próba przywrócenia danych, firmowy rejestr naruszeń',
      explanation: 'Przy każdej poprawce zapisz, kto ją wprowadzi, do kiedy i jak sprawdzicie, czy działa.',
      detailLabel: 'Jak nie zmarnować wniosków?',
      avoid: 'Nie szukaj winnego pracownika. Sprawdź, dlaczego jedno kliknięcie wystarczyło.',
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
