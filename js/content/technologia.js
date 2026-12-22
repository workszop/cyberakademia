/**
 * TECHNOLOGIA - narzędzia i warstwy obrony
 * Źródło: "Cyberbezpieczeństwo w organizacjach - przewodnik porządkujący"
 */

// ── Warstwy obrony ───────────────────────────────────────────────────────

export const DEFENSE_LAYERS = [
  {
    id: 'mfa',
    name: 'MFA – dodatkowe potwierdzenie',
    category: 'tożsamość',
    description: 'Wymaga dodatkowego potwierdzenia poza hasłem, więc skradzione hasło zwykle nie wystarcza.',
    detail: 'MFA (Multi-Factor Authentication) to jedna z najtańszych i najskuteczniejszych kontroli bezpieczeństwa. Nawet jeśli atakujący zna hasło (phishing, wyciek bazy), drugi czynnik (kod SMS, aplikacja uwierzytelniająca albo klucz sprzętowy FIDO2) zwykle go zatrzyma. Ustawa o KSC wymaga MFA w stosownych przypadkach.',
    blocks: ['hasła z wycieków', 'zgadywanie haseł'],
    doesNotBlock: ['Ataków na sam drugi czynnik (przejęcie numeru telefonu, fałszywa strona przechwytująca kod); przed taką stroną chroni klucz FIDO2 lub passkey']
  },
  {
    id: 'backup',
    name: 'Backup 3-2-1 – kopie danych',
    category: 'ciągłość',
    description: 'Trzy kopie danych, na dwóch rodzajach nośników, z jedną kopią poza siedzibą. Dodatkowa kopia odłączona lub niezmienialna pomaga przy ransomware.',
    detail: 'Zasada 3-2-1: 3 kopie danych (produkcja + 2 backupy), 2 różne typy nośników i 1 kopia poza siedzibą. Odległa kopia online nadal może być zagrożona. Rozszerzenie 3-2-1-1-0 dodaje kopię offline, odizolowaną lub immutable (niezmienialną) oraz weryfikację odtwarzania bez błędów. Skuteczność zależy od konfiguracji, odrębnych uprawnień i testów. RPO określa dopuszczalną utratę danych.',
    blocks: ['ransomware', 'przypadkowe usunięcie', 'awaria sprzętu', 'zagrożenie wewnętrzne'],
    doesNotBlock: ['Wycieku danych (backup chroni dostępność, nie poufność)']
  },
  {
    id: 'edr',
    name: 'EDR – ochrona komputerów i serwerów',
    category: 'endpointy',
    description: 'Obserwuje komputery i serwery, wykrywa podejrzane zachowania i pozwala odłączyć urządzenie od sieci.',
    detail: 'EDR (Endpoint Detection and Response) zastąpił klasyczny antywirus. Monitoruje zachowanie procesów w czasie rzeczywistym: co uruchamiają, co zapisują, z czym się łączą. Wykrywa ataki fileless (bez pliku), living-off-the-land (z użyciem legalnych narzędzi systemowych) i szyfrowanie typowe dla ransomware. Najważniejsze funkcje: izolacja hosta (odcięcie od sieci jednym kliknięciem), zbieranie dowodów forensycznych, wycofanie zmian (rollback).',
    blocks: ['ransomware', 'malware', 'APT', 'ataki bezplikowe', 'atak na łańcuch dostaw'],
    doesNotBlock: ['Ataków sieciowych omijających urządzenia końcowe (tu potrzebny NDR)']
  },
  {
    id: 'ngfw',
    name: 'NGFW – zapora sieciowa',
    category: 'sieć',
    description: 'Filtruje ruch między internetem a firmą i blokuje niebezpieczne połączenia.',
    detail: 'NGFW (Next-Generation Firewall) łączy klasyczny firewall (filtracja pakietów, stateful inspection) z Deep Packet Inspection, systemem IPS (Intrusion Prevention System), identyfikacją aplikacji (a nie tylko portów), odszyfrowywaniem SSL/TLS, filtrowaniem URL i kategorii oraz sandboxingiem plików. NGFW jest „bramą” sieci: kontroluje, co wchodzi i wychodzi.',
    blocks: ['ataki z zewnątrz', 'pobieranie malware', 'komunikacja z C2'],
    doesNotBlock: ['Dużych ataków DDoS, które zapychają łącze (tu pomaga operator lub CDN); zagrożeń wewnętrznych; ataków z zaszyfrowanym C2, jeśli nie odszyfrowuje SSL']
  },
  {
    id: 'waf',
    name: 'WAF – ochrona stron i API',
    category: 'aplikacje',
    description: 'Chroni strony i API przed złośliwymi żądaniami.',
    detail: 'WAF (Web Application Firewall) stoi przed aplikacją webową i analizuje każde żądanie HTTP/HTTPS. Blokuje: SQL injection, Cross-Site Scripting (XSS), Cross-Site Request Forgery (CSRF), command injection, file inclusion, ataki na API. Może działać w trybie detekcji (loguje) lub prewencji (blokuje). Wymaga strojenia pod konkretną aplikację: zbyt agresywny blokuje legalnych użytkowników.',
    blocks: ['SQL injection', 'XSS', 'CSRF', 'ataki na API', 'web scraping'],
    doesNotBlock: ['Zagrożeń z wewnątrz sieci, ataków na inne protokoły niż HTTP']
  },
  {
    id: 'iam-layer',
    name: 'IAM / Zero Trust – kontrola dostępu',
    category: 'tożsamość',
    description: 'Sprawdza użytkownika, urządzenie i potrzebny zasób przed przyznaniem dostępu.',
    detail: 'IAM (Identity and Access Management) w modelu Zero Trust zakłada, że każde żądanie dostępu trzeba zweryfikować niezależnie od źródła (z wewnątrz czy z zewnątrz sieci). Weryfikacja uwzględnia tożsamość użytkownika (MFA), kondycję urządzenia (compliance), lokalizację, czas i kontekst zachowania. Zasada minimalnych uprawnień: dostęp tylko do niezbędnych zasobów.',
    blocks: ['lateral movement', 'zagrożenie wewnętrzne', 'skradzione dane logowania', 'ransomware'],
    doesNotBlock: ['Exploitów na aplikacje (tu WAF), ataków sieciowych (NGFW)']
  },
  {
    id: 'pam-layer',
    name: 'PAM – ochrona kont administratorów',
    category: 'tożsamość',
    description: 'Ogranicza i rejestruje działania administratorów oraz chroni ich konta.',
    detail: 'PAM (Privileged Access Management) chroni konta z podwyższonymi uprawnieniami: administratorów systemów, baz danych i sieci oraz konta serwisowe (service accounts). Funkcje: vault haseł (centralne przechowywanie i rotacja), just-in-time access (uprawnienia tylko wtedy, gdy są potrzebne), nagrywanie sesji (zapis wideo tego, co robił administrator), MFA dla wszystkich kont uprzywilejowanych. Konta administratorów to priorytetowy cel ataków, a PAM ogranicza ryzyko ich przejęcia.',
    blocks: ['zagrożenie wewnętrzne', 'lateral movement', 'APT', 'eskalacja uprawnień'],
    doesNotBlock: ['Ataków, które nie korzystają z kont uprzywilejowanych']
  },
  {
    id: 'siem-layer',
    name: 'SIEM – zbieranie alarmów',
    category: 'wykrywanie',
    description: 'Zbiera zapisy z wielu systemów i pokazuje wzorce, które mogą oznaczać atak.',
    detail: 'SIEM zbiera logi ze wszystkich źródeł (serwery, sieć, aplikacje, chmura), normalizuje je do wspólnego formatu, koreluje zdarzenia w czasie i generuje alerty, gdy wzorzec wskazuje na zagrożenie. Reguły korelacji trzeba regularnie aktualizować. SIEM nie zastąpi analityka: wspiera go, ale nie działa samodzielnie. Przykłady: Splunk, Microsoft Sentinel, IBM QRadar.',
    blocks: ['APT', 'zagrożenie wewnętrzne', 'eksfiltracja danych', 'anomalie'],
    doesNotBlock: ['Zagrożeń, dla których nie ma reguł korelacji (zero-day, nieznane TTP)']
  },
  {
    id: 'dlp-layer',
    name: 'DLP – ochrona przed wyciekiem danych',
    category: 'dane',
    description: 'Pilnuje, by wrażliwe dane nie opuszczały organizacji bez zgody.',
    detail: 'DLP (Data Loss Prevention) chroni dane przed wyciekiem przez monitoring poczty (np. blokuje wysłanie pliku z numerami kart kredytowych), kontrolę urządzeń USB, monitoring chmury (OneDrive, Dropbox) i inspekcję wydruków. Wymaga wcześniejszej klasyfikacji danych, bo DLP musi wiedzieć, co jest wrażliwe. Szczególnie ważne dla RODO (ochrona danych osobowych) i własności intelektualnej.',
    blocks: ['zagrożenie wewnętrzne', 'eksfiltracja danych', 'przypadkowy wyciek'],
    doesNotBlock: ['Wycieku danych przez przejęte konto (jeśli DLP nie odróżnia transferu autoryzowanego od nieautoryzowanego)']
  },
  {
    id: 'segmentation',
    name: 'Segmentacja sieci – oddzielne strefy',
    category: 'sieć',
    description: 'Dzieli sieć na strefy, żeby intruz nie mógł łatwo przejść do kolejnych systemów.',
    detail: 'Segmentacja dzieli infrastrukturę na strefy z kontrolowanym przepływem ruchu: sieć serwerów, sieć użytkowników, sieć OT/IoT, DMZ. Mikrosegmentacja (Zero Trust Network) idzie dalej i izoluje każdy workload. Atakujący, który wejdzie do jednej strefy, nie przejdzie łatwo do kolejnej. Analogia: drzwi przeciwpożarowe sprawiają, że pożar w jednej części nie obejmuje całego budynku.',
    blocks: ['lateral movement', 'ransomware', 'APT', 'zagrożenie wewnętrzne'],
    doesNotBlock: ['Ataków w obrębie tej samej strefy sieci']
  },
  {
    id: 'vuln-mgmt-layer',
    name: 'Zarządzanie podatnościami – poprawki',
    category: 'hardening',
    description: 'Wyszukuje luki i usuwa je przez aktualizacje, zanim wykorzystają je atakujący.',
    detail: 'Większość skutecznych ataków wykorzystuje znane podatności, na które jest już patch: atakujący liczą na to, że organizacje nie aktualizują oprogramowania na czas. Cykl: skanowanie (co jest podatne?) → priorytetyzacja (CVSS + ekspozycja) → patch w terminie (krytyczne: 24-72 h, wysokie: 7 dni, średnie: 30 dni) → weryfikacja. Zarządzanie podatnościami zmniejsza powierzchnię ataku systematycznie i mierzalnie.',
    blocks: ['atak na łańcuch dostaw', 'ransomware', 'APT', 'ataki z zewnątrz'],
    doesNotBlock: ['Podatności zero-day (jeszcze nieznanych), błędów konfiguracji, które nie wynikają z podatności']
  },
];

