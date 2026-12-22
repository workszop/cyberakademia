/**
 * GLOSSARY - słownik akronimów cyberbezpieczeństwa
 * meaning: krótkie polskie znaczenie, dopisywane w nawiasie przy pierwszym wystąpieniu skrótu
 * Źródło: "Cyberbezpieczeństwo w organizacjach - przewodnik porządkujący"
 */

export const GLOSSARY = {
  APT: {
    full: 'Advanced Persistent Threat',
    meaning: 'zaawansowane, długotrwałe zagrożenie',
    short: 'Długi, ukryty atak na konkretną organizację.',
    long: 'APT (Advanced Persistent Threat) to zaawansowany, długotrwały atak celowany wymierzony w konkretną organizację. Atakujący penetruje sieć, ukrywa się przez miesiące lub lata i eksfiltruje dane. Często stoją za nim grupy sponsorowane przez państwa, np. Fancy Bear (Rosja) i Lazarus Group (Korea Północna).'
  },
  BEC: {
    full: 'Business Email Compromise',
    meaning: 'wyłudzenie przez podszycie się w e-mailu',
    short: 'Podszycie się pod prezesa, dostawcę lub kontrahenta w celu wyłudzenia przelewu albo danych.',
    long: 'BEC (Business Email Compromise) to wyłudzenie, w którym przestępca podszywa się w e-mailu pod prezesa, dostawcę lub kontrahenta i prosi o pilny przelew, zmianę numeru konta albo dane. Pisze z domeny łudząco podobnej do prawdziwej albo z przejętej, prawdziwej skrzynki. Wiadomość często nie zawiera złośliwego załącznika ani linku, więc filtry poczty mogą jej nie zatrzymać. Najlepiej chroni procedura: nietypowy przelew i każdą zmianę numeru konta potwierdza się innym kanałem, np. oddzwaniając pod numer znany wcześniej, a nie podany w wiadomości.'
  },
  BCP: {
    full: 'Business Continuity Plan',
    meaning: 'plan ciągłości działania',
    short: 'Plan, jak organizacja działa podczas awarii lub ataku.',
    long: 'BCP (Business Continuity Plan) to dokument opisujący, jak organizacja ma działać podczas poważnych zakłóceń: awarii, ataku cybernetycznego, klęski żywiołowej. Wskazuje krytyczne procesy, alternatywne sposoby ich prowadzenia i priorytety odtwarzania. Uzupełnia go DRP (Disaster Recovery Plan), skupiony na odtwarzaniu systemów IT.'
  },
  DRP: {
    full: 'Disaster Recovery Plan',
    meaning: 'plan przywrócenia systemów',
    short: 'Plan przywrócenia systemów IT po awarii lub ataku.',
    long: 'DRP (Disaster Recovery Plan) to szczegółowy plan techniczny odtwarzania systemów informatycznych po katastrofie, awarii lub ataku. Określa cele RTO (Recovery Time Objective, maksymalny czas odtworzenia) i RPO (Recovery Point Objective, maksymalna utrata danych). DRP jest techniczną częścią szerszego BCP.'
  },
  CIA: {
    full: 'Confidentiality, Integrity, Availability',
    meaning: 'poufność, integralność i dostępność',
    short: 'Trzy cele ochrony informacji: poufność, integralność i dostępność.',
    long: 'Triada CIA to trzy podstawowe właściwości, które ma zapewnić ochrona informacji: Confidentiality (Poufność), czyli dane dostępne tylko dla uprawnionych; Integrity (Integralność), czyli dane niezmienione bez autoryzacji; Availability (Dostępność), czyli systemy dostępne, gdy są potrzebne. Każdy incydent cyberbezpieczeństwa narusza co najmniej jedną z tych właściwości.'
  },
  CISO: {
    full: 'Chief Information Security Officer',
    meaning: 'dyrektor ds. bezpieczeństwa informacji',
    short: 'Osoba odpowiedzialna za całość bezpieczeństwa informacji w organizacji.',
    long: 'CISO (Chief Information Security Officer) to dyrektor ds. bezpieczeństwa informacji, odpowiadający za całościową strategię cyberbezpieczeństwa organizacji, zarządzanie ryzykiem, zgodność z przepisami i budowanie kultury bezpieczeństwa. Raportuje do zarządu lub CEO. Różni się od DPO: CISO odpowiada za całe bezpieczeństwo IT, DPO wyłącznie za ochronę danych osobowych.'
  },
  CERT: {
    full: 'Computer Emergency Response Team',
    meaning: 'zespół reagowania na incydenty komputerowe',
    short: 'Zespół, który pomaga reagować na incydenty komputerowe.',
    long: 'CERT (Computer Emergency Response Team) to zespół specjalistów reagujących na incydenty bezpieczeństwa. W Polsce funkcjonują CERT Polska (NASK), CERT GOV PL (ABW) i CERT MON (wojsko). Termin jest często używany zamiennie z CSIRT, choć formalnie CSIRT to nowsze określenie stosowane w regulacjach UE.'
  },
  CSIRT: {
    full: 'Computer Security Incident Response Team',
    meaning: 'zespół reagowania na incydenty bezpieczeństwa',
    short: 'Zespół przyjmujący zgłoszenia i pomagający reagować na incydenty.',
    long: 'CSIRT (Computer Security Incident Response Team) to zespół zajmujący się przyjmowaniem zgłoszeń o incydentach, ich analizą i koordynowaniem reagowania. Dyrektywa NIS2 i ustawa o KSC posługują się tym terminem w odniesieniu do krajowych struktur (CSIRT NASK, CSIRT GOV, CSIRT MON). Organizacje objęte KSC zgłaszają poważne incydenty do CSIRT sektorowego, a dopóki ten nie ogłosi gotowości, zwykle do CSIRT NASK, GOV lub MON.'
  },
  DLP: {
    full: 'Data Loss Prevention',
    meaning: 'ochrona przed wyciekiem danych',
    short: 'Narzędzia, które pomagają zapobiegać wysyłaniu poufnych danych poza firmę.',
    long: 'DLP (Data Loss Prevention) to narzędzia i polityki zapobiegające nieautoryzowanemu transferowi wrażliwych danych poza organizację. Monitorują ruch sieciowy, pocztę e-mail, urządzenia USB i chmurę. DLP pomaga spełnić wymagania RODO dotyczące ochrony danych osobowych i chroni przed zagrożeniami wewnętrznymi (insider threats).'
  },
  DORA: {
    full: 'Digital Operational Resilience Act',
    meaning: 'przepisy UE dla sektora finansowego',
    short: 'Przepisy UE dla sektora finansowego o odporności IT na awarie i ataki.',
    long: 'DORA (Digital Operational Resilience Act) to rozporządzenie UE 2022/2554, które od 17 stycznia 2025 roku obowiązuje cały sektor finansowy UE: banki, ubezpieczycieli, firmy inwestycyjne, giełdy, a także ich dostawców ICT. Definiuje 5 filarów: zarządzanie ryzykiem ICT, zarządzanie incydentami, testy odporności (TLPT), ryzyko dostawców i wymianę informacji.'
  },
  DPO: {
    full: 'Data Protection Officer',
    meaning: 'inspektor ochrony danych',
    short: 'Inspektor ochrony danych, który doradza w sprawach danych osobowych.',
    long: 'DPO (Data Protection Officer), po polsku Inspektor Ochrony Danych (IOD), to funkcja obowiązkowa dla wielu organizacji zgodnie z RODO. DPO doradza w sprawach ochrony danych osobowych, monitoruje zgodność z RODO i jest punktem kontaktowym dla organu nadzorczego (UODO). Ważne: DPO ≠ CISO, to dwie różne funkcje z różnym zakresem odpowiedzialności.'
  },
  EDR: {
    full: 'Endpoint Detection and Response',
    meaning: 'ochrona komputerów i serwerów',
    short: 'Ochrona komputerów i serwerów, która wykrywa podejrzane zachowania.',
    long: 'EDR (Endpoint Detection and Response) to następca klasycznego antywirusa. Monitoruje zachowanie procesów na stacjach roboczych i serwerach, wykrywa anomalie i umożliwia szybką reakcję: izolację urządzenia, zebranie dowodów, usunięcie zagrożenia. Przykłady: CrowdStrike Falcon, Microsoft Defender for Endpoint, SentinelOne. EDR jest częścią szerszej koncepcji XDR.'
  },
  XDR: {
    full: 'Extended Detection and Response',
    meaning: 'rozszerzone wykrywanie i reagowanie',
    short: 'Ochrona, która łączy sygnały z komputerów, sieci, chmury i poczty.',
    long: 'XDR (Extended Detection and Response) rozszerza EDR o dane z sieci (NDR), poczty, chmury i aplikacji. Daje analitykowi SOC jednolity obraz zagrożeń w całej infrastrukturze. Koreluje zdarzenia z różnych źródeł, przez co ogranicza zmęczenie alertami. Przykłady: Microsoft Defender XDR, Palo Alto Cortex XDR, CrowdStrike Falcon XDR.'
  },
  NDR: {
    full: 'Network Detection and Response',
    meaning: 'wykrywanie i reagowanie w sieci',
    short: 'Narzędzie pomagające zauważyć nietypowy ruch między urządzeniami.',
    long: 'NDR (Network Detection and Response) analizuje ruch sieciowy w poszukiwaniu anomalii i oznak włamania. Wykrywa zagrożenia, które omijają ochronę na urządzeniach końcowych, np. ruch lateralny wewnątrz sieci albo komunikację z serwerami C2. NDR jest częścią architektury XDR i uzupełnia EDR o widoczność sieci.'
  },
  MDR: {
    full: 'Managed Detection and Response',
    meaning: 'zarządzane wykrywanie i reagowanie',
    short: 'Zewnętrzny zespół, który wykrywa zagrożenia i pomaga na nie reagować.',
    long: 'MDR (Managed Detection and Response) to usługa, w której zewnętrzny dostawca (MSSP) przejmuje operacyjne funkcje SOC: monitorowanie, wykrywanie zagrożeń i reagowanie na incydenty. MDR łączy technologię (SIEM, EDR, XDR) z zespołem ludzkich analityków. MDR jest dla organizacji, które nie chcą lub nie mogą budować własnego SOC.'
  },
  IAM: {
    full: 'Identity and Access Management',
    meaning: 'zarządzanie dostępem',
    short: 'Zasady określające, kto może wejść do systemu i co może w nim zrobić.',
    long: 'IAM (Identity and Access Management) to zestaw procesów i technologii do zarządzania tożsamościami cyfrowymi i uprawnieniami dostępu. Obejmuje uwierzytelnianie (kto to jest?), autoryzację (co może robić?) i audyt (co robił?). IAM wdraża zasadę minimalnych uprawnień (least privilege) i jest podstawą Zero Trust. Przykłady: Microsoft Entra ID, Okta, SailPoint.'
  },
  PAM: {
    full: 'Privileged Access Management',
    meaning: 'zarządzanie dostępem uprzywilejowanym',
    short: 'Szczególna kontrola kont administratorów i innych kont o dużych uprawnieniach.',
    long: 'PAM (Privileged Access Management) to wyspecjalizowana część IAM skupiona na kontach z podwyższonymi uprawnieniami: administratorów systemów, baz danych i sieci. Przechowuje hasła w sejfie (vault), wymusza MFA, nagrywa sesje i rotuje hasła. Konta uprzywilejowane to najcenniejszy cel atakujących: przejęcie jednego konta administratora daje dostęp do całej infrastruktury.'
  },
  IDS: {
    full: 'Intrusion Detection System',
    meaning: 'system wykrywania włamań',
    short: 'Narzędzie, które wykrywa podejrzany ruch i wysyła alarm.',
    long: 'IDS (Intrusion Detection System) to system pasywny, który monitoruje ruch sieciowy lub logi systemowe i generuje alarmy, gdy wykryje podejrzane wzorce. W przeciwieństwie do IPS nie blokuje ruchu, tylko informuje. Stosuje się go, gdy blokowanie jest zbyt ryzykowne (np. w środowiskach przemysłowych), albo jako uzupełnienie IPS dla szerszej widoczności.'
  },
  IPS: {
    full: 'Intrusion Prevention System',
    meaning: 'system zapobiegania włamaniom',
    short: 'Narzędzie, które wykrywa i blokuje podejrzany ruch.',
    long: 'IPS (Intrusion Prevention System) to aktywna wersja IDS: wykrywa podejrzany ruch i blokuje go w czasie rzeczywistym. Zwykle jest wbudowany w NGFW albo działa jako osobne urządzenie w sieci. IPS chroni przed exploitami znanych podatności, skanowaniem portów i atakami brute-force. Wymaga dokładnego strojenia, by nie blokować legalnego ruchu.'
  },
  ISMS: {
    full: 'Information Security Management System',
    meaning: 'system zarządzania bezpieczeństwem informacji',
    short: 'Uporządkowany sposób zarządzania bezpieczeństwem informacji.',
    long: 'ISMS (Information Security Management System) to udokumentowany system zarządzania bezpieczeństwem informacji zgodny z normą ISO/IEC 27001. Obejmuje polityki, procedury, role, procesy i kontrole techniczne. Opiera się na cyklu ciągłego doskonalenia PDCA (Plan-Do-Check-Act). Certyfikacja ISO 27001 potwierdza, że organizacja ma wdrożony i audytowany ISMS.'
  },
  KSC: {
    full: 'Krajowy System Cyberbezpieczeństwa',
    meaning: 'polskie obowiązki cyberbezpieczeństwa',
    short: 'Polska ustawa określająca obowiązki cyberbezpieczeństwa wybranych organizacji.',
    long: 'KSC (Krajowy System Cyberbezpieczeństwa) to polska ustawa implementująca dyrektywę NIS2. Nowelizacja KSC 2.0 weszła w życie 3 kwietnia 2026 roku. Ustawa dzieli podmioty na kluczowe i ważne, nakłada obowiązki wdrożenia SZBI, szacowania ryzyka, zgłaszania incydentów do CSIRT oraz audytów (podmioty kluczowe co najmniej raz na 3 lata). Większość kar można nakładać od 3 kwietnia 2028 roku: do 10 mln EUR lub 2% przychodów (podmioty kluczowe) i do 7 mln EUR lub 1,4% przychodów (podmioty ważne).'
  },
  MFA: {
    full: 'Multi-Factor Authentication',
    meaning: 'dodatkowe potwierdzenie logowania',
    short: 'Logowanie wymaga hasła i dodatkowego potwierdzenia.',
    long: 'MFA (Multi-Factor Authentication) wymaga potwierdzenia tożsamości co najmniej dwoma różnymi czynnikami: coś, co wiesz (hasło), coś, co masz (telefon, token), coś, czym jesteś (biometria). Potocznie mówi się też o uwierzytelnianiu dwuskładnikowym (2FA) albo weryfikacji dwuetapowej. Czynniki muszą być różnego rodzaju: dwa hasła to nadal jeden czynnik. MFA to jedna z najskuteczniejszych i najtańszych kontroli bezpieczeństwa: mocno ogranicza skuteczność ataków na konta z użyciem wykradzionych haseł. Ustawa o KSC wymaga go w stosownych przypadkach, a DORA mówi o silnych mechanizmach uwierzytelniania.'
  },
  MSSP: {
    full: 'Managed Security Service Provider',
    meaning: 'dostawca zarządzanych usług bezpieczeństwa',
    short: 'Zewnętrzny dostawca, który pomaga monitorować i chronić systemy.',
    long: 'MSSP (Managed Security Service Provider) to firma zewnętrzna świadcząca usługi bezpieczeństwa: monitoring 24/7, zarządzanie SIEM, MDR, zarządzanie podatnościami i reagowanie na incydenty. Umożliwia małym i średnim organizacjom dostęp do ekspertów bezpieczeństwa bez budowania własnego SOC. Przy wyborze najważniejsze są SLA (czas reakcji) i zapisy umowy dotyczące dostępu do danych.'
  },
  NIS2: {
    full: 'Network and Information Security Directive 2',
    meaning: 'unijne obowiązki cyberbezpieczeństwa',
    short: 'Unijne przepisy rozszerzające obowiązki cyberbezpieczeństwa na kolejne sektory.',
    long: 'NIS2 (Dyrektywa 2022/2555) to unijna dyrektywa, która znacznie poszerzyła obowiązki z zakresu cyberbezpieczeństwa w porównaniu z pierwotną NIS. Objęła nowe sektory (produkcja, poczta, wodociągi), rozszerzyła kategorie podmiotów i zaostrzyła wymogi: wdrożenie SZBI, szacowanie ryzyka, zgłaszanie incydentów (wczesne ostrzeżenie w 24 h, zgłoszenie w 72 h, sprawozdanie końcowe w ciągu miesiąca), zarządzanie ryzykiem dostawców. Polska wdrożyła ją nowelizacją KSC, która weszła w życie 3.04.2026.'
  },
  NIST: {
    full: 'National Institute of Standards and Technology',
    meaning: 'amerykański Narodowy Instytut Standaryzacji i Technologii',
    short: 'Amerykańska organizacja tworząca wytyczne i standardy bezpieczeństwa.',
    long: 'NIST (National Institute of Standards and Technology) to amerykańska agencja federalna opracowująca standardy i wytyczne dla cyberbezpieczeństwa. Najważniejsze publikacje: NIST Cybersecurity Framework (CSF) 2.0, NIST SP 800-53 (katalog kontroli), NIST SP 800-171. W Polsce nie są obowiązkowe, ale na świecie służą jako punkt odniesienia i są podstawą wielu certyfikacji branżowych.'
  },
  CSF: {
    full: 'Cybersecurity Framework',
    meaning: 'ramy cyberbezpieczeństwa',
    short: 'Model porządkowania działań związanych z cyberbezpieczeństwem.',
    long: 'NIST CSF (Cybersecurity Framework) to powszechnie stosowany model zarządzania ryzykiem cyberbezpieczeństwa, opracowany przez NIST. Wersja 2.0 (2024) definiuje 6 funkcji: Govern (Zarządzaj), Identify (Identyfikuj), Protect (Chroń), Detect (Wykrywaj), Respond (Reaguj), Recover (Odtwarzaj). CSF nie zależy od branży ani wielkości organizacji i dobrze sprawdza się jako punkt wyjścia do budowy programu cyberbezpieczeństwa.'
  },
  RODO: {
    full: 'Rozporządzenie o Ochronie Danych Osobowych',
    meaning: 'ochrona danych osobowych',
    short: 'Unijne przepisy o ochronie danych osobowych.',
    long: 'RODO to polska nazwa GDPR (General Data Protection Regulation), czyli rozporządzenia UE 2016/679 o ochronie danych osobowych. Obowiązuje od maja 2018 roku i nakłada obowiązki na organizacje przetwarzające dane osób z UE: podstawa prawna przetwarzania, prawa osób i odpowiednie środki techniczne i organizacyjne. Administrator zgłasza naruszenie do UODO bez zbędnej zwłoki, w miarę możliwości do 72 h od stwierdzenia, chyba że jest mało prawdopodobne ryzyko naruszenia praw lub wolności osób. Powiadomienie osób dotyczy wysokiego ryzyka, z wyjątkami z art. 34. Kary do 20 mln EUR lub 4% obrotu.'
  },
  GDPR: {
    full: 'General Data Protection Regulation',
    meaning: 'ogólne rozporządzenie o ochronie danych',
    short: 'Angielska nazwa unijnych przepisów znanych w Polsce jako RODO.',
    long: 'GDPR (General Data Protection Regulation): patrz RODO. To rozporządzenie UE 2016/679, obowiązujące od 25 maja 2018 roku. Nakłada wymagania ochrony danych osobowych na wszystkie organizacje przetwarzające dane mieszkańców UE, niezależnie od siedziby firmy. Najważniejsze zasady: privacy by design, privacy by default, prawo do bycia zapomnianym, przenoszalność danych.'
  },
  SIEM: {
    full: 'Security Information and Event Management',
    meaning: 'zarządzanie informacjami i zdarzeniami bezpieczeństwa',
    short: 'Narzędzie, które zbiera zapisy z systemów i pomaga wykrywać podejrzane zdarzenia.',
    long: 'SIEM (Security Information and Event Management) to centralne narzędzie SOC, które zbiera logi i zdarzenia z całej infrastruktury (serwery, sieć, aplikacje, chmura), koreluje je w czasie rzeczywistym i generuje alarmy, gdy wzorzec wskazuje na zagrożenie. Analogia: centrala, do której spływa obraz ze wszystkich kamer i sygnały z czujników i która włącza alarm, gdy coś nie pasuje. Przykłady: Splunk, Microsoft Sentinel, IBM QRadar, Elastic SIEM.'
  },
  SOAR: {
    full: 'Security Orchestration, Automation and Response',
    meaning: 'orkiestracja, automatyzacja i reagowanie',
    short: 'Narzędzie automatyzujące powtarzalne czynności podczas reagowania na incydent.',
    long: 'SOAR (Security Orchestration, Automation and Response) to platforma integrująca narzędzia bezpieczeństwa i automatyzująca powtarzalne zadania reagowania na incydenty. Gdy SIEM wykryje phishing, SOAR może automatycznie: zablokować adres IP, poddać kwarantannie e-mail, utworzyć zgłoszenie (ticket) i powiadomić analityka. SOAR zdejmuje z analityków proste, rutynowe działania. Przykłady: Palo Alto XSOAR, Splunk SOAR, Microsoft Sentinel Playbooks.'
  },
  SOC: {
    full: 'Security Operations Center',
    meaning: 'zespół reagowania na incydenty',
    short: 'Zespół, który monitoruje bezpieczeństwo i reaguje na incydenty.',
    long: 'SOC (Security Operations Center) to wyspecjalizowany zespół (lub centrum) odpowiedzialny za ciągły monitoring, wykrywanie i reagowanie na incydenty bezpieczeństwa. SOC pracuje 24/7/365, korzysta z SIEM, SOAR, EDR i innych narzędzi. Tworzą go ludzie (analitycy L1/L2/L3), procesy (playbooki, IR) i technologia. Organizacja może mieć własny SOC, zlecić go MSSP lub wybrać model hybrydowy.'
  },
  TLPT: {
    full: 'Threat-Led Penetration Testing',
    meaning: 'testy penetracyjne oparte na analizie zagrożeń',
    short: 'Rozbudowany test odporności na atak, wymagany dla części instytucji finansowych.',
    long: 'TLPT (Threat-Led Penetration Testing) to zaawansowana forma testu penetracyjnego, w której scenariusze ataków są oparte na aktualnym wywiadzie o zagrożeniach (threat intelligence) specyficznych dla testowanej organizacji i sektora. DORA wymaga TLPT co najmniej raz na 3 lata od instytucji wyznaczonych przez nadzór. Metodyka opiera się na ramach TIBER-EU. Test angażuje red team (atakujący) i blue team (obrońcy).'
  },
  WAF: {
    full: 'Web Application Firewall',
    meaning: 'zapora aplikacji webowych',
    short: 'Filtr chroniący aplikację internetową przed typowymi atakami.',
    long: 'WAF (Web Application Firewall) to wyspecjalizowana zapora, która stoi przed aplikacjami webowymi i chroni je przed atakami warstwy aplikacji: SQL injection, Cross-Site Scripting (XSS), CSRF i innymi. Analizuje ruch HTTP/HTTPS i blokuje złośliwe żądania. WAF może być sprzętowy, programowy lub chmurowy (np. AWS WAF, Cloudflare WAF, F5). Nie zastępuje usuwania błędów w samej aplikacji.'
  },
  NGFW: {
    full: 'Next-Generation Firewall',
    meaning: 'zapora sieciowa nowej generacji',
    short: 'Zapora sieciowa z dodatkowymi funkcjami wykrywania i blokowania ataków.',
    long: 'NGFW (Next-Generation Firewall) to zapora sieciowa łącząca klasyczną filtrację pakietów z zaawansowanymi funkcjami: głęboką inspekcją pakietów (DPI), IPS, identyfikacją aplikacji (nie tylko portów), odszyfrowywaniem SSL/TLS i filtrowaniem URL. Przykłady: Palo Alto Networks, Fortinet FortiGate, Cisco Firepower. W nowoczesnej infrastrukturze NGFW zastąpił tradycyjne firewalle.'
  },
  VPN: {
    full: 'Virtual Private Network',
    meaning: 'szyfrowane połączenie z firmą',
    short: 'Szyfrowane połączenie do zasobów firmowych.',
    long: 'VPN (Virtual Private Network) tworzy przez internet szyfrowany tunel, który umożliwia bezpieczny zdalny dostęp do zasobów organizacji. Klasyczny VPN (site-to-site lub client-to-site) zapewnia dostęp do całej sieci korporacyjnej po uwierzytelnieniu. W modelu Zero Trust zastępuje go ZTNA (Zero Trust Network Access), które daje dostęp tylko do konkretnych aplikacji, a nie do całej sieci.'
  },
  ICT: {
    full: 'Information and Communication Technologies',
    meaning: 'technologie informacyjno-komunikacyjne',
    short: 'Technologie informatyczne i telekomunikacyjne używane przez organizację.',
    long: 'ICT (Information and Communication Technologies) to wszystkie technologie służące do przetwarzania i przesyłania informacji: sprzęt, oprogramowanie, sieci, usługi chmurowe i telekomunikacyjne. DORA używa pojęcia „ryzyko ICT” i nakłada na podmioty finansowe obowiązki zarządzania nim, w tym ryzykiem związanym z zewnętrznymi dostawcami usług ICT.'
  },
  S46: {
    full: 'System teleinformatyczny S46',
    meaning: 'system do zgłaszania incydentów',
    short: 'Państwowy system, przez który firmy objęte KSC zgłaszają incydenty.',
    long: 'S46 to system teleinformatyczny opisany w art. 46 ustawy o KSC. Podmioty kluczowe i ważne składają w nim wniosek o wpis do wykazu, a także wczesne ostrzeżenia, zgłoszenia i sprawozdania dotyczące poważnych incydentów. Dostęp warto przygotować przed incydentem, a nie w jego trakcie.'
  },
  SZBI: {
    full: 'System Zarządzania Bezpieczeństwem Informacji',
    meaning: 'system zarządzania bezpieczeństwem informacji',
    short: 'Polski odpowiednik systemu zarządzania bezpieczeństwem informacji.',
    long: 'SZBI to uporządkowany zestaw polityk, procedur, ról i środków, dzięki któremu organizacja szacuje ryzyko i zarządza bezpieczeństwem informacji w sposób ciągły. To polski odpowiednik angielskiego ISMS; wymagania dla takiego systemu opisuje norma ISO/IEC 27001. Ustawa o KSC wymaga wdrożenia SZBI od podmiotów kluczowych i ważnych.'
  },
  KNF: {
    full: 'Komisja Nadzoru Finansowego',
    meaning: 'Komisja Nadzoru Finansowego',
    short: 'Polski organ nadzorujący rynek finansowy.',
    long: 'KNF (Komisja Nadzoru Finansowego) nadzoruje w Polsce banki, ubezpieczycieli, rynek kapitałowy i inne instytucje finansowe. W zakresie DORA jest właściwym organem: przyjmuje zgłoszenia poważnych incydentów związanych z ICT od nadzorowanych podmiotów finansowych i sprawdza, czy spełniają one wymagania rozporządzenia.'
  },
  UODO: {
    full: 'Urząd Ochrony Danych Osobowych',
    meaning: 'Urząd Ochrony Danych Osobowych',
    short: 'Polski organ nadzorujący ochronę danych osobowych.',
    long: 'UODO (Urząd Ochrony Danych Osobowych) to polski organ nadzorczy w rozumieniu RODO, kierowany przez Prezesa UODO. Przyjmuje zgłoszenia naruszeń ochrony danych osobowych (art. 33 RODO), rozpatruje skargi, prowadzi kontrole i nakłada administracyjne kary pieniężne.'
  },
  DPIA: {
    full: 'Data Protection Impact Assessment',
    meaning: 'ocena skutków dla ochrony danych',
    short: 'Ocena ryzyka dla danych osobowych przed projektem, który może je naruszać.',
    long: 'DPIA (Data Protection Impact Assessment) to ocena skutków planowanych operacji przetwarzania dla ochrony danych osobowych. Art. 35 RODO wymaga jej przed rozpoczęciem przetwarzania, które może powodować wysokie ryzyko naruszenia praw lub wolności osób fizycznych, np. przy monitorowaniu na dużą skalę lub przetwarzaniu danych szczególnych kategorii.'
  },
  SLA: {
    full: 'Service Level Agreement',
    meaning: 'umowa o poziomie usług',
    short: 'Umowa określająca mierzalny poziom usługi, np. czas reakcji.',
    long: 'SLA (Service Level Agreement) określa mierzalne parametry usługi, do których zobowiązuje się dostawca lub zespół wewnętrzny: dostępność, czas reakcji, czas usunięcia awarii, konsekwencje niedotrzymania. W bezpieczeństwie SLA dotyczy np. czasu reakcji MSSP na alert albo terminu wdrożenia poprawek dla podatności krytycznych.'
  },
  ZTNA: {
    full: 'Zero Trust Network Access',
    meaning: 'dostęp sieciowy w modelu Zero Trust',
    short: 'Dostęp tylko do potrzebnej aplikacji, a nie do całej sieci.',
    long: 'ZTNA (Zero Trust Network Access) udostępnia użytkownikowi tylko te aplikacje, do których ma uprawnienia, i dopiero po sprawdzeniu tożsamości, stanu urządzenia i kontekstu połączenia. W odróżnieniu od klasycznego VPN nie wpuszcza do całej sieci, co ogranicza przemieszczanie się atakującego po przejęciu konta.'
  },
  RPO: {
    full: 'Recovery Point Objective',
    meaning: 'dopuszczalna utrata danych',
    short: 'Ile danych organizacja może utracić po awarii.',
    long: 'RPO (Recovery Point Objective) określa, do którego momentu w przeszłości można cofnąć dane przy odtwarzaniu, czyli jaką utratę danych organizacja akceptuje. RPO równe 4 godzinom oznacza, że kopie trzeba robić co najmniej co 4 godziny. Wyznacza częstotliwość backupu i replikacji.'
  },
  RTO: {
    full: 'Recovery Time Objective',
    meaning: 'dopuszczalny czas przestoju',
    short: 'Jak długo system może być niedostępny po awarii.',
    long: 'RTO (Recovery Time Objective) określa maksymalny akceptowalny czas od awarii do przywrócenia usługi. Krótkie RTO wymaga odpowiedniej architektury (np. zapasowego środowiska), przećwiczonych procedur odtwarzania i ludzi gotowych je wykonać.'
  },
  MTTD: {
    full: 'Mean Time to Detect',
    meaning: 'średni czas wykrycia',
    short: 'Średni czas od początku incydentu do jego wykrycia.',
    long: 'MTTD (Mean Time to Detect) to średni czas, jaki mija od rozpoczęcia ataku lub incydentu do jego wykrycia. To jeden z podstawowych wskaźników (KPI) pracy SOC: im krótszy, tym mniej czasu ma atakujący na działanie w sieci.'
  },
  MTTR: {
    full: 'Mean Time to Respond / Recover',
    meaning: 'średni czas reakcji lub odtworzenia',
    short: 'Średni czas reakcji na incydent albo przywrócenia usługi.',
    long: 'MTTR to średni czas reakcji na wykryty incydent (Mean Time to Respond) albo przywrócenia normalnego działania (Mean Time to Recover). Organizacja powinna ustalić, którą definicję stosuje, i mierzyć ją razem z MTTD, aby widzieć cały czas od wykrycia do opanowania incydentu.'
  },
  IaaS: {
    full: 'Infrastructure as a Service',
    meaning: 'infrastruktura w chmurze',
    short: 'Chmura, w której dostawca daje serwery i sieć, a klient prowadzi resztę.',
    long: 'IaaS (Infrastructure as a Service) to model chmury, w którym dostawca udostępnia sprzęt, sieć i centrum danych, zwykle w postaci maszyn wirtualnych. System operacyjny, aplikacje, konta i dane utrzymuje klient, więc większość zabezpieczeń zostaje po jego stronie.'
  },
  PaaS: {
    full: 'Platform as a Service',
    meaning: 'platforma jako usługa',
    short: 'Chmura, w której dostawca prowadzi także system i środowisko dla aplikacji.',
    long: 'PaaS (Platform as a Service) to model chmury, w którym dostawca prowadzi infrastrukturę, system operacyjny i środowisko, w którym działa aplikacja klienta, np. bazę danych jako usługę. Klient odpowiada za swoją aplikację, konta, konfigurację i dane.'
  },
  SaaS: {
    full: 'Software as a Service',
    meaning: 'oprogramowanie jako usługa',
    short: 'Gotowa aplikacja dostępna przez internet.',
    long: 'SaaS (Software as a Service) to gotowa aplikacja udostępniana przez internet, np. poczta, pakiet biurowy lub system CRM. Dostawca prowadzi aplikację i całą infrastrukturę pod nią. Klient nadal odpowiada za dane, konta użytkowników, ich uprawnienia i urządzenia, z których korzysta.'
  },
  SPF: {
    full: 'Sender Policy Framework',
    meaning: 'lista serwerów uprawnionych do wysyłania poczty domeny',
    short: 'Ustawienie domeny wskazujące serwery uprawnione do wysyłania poczty.',
    long: 'SPF (Sender Policy Framework) to wpis w DNS, w którym właściciel domeny wskazuje serwery uprawnione do wysyłania poczty w jej imieniu. Serwer odbiorcy porównuje z tą listą serwer, z którego przyszła wiadomość. SPF chroni prawdziwą domenę, ale nie zatrzyma wiadomości z domeny tylko podobnej.'
  },
  DKIM: {
    full: 'DomainKeys Identified Mail',
    meaning: 'podpis cyfrowy wiadomości e-mail',
    short: 'Podpis wiadomości e-mail sprawdzany przez serwer odbiorcy.',
    long: 'DKIM (DomainKeys Identified Mail) dodaje do wiadomości podpis cyfrowy. Serwer odbiorcy pobiera klucz publiczny z DNS domeny nadawcy i sprawdza, czy wiadomość pochodzi z tej domeny i czy nikt nie zmienił jej treści po drodze.'
  },
  DMARC: {
    full: 'Domain-based Message Authentication, Reporting and Conformance',
    meaning: 'reguła postępowania z pocztą, która nie przechodzi SPF i DKIM',
    short: 'Ustawienie domeny mówiące, co zrobić z podejrzaną wiadomością e-mail.',
    long: 'DMARC (Domain-based Message Authentication, Reporting and Conformance) łączy wyniki SPF i DKIM z adresem nadawcy widocznym dla użytkownika. Właściciel domeny ustala, co robić z wiadomościami, które nie przechodzą testów: przepuścić, przenieść do spamu albo odrzucić, i dostaje raporty o próbach podszycia. Opisuje go RFC 9989 z maja 2026 roku.'
  },
  AiTM: {
    full: 'Adversary-in-the-Middle',
    meaning: 'atak przez pośredniczący serwer przestępcy',
    short: 'Fałszywa strona przechwytuje logowanie i sesję użytkownika.',
    long: 'AiTM (Adversary-in-the-Middle) to odmiana phishingu, w której fałszywa strona działa jak pośrednik: przekazuje prawdziwej stronie hasło i kod MFA wpisane przez użytkownika, a potem przejmuje zalogowaną sesję. Kody SMS, kody z aplikacji i powiadomienia push nie chronią przed tym atakiem. Chronią klucze FIDO2 i passkey, które sprawdzają adres strony.'
  },
  FIDO2: {
    full: 'Fast IDentity Online 2',
    meaning: 'logowanie odporne na phishing',
    short: 'Logowanie urządzeniem lub kluczem, odporne na phishing.',
    long: 'FIDO2 to standard logowania bez przepisywania kodów: urządzenie (klucz sprzętowy, telefon, komputer) podpisuje logowanie kluczem kryptograficznym przypisanym do konkretnej strony. Klucz nie zadziała na fałszywej domenie, dlatego FIDO2 jest odporne na phishing, także na ataki AiTM.'
  },
  passkey: {
    full: 'passkey (klucz dostępu)',
    meaning: 'klucz dostępu zamiast hasła',
    short: 'Klucz dostępu zapisany na telefonie lub komputerze, który zastępuje hasło.',
    long: 'Passkey to klucz dostępu zgodny z FIDO2, przechowywany na urządzeniu użytkownika albo w jego menedżerze haseł. Logowanie potwierdza się odciskiem palca, twarzą lub kodem urządzenia. Klucz jest przypisany do konkretnej strony, więc nie zadziała na stronie podszywającej się pod nią.'
  },
  SBOM: {
    full: 'Software Bill of Materials',
    meaning: 'wykaz składników oprogramowania',
    short: 'Lista składników programu wraz z ich wersjami.',
    long: 'SBOM (Software Bill of Materials) to lista składników programu: bibliotek, komponentów i ich wersji, podobna do listy składników na etykiecie produktu. Gdy w jakiejś bibliotece wychodzi na jaw podatność, SBOM pozwala szybko ustalić, których systemów to dotyczy.'
  },
  LLM: {
    full: 'Large Language Model',
    meaning: 'model AI tworzący tekst',
    short: 'Model AI, który tworzy tekst na podstawie polecenia.',
    long: 'LLM (Large Language Model, duży model językowy) to model AI wytrenowany na dużych zbiorach tekstu, który generuje odpowiedzi w języku naturalnym. Działa w czatach AI i asystentach wbudowanych w pocztę czy edytory. Nie odróżnia pewnie poleceń od danych, co wykorzystuje atak prompt injection.'
  },
  deepfake: {
    full: 'deepfake',
    meaning: 'podrobiony przez AI głos lub obraz',
    short: 'Podrobiony przez AI głos, obraz lub film.',
    long: 'Deepfake to głos, obraz lub film wygenerowany albo przerobiony przez AI tak, by wyglądał i brzmiał jak konkretna osoba. Przestępcy używają go m.in. do podszywania się pod członków zarządu w rozmowach telefonicznych i wideo, żeby wyłudzić przelew.'
  },
  OT: {
    full: 'Operational Technology',
    meaning: 'technologia operacyjna, systemy sterujące procesami fizycznymi',
    short: 'Systemy sterujące urządzeniami i procesami fizycznymi.',
    long: 'OT (Operational Technology) to sprzęt i oprogramowanie, które sterują procesami fizycznymi: liniami produkcyjnymi, sieciami energetycznymi i wodociągowymi, urządzeniami medycznymi. W OT najważniejsze są dostępność i bezpieczeństwo ludzi, a urządzenia pracują wiele lat, dlatego zabezpiecza się je inaczej niż zwykłe IT.'
  },
  ICS: {
    full: 'Industrial Control Systems',
    meaning: 'przemysłowe systemy sterowania',
    short: 'Systemy sterujące procesami przemysłowymi.',
    long: 'ICS (Industrial Control Systems) to przemysłowe systemy sterowania: sterowniki PLC, systemy SCADA i inne urządzenia, które nadzorują procesy w zakładach, sieciach przesyłowych i infrastrukturze. To część OT.'
  },
  ISO: {
    full: 'International Organization for Standardization',
    meaning: 'Międzynarodowa Organizacja Normalizacyjna',
    short: 'Organizacja tworząca normy, w tym normy bezpieczeństwa informacji.',
    long: 'ISO (International Organization for Standardization) to globalna organizacja opracowująca normy techniczne. W cyberbezpieczeństwie najważniejsza jest rodzina ISO/IEC 27000: norma 27001 (wymagania dla ISMS), 27002 (dobre praktyki kontroli), 27005 (zarządzanie ryzykiem). Certyfikacja ISO/IEC 27001 to najszerzej uznawana certyfikacja systemu zarządzania bezpieczeństwem informacji. Wymaga audytu przeprowadzonego przez akredytowaną jednostkę certyfikującą.'
  },
};

