/**
 * FUNDAMENTY - triada CIA, odpowiedzi na ryzyko i scenariusze
 * Źródło: "Cyberbezpieczeństwo w organizacjach - przewodnik porządkujący"
 */

// ── Triada CIA ──────────────────────────────────────────────────────────────

export const CIA_TRIAD = {
  C: {
    id: 'C',
    name: 'Confidentiality',
    namePL: 'Poufność',
    description: 'Dane widzą tylko osoby, które powinny je widzieć.',
    violationExample: 'Ktoś spoza działu płac dostał listę wynagrodzeń.',
    primaryControls: ['Dodatkowe potwierdzenie logowania', 'Dostęp tylko dla uprawnionych osób', 'Szyfrowanie danych'],
    controls: ['Szyfrowanie danych przechowywanych i przesyłanych', 'Kontrola dostępu (IAM, PAM)', 'MFA', 'DLP', 'Klasyfikacja danych'],
    questions: ['Kto może czytać te dane?', 'Czy dane są zaszyfrowane?', 'Czy dostęp jest logowany?']
  },
  I: {
    id: 'I',
    name: 'Integrity',
    namePL: 'Integralność',
    description: 'Dane nie zostały zmienione bez zgody.',
    violationExample: 'Ktoś podmienił numer konta pracownika na liście wypłat.',
    primaryControls: ['Historia zmian', 'Zatwierdzanie zmian', 'Testowane kopie zapasowe'],
    controls: ['Podpisy cyfrowe i sumy kontrolne', 'Kontrola wersji i logi zmian', 'Separacja obowiązków', 'Weryfikowane kopie zapasowe', 'SIEM do wykrywania zmian'],
    questions: ['Czy ktoś mógł zmienić te dane?', 'Czy zmiany są logowane?', 'Jak weryfikujemy autentyczność?']
  },
  A: {
    id: 'A',
    name: 'Availability',
    namePL: 'Dostępność',
    description: 'System działa wtedy, gdy jest potrzebny.',
    violationExample: 'W dniu przelewów dział płac nie może otworzyć listy wypłat.',
    primaryControls: ['Testowane kopie zapasowe', 'Plan odtworzenia', 'Monitoring działania'],
    controls: ['Redundancja systemów (HA)', 'Backup 3-2-1 z testami odtwarzania', 'DRP i BCP', 'Ochrona DDoS (CDN)', 'Monitoring dostępności'],
    questions: ['Co się stanie, gdy system przestanie działać?', 'Jak szybko możemy go odtworzyć?', 'Czy kopie zapasowe działają?']
  },
};

// ── Odpowiedzi na ryzyko ────────────────────────────────────────────────────

export const RISK_RESPONSES = [
  {
    id: 'obniżać',
    name: 'Obniż ryzyko',
    short: 'Dodaj zabezpieczenia, aby zmniejszyć szansę ataku albo jego skutki.',
    description: 'Dodaj zabezpieczenia, aby zmniejszyć szansę ataku albo jego skutki. Ryzyko nadal istnieje, ale może spaść do akceptowalnego poziomu.',
    whenToUse: 'Gdy ryzyko przekracza apetyt na ryzyko organizacji, ale kontrole mogą je zmniejszyć do akceptowalnego poziomu. Najczęstsza i zalecana odpowiedź.',
    examples: ['Wdrożenie MFA redukuje ryzyko przejęcia kont', 'Aktualizacja oprogramowania redukuje ryzyko wykorzystania podatności', 'Szkolenia zmniejszają ryzyko phishingu', 'Kopie zapasowe redukują skutki ransomware'],
    cost: 'Umiarkowany: inwestycja w kontrole bezpieczeństwa'
  },
  {
    id: 'przenosić',
    name: 'Przenieś koszt',
    short: 'Ubezpieczenie lub umowa może pokryć część kosztów, ale nie usuwa samego ryzyka.',
    description: 'Ubezpieczenie lub umowa może pokryć część kosztów, ale nie usuwa samego ryzyka. Przestój, utrata danych i utrata zaufania nadal dotykają organizację.',
    whenToUse: 'Gdy ryzyko ma niskie prawdopodobieństwo, ale wysokie skutki finansowe, albo gdy mitygacja kosztuje więcej niż ubezpieczenie. Ubezpieczenie cybernetyczne staje się standardem.',
    examples: ['Polisa ubezpieczenia cybernetycznego', 'Klauzule SLA i kary umowne dla dostawców', 'Outsourcing odpowiedzialności do MSSP', 'Umowy o odpowiedzialności z dostawcami chmury'],
    cost: 'Koszt składki ubezpieczeniowej lub dodatkowych klauzul umownych'
  },
  {
    id: 'akceptować',
    name: 'Zaakceptuj ryzyko',
    short: 'Świadomie uznaj, że dalsze zabezpieczenia nie są warte kosztu.',
    description: 'Świadomie uznaj, że dalsze zabezpieczenia nie są warte kosztu. Decyzję i możliwe skutki trzeba zapisać.',
    whenToUse: 'Gdy ryzyko ma niskie prawdopodobieństwo i/lub niskie skutki albo gdy koszt kontroli jest nieproporcjonalny. Wymaga formalnej decyzji zarządu i dokumentacji. Nie jest to ignorowanie ryzyka!',
    examples: ['Akceptacja ryzyka przestarzałej maszyny produkcyjnej, której wymiana jest niemożliwa', 'Ryzyko incydentów niskoprawdopodobnych o małych skutkach', 'Ryzyko poniżej zdefiniowanego progu akceptacji'],
    cost: 'Brak dodatkowych kosztów, ale wymaga świadomej decyzji i dokumentacji'
  },
  {
    id: 'unikać',
    name: 'Unikaj działania',
    short: 'Zrezygnuj z działania, które tworzy zbyt duże ryzyko.',
    description: 'Zrezygnuj z działania, które tworzy zbyt duże ryzyko. Ryzyko znika, ale razem z nim może zniknąć planowana korzyść.',
    whenToUse: 'Gdy ryzyko jest zbyt wysokie, a inne metody nie zmniejszą go skutecznie, albo gdy działalność jest niezgodna z regulacjami. Stosowane rzadko, bo eliminuje też potencjalną wartość biznesową.',
    examples: ['Rezygnacja z uruchamiania aplikacji w niezabezpieczonym środowisku chmurowym', 'Zaprzestanie przetwarzania określonej kategorii wrażliwych danych', 'Nierozwijanie produktu ze zbyt dużą powierzchnią ataku'],
    cost: 'Potencjalna utrata przychodów lub możliwości biznesowych'
  },
];

