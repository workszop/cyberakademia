/**
 * GLOSSARY - słownik akronimów cyberbezpieczeństwa
 * meaning: krótkie polskie znaczenie, dopisywane w nawiasie przy pierwszym wystąpieniu skrótu
 * Źródło: "Cyberbezpieczeństwo w organizacjach - przewodnik porządkujący"
 */

export const GLOSSARY = {
  APT: {
    full: 'Advanced Persistent Threat',
    meaning: 'zaawansowane, długotrwałe zagrożenie',
    short: 'Zaawansowany, długotrwały atak celowany, często sponsorowany przez państwo.',
    long: 'APT (Advanced Persistent Threat) to zaawansowany, długotrwały atak celowany wymierzony w konkretną organizację. Atakujący penetruje sieć, ukrywa się przez miesiące lub lata i eksfiltruje dane. Często stoją za nim grupy sponsorowane przez państwa, np. Fancy Bear (Rosja) i Lazarus Group (Korea Północna).'
  },
  BEC: {
    full: 'Business Email Compromise',
    meaning: 'wyłudzenie przez podszycie się w e-mailu',
    short: 'Wyłudzenie przelewu lub danych przez podszycie się w e-mailu pod prezesa, dostawcę lub kontrahenta.',
    long: 'BEC (Business Email Compromise) to wyłudzenie, w którym przestępca podszywa się w e-mailu pod prezesa, dostawcę lub kontrahenta i prosi o pilny przelew, zmianę numeru konta albo dane. Pisze z domeny łudząco podobnej do prawdziwej albo z przejętej, prawdziwej skrzynki. Wiadomość często nie zawiera złośliwego załącznika ani linku, więc filtry poczty mogą jej nie zatrzymać. Najlepiej chroni procedura: nietypowy przelew i każdą zmianę numeru konta potwierdza się innym kanałem, np. oddzwaniając pod numer znany wcześniej, a nie podany w wiadomości.'
  },
  BCP: {
    full: 'Business Continuity Plan',
    meaning: 'plan ciągłości działania',
    short: 'Plan zapewnienia ciągłości działania organizacji podczas poważnych zakłóceń.',
    long: 'BCP (Business Continuity Plan) to dokument opisujący, jak organizacja ma działać podczas poważnych zakłóceń: awarii, ataku cybernetycznego, klęski żywiołowej. Wskazuje krytyczne procesy, alternatywne sposoby ich prowadzenia i priorytety odtwarzania. Uzupełnia go DRP (Disaster Recovery Plan), skupiony na odtwarzaniu systemów IT.'
  },
  DRP: {
    full: 'Disaster Recovery Plan',
    meaning: 'plan odtwarzania po awarii',
    short: 'Plan odtwarzania systemów IT po poważnej awarii lub ataku.',
    long: 'DRP (Disaster Recovery Plan) to szczegółowy plan techniczny odtwarzania systemów informatycznych po katastrofie, awarii lub ataku. Określa cele RTO (Recovery Time Objective, maksymalny czas odtworzenia) i RPO (Recovery Point Objective, maksymalna utrata danych). DRP jest techniczną częścią szerszego BCP.'
  },
  CIA: {
    full: 'Confidentiality, Integrity, Availability',
    meaning: 'poufność, integralność, dostępność',
    short: 'Triada bezpieczeństwa (Poufność, Integralność, Dostępność), podstawa cyberbezpieczeństwa.',
    long: 'Triada CIA to trzy podstawowe właściwości, które ma zapewnić ochrona informacji: Confidentiality (Poufność), czyli dane dostępne tylko dla uprawnionych; Integrity (Integralność), czyli dane niezmienione bez autoryzacji; Availability (Dostępność), czyli systemy dostępne, gdy są potrzebne. Każdy incydent cyberbezpieczeństwa narusza co najmniej jedną z tych właściwości.'
  },
  CISO: {
    full: 'Chief Information Security Officer',
    meaning: 'dyrektor ds. bezpieczeństwa informacji',
    short: 'Dyrektor ds. bezpieczeństwa informacji, odpowiedzialny za strategię i zarządzanie cyberbezpieczeństwem.',
    long: 'CISO (Chief Information Security Officer) to dyrektor ds. bezpieczeństwa informacji, odpowiadający za całościową strategię cyberbezpieczeństwa organizacji, zarządzanie ryzykiem, zgodność z przepisami i budowanie kultury bezpieczeństwa. Raportuje do zarządu lub CEO. Różni się od DPO: CISO odpowiada za całe bezpieczeństwo IT, DPO wyłącznie za ochronę danych osobowych.'
  },
  CERT: {
    full: 'Computer Emergency Response Team',
    meaning: 'zespół reagowania na incydenty komputerowe',
    short: 'Zespół reagowania na incydenty komputerowe, krajowy lub sektorowy.',
    long: 'CERT (Computer Emergency Response Team) to zespół specjalistów reagujących na incydenty bezpieczeństwa. W Polsce funkcjonują CERT Polska (NASK), CERT GOV PL (ABW) i CERT MON (wojsko). Termin jest często używany zamiennie z CSIRT, choć formalnie CSIRT to nowsze określenie stosowane w regulacjach UE.'
  },
  CSIRT: {
    full: 'Computer Security Incident Response Team',
    meaning: 'zespół reagowania na incydenty bezpieczeństwa',
    short: 'Zespół reagowania na incydenty bezpieczeństwa, odpowiednik CERT w terminologii NIS2.',
    long: 'CSIRT (Computer Security Incident Response Team) to zespół zajmujący się przyjmowaniem zgłoszeń o incydentach, ich analizą i koordynowaniem reagowania. Dyrektywa NIS2 i ustawa o KSC posługują się tym terminem w odniesieniu do krajowych struktur (CSIRT NASK, CSIRT GOV, CSIRT MON). Organizacje objęte KSC muszą zgłaszać poważne incydenty do właściwego CSIRT.'
  },
  DLP: {
    full: 'Data Loss Prevention',
    meaning: 'zapobieganie wyciekom danych',
    short: 'System zapobiegający wyciekom danych: monitoruje i blokuje nieautoryzowany transfer.',
    long: 'DLP (Data Loss Prevention) to narzędzia i polityki zapobiegające nieautoryzowanemu transferowi wrażliwych danych poza organizację. Monitorują ruch sieciowy, pocztę e-mail, urządzenia USB i chmurę. DLP pomaga spełnić wymagania RODO dotyczące ochrony danych osobowych i chroni przed zagrożeniami wewnętrznymi (insider threats).'
  },
  DORA: {
    full: 'Digital Operational Resilience Act',
    meaning: 'akt o operacyjnej odporności cyfrowej',
    short: 'Unijne rozporządzenie o operacyjnej odporności cyfrowej sektora finansowego.',
    long: 'DORA (Digital Operational Resilience Act) to rozporządzenie UE 2022/2554, które od 17 stycznia 2025 roku obowiązuje cały sektor finansowy UE: banki, ubezpieczycieli, firmy inwestycyjne, giełdy, a także ich dostawców ICT. Definiuje 5 filarów: zarządzanie ryzykiem ICT, zarządzanie incydentami, testy odporności (TLPT), ryzyko dostawców i wymianę informacji.'
  },
  DPO: {
    full: 'Data Protection Officer',
    meaning: 'inspektor ochrony danych',
    short: 'Inspektor Ochrony Danych, wymagany przez RODO w wielu organizacjach.',
    long: 'DPO (Data Protection Officer), po polsku Inspektor Ochrony Danych (IOD), to funkcja obowiązkowa dla wielu organizacji zgodnie z RODO. DPO doradza w sprawach ochrony danych osobowych, monitoruje zgodność z RODO i jest punktem kontaktowym dla organu nadzorczego (UODO). Ważne: DPO ≠ CISO, to dwie różne funkcje z różnym zakresem odpowiedzialności.'
  },
  EDR: {
    full: 'Endpoint Detection and Response',
    meaning: 'wykrywanie i reagowanie na urządzeniach końcowych',
    short: 'Zaawansowana ochrona stacji roboczych: wykrywa zagrożenia na urządzeniach końcowych i na nie reaguje.',
    long: 'EDR (Endpoint Detection and Response) to następca klasycznego antywirusa. Monitoruje zachowanie procesów na stacjach roboczych i serwerach, wykrywa anomalie i umożliwia szybką reakcję: izolację urządzenia, zebranie dowodów, usunięcie zagrożenia. Przykłady: CrowdStrike Falcon, Microsoft Defender for Endpoint, SentinelOne. EDR jest częścią szerszej koncepcji XDR.'
  },
  XDR: {
    full: 'Extended Detection and Response',
    meaning: 'rozszerzone wykrywanie i reagowanie',
    short: 'Rozszerzone wykrywanie i reagowanie: łączy dane z sieci, chmury i urządzeń końcowych.',
    long: 'XDR (Extended Detection and Response) rozszerza EDR o dane z sieci (NDR), poczty, chmury i aplikacji. Daje analitykowi SOC jednolity obraz zagrożeń w całej infrastrukturze. Koreluje zdarzenia z różnych źródeł, przez co ogranicza zmęczenie alertami. Przykłady: Microsoft Defender XDR, Palo Alto Cortex XDR, CrowdStrike Falcon XDR.'
  },
  NDR: {
    full: 'Network Detection and Response',
    meaning: 'wykrywanie i reagowanie w sieci',
    short: 'Wykrywanie zagrożeń w ruchu sieciowym, uzupełniające EDR o widoczność sieci.',
    long: 'NDR (Network Detection and Response) analizuje ruch sieciowy w poszukiwaniu anomalii i oznak włamania. Wykrywa zagrożenia, które omijają ochronę na urządzeniach końcowych, np. ruch lateralny wewnątrz sieci albo komunikację z serwerami C2. NDR jest częścią architektury XDR i uzupełnia EDR o widoczność sieci.'
  },
  MDR: {
    full: 'Managed Detection and Response',
    meaning: 'zarządzane wykrywanie i reagowanie',
    short: 'Zarządzane wykrywanie i reagowanie: outsourcing funkcji SOC do zewnętrznego dostawcy.',
    long: 'MDR (Managed Detection and Response) to usługa, w której zewnętrzny dostawca (MSSP) przejmuje operacyjne funkcje SOC: monitorowanie, wykrywanie zagrożeń i reagowanie na incydenty. MDR łączy technologię (SIEM, EDR, XDR) z zespołem ludzkich analityków. MDR jest dla organizacji, które nie chcą lub nie mogą budować własnego SOC.'
  },
  IAM: {
    full: 'Identity and Access Management',
    meaning: 'zarządzanie tożsamością i dostępem',
    short: 'Zarządzanie tożsamością i dostępem: kto ma dostęp, do czego, kiedy i jak.',
    long: 'IAM (Identity and Access Management) to zestaw procesów i technologii do zarządzania tożsamościami cyfrowymi i uprawnieniami dostępu. Obejmuje uwierzytelnianie (kto to jest?), autoryzację (co może robić?) i audyt (co robił?). IAM wdraża zasadę minimalnych uprawnień (least privilege) i jest podstawą Zero Trust. Przykłady: Microsoft Entra ID, Okta, SailPoint.'
  },
  PAM: {
    full: 'Privileged Access Management',
    meaning: 'zarządzanie dostępem uprzywilejowanym',
    short: 'Zarządzanie dostępem uprzywilejowanym: szczególna kontrola kont administratorów.',
    long: 'PAM (Privileged Access Management) to wyspecjalizowana część IAM skupiona na kontach z podwyższonymi uprawnieniami: administratorów systemów, baz danych i sieci. Przechowuje hasła w sejfie (vault), wymusza MFA, nagrywa sesje i rotuje hasła. Konta uprzywilejowane to najcenniejszy cel atakujących: przejęcie jednego konta administratora daje dostęp do całej infrastruktury.'
  },
  IDS: {
    full: 'Intrusion Detection System',
    meaning: 'system wykrywania włamań',
    short: 'System wykrywania włamań: monitoruje sieć i generuje alarmy, ale nie blokuje ruchu.',
    long: 'IDS (Intrusion Detection System) to system pasywny, który monitoruje ruch sieciowy lub logi systemowe i generuje alarmy, gdy wykryje podejrzane wzorce. W przeciwieństwie do IPS nie blokuje ruchu, tylko informuje. Stosuje się go, gdy blokowanie jest zbyt ryzykowne (np. w środowiskach przemysłowych), albo jako uzupełnienie IPS dla szerszej widoczności.'
  },
  IPS: {
    full: 'Intrusion Prevention System',
    meaning: 'system zapobiegania włamaniom',
    short: 'System zapobiegania włamaniom: aktywnie blokuje podejrzany ruch sieciowy.',
    long: 'IPS (Intrusion Prevention System) to aktywna wersja IDS: wykrywa podejrzany ruch i blokuje go w czasie rzeczywistym. Zwykle jest wbudowany w NGFW albo działa jako osobne urządzenie w sieci. IPS chroni przed exploitami znanych podatności, skanowaniem portów i atakami brute-force. Wymaga dokładnego strojenia, by nie blokować legalnego ruchu.'
  },
  ISMS: {
    full: 'Information Security Management System',
    meaning: 'system zarządzania bezpieczeństwem informacji',
    short: 'System zarządzania bezpieczeństwem informacji zgodny z normą ISO/IEC 27001.',
    long: 'ISMS (Information Security Management System) to udokumentowany system zarządzania bezpieczeństwem informacji zgodny z normą ISO/IEC 27001. Obejmuje polityki, procedury, role, procesy i kontrole techniczne. Opiera się na cyklu ciągłego doskonalenia PDCA (Plan-Do-Check-Act). Certyfikacja ISO 27001 potwierdza, że organizacja ma wdrożony i audytowany ISMS.'
  },
  KSC: {
    full: 'Krajowy System Cyberbezpieczeństwa',
    meaning: 'Krajowy System Cyberbezpieczeństwa',
    short: 'Polski system wdrażający dyrektywę NIS2, który określa obowiązki podmiotów kluczowych i ważnych.',
    long: 'KSC (Krajowy System Cyberbezpieczeństwa) to polska ustawa implementująca dyrektywę NIS2. Nowelizacja KSC 2.0 weszła w życie 3 kwietnia 2026 roku. Ustawa dzieli podmioty na kluczowe i ważne, nakłada obowiązki wdrożenia SZBI, szacowania ryzyka, zgłaszania incydentów do CSIRT oraz audytów (podmioty kluczowe co najmniej raz na 3 lata). Za naruszenia grożą kary do 10 mln EUR lub 2% przychodów (podmioty kluczowe) i do 7 mln EUR lub 1,4% przychodów (podmioty ważne).'
  },
  MFA: {
    full: 'Multi-Factor Authentication',
    meaning: 'uwierzytelnianie wieloskładnikowe',
    short: 'Uwierzytelnianie wieloskładnikowe: samo hasło nie wystarcza, potrzebny jest drugi czynnik.',
    long: 'MFA (Multi-Factor Authentication) wymaga potwierdzenia tożsamości co najmniej dwoma różnymi czynnikami: coś, co wiesz (hasło), coś, co masz (telefon, token), coś, czym jesteś (biometria). Potocznie mówi się też o uwierzytelnianiu dwuskładnikowym (2FA) albo weryfikacji dwuetapowej. Czynniki muszą być różnego rodzaju: dwa hasła to nadal jeden czynnik. MFA to jedna z najskuteczniejszych i najtańszych kontroli bezpieczeństwa: mocno ogranicza skuteczność ataków na konta z użyciem wykradzionych haseł. Wymagają go NIS2, DORA i standardy branżowe.'
  },
  MSSP: {
    full: 'Managed Security Service Provider',
    meaning: 'dostawca zarządzanych usług bezpieczeństwa',
    short: 'Dostawca zarządzanych usług bezpieczeństwa: zewnętrzny SOC na wynajem.',
    long: 'MSSP (Managed Security Service Provider) to firma zewnętrzna świadcząca usługi bezpieczeństwa: monitoring 24/7, zarządzanie SIEM, MDR, zarządzanie podatnościami i reagowanie na incydenty. Umożliwia małym i średnim organizacjom dostęp do ekspertów bezpieczeństwa bez budowania własnego SOC. Przy wyborze najważniejsze są SLA (czas reakcji) i zapisy umowy dotyczące dostępu do danych.'
  },
  NIS2: {
    full: 'Network and Information Security Directive 2',
    meaning: 'dyrektywa o bezpieczeństwie sieci i systemów informacyjnych',
    short: 'Unijna dyrektywa o bezpieczeństwie sieci i systemów informacyjnych, która zastąpiła NIS z 2016 r.',
    long: 'NIS2 (Dyrektywa 2022/2555) to unijna dyrektywa, która znacznie poszerzyła obowiązki z zakresu cyberbezpieczeństwa w porównaniu z pierwotną NIS. Objęła nowe sektory (produkcja, poczta, wodociągi), rozszerzyła kategorie podmiotów i zaostrzyła wymogi: wdrożenie SZBI, szacowanie ryzyka, zgłaszanie incydentów (wczesne ostrzeżenie w 24 h, zgłoszenie w 72 h, sprawozdanie końcowe w ciągu miesiąca), zarządzanie ryzykiem dostawców. Polska wdrożyła ją nowelizacją KSC, która weszła w życie 3.04.2026.'
  },
  NIST: {
    full: 'National Institute of Standards and Technology',
    meaning: 'amerykański Narodowy Instytut Standaryzacji i Technologii',
    short: 'Amerykańska agencja standaryzacji, twórca NIST CSF i SP 800-53.',
    long: 'NIST (National Institute of Standards and Technology) to amerykańska agencja federalna opracowująca standardy i wytyczne dla cyberbezpieczeństwa. Najważniejsze publikacje: NIST Cybersecurity Framework (CSF) 2.0, NIST SP 800-53 (katalog kontroli), NIST SP 800-171. W Polsce nie są obowiązkowe, ale na świecie służą jako punkt odniesienia i są podstawą wielu certyfikacji branżowych.'
  },
  CSF: {
    full: 'Cybersecurity Framework',
    meaning: 'ramy cyberbezpieczeństwa',
    short: 'Ramowy model NIST do zarządzania ryzykiem cyberbezpieczeństwa, oparty na 6 funkcjach.',
    long: 'NIST CSF (Cybersecurity Framework) to powszechnie stosowany model zarządzania ryzykiem cyberbezpieczeństwa, opracowany przez NIST. Wersja 2.0 (2024) definiuje 6 funkcji: Govern (Zarządzaj), Identify (Identyfikuj), Protect (Chroń), Detect (Wykrywaj), Respond (Reaguj), Recover (Odtwarzaj). CSF nie zależy od branży ani wielkości organizacji i dobrze sprawdza się jako punkt wyjścia do budowy programu cyberbezpieczeństwa.'
  },
  RODO: {
    full: 'Rozporządzenie o Ochronie Danych Osobowych',
    meaning: 'ogólne rozporządzenie o ochronie danych',
    short: 'Polska nazwa GDPR, unijnego rozporządzenia o ochronie danych osobowych.',
    long: 'RODO to polska nazwa GDPR (General Data Protection Regulation), czyli rozporządzenia UE 2016/679 o ochronie danych osobowych. Obowiązuje od maja 2018 roku i nakłada obowiązki na organizacje przetwarzające dane osób z UE: podstawa prawna przetwarzania, prawa osób i odpowiednie środki techniczne i organizacyjne. Administrator zgłasza naruszenie do UODO bez zbędnej zwłoki, w miarę możliwości do 72 h od stwierdzenia, chyba że jest mało prawdopodobne ryzyko naruszenia praw lub wolności osób. Powiadomienie osób dotyczy wysokiego ryzyka, z wyjątkami z art. 34. Kary do 20 mln EUR lub 4% obrotu.'
  },
  GDPR: {
    full: 'General Data Protection Regulation',
    meaning: 'ogólne rozporządzenie o ochronie danych',
    short: 'Unijne rozporządzenie o ochronie danych osobowych, w Polsce znane jako RODO.',
    long: 'GDPR (General Data Protection Regulation): patrz RODO. To rozporządzenie UE 2016/679, obowiązujące od 25 maja 2018 roku. Nakłada wymagania ochrony danych osobowych na wszystkie organizacje przetwarzające dane mieszkańców UE, niezależnie od siedziby firmy. Najważniejsze zasady: privacy by design, privacy by default, prawo do bycia zapomnianym, przenoszalność danych.'
  },
  SIEM: {
    full: 'Security Information and Event Management',
    meaning: 'zarządzanie informacjami i zdarzeniami bezpieczeństwa',
    short: 'Mózg SOC: zbiera logi z całej infrastruktury, koreluje zdarzenia i generuje alarmy.',
    long: 'SIEM (Security Information and Event Management) to centralne narzędzie SOC, które zbiera logi i zdarzenia z całej infrastruktury (serwery, sieć, aplikacje, chmura), koreluje je w czasie rzeczywistym i generuje alarmy, gdy wzorzec wskazuje na zagrożenie. Analogia: centrala, do której spływa obraz ze wszystkich kamer i sygnały z czujników i która włącza alarm, gdy coś nie pasuje. Przykłady: Splunk, Microsoft Sentinel, IBM QRadar, Elastic SIEM.'
  },
  SOAR: {
    full: 'Security Orchestration, Automation and Response',
    meaning: 'orkiestracja, automatyzacja i reagowanie',
    short: 'Automatyzacja reagowania na incydenty: SOAR wykonuje powtarzalne zadania za analityka.',
    long: 'SOAR (Security Orchestration, Automation and Response) to platforma integrująca narzędzia bezpieczeństwa i automatyzująca powtarzalne zadania reagowania na incydenty. Gdy SIEM wykryje phishing, SOAR może automatycznie: zablokować adres IP, poddać kwarantannie e-mail, utworzyć zgłoszenie (ticket) i powiadomić analityka. SOAR zdejmuje z analityków proste, rutynowe działania. Przykłady: Palo Alto XSOAR, Splunk SOAR, Microsoft Sentinel Playbooks.'
  },
  SOC: {
    full: 'Security Operations Center',
    meaning: 'centrum operacji bezpieczeństwa',
    short: 'Centrum operacji bezpieczeństwa: zespół, który 24/7 monitoruje zagrożenia i na nie reaguje.',
    long: 'SOC (Security Operations Center) to wyspecjalizowany zespół (lub centrum) odpowiedzialny za ciągły monitoring, wykrywanie i reagowanie na incydenty bezpieczeństwa. SOC pracuje 24/7/365, korzysta z SIEM, SOAR, EDR i innych narzędzi. Tworzą go ludzie (analitycy L1/L2/L3), procesy (playbooki, IR) i technologia. Organizacja może mieć własny SOC, zlecić go MSSP lub wybrać model hybrydowy.'
  },
  TLPT: {
    full: 'Threat-Led Penetration Testing',
    meaning: 'testy penetracyjne oparte na analizie zagrożeń',
    short: 'Zaawansowany test penetracyjny oparty na aktualnym wywiadzie o zagrożeniach, wymagany przez DORA.',
    long: 'TLPT (Threat-Led Penetration Testing) to zaawansowana forma testu penetracyjnego, w której scenariusze ataków są oparte na aktualnym wywiadzie o zagrożeniach (threat intelligence) specyficznych dla testowanej organizacji i sektora. DORA wymaga, by największe instytucje finansowe przeprowadzały TLPT co 3 lata. W UE obowiązuje standard TIBER-EU. Test angażuje red team (atakujący) i blue team (obrońcy).'
  },
  WAF: {
    full: 'Web Application Firewall',
    meaning: 'zapora aplikacji webowych',
    short: 'Zapora chroniąca aplikacje webowe przed atakami SQL injection, XSS i innymi.',
    long: 'WAF (Web Application Firewall) to wyspecjalizowana zapora, która stoi przed aplikacjami webowymi i chroni je przed atakami warstwy aplikacji: SQL injection, Cross-Site Scripting (XSS), CSRF i innymi. Analizuje ruch HTTP/HTTPS i blokuje złośliwe żądania. WAF może być sprzętowy, programowy lub chmurowy (np. AWS WAF, Cloudflare WAF, F5). Wymagany dla aplikacji przetwarzających dane wrażliwe.'
  },
  NGFW: {
    full: 'Next-Generation Firewall',
    meaning: 'zapora sieciowa nowej generacji',
    short: 'Zapora nowej generacji: łączy tradycyjny firewall z IPS, analizą aplikacji i odszyfrowywaniem SSL.',
    long: 'NGFW (Next-Generation Firewall) to zapora sieciowa łącząca klasyczną filtrację pakietów z zaawansowanymi funkcjami: głęboką inspekcją pakietów (DPI), IPS, identyfikacją aplikacji (nie tylko portów), odszyfrowywaniem SSL/TLS i filtrowaniem URL. Przykłady: Palo Alto Networks, Fortinet FortiGate, Cisco Firepower. W nowoczesnej infrastrukturze NGFW zastąpił tradycyjne firewalle.'
  },
  VPN: {
    full: 'Virtual Private Network',
    meaning: 'wirtualna sieć prywatna',
    short: 'Wirtualna sieć prywatna: szyfrowany tunel do bezpiecznego zdalnego dostępu.',
    long: 'VPN (Virtual Private Network) tworzy przez internet szyfrowany tunel, który umożliwia bezpieczny zdalny dostęp do zasobów organizacji. Klasyczny VPN (site-to-site lub client-to-site) zapewnia dostęp do całej sieci korporacyjnej po uwierzytelnieniu. W modelu Zero Trust zastępuje go ZTNA (Zero Trust Network Access), które daje dostęp tylko do konkretnych aplikacji, a nie do całej sieci.'
  },
  ICT: {
    full: 'Information and Communication Technologies',
    meaning: 'technologie informacyjno-komunikacyjne',
    short: 'Technologie informacyjno-komunikacyjne: systemy, sieci, oprogramowanie i usługi IT.',
    long: 'ICT (Information and Communication Technologies) to wszystkie technologie służące do przetwarzania i przesyłania informacji: sprzęt, oprogramowanie, sieci, usługi chmurowe i telekomunikacyjne. DORA używa pojęcia „ryzyko ICT” i nakłada na podmioty finansowe obowiązki zarządzania nim, w tym ryzykiem związanym z zewnętrznymi dostawcami usług ICT.'
  },
  SZBI: {
    full: 'System Zarządzania Bezpieczeństwem Informacji',
    meaning: 'system zarządzania bezpieczeństwem informacji',
    short: 'System zarządzania bezpieczeństwem informacji: polski odpowiednik ISMS.',
    long: 'SZBI to uporządkowany zestaw polityk, procedur, ról i środków, dzięki któremu organizacja szacuje ryzyko i zarządza bezpieczeństwem informacji w sposób ciągły. To polski odpowiednik angielskiego ISMS; wymagania dla takiego systemu opisuje norma ISO/IEC 27001. Ustawa o KSC wymaga wdrożenia SZBI od podmiotów kluczowych i ważnych.'
  },
  KNF: {
    full: 'Komisja Nadzoru Finansowego',
    meaning: 'Komisja Nadzoru Finansowego',
    short: 'Polski nadzorca rynku finansowego, właściwy organ dla DORA w Polsce.',
    long: 'KNF (Komisja Nadzoru Finansowego) nadzoruje w Polsce banki, ubezpieczycieli, rynek kapitałowy i inne instytucje finansowe. W zakresie DORA jest właściwym organem: przyjmuje zgłoszenia poważnych incydentów związanych z ICT od nadzorowanych podmiotów finansowych i sprawdza, czy spełniają one wymagania rozporządzenia.'
  },
  UODO: {
    full: 'Urząd Ochrony Danych Osobowych',
    meaning: 'Urząd Ochrony Danych Osobowych',
    short: 'Polski organ nadzorczy w sprawach ochrony danych osobowych (RODO).',
    long: 'UODO (Urząd Ochrony Danych Osobowych) to polski organ nadzorczy w rozumieniu RODO, kierowany przez Prezesa UODO. Przyjmuje zgłoszenia naruszeń ochrony danych osobowych (art. 33 RODO), rozpatruje skargi, prowadzi kontrole i nakłada administracyjne kary pieniężne.'
  },
  DPIA: {
    full: 'Data Protection Impact Assessment',
    meaning: 'ocena skutków dla ochrony danych',
    short: 'Ocena skutków dla ochrony danych: analiza ryzyka przed przetwarzaniem wysokiego ryzyka (RODO).',
    long: 'DPIA (Data Protection Impact Assessment) to ocena skutków planowanych operacji przetwarzania dla ochrony danych osobowych. Art. 35 RODO wymaga jej przed rozpoczęciem przetwarzania, które może powodować wysokie ryzyko naruszenia praw lub wolności osób fizycznych, np. przy monitorowaniu na dużą skalę lub przetwarzaniu danych szczególnych kategorii.'
  },
  SLA: {
    full: 'Service Level Agreement',
    meaning: 'umowa o poziomie usług',
    short: 'Umowa o poziomie usług: mierzalne zobowiązania dostawcy, np. czas reakcji.',
    long: 'SLA (Service Level Agreement) określa mierzalne parametry usługi, do których zobowiązuje się dostawca lub zespół wewnętrzny: dostępność, czas reakcji, czas usunięcia awarii, konsekwencje niedotrzymania. W bezpieczeństwie SLA dotyczy np. czasu reakcji MSSP na alert albo terminu wdrożenia poprawek dla podatności krytycznych.'
  },
  ZTNA: {
    full: 'Zero Trust Network Access',
    meaning: 'dostęp sieciowy w modelu Zero Trust',
    short: 'Dostęp do konkretnych aplikacji po weryfikacji tożsamości i urządzenia, zamiast dostępu do całej sieci.',
    long: 'ZTNA (Zero Trust Network Access) udostępnia użytkownikowi tylko te aplikacje, do których ma uprawnienia, i dopiero po sprawdzeniu tożsamości, stanu urządzenia i kontekstu połączenia. W odróżnieniu od klasycznego VPN nie wpuszcza do całej sieci, co ogranicza przemieszczanie się atakującego po przejęciu konta.'
  },
  RPO: {
    full: 'Recovery Point Objective',
    meaning: 'dopuszczalna utrata danych',
    short: 'Docelowy punkt odtworzenia: ile danych (z jakiego okresu) organizacja może stracić.',
    long: 'RPO (Recovery Point Objective) określa, do którego momentu w przeszłości można cofnąć dane przy odtwarzaniu, czyli jaką utratę danych organizacja akceptuje. RPO równe 4 godzinom oznacza, że kopie trzeba robić co najmniej co 4 godziny. Wyznacza częstotliwość backupu i replikacji.'
  },
  RTO: {
    full: 'Recovery Time Objective',
    meaning: 'dopuszczalny czas przestoju',
    short: 'Docelowy czas odtworzenia: jak długo system może być niedostępny.',
    long: 'RTO (Recovery Time Objective) określa maksymalny akceptowalny czas od awarii do przywrócenia usługi. Krótkie RTO wymaga odpowiedniej architektury (np. zapasowego środowiska), przećwiczonych procedur odtwarzania i ludzi gotowych je wykonać.'
  },
  MTTD: {
    full: 'Mean Time to Detect',
    meaning: 'średni czas wykrycia',
    short: 'Średni czas od początku incydentu do jego wykrycia: miara skuteczności monitoringu.',
    long: 'MTTD (Mean Time to Detect) to średni czas, jaki mija od rozpoczęcia ataku lub incydentu do jego wykrycia. To jeden z podstawowych wskaźników (KPI) pracy SOC: im krótszy, tym mniej czasu ma atakujący na działanie w sieci.'
  },
  MTTR: {
    full: 'Mean Time to Respond / Recover',
    meaning: 'średni czas reakcji lub odtworzenia',
    short: 'Średni czas reakcji na incydent albo przywrócenia usługi, zależnie od przyjętej definicji.',
    long: 'MTTR to średni czas reakcji na wykryty incydent (Mean Time to Respond) albo przywrócenia normalnego działania (Mean Time to Recover). Organizacja powinna ustalić, którą definicję stosuje, i mierzyć ją razem z MTTD, aby widzieć cały czas od wykrycia do opanowania incydentu.'
  },
  IaaS: {
    full: 'Infrastructure as a Service',
    meaning: 'infrastruktura jako usługa',
    short: 'Infrastruktura jako usługa: dostawca chmury daje serwery, sieć i centrum danych, resztę utrzymuje klient.',
    long: 'IaaS (Infrastructure as a Service) to model chmury, w którym dostawca udostępnia sprzęt, sieć i centrum danych, zwykle w postaci maszyn wirtualnych. System operacyjny, aplikacje, konta i dane utrzymuje klient, więc większość zabezpieczeń zostaje po jego stronie.'
  },
  PaaS: {
    full: 'Platform as a Service',
    meaning: 'platforma jako usługa',
    short: 'Platforma jako usługa: dostawca prowadzi też system operacyjny i środowisko uruchomieniowe.',
    long: 'PaaS (Platform as a Service) to model chmury, w którym dostawca prowadzi infrastrukturę, system operacyjny i środowisko, w którym działa aplikacja klienta, np. bazę danych jako usługę. Klient odpowiada za swoją aplikację, konta, konfigurację i dane.'
  },
  SaaS: {
    full: 'Software as a Service',
    meaning: 'oprogramowanie jako usługa',
    short: 'Oprogramowanie jako usługa: gotowa aplikacja w chmurze, np. poczta lub pakiet biurowy.',
    long: 'SaaS (Software as a Service) to gotowa aplikacja udostępniana przez internet, np. poczta, pakiet biurowy lub system CRM. Dostawca prowadzi aplikację i całą infrastrukturę pod nią. Klient nadal odpowiada za dane, konta użytkowników, ich uprawnienia i urządzenia, z których korzysta.'
  },
  SPF: {
    full: 'Sender Policy Framework',
    meaning: 'lista serwerów uprawnionych do wysyłania poczty domeny',
    short: 'Wpis w DNS domeny wskazujący serwery, które mogą wysyłać pocztę w jej imieniu.',
    long: 'SPF (Sender Policy Framework) to wpis w DNS, w którym właściciel domeny wskazuje serwery uprawnione do wysyłania poczty w jej imieniu. Serwer odbiorcy porównuje z tą listą serwer, z którego przyszła wiadomość. SPF chroni prawdziwą domenę, ale nie zatrzyma wiadomości z domeny tylko podobnej.'
  },
  DKIM: {
    full: 'DomainKeys Identified Mail',
    meaning: 'podpis cyfrowy wiadomości e-mail',
    short: 'Podpis cyfrowy dodawany do wiadomości, który odbiorca sprawdza kluczem z DNS nadawcy.',
    long: 'DKIM (DomainKeys Identified Mail) dodaje do wiadomości podpis cyfrowy. Serwer odbiorcy pobiera klucz publiczny z DNS domeny nadawcy i sprawdza, czy wiadomość pochodzi z tej domeny i czy nikt nie zmienił jej treści po drodze.'
  },
  DMARC: {
    full: 'Domain-based Message Authentication, Reporting and Conformance',
    meaning: 'reguła postępowania z pocztą, która nie przechodzi SPF i DKIM',
    short: 'Reguła w DNS domeny: co odbiorca ma zrobić z wiadomością, która nie przechodzi SPF i DKIM.',
    long: 'DMARC (Domain-based Message Authentication, Reporting and Conformance) łączy wyniki SPF i DKIM z adresem nadawcy widocznym dla użytkownika. Właściciel domeny ustala, co robić z wiadomościami, które nie przechodzą testów: przepuścić, przenieść do spamu albo odrzucić, i dostaje raporty o próbach podszycia. Opisuje go RFC 7489.'
  },
  AiTM: {
    full: 'Adversary-in-the-Middle',
    meaning: 'atak przez pośredniczący serwer przestępcy',
    short: 'Phishing, w którym fałszywa strona na bieżąco pośredniczy w logowaniu i przejmuje sesję mimo MFA.',
    long: 'AiTM (Adversary-in-the-Middle) to odmiana phishingu, w której fałszywa strona działa jak pośrednik: przekazuje prawdziwej stronie hasło i kod MFA wpisane przez użytkownika, a potem przejmuje zalogowaną sesję. Kody SMS, kody z aplikacji i powiadomienia push nie chronią przed tym atakiem. Chronią klucze FIDO2 i passkey, które sprawdzają adres strony.'
  },
  FIDO2: {
    full: 'Fast IDentity Online 2',
    meaning: 'standard logowania kluczem kryptograficznym',
    short: 'Standard logowania kluczem sprzętowym lub passkey, odporny na phishing.',
    long: 'FIDO2 to standard logowania bez przepisywania kodów: urządzenie (klucz sprzętowy, telefon, komputer) podpisuje logowanie kluczem kryptograficznym przypisanym do konkretnej strony. Klucz nie zadziała na fałszywej domenie, dlatego FIDO2 jest odporne na phishing, także na ataki AiTM.'
  },
  passkey: {
    full: 'passkey (klucz dostępu)',
    meaning: 'klucz dostępu zastępujący hasło',
    short: 'Klucz dostępu FIDO2 zapisany na telefonie lub komputerze, który zastępuje hasło.',
    long: 'Passkey to klucz dostępu zgodny z FIDO2, przechowywany na urządzeniu użytkownika albo w jego menedżerze haseł. Logowanie potwierdza się odciskiem palca, twarzą lub kodem urządzenia. Klucz jest przypisany do konkretnej strony, więc nie zadziała na stronie podszywającej się pod nią.'
  },
  SBOM: {
    full: 'Software Bill of Materials',
    meaning: 'wykaz składników oprogramowania',
    short: 'Lista bibliotek i komponentów, z których zbudowano program, z ich wersjami.',
    long: 'SBOM (Software Bill of Materials) to lista składników programu: bibliotek, komponentów i ich wersji, podobna do listy składników na etykiecie produktu. Gdy w jakiejś bibliotece wychodzi na jaw podatność, SBOM pozwala szybko ustalić, których systemów to dotyczy.'
  },
  LLM: {
    full: 'Large Language Model',
    meaning: 'duży model językowy',
    short: 'Model AI, który generuje tekst, np. w czatach i asystentach AI.',
    long: 'LLM (Large Language Model, duży model językowy) to model AI wytrenowany na dużych zbiorach tekstu, który generuje odpowiedzi w języku naturalnym. Działa w czatach AI i asystentach wbudowanych w pocztę czy edytory. Nie odróżnia pewnie poleceń od danych, co wykorzystuje atak prompt injection.'
  },
  deepfake: {
    full: 'deepfake',
    meaning: 'podrobiony przez AI głos, obraz lub film',
    short: 'Nagranie głosu, zdjęcie lub film wygenerowane przez AI tak, by przypominały prawdziwą osobę.',
    long: 'Deepfake to głos, obraz lub film wygenerowany albo przerobiony przez AI tak, by wyglądał i brzmiał jak konkretna osoba. Przestępcy używają go m.in. do podszywania się pod członków zarządu w rozmowach telefonicznych i wideo, żeby wyłudzić przelew.'
  },
  OT: {
    full: 'Operational Technology',
    meaning: 'technologia operacyjna, systemy sterujące procesami fizycznymi',
    short: 'Systemy sterujące urządzeniami i procesami fizycznymi: produkcją, pompami, sprzętem medycznym.',
    long: 'OT (Operational Technology) to sprzęt i oprogramowanie, które sterują procesami fizycznymi: liniami produkcyjnymi, sieciami energetycznymi i wodociągowymi, urządzeniami medycznymi. W OT najważniejsze są dostępność i bezpieczeństwo ludzi, a urządzenia pracują wiele lat, dlatego zabezpiecza się je inaczej niż zwykłe IT.'
  },
  ICS: {
    full: 'Industrial Control Systems',
    meaning: 'przemysłowe systemy sterowania',
    short: 'Systemy sterujące procesami przemysłowymi, np. sterowniki PLC i systemy SCADA.',
    long: 'ICS (Industrial Control Systems) to przemysłowe systemy sterowania: sterowniki PLC, systemy SCADA i inne urządzenia, które nadzorują procesy w zakładach, sieciach przesyłowych i infrastrukturze. To część OT.'
  },
  ISO: {
    full: 'International Organization for Standardization',
    meaning: 'Międzynarodowa Organizacja Normalizacyjna',
    short: 'Organizacja normalizacyjna, wydawca norm ISO/IEC 27001 i innych standardów bezpieczeństwa.',
    long: 'ISO (International Organization for Standardization) to globalna organizacja opracowująca normy techniczne. W cyberbezpieczeństwie najważniejsza jest rodzina ISO/IEC 27000: norma 27001 (wymagania dla ISMS), 27002 (dobre praktyki kontroli), 27005 (zarządzanie ryzykiem). Certyfikacja ISO/IEC 27001 to jedyna powszechnie uznawana certyfikacja systemu zarządzania bezpieczeństwem informacji. Wymaga audytu przeprowadzonego przez akredytowaną jednostkę certyfikującą.'
  },
};