// ─── Editorial metadata ────────────────────────────────────────────────────
// The glossary stays complete, but the first view favours terms a manager is
// likely to need during the course. Technical details remain in `long`.
const CORE_TERMS = new Set([
  'CIA', 'BEC', 'BCP', 'DRP', 'DLP', 'DORA', 'DPO', 'EDR', 'FIDO2', 'IaaS',
  'IAM', 'KSC', 'LLM', 'MFA', 'NIS2', 'passkey', 'RODO', 'RPO', 'RTO', 'SOC',
  'VPN', 'deepfake',
]);

const TERM_GROUPS = {
  CIA: 'podstawy', BEC: 'ataki', BCP: 'ciągłość', DRP: 'ciągłość', DLP: 'technologia',
  DORA: 'regulacje', DPO: 'role', EDR: 'technologia', FIDO2: 'logowanie',
  IaaS: 'chmura', IAM: 'logowanie', KSC: 'regulacje', LLM: 'AI', MFA: 'logowanie',
  NIS2: 'regulacje', passkey: 'logowanie', RODO: 'regulacje', RPO: 'ciągłość',
  RTO: 'ciągłość', SOC: 'role', VPN: 'logowanie', deepfake: 'AI',
  APT: 'ataki', CISO: 'role', CERT: 'role', CSIRT: 'role', XDR: 'technologia',
  NDR: 'technologia', MDR: 'role', PAM: 'logowanie', IDS: 'technologia',
  IPS: 'technologia', ISMS: 'zarządzanie', MSSP: 'role', NIST: 'standardy',
  CSF: 'standardy', GDPR: 'regulacje', SIEM: 'technologia', SOAR: 'technologia',
  TLPT: 'testy', WAF: 'technologia', NGFW: 'technologia', ICT: 'technologia',
  S46: 'regulacje', SZBI: 'zarządzanie', KNF: 'regulacje', UODO: 'regulacje', DPIA: 'regulacje',
  SLA: 'dostawcy', ZTNA: 'logowanie', MTTD: 'metryki', MTTR: 'metryki',
  PaaS: 'chmura', SaaS: 'chmura', SPF: 'poczta', DKIM: 'poczta', DMARC: 'poczta',
  AiTM: 'logowanie', SBOM: 'dostawcy', OT: 'technologia', ICS: 'technologia', ISO: 'standardy',
};

const TERM_ALIASES = {
  DPO: ['IOD', 'inspektor ochrony danych'],
  BCP: ['ciągłość działania'],
  DRP: ['kopia zapasowa', 'odtwarzanie po awarii'],
  RPO: ['kopia zapasowa', 'backup', 'utrata danych'],
  RTO: ['czas przestoju', 'odtworzenie systemu'],
  MFA: ['2FA', 'uwierzytelnianie dwuskładnikowe'],
  RODO: ['GDPR', 'dane osobowe'],
  GDPR: ['RODO', 'dane osobowe'],
};

Object.entries(GLOSSARY).forEach(([term, entry]) => {
  entry.tier = CORE_TERMS.has(term) ? 'core' : 'reference';
  entry.group = TERM_GROUPS[term] || 'inne';
  entry.aliases = TERM_ALIASES[term] || [];
});