// ── Scenariusze ataków ─────────────────────────────────────────────────────

export const ATTACK_SCENARIOS = [
  {
    id: 'ransomware-attack',
    name: 'Ransomware – szyfrowanie danych',
    description: 'Pracownik klika link, a złośliwy program szyfruje pliki i rozprzestrzenia się po sieci. Napastnicy żądają okupu.',
    attackChain: [
      'E-mail phishingowy z linkiem do malware',
      'Malware pobiera payload z serwera C2',
      'Payload szyfruje pliki lokalnie i na udziałach sieciowych',
      'Ransomware próbuje wyłączyć backup',
      'Żądanie okupu'
    ],
    blockedBy: ['mfa', 'backup', 'edr', 'segmentation', 'ngfw'],
    explanation: 'MFA nie zatrzyma kliknięcia w link, ale utrudni przejęcie konta. EDR może wykryć i zatrzymać szyfrowanie. Segmentacja ograniczy zasięg. Backup 3-2-1 z osobno zabezpieczoną kopią offline lub niezmienialną pomaga odtworzyć dane, jeśli kopia nie została naruszona i testy potwierdziły możliwość odtworzenia.'
  },
  {
    id: 'phishing-bec',
    name: 'Podszycie pod prezesa i fałszywy przelew',
    description: 'Pracownik finansowy dostaje wiadomość „od prezesa” z prośbą o pilny przelew. Wiadomość wygląda wiarygodnie.',
    attackChain: [
      'Atakujący rejestruje domenę podobną do firmowej (np. firma-pl.com zamiast firma.pl)',
      'Wysyła e-mail „od prezesa” do działu finansowego',
      'Prosi o pilny, poufny przelew na nowe konto',
      'Presja czasu i poufności utrudnia weryfikację'
    ],
    blockedBy: [],
    explanation: 'SPF/DKIM/DMARC blokuje podszywanie się pod prawdziwą domenę firmy, ale nie zatrzyma e-maila z domeny tylko podobnej, takiej jak firma-pl.com. MFA chroni przed odmianą tego ataku, w której przestępca przejmuje prawdziwą skrzynkę prezesa. Najważniejsza kontrola jest tu procesowa: telefoniczna weryfikacja dużych przelewów, bo sama technologia nie wystarczy.'
  },
  {
    id: 'apt-intrusion',
    name: 'Długotrwałe włamanie',
    description: 'Napastnicy wchodzą przez lukę w zdalnym dostępie i przez miesiące szukają drogi do ważnych systemów.',
    attackChain: [
      'Wykorzystanie podatności w bramie VPN',
      'Instalacja backdoora (persistent access)',
      'Lateral movement – przemieszczanie się po sieci',
      'Privilege escalation – przejęcie kont administratorów',
      'Eksfiltracja danych przez zaszyfrowany kanał'
    ],
    blockedBy: ['ngfw', 'pam-layer', 'segmentation', 'siem-layer', 'edr', 'vuln-mgmt-layer'],
    explanation: 'Żadna warstwa nie zatrzyma APT w 100%. Podstawą jest patching (brak podatności VPN). Segmentacja ogranicza lateral movement. EDR wykrywa anomalie behawioralne. SIEM koreluje zdarzenia z wielu źródeł. PAM chroni konta administratorów. Ochrona przed APT to obrona w głąb: wiele warstw działających razem.'
  },
  {
    id: 'supply-chain-scenario',
    name: 'Zainfekowana aktualizacja dostawcy',
    description: 'Zaufany dostawca wysyła zainfekowaną aktualizację, która trafia jednocześnie na wiele komputerów.',
    attackChain: [
      'Kompromitacja środowiska budowania oprogramowania u dostawcy',
      'Złośliwy kod wstrzyknięty do legalnej aktualizacji',
      'Aktualizacja trafia automatycznie do klientów',
      'Malware uruchamia się z podpisanym certyfikatem dostawcy',
      'Masowa kompromitacja klientów'
    ],
    blockedBy: ['edr', 'siem-layer', 'segmentation', 'ngfw'],
    explanation: 'Atak na łańcuch dostaw (supply chain attack) omija tradycyjne zabezpieczenia, bo malware ma podpis zaufanego dostawcy. EDR z wykrywaniem behawioralnym może wychwycić nietypowe zachowanie nawet podpisanego oprogramowania. SIEM koreluje masowe anomalie. Segmentacja ogranicza skutki. Liczy się też ocena bezpieczeństwa dostawców (wymagana przez NIS2/DORA).'
  },
];