// ── Scenariusze CIA (przykłady naruszeń w kolumnach triady) ─────────────────

export const CIA_SCENARIOS = [
  {
    text: 'Haker wykradł bazę danych klientów i opublikował ją w internecie.',
    answer: 'C',
    explanation: 'Naruszono Poufność (Confidentiality): dane trafiły do nieuprawnionych osób. Klienci, których dane ujawniono, mogą paść ofiarą phishingu lub kradzieży tożsamości.'
  },
  {
    text: 'Atakujący podmienił fakturę w systemie: zmienił numer konta bankowego.',
    answer: 'I',
    explanation: 'Naruszono Integralność (Integrity): dane zmieniono bez autoryzacji. Faktura jest teraz fałszywa, a przelew trafi do atakującego zamiast do dostawcy.'
  },
  {
    text: 'Atak DDoS spowodował, że strona banku była niedostępna przez cztery godziny.',
    answer: 'A',
    explanation: 'Naruszono Dostępność (Availability): system nie działał, gdy był potrzebny. Klienci nie mogli wykonać przelewów, bank stracił przychody i reputację.'
  },
  {
    text: 'Pracownik wysłał poufny raport na swój prywatny adres e-mail przed odejściem z firmy.',
    answer: 'C',
    explanation: 'Naruszono Poufność: tajemnice handlowe lub dane osobowe trafiły poza kontrolę organizacji. To klasyczny przykład zagrożenia wewnętrznego.'
  },
  {
    text: 'Ransomware zaszyfrował wszystkie pliki na serwerach i nikt nie może pracować.',
    answer: 'A',
    explanation: 'Naruszono Dostępność: dane istnieją, ale są zaszyfrowane i niedostępne. Nowoczesny ransomware (podwójne wymuszenie) może też naruszać Poufność przez wcześniejszą eksfiltrację danych.'
  },
  {
    text: 'Złośliwy kod zmienił wyniki badań krwi w systemie szpitalnym.',
    answer: 'I',
    explanation: 'Naruszono Integralność: dane medyczne są nieprawdziwe. Lekarz, który podejmuje decyzje na podstawie zmanipulowanych wyników, może wyrządzić pacjentowi poważną krzywdę.'
  },
  {
    text: 'Administrator przez pomyłkę usunął bazę danych produkcyjną i nie ma backupu.',
    answer: 'A',
    explanation: 'Naruszono Dostępność, a prawdopodobnie także Integralność (dane utracone bezpowrotnie). Brak backupu narusza podstawowe zasady BCP/DRP. Dostępność mogą naruszyć zarówno ataki, jak i awarie czy błędy ludzkie.'
  },
  {
    text: 'Atakujący przechwycił niezaszyfrowany ruch Wi-Fi i odczytał hasła pracowników.',
    answer: 'C',
    explanation: 'Naruszono Poufność: atakujący w roli pośrednika (Man-in-the-Middle) przechwycił hasła, które miały być tajne. Brak szyfrowania transmisji (TLS/HTTPS) lub korzystanie z otwartej sieci Wi-Fi to klasyczna luka.'
  },
  {
    text: 'Firma nie może wystawić e-faktury, ponieważ system ERP przestał działać w środku miesiąca.',
    answer: 'A',
    explanation: 'Naruszono Dostępność: procesy biznesowe są zablokowane. Nawet jeśli dane są bezpieczne i nienaruszone, przestój systemu ma bezpośrednie skutki finansowe i operacyjne.'
  },
  {
    text: 'Programista przypadkowo umieścił klucze API w publicznym repozytorium GitHub.',
    answer: 'C',
    explanation: 'Naruszono Poufność: tajne klucze dostępowe stały się publicznie dostępne. Każdy, kto je znajdzie (boty skanują GitHub w czasie rzeczywistym), może dostać się do systemów lub danych organizacji. Klucze trzeba natychmiast unieważnić.'
  },
];

