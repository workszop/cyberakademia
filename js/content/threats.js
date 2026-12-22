/**
 * THREATS - najczęstsze zagrożenia cyberbezpieczeństwa (tabela w module 1)
 * Źródło: "Cyberbezpieczeństwo w organizacjach - przewodnik porządkujący"
 */

export const THREATS = [
  {
    id: 'ransomware',
    name: 'Ransomware',
    visible: 'Złośliwy program blokuje dane i żąda okupu.',
    entryPointShort: 'Fałszywy e-mail, nieaktualny system albo słabe hasło.',
    effectShort: 'Firma traci dostęp do plików i systemów.',
    defenseShort: 'Testowane kopie zapasowe i MFA.',
    front: 'Złośliwe oprogramowanie szyfrujące dane i żądające okupu za ich odblokowanie.',
    entryPoint: 'E-mail phishingowy z załącznikiem lub linkiem, podatność w oprogramowaniu (np. nieaktualne VPN/RDP), słabe hasło do RDP, złośliwy plik pobrany z internetu.',
    effect: 'Zaszyfrowanie wszystkich danych na urządzeniu i w udziałach sieciowych, przez co systemy przestają działać. Nowoczesny ransomware stosuje podwójne wymuszenie: najpierw wykrada dane (eksfiltracja), potem je szyfruje i grozi ich opublikowaniem, jeśli ofiara nie zapłaci okupu.',
    cia: 'Dostępność (A) – systemy niedostępne; Poufność (C) – dane wykradzione przed szyfrowaniem.',
    defense: 'Backup 3-2-1 (1 kopia poza siedzibą) z osobnym zabezpieczeniem offline lub immutable, EDR z wykrywaniem behawioralnym, MFA na wszystkich kontach, segmentacja sieci, aktualizacje oprogramowania, szkolenia antyphishingowe.',
    example: 'Przykład fikcyjny. Napastnicy zaszyfrowali pliki szpitala i zażądali okupu. Przez tydzień lekarze nie mieli dostępu do historii chorób. Przestępcy grozili ujawnieniem danych 50 000 pacjentów. Przywrócenie systemów kosztowało kilka milionów złotych.'
  },
  {
    id: 'phishing',
    name: 'Phishing i socjotechnika',
    visible: 'Ktoś manipuluje pracownikiem, aby ujawnił dane lub wykonał przelew.',
    entryPointShort: 'Fałszywy e-mail, SMS, telefon albo strona logowania.',
    effectShort: 'Przejęcie konta, złośliwy program albo fałszywa transakcja.',
    defenseShort: 'MFA i potwierdzanie nietypowych próśb innym kanałem.',
    front: 'Manipulowanie ludźmi, by wyłudzić dane dostępowe albo skłonić ich do szkodliwego działania.',
    entryPoint: 'Fałszywy e-mail udający bank/szefa/IT, SMS (smishing), telefon (vishing), fałszywa strona logowania, spreparowany link lub załącznik.',
    effect: 'Wykradzenie haseł i danych logowania, przejęcie kont (Account Takeover), instalacja złośliwego oprogramowania, autoryzacja fałszywego przelewu (Business Email Compromise, BEC).',
    cia: 'Poufność (C) – wykradzione dane logowania; Integralność (I) – nieautoryzowane transakcje; Dostępność (A) – przejęte konta blokują dostęp prawowitemu użytkownikowi.',
    defense: 'MFA (mocno ogranicza ataki z użyciem wykradzionych haseł), szkolenia pracowników z rozpoznawania phishingu, filtrowanie poczty (SPF, DKIM, DMARC), symulacje phishingu, weryfikacja tożsamości dla przelewów.',
    example: 'Przykład fikcyjny. Ktoś podszył się pod prezesa i poprosił dział finansowy o pilny przelew 2 mln zł na nowe konto. Adres e-mail różnił się od prawdziwego tylko jedną literą. Pieniądze wyszły z konta, zanim ktoś zadzwonił do prezesa.'
  },
  {
    id: 'supply-chain',
    name: 'Atak na łańcuch dostaw',
    visible: 'Atak przychodzi przez zaufanego dostawcę.',
    entryPointShort: 'Zainfekowana aktualizacja, biblioteka albo konto dostawcy.',
    effectShort: 'Jeden dostawca może narazić wiele organizacji.',
    defenseShort: 'Sprawdzanie dostawców i ograniczanie ich dostępu.',
    front: 'Kompromitacja organizacji przez zainfekowanie oprogramowania lub infrastruktury zaufanego dostawcy.',
    entryPoint: 'Aktualizacja zawierająca szkodliwy kod (SolarWinds, 3CX), zmieniony przez napastnika składnik programu (XZ Utils), zainfekowane urządzenie lub jego oprogramowanie. Napastnik może też wykorzystać dostęp dostawcy IT do sieci klienta.',
    effect: 'Jeden zainfekowany dostawca może skompromitować tysiące klientów jednocześnie. Atakujący zyskują zaufany, podpisany cyfrowo wektor wejścia, który omija tradycyjne zabezpieczenia. To jeden z ataków najtrudniejszych do wykrycia i do obrony.',
    cia: 'Poufność (C) – eksfiltracja danych przez ukryte backdoory; Integralność (I) – zmodyfikowane oprogramowanie; Dostępność (A) – możliwość dezaktywacji systemów.',
    defense: 'Zarządzanie ryzykiem dostawców (wymagane przez NIS2 i DORA), weryfikacja integralności oprogramowania (podpisy cyfrowe, SBOM), segmentacja dostępów dla dostawców, monitoring zachowania oprogramowania po aktualizacjach.',
    example: 'SolarWinds Orion (2020): zainfekowana aktualizacja platformy monitoringu IT trafiła do 18 000 organizacji, w tym do agencji rządowych USA i firm Fortune 500. Atakujący mieli dostęp przez 9 miesięcy, zanim atak wykryto.'
  },
  {
    id: 'ddos',
    name: 'Atak DDoS',
    visible: 'Atak zalewa usługę ruchem, przez co prawdziwi użytkownicy nie mogą z niej korzystać.',
    entryPointShort: 'Duża liczba zainfekowanych urządzeń.',
    effectShort: 'Strona lub system przestaje odpowiadać.',
    defenseShort: 'Ochrona przed DDoS i plan reakcji.',
    front: 'Atak rozproszonej odmowy usługi: zalanie systemów ruchem, który uniemożliwia ich działanie.',
    entryPoint: 'Botnet (tysiące zainfekowanych urządzeń IoT lub komputerów), amplifikacja DNS/NTP, atak wolumetryczny lub na aplikację (warstwa 7). Często zlecany jako usługa (DDoS-for-hire).',
    effect: 'Niedostępność serwisów internetowych, API, systemów transakcyjnych. Może być zasłoną dymną dla właściwego ataku (włamanie w czasie, gdy zespół IT skupia się na DDoS). Bezpośrednie straty: utracone przychody, kary za SLA, utrata reputacji.',
    cia: 'Dostępność (A) – główne zagrożenie; systemy niedostępne dla legalnych użytkowników.',
    defense: 'CDN z ochroną DDoS (Cloudflare, Akamai), scrubbing centers, rate limiting, anycast routing, plany reakcji na DDoS, monitoring ruchu i automatyczne przełączanie.',
    example: 'Atak DDoS na polskie banki i instytucje rządowe (2022–2024): fale ataków grupy NoName057(16) powodowały kilku- i kilkunastominutowe przerwy w działaniu serwisów bankowych i stron rządowych. Ataki zsynchronizowane z wydarzeniami geopolitycznymi.'
  },
  {
    id: 'insider',
    name: 'Zagrożenie wewnętrzne',
    detailLabel: 'Zagrożenie wewnętrzne (Insider Threat)',
    visible: 'Szkodę powoduje osoba, która ma legalny dostęp do systemów.',
    entryPointShort: 'Złośliwość, pomyłka albo nacisk z zewnątrz.',
    effectShort: 'Wyciek, zmiana lub usunięcie danych.',
    defenseShort: 'Minimalny dostęp i natychmiastowe odbieranie uprawnień.',
    front: 'Zagrożenie ze strony obecnych lub byłych pracowników, kontrahentów lub partnerów mających legalny dostęp.',
    entryPoint: 'Pracownik z dostępem do systemów, który działa złośliwie (świadoma kradzież/sabotaż), nieświadomie (błąd, brak wiedzy) albo pod przymusem (szantaż, socjotechnika z zewnątrz).',
    effect: 'Kradzież wrażliwych danych (własność intelektualna, dane klientów), sabotaż systemów, celowe wycieki, sprzedaż danych konkurencji lub obcym służbom. Zagrożenia wewnętrzne są najtrudniejsze do wykrycia, bo osoba ma legalny dostęp i zna procedury bezpieczeństwa.',
    cia: 'Poufność (C) – wykradzione dane; Integralność (I) – sabotaż, modyfikacja danych; Dostępność (A) – celowe usunięcie danych lub awaria systemów.',
    defense: 'Zasada minimalnych uprawnień (least privilege), PAM z nagrywaniem sesji, DLP, monitoring anomalii zachowania (UEBA), separacja obowiązków (4-eye principle), procedury offboardingu (natychmiastowe odcinanie dostępów), kultura zgłaszania incydentów.',
    example: 'Przykład fikcyjny. Administrator, który odchodził z banku po konflikcie, skopiował 500 000 wpisów z danymi klientów na prywatny dysk USB. Dopiero po trzech miesiącach zespół znalazł ślad kopiowania w zapisach systemu ochrony przed wyciekiem danych (DLP). Sprawa skończyła się wyrokiem sądu, a bank dostał karę od UODO.'
  },
  {
    id: 'apt',
    name: 'APT',
    detailLabel: 'APT: zaawansowane, długotrwałe zagrożenie',
    visible: 'Długi, ukryty atak wymierzony w konkretną organizację.',
    entryPointShort: 'Precyzyjny phishing, luka albo dostawca.',
    effectShort: 'Atakujący długo pozostaje w sieci i stopniowo wykrada dane.',
    defenseShort: 'Monitoring, segmentacja i przećwiczona reakcja.',
    front: 'Długotrwały, ukryty atak celowany, często sponsorowany przez państwo lub zorganizowaną przestępczość.',
    entryPoint: 'Spear-phishing (precyzyjnie celowany phishing), wykorzystanie podatności zero-day, skompromitowany dostawca (supply chain), insider, fizyczny dostęp do infrastruktury.',
    effect: 'Atakujący przez miesiące lub lata pozostaje ukryty w sieci ofiary: eksfiltruje dane wywiadowcze lub handlowe, instaluje backdoory dla przyszłego użytku, może sabotować infrastrukturę krytyczną w zaplanowanym momencie. Trudno go wykryć, bo unika głośnych działań.',
    cia: 'Poufność (C) – długotrwała eksfiltracja danych; Integralność (I) – możliwa modyfikacja danych; Dostępność (A) – możliwy sabotaż jako finalny akt.',
    defense: 'Threat intelligence, XDR/NDR do wykrywania ruchu lateralnego, segmentacja sieci (mikrosegmentacja), Zero Trust, regularne threat hunting, TLPT, monitorowanie anomalii długoterminowych.',
    example: 'Przykład fikcyjny. Napastnicy przez pół roku czytali pocztę kierownictwa urzędu. Nie szyfrowali plików i nie zakłócali pracy, więc nikt nic nie zauważył. Zdradziło ich dopiero regularne pobieranie danych w nocy.'
  },
];