// ── Narzędzia SOC ───────────────────────────────────────────────────────────

export const SOC_TOOLS = [
  {
    id: 'siem',
    name: 'SIEM',
    full: 'Security Information and Event Management',
    description: 'Zbiera zapisy z wielu systemów i pokazuje podejrzane wzorce.',
    analogy: 'Centrala monitoringu z kamerami i czujnikami z całego budynku. Wszystko spływa w jedno miejsce: operator widzi cały obraz i dostaje alarm, gdy coś nie pasuje do wzorca.',
    howItWorks: 'Zbiera logi ze wszystkich źródeł (agenty lub syslog), normalizuje je do wspólnego formatu, stosuje reguły korelacji (np. „5 nieudanych logowań z jednego IP w 60 sekund → alert brute-force”) i tworzy incydenty dla analityków. Typowe zastosowania (use cases): wykrywanie ataków brute-force, lateral movement, eksfiltracji danych, anomalii behawioralnych.',
    examples: ['Splunk Enterprise Security', 'Microsoft Sentinel', 'IBM QRadar', 'Elastic SIEM', 'LogRhythm'],
    pros: ['Pełna widoczność infrastruktury', 'Korelacja zdarzeń z wielu źródeł', 'Zgodność z regulacjami (retencja logów)'],
    cons: ['Wymaga strojenia reguł', 'Wysokie koszty licencji', 'Alert fatigue bez SOAR', 'Wymaga doświadczonych analityków']
  },
  {
    id: 'soar',
    name: 'SOAR',
    full: 'Security Orchestration, Automation and Response',
    description: 'Automatyzuje powtarzalne czynności po wykryciu incydentu.',
    analogy: 'Autopilot dla SOC. Gdy SIEM „widzi” zagrożenie, SOAR sam wykonuje procedurę bez udziału człowieka: blokuje IP, wysyła e-mail, tworzy ticket, powiadamia analityka.',
    howItWorks: 'Playbooki (workflows) definiują sekwencję działań dla różnych typów incydentów. Uruchamia je SIEM albo ręcznie analityk. SOAR integruje się przez API z setkami narzędzi: SIEM, EDR, firewall, ticketing, e-mail, threat intel. Skraca MTTR (Mean Time to Respond) z godzin do minut.',
    examples: ['Palo Alto XSOAR (Cortex)', 'Splunk SOAR', 'Microsoft Sentinel Playbooks', 'IBM Security SOAR', 'Swimlane'],
    pros: ['Drastyczne skrócenie MTTR', 'Mniej alert fatigue', 'Standaryzacja reagowania', 'Odciążenie analityków L1'],
    cons: ['Wymaga inwestycji w konfigurację', 'Złe playbooki mogą wyrządzić szkody', 'Uzależnienie od integracji API']
  },
  {
    id: 'edr-tool',
    name: 'EDR',
    full: 'Endpoint Detection and Response',
    description: 'Obserwuje komputery i serwery, wykrywa podejrzane zachowania i pozwala odłączyć urządzenie.',
    analogy: 'Kamera bezpieczeństwa w każdym komputerze: nagrywa wszystko, co się dzieje (procesy, pliki, sieć), wykrywa podejrzane zachowania i pozwala „cofnąć czas” po incydencie.',
    howItWorks: 'Agent EDR zainstalowany na każdym urządzeniu monitoruje w czasie rzeczywistym uruchamiane procesy, zmiany plików i rejestru, połączenia sieciowe i wykonywany kod. Wykrywa anomalie behawioralne (nie tylko sygnatury). Funkcje IR: izolacja hosta, memory dump, oś czasu aktywności (timeline), usuwanie malware.',
    examples: ['CrowdStrike Falcon', 'Microsoft Defender for Endpoint', 'SentinelOne', 'Palo Alto Cortex XDR', 'Carbon Black'],
    pros: ['Wykrywanie behawioralne (zero-day)', 'Izolacja urządzenia jednym kliknięciem', 'Zdalne forensics', 'Zastąpił AV jako standard'],
    cons: ['Koszt agenta na każdym urządzeniu', 'Wpływ na wydajność systemu', 'False positives przy agresywnym strojeniu']
  },
  {
    id: 'xdr-tool',
    name: 'XDR',
    full: 'Extended Detection and Response',
    description: 'Łączy sygnały z komputerów, sieci, chmury i poczty w jeden obraz.',
    analogy: 'EDR widzi wnętrze jednego pokoju, XDR cały budynek naraz: endpointy, sieć, e-mail, chmurę, serwery. Koreluje zdarzenia z różnych warstw, które osobno wyglądają normalnie.',
    howItWorks: 'XDR łączy dane z EDR (endpointy), NDR (sieć), e-mail security, CASB (chmura) i innych źródeł w jedną platformę analizy. Korelacja między źródłami (cross-source) wykrywa zagrożenia niewidoczne w pojedynczych narzędziach. Analityk ma jeden ekran zamiast kilku konsol.',
    examples: ['Microsoft Defender XDR', 'Palo Alto Cortex XDR', 'CrowdStrike Falcon XDR', 'Trend Micro Vision One', 'Cisco XDR'],
    pros: ['Pełny obraz zagrożeń', 'Mniejsza złożoność (mniej narzędzi)', 'Lepsza detekcja zaawansowanych ataków', 'Szybsza reakcja'],
    cons: ['Uzależnienie od jednego dostawcy (vendor lock-in)', 'Wysoki koszt', 'Integracja ze starszymi systemami (legacy)']
  },
  {
    id: 'ndr-tool',
    name: 'NDR',
    full: 'Network Detection and Response',
    description: 'Pokazuje podejrzany ruch między urządzeniami, także tymi bez własnego programu ochronnego.',
    analogy: 'Kamera obserwująca korytarze między pokojami. EDR widzi, co dzieje się w każdym pokoju (urządzeniu), a NDR to, co przepływa korytarzami (siecią): ruch lateralny, komunikację C2, eksfiltrację.',
    howItWorks: 'Pasywnie analizuje ruch sieciowy (mirror port lub TAP) albo metadane przepływów (NetFlow). Buduje baseline normalnego zachowania i wychwytuje odchylenia od niego. Wykrywa ruch lateralny, komunikację z serwerami C2, skanowanie portów i eksfiltrację danych przez DNS/ICMP.',
    examples: ['Darktrace', 'ExtraHop Reveal(x)', 'Vectra AI', 'Corelight', 'Cisco Stealthwatch'],
    pros: ['Widoczność urządzeń bez agenta (IoT, OT, legacy)', 'Wykrywa ruch lateralny', 'Bez wpływu na urządzenia końcowe'],
    cons: ['Nie widzi zawartości zaszyfrowanego ruchu (bez deszyfrowania)', 'Wymaga dużej przepustowości do analizy', 'Baseline wymaga czasu nauki']
  },
  {
    id: 'mdr-tool',
    name: 'MDR',
    full: 'Managed Detection and Response',
    description: 'Zewnętrzny zespół monitoruje środowisko i pomaga reagować na zagrożenia.',
    analogy: 'Zamiast budować własną wartownię (SOC), wynajmujesz profesjonalną firmę ochroniarską (dostawcę MDR), która pilnuje Twojego obiektu 24/7 i reaguje na zagrożenia.',
    howItWorks: 'Dostawca MDR zapewnia zarówno technologię (SIEM, EDR, XDR), jak i zespół analityków (L1/L2/L3), który obsługuje klienta. Usługa zwykle obejmuje monitoring 24/7, triaż alertów, reagowanie na incydenty (w różnym zakresie: od samego powiadomienia, czyli notify only, po aktywną reakcję) i miesięczne raporty. Najważniejszy zapis umowy: czas reakcji w SLA.',
    examples: ['Arctic Wolf', 'Rapid7 MDR', 'Sophos MDR', 'CrowdStrike Falcon Complete', 'Polscy dostawcy MSSP'],
    pros: ['Szybkie uruchomienie', 'Bez budowania własnego SOC', 'Dostęp do ekspertów klasy enterprise', 'Ochrona 24/7'],
    cons: ['Dane organizacji w zewnętrznym SOC', 'SLA może być niewystarczające', 'Słabsza znajomość specyfiki firmy', 'Uzależnienie od dostawcy']
  },
];