// ── Scenariusze ryzyka (przykłady przy strategiach odpowiedzi) ─────────────

export const RISK_SCENARIOS = [
  {
    id: 'podatnosc',
    risk: 'Nieaktualne oprogramowanie',
    correctResponse: 'obniżać',
    explanation: 'Aktualizowanie zabezpieczeń (zarządzanie poprawkami) bezpośrednio obniża prawdopodobieństwo wykorzystania podatności. To klasyczne i najtańsze działanie mitygacyjne. Ignorowanie aktualizacji to jedno z największych zaniedbań bezpieczeństwa.',
  },
  {
    id: 'ransomware',
    risk: 'Ransomware i duża strata finansowa',
    correctResponse: 'przenosić',
    explanation: 'Ubezpieczenie cybernetyczne przenosi finansowe skutki ataku na ubezpieczyciela. Powinno mu towarzyszyć obniżanie ryzyka (backup, EDR), ale przy dużej ekspozycji finansowej transfer jest ważną częścią strategii.',
  },
  {
    id: 'legacy',
    risk: 'Stary system bez wsparcia producenta',
    correctResponse: 'akceptować',
    explanation: 'Gdy koszt mitygacji (wymiana systemu) jest nieproporcjonalny do ryzyka lub gdy wymiana jest technicznie niemożliwa (np. sterowanie maszyną przemysłową), formalna akceptacja ryzyka z dokumentacją jest właściwą odpowiedzią. Należy też rozważyć kontrole uzupełniające (segmentacja, monitoring).',
  },
  {
    id: 'chmura-medyczna',
    risk: 'Dane medyczne w niezweryfikowanej chmurze',
    correctResponse: 'unikać',
    explanation: 'Rezygnacja z wdrożenia w niezabezpieczonym środowisku eliminuje ryzyko. Dane medyczne podlegają surowym regulacjom (RODO, NIS2), a wdrożenie w środowisku o niezweryfikowanym bezpieczeństwie może mieć poważne skutki regulacyjne i reputacyjne.',
  },
  {
    id: 'phishing',
    risk: 'Kliknięcie w phishing',
    correctResponse: 'obniżać',
    explanation: 'Szkolenia antyphishingowe, filtrowanie poczty, MFA i EDR bezpośrednio redukują prawdopodobieństwo i skutki udanego phishingu. Tego ryzyka nie da się całkowicie wyeliminować (błąd ludzki zawsze istnieje), ale wielowarstwowa ochrona mocno je obniża.',
  },
];

// ── Zagrożenia związane z AI (1.4) ──────────────────────────────────────────

export const AI_THREATS = {
  intro: 'AI pomaga w pracy, ale może ujawnić dane, wykonać niechciane polecenie albo ułatwić podszycie się pod inną osobę.',
  columns: [
    {
      key: 'Dane',
      title: 'Prywatne używanie narzędzi AI',
      technicalTerm: 'Shadow AI',
      sub: 'Firmowe dane w publicznych narzędziach',
      body: [
        'Nie wklejaj danych firmy do publicznego czatu AI. Ustal zatwierdzone narzędzia i listę danych, których nie wolno wysyłać.',
        'Umowy, dane klientów i kod trafiają do zewnętrznego dostawcy. Zależnie od warunków usługi mogą być użyte do trenowania modelu, a dane osobowe podlegają zasadom RODO.',
      ],
    },
    {
      key: 'Instrukcje',
      title: 'Ukryte polecenie w dokumencie',
      technicalTerm: 'Prompt injection',
      sub: 'Ukryte polecenia w treści',
      body: [
        'Asystent może przeczytać polecenie ukryte w e-mailu lub dokumencie i wykonać niechcianą czynność. Ogranicz jego uprawnienia i wymagaj zatwierdzenia ważnych działań.',
        'Model językowy (LLM) nie odróżnia pewnie poleceń od danych. Ryzyko rośnie, gdy asystent może wysyłać wiadomości, zmieniać pliki albo łączyć się z innymi systemami.',
      ],
    },
    {
      key: 'Tożsamość',
      title: 'Podrobiony głos lub obraz',
      technicalTerm: 'Deepfake',
      sub: 'Podrobiony głos i obraz',
      body: [
        'Nie zatwierdzaj przelewu tylko dlatego, że prośba brzmi jak głos prezesa. Oddzwoń na znany numer i wymagaj drugiej osoby zatwierdzającej.',
        'Przestępcy podrabiają głos lub wizerunek członka zarządu. Uzgodnione wcześniej hasło i procedura potwierdzenia są ważniejsze niż pojedynczy telefon lub wideokonferencja.',
      ],
    },
  ],
  startTitle: 'Od czego zacząć',
  start: 'Ustal zatwierdzone narzędzia AI, zakazane dane i zasadę dodatkowego potwierdzenia nietypowych przelewów.',
  sourceNote: 'Zalecana praktyka. ',
};