// ── Narzędzia sieciowe ─────────────────────────────────────────────────────

export const NETWORK_TOOLS = [
  {
    id: 'firewall',
    name: 'Firewall / NGFW',
    full: 'Next-Generation Firewall',
    description: 'Filtruje połączenia i blokuje niebezpieczny ruch.',
    detail: 'Firewall to „brama” sieci: decyduje, co wchodzi i wychodzi. Tradycyjny firewall filtruje ruch po adresach IP i portach. NGFW (Next-Generation Firewall) dodaje Deep Packet Inspection, IPS/IDS, identyfikację aplikacji (Layer 7: widzi, że to Facebook, a nie tylko port 443), deszyfrowanie SSL/TLS, filtrowanie URL i ochronę przed exploitami. Typowe miejsca: perimeter (brzeg sieci), styk segmentów sieci, wejście do serwerów.',
    examples: ['Palo Alto Networks PA-Series', 'Fortinet FortiGate', 'Cisco Firepower', 'Check Point', 'Sophos XGS'],
    useCases: ['Ochrona granicy sieci (north-south traffic)', 'Segmentacja wewnętrzna', 'Inspekcja ruchu zaszyfrowanego', 'Blokowanie złośliwych domen/IP']
  },
  {
    id: 'ids-tool',
    name: 'IDS',
    full: 'Intrusion Detection System',
    description: 'Obserwuje ruch i zgłasza podejrzane zdarzenia, ale sam niczego nie blokuje.',
    detail: 'IDS (Intrusion Detection System) analizuje ruch sieciowy lub logi systemowe i szuka wzorców ataków (sygnatury) albo anomalii (analiza behawioralna). NIDS (Network) monitoruje sieć, HIDS (Host) konkretny serwer. IDS jest pasywny: tylko wykrywa i alarmuje. Stosuje się go tam, gdzie blokowanie jest zbyt ryzykowne (np. przemysłowe systemy sterowania), albo jako uzupełnienie IPS, które daje szerszą widoczność bez ryzyka błędnych blokad (false positives).',
    examples: ['Snort (open source)', 'Suricata (open source)', 'Zeek/Bro', 'OSSEC (HIDS)'],
    useCases: ['Monitoring sieci OT/przemysłowej (gdzie blokowanie = wyłączenie produkcji)', 'Uzupełnienie IPS', 'Compliance monitoring']
  },
  {
    id: 'ips-tool',
    name: 'IPS',
    full: 'Intrusion Prevention System',
    description: 'Wykrywa i blokuje podejrzany ruch w czasie rzeczywistym.',
    detail: 'IPS (Intrusion Prevention System) to aktywna wersja IDS. Działa inline w ruchu sieciowym i blokuje zagrożenia w czasie rzeczywistym. Wykrywa exploity znanych podatności, skanowanie portów, brute-force i ataki DDoS w warstwie aplikacji. Zwykle jest wbudowany w NGFW. Wymaga regularnej aktualizacji sygnatur i starannego strojenia, bo zbyt agresywne reguły blokują legalny ruch (false positives).',
    examples: ['Najczęściej jako moduł NGFW (Palo Alto, Fortinet)', 'Cisco Firepower IPS', 'Snort inline mode'],
    useCases: ['Ochrona serwerów przed exploitami', 'Blokowanie ataków w czasie rzeczywistym', 'Ochrona perimetru']
  },
  {
    id: 'waf-tool',
    name: 'WAF',
    full: 'Web Application Firewall',
    description: 'Chroni strony i API przed złośliwymi żądaniami.',
    detail: 'WAF (Web Application Firewall) analizuje ruch HTTP/HTTPS i blokuje złośliwe żądania, zanim dotrą do aplikacji. Chroni przed zagrożeniami z listy OWASP Top 10: SQL injection, XSS, CSRF, SSRF, XXE, insecure deserialization i innymi. Tryby: detection (loguje) i prevention (blokuje). WAF może być sprzętowy (on-premise), programowy (reverse proxy) albo chmurowy (CDN WAF). Wymaga strojenia pod konkretną aplikację: zbyt agresywny generuje false positives.',
    examples: ['Cloudflare WAF', 'AWS WAF', 'F5 Advanced WAF', 'ModSecurity (open source)', 'Imperva WAF'],
    useCases: ['Ochrona aplikacji webowych (sklepy, portale klientów)', 'Ochrona API', 'Sklepy i serwisy płatnicze objęte PCI DSS']
  },
  {
    id: 'vpn-tool',
    name: 'VPN / ZTNA',
    full: 'Virtual Private Network / Zero Trust Network Access',
    description: 'Daje zdalny dostęp do sieci albo do konkretnej aplikacji.',
    detail: 'Tradycyjny VPN tworzy szyfrowany tunel do sieci firmowej. Po uwierzytelnieniu użytkownik ma dostęp do całej sieci (ryzyko: jeden skompromitowany endpoint = dostęp do wszystkiego). ZTNA (Zero Trust Network Access) to nowszy model: dostęp do konkretnych aplikacji, a nie całej sieci, z weryfikacją kondycji urządzenia i kontekstu. ZTNA przenosi zasady Zero Trust na dostęp zdalny. Organizacje coraz częściej przechodzą z VPN na ZTNA.',
    examples: ['Cisco AnyConnect (VPN)', 'Palo Alto GlobalProtect', 'Zscaler Private Access (ZTNA)', 'Cloudflare Access (ZTNA)', 'Microsoft Entra Private Access (ZTNA)'],
    useCases: ['Zdalny dostęp pracowników', 'Dostęp dostawców/kontrahentów do systemów', 'Bezpieczny dostęp z niezaufanych sieci']
  },
];

// ── Narzędzia tożsamości ────────────────────────────────────────────────────

export const IDENTITY_TOOLS = [
  {
    id: 'iam-tool',
    name: 'IAM',
    full: 'Identity and Access Management',
    description: 'Porządkuje konta i uprawnienia: kto ma dostęp do czego i na jak długo.',
    detail: 'IAM obejmuje zarządzanie cyklem życia kont (tworzenie, modyfikacja, usuwanie), federację tożsamości (SSO, czyli jeden login do wielu systemów), uwierzytelnianie (hasła, MFA, certyfikaty), autoryzację (role, uprawnienia, polityki dostępu) i audyt (kto, co i kiedy zrobił). Zasada least privilege: użytkownik ma dostęp tylko do tego, czego potrzebuje w pracy.',
    examples: ['Microsoft Entra ID (Azure AD)', 'Okta', 'SailPoint IdentityNow', 'One Identity', 'ForgeRock'],
    zeroTrustRelation: 'IAM to filar Zero Trust: każde żądanie dostępu jest weryfikowane na podstawie tożsamości użytkownika, niezależnie od lokalizacji.'
  },
  {
    id: 'mfa-tool',
    name: 'MFA',
    full: 'Multi-Factor Authentication',
    description: 'Wymaga co najmniej dwóch różnych potwierdzeń tożsamości.',
    detail: 'MFA łączy: coś, co wiesz (hasło, PIN), coś, co masz (telefon z aplikacją uwierzytelniającą, klucz sprzętowy FIDO2/YubiKey, karta OTP), i coś, czym jesteś (odcisk palca, twarz). Typy: TOTP (kody czasowe, np. Google/Microsoft Authenticator), powiadomienia push (zatwierdzenie w aplikacji), SMS (najsłabszy, podatny na SIM swapping), FIDO2/passkeys (najsilniejszy, odporny na phishing). MFA mocno ogranicza skuteczność ataków ze skradzionymi hasłami.',
    examples: ['Microsoft Authenticator', 'Google Authenticator', 'Duo Security', 'YubiKey (FIDO2)', 'RSA SecurID'],
    zeroTrustRelation: 'Absolutne minimum Zero Trust: bez MFA nie ma Zero Trust. Złotym standardem jest MFA odporne na phishing (phishing-resistant, FIDO2).'
  },
  {
    id: 'pam-tool',
    name: 'PAM',
    full: 'Privileged Access Management',
    description: 'Chroni konta administratorów i nadaje im dostęp tylko wtedy, gdy jest potrzebny.',
    detail: 'PAM chroni konta z podwyższonymi uprawnieniami. Obejmuje vault (sejf) haseł administratorów z automatyczną rotacją, just-in-time access (administrator ma uprawnienia tylko na czas wykonywania zadania), session recording (zapis wideo i naciśnięć klawiszy w sesjach uprzywilejowanych), multi-party approval (zasada czterech oczu przy krytycznych operacjach) i automatyczne wykrywanie kont uprzywilejowanych (discovery). Konta administratorów to „klucze do królestwa”, a PAM ogranicza ryzyko ich przejęcia.',
    examples: ['CyberArk Privilege Cloud', 'BeyondTrust', 'Delinea (Thycotic)', 'Wallix PAM', 'HashiCorp Vault'],
    zeroTrustRelation: 'PAM + IAM + MFA = pełna kontrola dostępu w modelu Zero Trust. PAM ma szczególne znaczenie dla zasady „just-in-time, just-enough access”.'
  },
  {
    id: 'zero-trust',
    name: 'Zero Trust',
    full: 'Zero Trust Architecture',
    description: 'Sprawdza każde żądanie dostępu, niezależnie od miejsca, z którego pochodzi.',
    detail: 'Zero Trust odchodzi od modelu „zaufana sieć wewnętrzna / niezaufane zewnętrze”. Zasady: (1) Weryfikuj explicite: zawsze uwierzytelniaj i autoryzuj (tożsamość + urządzenie + lokalizacja + czas + zachowanie); (2) Least privilege: minimalny zakres dostępu; (3) Assume breach: zakładaj, że sieć jest już skompromitowana. Sieć przestaje być granicą bezpieczeństwa, granicą jest tożsamość.',
    oldModel: {
      name: 'Model castle-and-moat (tradycyjny)',
      description: 'Zaufana sieć wewnętrzna (LAN), niezaufane zewnętrze (internet). Kto jest w sieci, ten jest zaufany. VPN daje pełny dostęp do sieci wewnętrznej.',
      weakness: 'Jeden skompromitowany endpoint lub konto VPN = atakujący „wewnątrz zamku” z dostępem do wszystkiego. Lateral movement jest łatwy.'
    },
    newModel: {
      name: 'Model Zero Trust',
      description: 'Żaden użytkownik, urządzenie ani sieć nie jest z góry zaufana. Każde żądanie dostępu przechodzi weryfikację: kto to jest? Z jakiego urządzenia? Czy urządzenie jest zgodne z polityką? Jaki jest kontekst (czas, lokalizacja, zachowanie)?',
      benefit: 'Nawet jeśli atakujący przejmie jedno konto, dostaje dostęp tylko do tego, do czego to konto ma uprawnienia, a nie do „całego zamku”.'
    },
    pillars: ['Tożsamość (Identity) – IAM + MFA', 'Urządzenia (Devices) – MDM, compliance check', 'Sieć (Network) – mikrosegmentacja, ZTNA', 'Aplikacje (Apps) – ZTNA, dostęp kontekstowy', 'Dane (Data) – szyfrowanie, DLP, klasyfikacja'],
    examples: ['Microsoft Zero Trust Architecture (Entra ID + Defender)', 'Google BeyondCorp', 'Zscaler Zero Trust Exchange', 'Palo Alto Prisma Access']
  },
];

// ── Ochrona danych ─────────────────────────────────────────────────────────

export const DATA_PROTECTION = [
  {
    id: 'encryption',
    name: 'Szyfrowanie danych',
    types: [
      {
        name: 'Szyfrowanie w spoczynku (at rest)',
        description: 'Szyfrowanie danych przechowywanych na dyskach, w bazach danych i backupach. Chroni przed fizyczną kradzieżą nośnika.',
        standards: 'Standardem jest AES-256. Dla dysków: BitLocker (Windows), FileVault (macOS), LUKS (Linux). Dla baz danych: TDE (Transparent Data Encryption).',
        regulatoryReq: 'RODO wymienia szyfrowanie jako przykład środka dobieranego do ryzyka (art. 32). KSC wymaga zasad stosowania kryptografii, a szyfrowania w stosownych przypadkach. ISO 27001: kontrola A.8.24.'
      },
      {
        name: 'Szyfrowanie w tranzycie (in transit)',
        description: 'Szyfrowanie danych przesyłanych przez sieć. Chroni przed podsłuchem (MitM).',
        standards: 'Minimum to TLS 1.2/1.3. HTTPS, SFTP, SSH, VPN. Certyfikaty PKI. Wycofanie starych protokołów: SSL, TLS 1.0/1.1, RC4.',
        regulatoryReq: 'RODO nie nakazuje wprost szyfrowania, tylko środki dobrane do ryzyka. Przy przesyłaniu danych osobowych przez internet trudno jednak uzasadnić jego brak. PCI DSS wymaga silnej kryptografii przy przesyłaniu danych kart przez sieci publiczne.'
      }
    ]
  },
  {
    id: 'backup321',
    name: 'Backup 3-2-1 (i rozszerzenia)',
    description: 'Rozdziela kopie zapasowe, żeby nie utracić ich wszystkich naraz.',
    rules: [
      { rule: '3 kopie', explanation: 'Dane, na których pracujesz, i co najmniej dwie kopie zapasowe.' },
      { rule: '2 różne nośniki', explanation: 'Np. dysk lokalny + taśma lub chmura. Różne nośniki chronią przed awarią jednego ich typu.' },
      { rule: '1 kopia poza siedzibą', explanation: 'Kopia w innej lokalizacji ogranicza skutki np. pożaru lub zalania siedziby. To nie znaczy, że kopia jest odłączona od sieci lub chroniona przed zmianami.' },
    ],
    extensions: [
      { name: '3-2-1-1-0', description: 'Oprócz kopii poza siedzibą: 1 kopia offline, odizolowana lub niezmienialna oraz 0 błędów w zweryfikowanym odtwarzaniu.', caveat: 'Ochrona wymaga właściwej konfiguracji i rozdzielenia uprawnień.' },
      { name: 'Testowanie odtwarzania', description: 'Bez testu nie wiadomo, czy kopia pozwala przywrócić usługę. Ustal częstotliwość według ryzyka i zmian systemu; test co kwartał to przykład harmonogramu, nie uniwersalny wymóg prawny.' },
    ],
    rtoRpo: {
      rto: { full: 'Recovery Time Objective', text: 'Jak długo system może być niedostępny? Ten cel wyznacza wymagany czas odtworzenia.' },
      rpo: { full: 'Recovery Point Objective', text: 'Ile danych możemy stracić? Ten cel wyznacza, jak często robić kopię. Przy celu 24 h w najgorszym razie tracimy dane z ostatniej doby.' }
    }
  },
  {
    id: 'dlp-protection',
    name: 'DLP – Data Loss Prevention',
    description: 'Narzędzia i zasady, które pilnują, by wrażliwe dane nie opuszczały organizacji bez zgody.',
    channels: ['E-mail – blokuje wysłanie pliku z danymi kart kredytowych, numerami PESEL, danymi osobowymi', 'Urządzenia USB – kontrola podłączanych nośników, szyfrowanie', 'Chmura – monitoruje i blokuje wysyłanie plików do nieautoryzowanych usług', 'Wydruk – monitorowanie drukowania wrażliwych dokumentów', 'Przesyłanie przez internet – inspekcja HTTP/HTTPS'],
    prerequisites: 'DLP wymaga wcześniejszej klasyfikacji danych, bo musi wiedzieć, co jest wrażliwe. Bez klasyfikacji DLP jest ślepe.',
    regulatoryLink: 'RODO: DLP wspiera ochronę danych osobowych i wykrywanie naruszeń. NIS2: jeden ze środków zarządzania ryzykiem.'
  },
];

// ── Testowanie ofensywne ────────────────────────────────────────────────────

export const OFFENSIVE_TESTING = [
  {
    id: 'pentest',
    name: 'Test penetracyjny (pentest)',
    description: 'Kontrolowany atak na systemy organizacji, który ma znaleźć luki.',
    types: [
      { name: 'Black box', description: 'Tester nie ma żadnej wiedzy o systemach (symuluje zewnętrznego atakującego).' },
      { name: 'White box', description: 'Tester ma pełną dokumentację: test jest wydajniejszy i szybszy, ale mniej realistyczny.' },
      { name: 'Grey box', description: 'Kompromis: częściowa wiedza (jak u wewnętrznego atakującego lub przy skompromitowanym koncie).' },
    ],
    scope: 'Może obejmować aplikacje webowe, infrastrukturę sieciową, sieci bezprzewodowe, socjotechnikę (phishing) i bezpieczeństwo fizyczne. Zakres dokładnie określa umowa (Rules of Engagement).',
    regulatoryLink: 'NIS2/KSC: testy penetracyjne są zalecane jako część zarządzania ryzykiem. DORA: regularne testowanie w sektorze finansowym, TLPT dla instytucji wyznaczonych przez nadzór.',
    frequency: 'Co najmniej raz w roku dla systemów krytycznych, przy każdej istotnej zmianie infrastruktury i po większych aktualizacjach.'
  },
  {
    id: 'red-team',
    name: 'Red Team',
    description: 'Realistyczne ćwiczenie, w którym zespół próbuje osiągnąć konkretny cel bez uprzedzania obrońców.',
    detail: 'Ćwiczenie red team jest bardziej realistyczne niż pentest. Trwa dłużej (tygodnie lub miesiące), obejmuje pełen zakres wektorów ataku (phishing, fizyczny, cyfrowy), a o ćwiczeniu wie tylko wąska grupa („white cell”), nie cały zespół bezpieczeństwa. Zadaniem jest osiągnięcie konkretnego celu biznesowego (np. „wykraść dane finansowe” lub „wyłączyć system produkcyjny”). Ćwiczenie sprawdza podatności techniczne, a także procesy, ludzi i zdolność wykrywania (detection capabilities).',
    vspentest: 'Pentest: znajdź wszystkie podatności. Red Team: osiągnij cel jak prawdziwy atakujący, który wybiera ścieżkę selektywnie.',
    regulatoryLink: 'TLPT (DORA) to regulacyjna forma ćwiczenia red team dla sektora finansowego. Metodologię określa standard TIBER-EU.'
  },
  {
    id: 'blue-team',
    name: 'Blue Team',
    description: 'Zespół, który wykrywa ataki, reaguje na nie i poprawia zabezpieczenia.',
    detail: 'Blue team to operacyjny zespół bezpieczeństwa (analitycy SOC, inżynierowie bezpieczeństwa), który broni organizacji. W ćwiczeniach red/blue team blue team próbuje wykryć działania red teamu i na nie zareagować. Główne metryki: MTTD (czas wykrycia) i MTTC (czas opanowania). Ćwiczenie purple team łączy obie strony: red ujawnia techniki, a blue uczy się je wykrywać.',
    purpleTeam: 'Purple team = czerwoni i niebiescy razem: red wykonuje atak → blue obserwuje → wspólnie poprawiają detekcję. To bardziej współpraca niż rywalizacja (adversarial).'
  },
  {
    id: 'tlpt',
    name: 'TLPT',
    full: 'Threat-Led Penetration Testing',
    description: 'Zaawansowany test oparty na aktualnych informacjach o zagrożeniach. Dotyczy części instytucji finansowych objętych DORA.',
    detail: 'TLPT to regulacyjna forma zaawansowanego testu penetracyjnego, zdefiniowana w standardzie TIBER-EU. Wyróżniają ją: scenariusze ataków oparte na aktualnym threat intelligence dla danej instytucji i sektora (a nie generyczne), testerzy o potwierdzonych kwalifikacjach, ograniczona wiedza wewnętrznego SOC (realistyczny scenariusz), raportowanie wyników do regulatora i możliwość wzajemnego uznawania wyników między krajami (cross-border). Testerzy mogą być wewnętrzni za zgodą nadzoru, ale co trzeci test musi wykonać firma zewnętrzna. Banki uznane za istotne korzystają wyłącznie z testerów zewnętrznych.',
    tiber: 'TIBER-EU (Threat Intelligence-based Ethical Red-teaming) to europejski standard TLPT opracowany przez EBC. Definiuje fazy: Preparation, Testing, Closure. ',
    regulatoryLink: 'Art. 26 DORA: TLPT co najmniej raz na 3 lata dla instytucji wyznaczonych przez nadzór. Podsumowanie wyników i plan naprawczy trafiają do właściwego organu.'
  },
];

// ── Chmura: podział odpowiedzialności (4.5) ─────────────────────────────────

export const CLOUD_RESPONSIBILITY = {
  intro: 'Dostawca chmury przejmuje część pracy, ale nie całą odpowiedzialność. Dane, konta i urządzenia użytkowników pozostają po stronie organizacji w każdym modelu.',
  yoursTitle: 'Co zostaje po stronie organizacji także w SaaS',
  yours: [
    'Dane: ustawienia przechowywania i możliwość odtworzenia pozostają po Twojej stronie. Sprawdź, czy potrzebna jest osobna kopia.',
    'Konta i uprawnienia: MFA, odbieranie dostępu osobom odchodzącym z firmy i ochrona kont administratorów.',
    'Konfiguracja: udostępnienia, zasoby publiczne i zapisy zdarzeń.',
    'Umowa z dostawcą: zakres usługi, dostęp do danych i możliwość wyjścia z niej.',
  ],
  sourceNote: 'Zalecana praktyka. Podział według modelu Microsoft; u innych dostawców granice mogą przebiegać trochę inaczej. ',
};

// ── Poczta i tożsamość: współczesne ataki (4.6) ─────────────────────────────

export const MAIL_IDENTITY = {
  intro: 'Napastnik może podszyć się pod firmę albo przejąć prawdziwą skrzynkę. Domena i konto wymagają różnych zabezpieczeń.',
  domainTitle: 'Domena firmy: SPF, DKIM i DMARC',
  domain: [
    { label: 'SPF', value: 'Określa, kto może wysyłać wiadomości z naszej domeny.' },
    { label: 'DKIM', value: 'Podpisuje wiadomość, aby odbiorca mógł sprawdzić jej pochodzenie i treść.' },
    { label: 'DMARC', value: 'Określa, co zrobić z wiadomością, która nie przejdzie kontroli.' },
  ],
  lookalikeTitle: 'Podobna domena to inna domena',
  lookalike: 'Adresy firma.pl i firma-pl.com należą do różnych domen. Wiadomość z podobnego adresu może przejść kontrole poczty. Prośbę o zmianę rachunku potwierdź pod znanym wcześniej numerem telefonu.',
  accountTitle: 'Porównaj sposoby logowania',
  phishingResistant: 'Klucz bezpieczeństwa lub passkey sprawdza adres strony i nie zadziała na fałszywej domenie. Wdrożenie warto zacząć od kont administratorów.',
  sourceNote: 'Zalecana praktyka. ',
};

// ── Klucze API i sekrety (blok w 4.2.4) ─────────────────────────────────────

export const API_SECRETS = {
  title: 'Klucze API i sekrety',
  text: 'Klucz API to hasło używane przez jeden system do logowania się do drugiego. Kto go ma, może uzyskać dostęp bez udziału użytkownika.',
  points: [
    'Klucze wyciekają m.in. przez kod lub pliki konfiguracyjne w publicznym repozytorium, logi, zrzuty ekranu i wiadomości na czatach.',
    'Sekrety trzymaj w menedżerze sekretów, nie w kodzie. Klucz dostaje tylko potrzebne uprawnienia i termin ważności.',
    'Po wycieku klucz trzeba unieważnić i wydać nowy. Usunięcie go z kodu nie wystarcza, bo kopia zostaje w historii zmian i u każdego, kto ją pobrał.',
  ],
};

// ── OT: systemy przemysłowe i medyczne (4.7) ────────────────────────────────

export const OT_SECURITY = {
  intro: 'W fabryce, wodociągach i szpitalu system informatyczny może sterować fizycznym procesem i wpływać na bezpieczeństwo ludzi. Zasady znane z biura trzeba tam stosować ostrożnie.',
  it: {
    title: 'Biuro i systemy firmowe',
    sub: 'Priorytet: dane',
    points: [
      'Poprawki instaluje się w ciągu dni lub tygodni.',
      'Sprzęt wymienia się co kilka lat.',
      'Podejrzany komputer można od razu odłączyć od sieci.',
      'Skanowanie sieci to rutyna.',
    ],
  },
  ot: {
    title: 'Hala, stacja uzdatniania, szpital',
    sub: 'Priorytet: ciągłość i bezpieczeństwo ludzi',
    points: [
      'Poprawkę często trzeba uzgodnić z producentem i zainstalować w czasie planowanego postoju.',
      'Urządzenia pracują kilkanaście lat i dłużej, często na systemach bez wsparcia producenta.',
      'Odłączenie sterownika może zatrzymać produkcję albo zagrozić ludziom.',
      'Agresywne skanowanie potrafi zawiesić starsze urządzenia.',
    ],
  },
  practiceTitle: 'Co działa w OT',
  practice: [
    'Oddziel sieć OT od biurowej, a połączenia między nimi prowadź przez kontrolowane punkty.',
    'Spisz urządzenia, wersje oprogramowania oraz sposób dostępu, także zdalnego.',
    'Monitoruj pasywnie, bez wysyłania zapytań do starszych urządzeń.',
    'Dawaj serwisantom MFA, dostęp tylko na czas pracy i zapis sesji.',
    'Gdy nie można zainstalować poprawki, izoluj urządzenie, ogranicz ruch i włącz dodatkowy monitoring.',
  ],
  irTitle: 'Zanim odłączysz urządzenie',
  ir: 'Nie odłączaj automatycznie sterownika. Plan z inżynierami powinien określać, co można wyłączyć, w jakiej kolejności i kto podejmuje decyzję.',
  sourceNote: 'Zalecana praktyka. ',
};
