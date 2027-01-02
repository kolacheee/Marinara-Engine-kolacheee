# Rozwiązywanie problemów w aplikacji Marinara Engine

Znajdź swój objaw i wykonaj opisaną naprawę. Większość problemów znika po ponownym uruchomieniu aplikacji Marinara.

- **Aplikacja desktopowa:** wybierz **Quit Marinara Engine** (Zakończ Marinara Engine) w menu ikony w zasobniku, a potem uruchom aplikację ponownie. Jeśli twój system Linux nie pokazuje ikon w zasobniku, naciśnij w oknie <kbd>Ctrl</kbd>+<kbd>Q</kbd>.
- **Aplikacja na system Android, aplikacja na iPhone'a i iPada:** zamknij ją przesunięciem na liście ostatnich aplikacji, a potem otwórz ponownie. Jeśli aplikacja jest połączona z innym urządzeniem, uruchom ponownie aplikację Marinara na tamtym urządzeniu.
- **Pozostałe instalacje:** użyj programu uruchamiającego (`start.bat`, `start.sh` lub `start-termux.sh`).

## Od czego zacząć

1. Odśwież stronę z pominięciem pamięci podręcznej: <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> w systemie Windows lub Linux, <kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> na komputerze Mac.
2. Zajrzyj do konsoli serwera (okna terminala, w którym działa Marinara) i poszukaj czerwonych linii z błędami. Zwykle nazywają one prawdziwy problem. Jeśli serwer działa gdzie indziej (na NAS, VPS lub w kontenerze Docker), otwórz **Ustawienia → Zaawansowane → Rozwiązywanie problemów → Otwórz konsolę**, żeby przeczytać te same linie w aplikacji. Aplikacja desktopowa nie ma okna konsoli. Zapisuje te wpisy w pliku `logs/server.log` w swoim [folderze danych](installation/desktop-app.md#find-your-data-and-settings).
3. Jeśli chcesz poprosić o pomoc, najpierw włącz **Debug mode** (tryb diagnostyczny). Zobacz [Uzyskiwanie dalszej pomocy](#get-more-help).

<a id="my-character-does-not-reply"></a>

## Postać nie odpowiada

Sprawdź po kolei poniższe punkty.

1. Poszukaj powiadomienia (krótkiego komunikatu u góry ekranu). Zwykle nazywa ono problem. Zobacz [Błędy połączeń i generowania](#connection-and-generation-errors).
2. Sprawdź, czy czat ma połączenie i model: otwórz **Ustawienia czatu** i spójrz na połączenie. Jeśli połączenia nie ma, dodaj połączenie w panelu **Połączenia**. Zobacz [Łączenie z dostawcą AI](connections/connecting-to-a-provider.md).
3. Sprawdź, czy klucz API jest poprawny i czy na połączeniu są środki. Błędny klucz albo puste saldo to częsta przyczyna.
4. Sprawdź nazwę modelu, a przy serwerze lokalnym, takim jak Ollama albo LM Studio, to, czy serwer działa.
5. Wyślij wiadomość jeszcze raz albo wybierz inny model.

Jeśli nic nie pomaga, włącz **Debug mode** i przeczytaj konsolę serwera. Zobacz [Uzyskiwanie dalszej pomocy](#get-more-help).

<a id="app-not-loading-on-mobile--another-device"></a>

## Aplikacja nie wczytuje się na telefonie / innym urządzeniu

Telefon, tablet lub inny komputer nie może otworzyć aplikacji Marinara. Instrukcje konfiguracji znajdziesz w sekcji [Dostęp z telefonu lub tabletu](REMOTE_ACCESS.md#access-from-a-phone-or-tablet).

Najczęściej chodzi o jedną z tych trzech rzeczy:

- **Adres.** Strona przekracza limit czasu. Serwer nasłuchuje na `127.0.0.1` (tylko ten komputer), chyba że ustawisz `HOST=0.0.0.0`. Programy uruchamiające ustawiają tę wartość. Przy `pnpm start` lub aplikacji desktopowej ustaw ją samodzielnie. W przypadku aplikacji desktopowej zobacz [Zezwól innym urządzeniom na połączenie](installation/desktop-app.md#let-other-devices-connect). W przypadku kontenera Docker opublikuj port: zobacz [Otwieranie aplikacji Marinara z innego urządzenia](installation/containers.md#open-marinara-from-another-device). Marinara działająca w aplikacji na system Android albo w aplikacji na iPhone'a i iPada odpowiada tylko tej aplikacji.
- **Sieć.** Oba urządzenia muszą być w tej samej sieci Wi-Fi, a żadna zapora sieciowa nie może blokować portu. Domyślny port to `7860` albo ten ustawiony w `PORT`.
- **Logowanie.** Strona pokazuje **Access blocked** (dostęp zablokowany) lub zwraca **403**. Ustaw logowanie za pomocą jednorazowego kodu konfiguracji z dziennika serwera lub w **Settings → Advanced → Access** (ustawienia, zaawansowane, dostęp). Zobacz [Opcja 1: logowanie](REMOTE_ACCESS.md#option-1-login-recommended). Jeśli ustawiona jest zmienna `IP_ALLOWLIST`, dodaj do niej adres urządzenia lub usuń tę zmienną: urządzenie spoza listy otrzymuje **403** nawet z ustawionym logowaniem.

Więcej przyczyn:

- **Proxy albo tunel na tym samym komputerze.** Odwrotne proxy albo tunel na tym samym komputerze wymaga logowania i musi dodawać nagłówek przekazywania, na przykład `X-Forwarded-For`. nginx i HAProxy domyślnie go nie dodają; zobacz [Dodawanie nagłówka przekazywania](REMOTE_ACCESS.md#add-a-forwarding-header). Bezpośredni ruch przez Tailscale jest domyślnie zaufany. Ruch od osób korzystających z Tailscale Serve lub Funnel jest traktowany jako przekazywany przez proxy i wymaga logowania. Ruch przez mostek Docker na tym samym hoście jest zaufany tylko dopóty, dopóki nie ustawiono logowania, `IP_ALLOWLIST` ani `TRUSTED_AUTH_PROXY`.
- **Własna nazwa tego komputera.** Wejście przez nazwę, która w `/etc/hosts` wskazuje na `127.0.0.1`, jest traktowane jako ruch przekazywany przez proxy. Zamiast niej użyj `localhost`, `127.0.0.1`, nazwy hosta komputera albo nazwy `*.localhost`.
- **Too many wrong passwords** (zbyt wiele błędnych haseł). Odczekaj 15 minut, a potem się zaloguj. Nie pamiętasz hasła? Uruchom `node scripts/reset-login.mjs` w folderze aplikacji Marinara na komputerze, na którym działa Marinara. W kontenerze Docker uruchom `docker exec <container> node scripts/reset-login.mjs`. Ponowną próbę umożliwia też restart serwera.
- **Untrusted request host** (niezaufany host żądania). W przypadku domeny publicznej albo domeny odwrotnego proxy dopisz jej dokładną nazwę hosta do `TRUSTED_HOSTS` w pliku `.env`. Bezpośrednie adresy IP są nadal akceptowane.
- **Żądanie logowania przy dostępie przez nazwę lokalną.** Urządzenie z listy `IP_ALLOWLIST` lub w sieci Tailscale pomija hasło tylko wtedy, gdy otwiera aplikację Marinara przez adres IP, własną nazwę tego komputera albo nazwę z `TRUSTED_HOSTS`. Inne nazwy `.local`, `.home.arpa` i nazwy jednoczłonowe wymagają logowania. Otwórz aplikację Marinara przez jej adres IP albo dodaj nazwę do `TRUSTED_HOSTS` w pliku `.env`. W kontenerze Docker dodaj używaną nazwę z sieci LAN. Log serwera wskazuje urządzenie i nazwę.
- **Zbyt wiele błędnych sekretów administratora.** Po podaniu 10 różnych błędnych sekretów administratora w ciągu 15 minut ryzykowne działania z tego urządzenia kończą się błędem **429 Too Many Requests**. Odczekaj 15 minut albo uruchom serwer ponownie, a potem wpisz właściwy sekret w sekcji **Dostęp administratora**.
- **Zablokowane ryzykowne działania** (kopie zapasowe, czyszczenie danych, aktualizacje) z tego urządzenia. Na komputerze, na którym działa serwer, otwórz **Ustawienia → Zaawansowane → Bezpieczeństwo** i kliknij **Utwórz sekret administratora** (utworzenie sekretu administratora) albo ustaw `ADMIN_SECRET` w pliku `.env` serwera. Wpisz sekret w **Dostęp administratora** na drugim urządzeniu i kliknij **Zapisz** (zapis).

Zobacz [Dostęp zdalny](REMOTE_ACCESS.md) i [Najczęściej zadawane pytania](FAQ.md). Jeśli po aktualizacji dostęp został zablokowany, zobacz [Zablokowany dostęp po aktualizacji](REMOTE_ACCESS.md#locked-out-after-updating).

<a id="the-app-feels-slow-on-a-phone-or-tablet"></a>

## Aplikacja działa wolno na telefonie lub tablecie

Pierwsze otwarcie strony może chwilę potrwać, bo wczytują się obrazy i sama strona. Później dotknięcia powinny dawać szybką odpowiedź. Jeśli któreś nadal powoduje opóźnienie:

1. Otwórz **Ustawienia → Zaawansowane → Rozwiązywanie problemów** i włącz **Show tap timings**. To ustawienie dotyczy tylko tego urządzenia.
2. Korzystaj z aplikacji jak zwykle. Małe ciemne pole przy lewym dolnym rogu pokazuje ostatnie dotknięcia.
3. Każdy wiersz podaje dotknięty element, a potem `shown · smooth · longest frame · loads`, wszystko w milisekundach (ms, tysięcznych częściach sekundy).

| Odczyt | Co oznacza |
| --- | --- |
| **shown** | Czas do pierwszej zmiany na ekranie po dotknięciu. |
| **smooth** | Czas do zakończenia zmian na ekranie. Zielony oznacza dobry wynik; powyżej 400 zmienia się na czerwony, a oczekiwanie jest zauważalne. |
| **longest frame** | Najdłuższe pojedyncze zacięcie po drodze. |
| **wczytywanie** | Ile żądań wywołało dotknięcie i kiedy zakończyło się ostatnie z nich. Kreska oznacza brak żądań. |

Co możesz wypróbować:

- Jeśli **wczytywanie** stanowi większość czasu **smooth**, czekasz na serwer lub sieć, a nie na ekran. Serwer w tej samej sieci Wi-Fi działa szybciej niż serwer dostępny przez internet.
- Jeśli **smooth** jest wysokie, a **wczytywanie** pokazuje kreskę, opóźnienie powstaje na ekranie. Wyłącz na chwilę motyw (trzykrotnie naciśnij <kbd>Esc</kbd> albo dodaj `?safe` na końcu adresu) i ponownie dotknij tego samego elementu. Jeśli działa znacznie szybciej, przyczyną jest motyw. Powiadom jego autora albo zobacz [Jak zadbać o szybkość motywu](appearance/theme-author-guide.md#keeping-a-theme-fast).
- W **Ustawienia → Wygląd → Efekty** znajdziesz **Ogranicz efekty otoczenia** i **Ograniczone efekty renderowania**. Obie opcje poprawiają płynność na wolniejszych urządzeniach.

Zgłaszając powolne działanie, dołącz odpowiedni wiersz z pomiarem czasu dotknięcia. Po zakończeniu wyłącz **Show tap timings**.

## Zablokowany zapis lub ustawienia, które nie zostają

Zapis niby się udaje, ale po przeładowaniu wraca stara wartość. Blokuje go ochrona przed żądaniami z innych witryn (CSRF), bo nie ufa temu adresowi przeglądarki. Widzisz czerwony baner z ostrzeżeniem, że zapisy będą po cichu przepadać, albo powiadomienie o tytule **Save blocked: missing CSRF header**, **Save blocked: cross-site request rejected** lub **Save blocked: origin not trusted**.

Pętla zwrotna, adresy sieci prywatnych, Tailscale i mostek Docker są zaufane automatycznie. Problem dotyczy głównie publicznego adresu IP albo nazwy domeny. Dopisz adres do `CSRF_TRUSTED_ORIGINS` w pliku `.env`, oddzielając kolejne adresy przecinkami. Baner ma przycisk **Copy** (kopiowanie), który wpisuje gotową linię. Restart nie jest potrzebny.

```bash
CSRF_TRUSTED_ORIGINS=http://203.0.113.10:7831,https://chat.example.com
```

<a id="connection-and-generation-errors"></a>

## Błędy połączeń i generowania

Błędy generowania pojawiają się jako powiadomienie u góry ekranu. Podaje ono przyczynę i zostaje na ekranie wystarczająco długo, żeby dało się je skopiować.

| Komunikat lub objaw | Rozwiązanie |
| --- | --- |
| **No API connection configured for this chat** | Czat nie ma połączenia. Dodaj je w panelu **Połączenia**, a potem wybierz je dla czatu. Zobacz [Łączenie z dostawcą AI](connections/connecting-to-a-provider.md). |
| Model nie przyjmuje jakiegoś parametru | Otwórz **Ustawienia czatu → Parametry zaawansowane** i wyłącz przełącznik obok parametru, który podaje powiadomienie. |
| Model zgłasza, że parametr jest wymagany | Włącz przełącznik tego parametru. |
| **This model's chat template needs user and assistant messages to take turns** | Niektóre modele lokalne, na przykład modele z rodziny Mistral uruchamiane przez llama.cpp, wymagają wiadomości na przemian. Marinara łączy wiadomości następujące bezpośrednio po sobie i jeden raz próbuje ponownie. Jeśli problem nie znika, ustaw **Przetwarzanie końcowe wiadomości** na **Wyślij historię jako jedną wiadomość** w **Ustawienia czatu → Parametry zaawansowane** albo udostępnij model z mniej restrykcyjnym szablonem czatu. |
| **The AI returned an empty response. Try sending your message again.** | Wyślij wiadomość ponownie. Jeśli to się powtarza, spróbuj innego modelu albo połączenia. |
| **The model declined this request** (model odrzucił to żądanie) | Model odmówił napisania tej odpowiedzi. W trybie Game Mode zobacz [Model odmawia rozegrania tury](game/getting-started.md#the-model-declines-a-turn). W pozostałych trybach ponów próbę, a potem spróbuj innego modelu, presetu lub karty postaci. |
| **A generation is already in progress for this chat** | Odpowiedź wciąż się generuje. Poczekaj albo kliknij **Stop** (zatrzymaj), a potem spróbuj ponownie. |
| **No connections are marked for the random pool** | Losowe kierowanie jest włączone, ale w puli nie ma żadnego połączenia. Dodaj połączenie albo wyłącz losowe kierowanie. |
| **Serwer odmówił połączenia. Może być wyłączony albo port może być błędny.**, **... odrzucił połączenie. Czy ten serwer jest uruchomiony?**, **Serwer odmówił połączenia. Może być wyłączony.** | Pod tym adresem nic nie nasłuchuje. Uruchom serwer (Ollama, LM Studio, KoboldCpp i podobne) i sprawdź port w adresie połączenia. Zobacz [Łączenie z modelem lokalnym lub na własnym serwerze](connections/local-self-hosted.md#test-the-connection). |
| **Marinara nie mogła połączyć się z serwerem. Sprawdź adres i to, czy serwer działa.**, **Nie udało się połączyć z ...**, **Aplikacja Marinara nie mogła połączyć się z ...**, **Brak odpowiedzi pod tym adresem. Czy serwer jest uruchomiony?**, **Nie udało się uzyskać odpowiedzi: nie można nawiązać połączenia AI.** | Marinara nie otrzymała odpowiedzi. Sprawdź adres pod kątem literówek oraz połączenie z internetem. Dla serwera na innym komputerze w twojej sieci zobacz [Połączenie z serwerem na innym komputerze](connections/local-self-hosted.md#reach-a-server-on-another-computer). Jeśli adres prowadzi do tunelu, mógł on wygasnąć: wklej jego nowy adres. |
| **Nie udało się połączyć z serwerem. Sprawdź połączenie, a następnie wybierz Ponów przy odpowiedzi.**, **Serwer nieosiągalny** | Przeglądarka straciła połączenie z samą aplikacją Marinara, a nie z usługą AI. Sprawdź, czy Marinara nadal działa, a potem użyj **Ponów** przy odpowiedzi. W systemie Android zobacz [Marinara przestaje odpowiadać, dopóki Termux nie jest na pierwszym planie](#marinara-stops-responding-until-termux-is-in-the-foreground). |
| **Usługa odrzuciła klucz (401). Sprawdź klucz albo zaloguj się ponownie.**, **Klucz nie został przyjęty (401). Sprawdź, czy został skopiowany w całości.**, **Nie udało się uzyskać odpowiedzi: połączenie AI odrzuciło żądanie. Sprawdź jego klucz lub konto.** | Usługa nie przyjęła klucza (401 albo 403). Wklej klucz ponownie w połączeniu, bez spacji, i sprawdź, czy konto jest aktywne i ma środki. |
| **Nie znaleziono nic pod tym adresem lub identyfikatorem modelu (404). Sprawdź oba.**, **Serwer odpowiedział kodem 404. Sprawdź adres.**, **Nie znaleziono adresu.** | Adres jest osiągalny, ale błędny. Adres zgodny z OpenAI zwykle kończy się na `/v1` (na przykład `http://localhost:1234/v1`). Sprawdź też nazwę modelu. Zobacz [Adresy popularnych serwerów lokalnych](connections/local-self-hosted.md#addresses-of-common-local-servers). |
| **Ten model lub jego serwer nie obsługuje wywołań narzędzi. Wybierz model, który je obsługuje.**, **Nie udało się uruchomić jednego z narzędzi Professor Mari.** | Połączenie asystentki Professor Mari może nie obsługiwać wywołań narzędzi, jak niektóre lokalne serwery i proxy. Wybierz dla niej inne połączenie albo model obsługujący wywołania narzędzi. Zobacz [Wybór połączenia dla asystentki](home/professor-mari.md#pick-a-connection-for-her). |
| **Serwer zbyt długo nie odpowiadał. Może być zajęty; spróbuj ponownie za chwilę.** | Serwer nie odpowiedział na czas. Lokalny serwer może nadal wczytywać model, a usługa online może być zajęta. Zaczekaj chwilę i wyślij ponownie. Wiadomość testowa przestaje czekać po 120 sekundach; **Anuluj** zatrzymuje ją wcześniej. |
| Każda wiadomość kończy się błędem sieci, a komputer łączy się z internetem tylko przez proxy | Wskaż to proxy aplikacji Marinara. Zobacz [Wychodzące proxy HTTP](CONFIGURATION.md#outbound-http-proxy). |

## Po aktualizacji

Problemy tuż po aktualizacji, najpierw w prostych słowach:

- Ekran jest pusty albo wygląda staro: zobacz [Pusty, nieodświeżony lub staro wyglądający ekran](#blank-stale-or-old-looking-screen) oraz [Pusta strona lub JavaScript zwracany jako HTML po aktualizacji](#blank-page-or-javascript-served-as-html-after-an-update).
- Czaty albo presety wyglądają na zniknięte: zobacz [Po aktualizacji wydaje się, że brakuje danych](#data-seems-missing-after-an-update). Dane prawie zawsze nadal są na dysku.
- Czaty wyglądają na puste po powrocie do starszej wersji: zobacz [Po przejściu na starszą wersję czaty nie pokazują wiadomości](#chats-show-no-messages-after-switching-to-an-older-version).

<a id="blank-stale-or-old-looking-screen"></a>

### Pusty, nieodświeżony lub staro wyglądający ekran

Serwer działa, ale przeglądarka pokazuje pustą stronę albo aplikacja po aktualizacji wygląda staro. Przeglądarka trzyma kopię aplikacji internetowej zapisaną w pamięci podręcznej.

1. Odśwież stronę z pominięciem pamięci podręcznej.
2. Jeśli to nie pomaga, otwórz **Settings → Advanced → Updates** (ustawienia, zaawansowane, aktualizacje) i kliknij **Odśwież aplikację**.

**Refresh app** wczytuje ponownie bieżącą wersję strony i zachowuje twoje dane. Zobacz [Odświeżenie aplikacji w przeglądarce](UPGRADING.md#refresh-the-app-in-your-browser).

<a id="blank-page-or-javascript-served-as-html-after-an-update"></a>

### Pusta strona lub JavaScript zwracany jako HTML po aktualizacji

Błąd taki jak "Failed to load module script" z typem `text/html` oznacza, że przeglądarka zażądała pliku JavaScript, którego brakuje w kompilacji. Usunięcie danych tego nie naprawi.

1. Zatrzymaj serwer.
2. Uruchom ponownie `start.bat`, `start.sh` lub `start-termux.sh`. Program uruchamiający przed startem odbudowuje niekompletne pliki klienta. Przy instalacji ręcznej najpierw wykonaj `pnpm build` w głównym folderze repozytorium.
3. Jeśli strona nadal jest pusta, odśwież ją z pominięciem pamięci podręcznej albo spróbuj w prywatnym oknie przeglądarki.

Jeśli nadal się nie udaje, zgłoś pełny URL pliku, którego nie udało się wczytać, status HTTP, Content-Type i pierwszy wiersz odpowiedzi, razem z wynikiem programu uruchamiającego.

<a id="data-seems-missing-after-an-update"></a>

### Po aktualizacji wydaje się, że brakuje danych

Nie usuwaj żadnych folderów z danymi. Marinara trzyma bieżące dane w folderze `storage` wewnątrz swojego folderu z danymi. Poszukaj folderu `storage` w `packages/server/data/` i w `data/`. Aplikacja desktopowa ma swój folder danych [w innym miejscu](data/where-data-is-stored.md#find-the-data-folder). Serwer wypisuje przy starcie foldery, które rozpoznał.

<a id="chats-show-no-messages-after-switching-to-an-older-version"></a>

### Po przejściu na starszą wersję czaty nie pokazują wiadomości

Nowsze wersje aplikacji Marinara przechowują rekordy każdego czatu (wiadomości, swipe'y, wspomnienia, obrazy) w osobnych plikach, dzięki czemu zapisywanie długich czatów jest szybsze. Starsze wersje nie potrafią odczytać takiego układu, więc czaty wyglądają na puste. Dane nadal są na dysku.

Marinara blokuje oczywiste obniżenia wersji. Program uruchamiający pomija automatyczną aktualizację, która zainstalowałaby niezgodną wersję, a aktualizator w aplikacji pokazuje błąd odsyłający tutaj.

Jeśli po aktualizacji wrócono do starszej wersji, przywróć kopię zapasową zrobioną przed tą aktualizacją. Zobacz [Powrót do starszej wersji](UPGRADING.md#downgrading-to-an-older-version), gdzie opisano też formaty przechowywania danych.

Poniższe polecenie działa tylko dla danych w formacie przechowywania niższym niż 8. Przekształca układ plików czatu:

1. Zatrzymaj serwer aplikacji Marinara.
2. W folderze aplikacji Marinara uruchom:

   ```bash
   node scripts/protect-launcher-data.mjs unshard
   ```

3. Przejdź na starszą wersję i uruchom ją.

Polecenie odtwarza układ pojedynczych plików z plików poszczególnych czatów. Niczego nie usuwa. Pliki poszczególnych czatów pozostają w folderach o nazwach `<table>.post-unshard-<timestamp>`, a wszystkie oryginały `.pre-shard` również zostają. Przy ponownej aktualizacji Marinara przekształci dane z powrotem.

W kontenerze Docker lub Podman dane znajdują się w wolumenie `marinara-data`. Zatrzymaj kontener, wykonaj poniższe polecenie, a potem uruchom starszy obraz:

```bash
docker compose run --rm marinara node scripts/protect-launcher-data.mjs unshard
```

## Problemy z instalacją i uruchamianiem

### Komputer: brak pamięci podczas sprawdzania typów klienta

Budowanie zatrzymuje się z komunikatem `The client type-check needs about 2.5 GiB of Node.js heap`. Limit w `NODE_OPTIONS` jest za mały, a budowanie zachowuje ustawiony przez ciebie limit. Zwiększ `--max-old-space-size` do 2560 lub więcej. Jeśli `NODE_OPTIONS` zawiera `--max-old-space-size-percentage`, zwiększ tę wartość, bo ma ona pierwszeństwo przed drugą opcją. Możesz też usunąć obie opcje. Potem ponownie uruchom program uruchamiający. Dane pozostają nienaruszone.

### Ponowne uruchomienie serwera nie przywraca działania

Uruchamiaj aplikację Marinara za pomocą `start.bat`, `start-local.bat`, `start.sh`, `start-termux.sh` lub `pnpm start`. Utrzymują one serwer pod kontrolą programu uruchamiającego i uruchamiają nowy proces, gdy stary się zakończy. Restart z aplikacji zamyka utrzymujące się połączenia po czterech sekundach i wymusza zakończenie po ośmiu. Wymuszone zakończenie może przerwać oczekujące zapisy. Procesy uruchomione bezpośrednio przez `node` i procesy obserwujące pliki w trybie deweloperskim nie są zastępowane: zatrzymaj je i uruchom ponownie samodzielnie. W kontenerze Docker oficjalny obraz uruchamia nowy serwer w tym samym kontenerze. W systemie Windows naciśnij <kbd>Ctrl</kbd>+<kbd>C</kbd> w konsoli programu uruchamiającego i zaczekaj na **Shutdown complete** (zamykanie zakończone), zanim ją zamkniesz.

Nie uruchamiaj drugiego serwera z tym samym folderem z danymi, gdy pierwszy nadal działa. Najpierw zatrzymaj pozostały proces.

### Przeglądarka otwiera się przed zakończeniem uruchamiania

Zaktualizuj aplikację i uruchom ją ponownie przez program uruchamiający. Otwiera on przeglądarkę dopiero wtedy, gdy serwer zgłosi gotowość. Jeśli start się nie powiedzie, żadna karta się nie otworzy, więc zachowaj błąd z terminala. Aby otwierać aplikację samodzielnie, ustaw `AUTO_OPEN_BROWSER=false`.

### Windows: błąd EPERM lub błąd podpisu corepack przy instalacji pnpm

pnpm to menedżer pakietów, którym Marinara instaluje swój kod. Komunikat `EPERM: operation not permitted` albo błąd podpisu corepack oznacza, że corepack nie mógł zapisać danych w folderze instalacji Node. Wypróbuj jedno z rozwiązań, a potem ponownie uruchom program uruchamiający:

1. Kliknij terminal prawym przyciskiem myszy, wybierz **Run as administrator** (uruchom jako administrator) i uruchom program uruchamiający.
2. Zainstaluj pnpm samodzielnie: `npm install -g pnpm@12.15.0`
3. W terminalu administratora zaktualizuj corepack: `npm install -g corepack`

### Błąd wersji pnpm albo `'pnpm' is not recognized`

Marinara używa pnpm 12.15.0. Program uruchamiający pobiera właściwą wersję za ciebie, a starszej, globalnej instalacji pnpm nie trzeba najpierw zastępować. Zaktualizuj aplikację Marinara (`git pull` w jej folderze, jeśli program uruchamiający tego nie potrafi), a potem ponownie uruchom program uruchamiający. Jeśli nadal się nie udaje, zainstaluj dokładną wersję i ponownie uruchom program uruchamiający:

```bash
npm install -g pnpm@12.15.0
```

### Linux: ERR_PNPM_ENAMETOOLONG podczas instalacji

Po starszej instalacji zostały długie ścieżki folderów. W folderze aplikacji Marinara uruchom:

```bash
rm -rf node_modules .pnpm .pnpm-store
```

Potem ponownie uruchom `./start.sh`. Przy instalacji ręcznej wykonaj `pnpm install`.

## Problemy z Sidecar

**Sidecar** to wbudowany model. Działa na komputerze, na którym działa aplikacja Marinara, bez klucza API. Konfigurację opisuje przewodnik [Konfiguracja Sidecar](connections/local-model.md).

- **Sidecar runtime install is disabled.** Na własnym komputerze ustaw `SIDECAR_RUNTIME_INSTALL_ENABLED=true` w pliku `.env`. Z innego urządzenia najpierw zapisz sekret administratora w **Ustawienia → Zaawansowane → Bezpieczeństwo**.
- **Pobieranie modelu albo konfiguracja zawodzi z innego urządzenia** (adres sieciowy lub kontener Docker). Również tu może być potrzebny sekret administratora. Na własnym komputerze nie jest wymagany.
- **Niezgodność rozmiaru lub sumy SHA-256** w dołączonym pliku llama.cpp, MLX albo uv. Marinara odrzuciła plik, zanim go użyła. Zaktualizuj albo zainstaluj ponownie aplikację Marinara i spróbuj jeszcze raz. Nie rozpakowuj, nie edytuj i nie omijaj tego pliku.

## Pamięć i podsumowania

### Przywoływanie pamięci niczego nie przywołuje

**Przywoływanie pamięci** przeszukuje wcześniejsze wiadomości, które nie mieszczą się już w prompcie, i dodaje z powrotem te najbardziej pasujące. Dopóki cały czat mieści się w oknie kontekstu, nic nie dodaje. Zobacz [Co dodaje Memory Recall](agents/memory.md#what-memory-recall-adds).

1. Otwórz **Ustawienia czatu → Przywoływanie pamięci** i sprawdź, czy opcja **Pamięć** jest ustawiona na **Prosta**.
2. Otwórz **Dostęp do wspomnień tego czatu**. W oknie **Wspomnienia tego czatu** sprawdź status każdego fragmentu.
3. **Waiting for vector** oznacza, że wspomnienie jest jeszcze przetwarzane. Poczekaj, a potem napisz kolejną wiadomość.
4. **Embedding niedostępny** oznacza, że żadne źródło embeddingów nie działa. Skonfiguruj połączenie do embeddingów albo pozwól wczytać wbudowany model embeddingów. Żeby używać jednego źródła we wszystkich czatach, wybierz je dla zadania **Embeddingi** w zakładce **Zadania** w **Połączenia** (**Zadania ›** pod **Model Main**).

Wspomnienie powstaje dopiero po co najmniej 5 nowych wiadomościach. Funkcja pokazuje tylko wspomnienia, które mocno pasują do nowej wiadomości, więc może nie zwrócić nic nawet wtedy, gdy wspomnienia istnieją.

### Zaawansowane przywoływanie pamięci zgłasza sceny wymagające uwagi

Stale świecąca kropka na przycisku **Ustawienia czatu** albo powiadomienie o problemach wykrytych przez Advanced Memory oznacza, że niektóre wspomnienia scen są niejasne, nieaktualne lub ich brakuje.

1. Otwórz **Ustawienia czatu → Przywoływanie pamięci** albo kliknij **Napraw** w powiadomieniu.
2. Kliknij **Napraw**. Naprawia każdą scenę, którą da się naprawić modelem pomocniczym (Helper model), i nigdy nie zmienia podsumowań edytowanych przez ciebie.
3. Wybierz numer każdej sceny pod **need your review** (do twojego sprawdzenia), sprawdź jej tekst i postacie w **Access memories for this chat** i kliknij **Save correction** (zapisz poprawkę).

Jeśli **Napraw** zatrzyma się z błędem, sprawdź połączenie modelu pomocniczego, a potem kliknij **Wznów przetwarzanie** albo ponownie **Napraw**. Zobacz [Naprawianie problemów z pamięcią](agents/advanced-memory.md#fixing-memory-problems).

### Podsumowania nie powstają

Podsumowania wymagają działającego połączenia tekstowego.

- Tryb Roleplay: otwórz **Ustawienia czatu → Podsumowania** i sprawdź, czy połączenie jest ustawione. Przyciskiem **Podsumuj starsze wiadomości** nadrobisz starszy czat.
- Tryb Conversation: otwórz **Ustawienia czatu → Podsumowania** i przyciskiem **Uzupełnij** ponów nieudane dni.
- Jeśli czat wymaga zatwierdzania zapisów agenta, podsumowanie od AI czeka na twoje sprawdzenie.
- Podsumowanie, które ciągle zawodzi, na przykład przez błędny klucz API, jest ponawiane później. Napraw połączenie, a potem użyj przycisku **Uzupełnij**.

## Problemy z agentami do pobrania

- **Katalog agentów nie wczytuje się w sekcji Biblioteka → Agenci.** Komputer, na którym działa serwer, a nie tylko przeglądarka, musi mieć dostęp do katalogu [Pasta-Devs/Marinara-Agents](https://github.com/Pasta-Devs/Marinara-Agents) przez HTTPS. Zainstalowani agenci działają dalej offline. Przywróć połączenie, a potem kliknij **Refresh** (odświeżenie) lub **Try again** (ponowna próba).
- **Zainstalowana mapa lub rozmowa się nie pojawia.** Zamknij aplikację Marinara całkowicie i uruchom ją ponownie. Te pakiety pozostają w stanie **Restart required** (wymagany restart) aż do następnego uruchomienia. Gry do trybu Conversation aktywują się od razu. Jeśli instalacja się nie powiodła, odśwież katalog i sprawdź, czy gra jest oznaczona jako gotowa. Dodawanie gry w ustawieniach **Commands** (komendy) czatu jest potrzebne tylko po to, żeby postacie mogły same ją rozpocząć, a nie do jej ręcznej komendy slash.
- **Pierwsza migracja pakietów nie może się zakończyć.** Nie usuwaj folderu `data/capability-packages` ani danych czatów. Marinara ponowi migrację przy następnym uruchomieniu, a wybory w czatach pozostają zapisane.
- **Duży folder `data/capability-runtime-snapshots` lub `data/capability-packages/versions`.** Czyszczenie nie jest potrzebne. Marinara usuwa stare kopie przy uruchomieniu i zachowuje bieżącą oraz poprzednią wersję każdego agenta.
- **Pobierany pakiet zostaje odrzucony.** Suma kontrolna, lista plików, zakres wersji aplikacji Marinara albo ścieżki w archiwum nie zgadzają się z oficjalnym katalogiem. Zaktualizuj aplikację Marinara, odśwież katalog i spróbuj ponownie. Nie wypakowuj artefaktu ręcznie do folderu z danymi.
- **Aktualizacje.** Aktualizacje agentów nigdy nie instalują się przy starcie. Marinara najpierw pyta. **Not now** (nie teraz) zachowuje zainstalowaną wersję, a przycisk **Update** (aktualizacja) pozostaje dostępny w **Biblioteka → Agenci**. Nieudana aktualizacja zostawia zainstalowaną wersję na miejscu. Środowisko serwera, które nie przejdzie testu przy starcie, wraca do poprzedniej wersji.

## Problemy z przeglądarką kart

Panel **Card browser** (przeglądarka kart) przeszukuje publiczne serwisy z postaciami. Otwórz go przez **Przeglądaj online** u góry **Biblioteka → Postacie** albo **Biblioteka → Persony**. (W klasycznym układzie to przycisk **Download** (pobranie) u góry panelu **Characters** (postacie) albo **Personas** (persony).)

- **Serwis JannyAI pokazuje blokadę Cloudflare.** Odwiedź raz stronę JannyAI w tej samej przeglądarce, żeby przejść weryfikację, a potem spróbuj ponownie.
- **Logowanie do serwisu Pygmalion przestaje działać po restarcie.** Tak ma być. Te dane logowania żyją wyłącznie w pamięci serwera. Otwórz okno logowania i wklej token jeszcze raz.
- **Źródło CharacterTavern pokazuje komunikat zamiast wyników.** Tak ma być. Nowa strona tego serwisu nie udostępnia już połączenia, z którego korzystała Marinara. Pobierz kartę ze strony character-tavern.com i zaimportuj plik.

## Problemy z generowaniem multimediów

### Czyszczenie tła sprite'a nie radzi sobie ze złożoną sceną

Wygenerowane sprite'y zwykle korzystają z natywnej przezroczystości albo z jednolitego tła, które Marinara usuwa. Zdjęcie pokoju, szczegółowe otoczenie, mocne cienie albo kolory zbliżone do tła mogą wymagać opcjonalnego mechanizmu awaryjnego opartego na AI:

```bash
pnpm backgroundremover:install
```

Potem uruchom aplikację Marinara ponownie i kliknij **Zastosuj czyszczenie ponownie** (ponowne czyszczenie) w oknie generowania sprite'ów. Marinara najpierw próbuje wbudowanego czyszczenia, a model AI włącza tylko wtedy, gdy krawędź nie wygląda jednolicie. Jeśli instalacja się nie powiedzie:

- Sprawdź, czy jest zainstalowany Python w wersji od 3.9 do 3.11. Nowsze wersje mogą wymusić powolne kompilowanie natywne.
- Uruchom `pnpm backgroundremover:reinstall`.
- Aby na czas diagnozy pominąć mechanizm awaryjny AI, ustaw `SPRITE_BACKGROUND_REMOVAL_ENGINE=builtin` w pliku `.env`.

### Storyboardy w trybie Game Mode lub Roleplay się nie pojawiają

Storyboardy zamieniają zakończoną narrację w obrazy klatek kluczowych i opcjonalne klipy. Zobacz [Przewodnik po agencie Storyboard](game/storyboard.md) i [Game Mode: pierwsze kroki](game/getting-started.md).

- Zainstaluj agenta **Storyboard** z **Biblioteka → Agenci**, a potem włącz dla czatu **Włącz agentów** i **Włącz scenorysy** (włączenie storyboardów).
- Klatki kluczowe wymagają połączenia do generowania obrazów. Klipy wymagają dodatkowo połączenia wideo.
- Tryb Game Mode, storyboardy automatyczne: otwórz **Ustawienia czatu → Agents → Storyboards** i sprawdź, czy **Automatyczne ilustracje scenorysu** jest włączone. Jeśli mają powstawać klipy, włącz **Automatyczne animacje scenorysu**.
- Ręczne wideo sceny: otwórz **Ustawienia czatu → Galeria** (ustawienia czatu, galeria), wygeneruj lub wgraj obraz, a potem użyj **Wideo** albo **Animuj ilustrację**. Sprawdź zakładkę **Filmy**.
- Tryb Roleplay: dodaj do czatu agenta **Storyboard**. Wybierz **Still images** (obrazy statyczne) albo **Animations** (animacje), ustaw **Messages per episode** (wiadomości na odcinek) i wybierz połączenie do generowania obrazów. Opcja **Manual only** (tylko ręcznie) uruchamia storyboard przyciskiem **Create storyboard** (utworzenie storyboardu) w sekcji **Gallery** w **Ustawienia czatu**.
- Jeśli własny prompt działa lepiej ze wszystkimi postaciami naraz, wyłącz **Używaj promptów postaci NovelAI**.
- Wolne usługi mogą przekroczyć limit czasu. Zwiększ `IMAGE_GEN_TIMEOUT_MS` lub `VIDEO_GEN_TIMEOUT_MS` w pliku `.env`, a potem uruchom aplikację Marinara ponownie.
- Jeśli widzisz `Outbound response exceeded 31457280 bytes`, odpowiedź usługi obrazów przekroczyła domyślny limit 30 MiB dla odpowiedzi, które Marinara wczytuje do pamięci. ComfyUI może osiągnąć ten limit, gdy zapisuje w pliku workflow lub obrazy referencyjne. Wyłącz metadane w ComfyUI albo zwiększ `IMAGE_GEN_MAX_RESPONSE_BYTES` w pliku `.env` i uruchom aplikację Marinara ponownie. Zobacz [Limity czasu i rozmiaru odpowiedzi z obrazami](CONFIGURATION.md#timeouts), gdzie opisano osobne limity dla obrazów 4K przesyłanych strumieniowo z natywnego API Gemini.

### Generowanie świata w trybie Game Mode pokazuje błąd JSON

Jeśli model zwróci uszkodzony JSON (ustrukturyzowany tekst), Marinara otwiera okno takie jak **Napraw JSON konfiguracji gry**, zamiast odrzucać turę.

Przy konfiguracji świata i kończeniu sesji okno najpierw proponuje **Spróbuj ponownie**, co ponownie wysyła zapytanie do modelu. Niektóre modele odpowiadają zwykłym tekstem zamiast danych gry; jeśli to się powtarza, wybierz inny model dla mistrza gry. Aby samodzielnie poprawić odpowiedź, kliknij **Popraw odpowiedź ręcznie**:

1. Popraw w edytorze nawiasy, przecinki lub pola. Gdy tekst da się poprawnie odczytać, baner pokazuje **JSON is valid.**
2. Kliknij **Format** (formatuj), żeby uporządkować układ.
3. Kliknij **Zastosuj naprawiony JSON** (zastosowanie naprawionego JSON), żeby użyć poprawionej treści bez ponownego generowania odpowiedzi.

## Głos, rozmowy i TTS

- **Postacie nie mówią podczas rozmowy.** Funkcja Text to Speech (synteza mowy) nie jest skonfigurowana. Otwórz **Połączenia → Zamiana tekstu na mowę**, włącz ją, wybierz źródło, wpisz klucz, wybierz głos i zapisz. Postać bez głosu pojawia się wyłącznie jako tekst.
- **Mowa urywa się z komunikatem "No audio after N s".** Twój serwer głosu działa wolniej, niż Marinara na niego czeka. Lokalny serwer na laptopie często tak działa. `N` to twój obecny limit czasu. Zwiększ **Limit czasu żądania (sekundy)** (limit czasu żądania w sekundach) w **Połączenia → Zamiana tekstu na mowę** albo w połączeniu audio wskazanym w komunikacie. Zobacz [Limit czasu żądania](media/tts-setup.md#request-timeout).
- **Mikrofon nie działa.** Zainstaluj agenta **Calls** z **Biblioteka → Agenci**. Potem otwórz **Połączenia → Zamiana mowy na tekst**, znajdź **Local speech model** (lokalny model mowy) w grupie **On this device** (na tym urządzeniu), wybierz model Whisper i kliknij **Download Whisper** (pobranie modelu Whisper). Firefox tego wymaga, bo nie ma wbudowanego w przeglądarkę rozpoznawania mowy. Odinstalowanie agenta Calls usuwa jego modele Whisper. Możesz też użyć własnego serwera: zobacz [Użyj własnego serwera zamiany mowy na tekst](conversation/calls.md#use-your-own-speech-to-text-server).
- **"This device can't run the local model for this."** (To urządzenie nie może uruchomić lokalnego modelu do tego zadania.) Android i komputery Mac z procesorem Intel nie mogą uruchomić małych modeli aplikacji Marinara Engine: jej własnego wyszukiwania, wbudowanych głosów, lokalnego modelu mowy i czytnika nastroju awatarów. Komunikat mówi, czego użyć zamiast nich, na przykład [własnego serwera zamiany mowy na tekst](conversation/calls.md#use-your-own-speech-to-text-server). Wersja Lite nie zawiera tych modeli, więc tam komunikat mówi, że wymagają pełnej instalacji.

### Logowanie do Spotify w agencie Music DJ zawodzi przy instalacji zdalnej lub sieciowej

Tryb Spotify w agencie Music DJ korzysta z OAuth, czyli przekazania logowania, w którym serwis Spotify odsyła cię na adres zwrotny (redirect URI). Spotify przyjmuje tylko adresy `https://` albo `http://127.0.0.1` i odrzuca zwykłe adresy IP w sieci.

- Przy adresie localhost edytor pokazuje adres zwrotny `127.0.0.1`. Zarejestruj go w serwisie Spotify.
- Przy dostępie przez HTTPS edytor pokazuje twój adres zwrotny HTTPS. Zarejestruj właśnie ten.
- Jeśli HTTPS kończy się wcześniej, na serwerze pośredniczącym, a host się nie zgadza, ustaw `SPOTIFY_REDIRECT_URI` w pliku `.env` na swój publiczny adres zwrotny.
- Przy instalacji sieciowej po zwykłym HTTP wyskakujące okno się nie wczyta, ale w jego pasku adresu jest poprawny kod. Skopiuj cały adres URL, rozwiń **Browser couldn't reach the callback?** (przeglądarka nie dotarła do adresu zwrotnego?) pod przyciskiem Connect i wklej go. Adres URL jest ważny przez 10 minut.

Najczystsze rozwiązanie to udostępnianie aplikacji Marinara przez HTTPS.

## Harmonogramy i czas

### Harmonogramy w trybie Conversation albo Noodle używają złej strefy czasowej lub pokazują `Etc/Unknown`

Dla harmonogramów w trybie Conversation wybierz **Strefa czasowa harmonogramu** w ustawieniach czatu Conversation albo w edytorze harmonogramu postaci. **Użyj strefy czasowej urządzenia** przywraca ustawienie urządzenia.

W przypadku Noodle i innych zadań serwera usuń z pliku `.env` pustą linię `TZ=` i uruchom aplikację Marinara ponownie, żeby używała strefy czasowej hosta. Aby ustawić strefę samodzielnie, użyj nazwy IANA, na przykład `TZ=Europe/Warsaw`.

## Pamięć masowa i dane

### Przy uruchamianiu pojawia się informacja, że inny proces może używać folderu z danymi

Tylko jeden serwer może zapisywać w lokalnym folderze z danymi. Jeśli przy uruchamianiu pojawi się komunikat **Another Marinara Engine process ... may be using** wskazujący ten folder, zamknij drugi proces aplikacji Marinara i uruchom ją ponownie.

Po awarii albo przeniesieniu wolumenu Docker uruchamianie może zgłosić **The storage writer lease ... is incomplete or invalid** albo wskazać proces, który już nie istnieje.

1. Upewnij się, że wszystkie procesy i kontenery aplikacji Marinara korzystające z tego folderu z danymi są zatrzymane.
2. Usuń wyłącznie folder `.writer-lease` wskazany w błędzie.
3. Uruchom aplikację Marinara ponownie. Nie usuwaj folderu `storage` ani żadnych plików tabel.

Marinara samodzielnie usuwa dzierżawę pozostawioną przez proces, który uległ awarii, w systemach Linux i Android, w kontenerach oraz w systemie Windows, gdy folder z danymi leży na lokalnym dysku. Ręczny krok to rozwiązanie awaryjne dla sieciowej lub współdzielonej pamięci masowej, dysków wymiennych oraz (w systemie Windows) komputera, którego nazwę zmieniono po awarii.

<a id="cannot-access-a-network-or-external-folder"></a>

### Brak dostępu do folderu sieciowego lub zewnętrznego

Marinara przechowuje dane tylko w swoim folderze danych, a import folderu SillyTavern czyta tylko foldery dozwolone przez serwer. Udział sieciowy lub inny dysk skonfiguruj tak:

- **Twoje dane są w udziale sieciowym.** Ustaw `DATA_DIR` w pliku `.env` na folder w tym udziale, a potem uruchom aplikację Marinara ponownie. Zobacz [Przechowywanie danych](CONFIGURATION.md#storage). Aplikacja desktopowa ignoruje `DATA_DIR` w pliku `.env` i ma [własny sposób przenoszenia folderu](installation/desktop-app.md#move-the-data-folder). Przenieś cały folder z danymi: jeśli tylko jeden folder w jego wnętrzu, na przykład `avatars` albo `backgrounds`, zastąpisz dowiązaniem do innego dysku, jego obrazy się nie wczytają, a Marinara odpowie na nie komunikatem **Not found**.
- **Importujesz folder SillyTavern z udziału.** Wpisana ścieżka musi być w folderze domowym użytkownika serwera, inaczej pojawi się **Marinara can only read folders inside your home folder**. Na komputerze serwera użyj **Przeglądaj**, aby wybrać folder. Możesz też dodać go do `IMPORT_ALLOWED_ROOTS` w `.env`, oddzielając przecinkami, i zrestartować serwer. Po ustawieniu dozwolone są tylko wymienione foldery, także przy wyborze w oknie; dodaj folder domowy, jeśli nadal z niego importujesz.
- **Przeglądarka folderów w aplikacji otwiera folder domowy.** Pokazuje tylko foldery w nim, niezależnie od `IMPORT_ALLOWED_ROOTS`. Dodaj zewnętrzny udział do `IMPORT_ALLOWED_ROOTS`, uruchom ponownie i wpisz ścieżkę w **Ścieżka folderu SillyTavern**.
- **Udział jest odłączony.** Połącz go przed uruchomieniem Marinara i spróbuj ponownie.

### Kopia zapasowa lub eksport zwraca błąd 403

Sesje na tym samym komputerze mogą tworzyć kopie zapasowe bez sekretu administratora. Żądania z innego urządzenia, spod adresu sieciowego, z kontenera Docker albo przez proxy lub tunel na tym samym komputerze go wymagają. Utwórz go w **Ustawienia → Zaawansowane → Bezpieczeństwo** na komputerze, na którym działa serwer, albo ustaw `ADMIN_SECRET` na serwerze, a potem zapisz tę samą wartość w **Dostęp administratora** na drugim urządzeniu. Jeśli sekret ma być wymagany także na pętli zwrotnej, ustaw `MARINARA_REQUIRE_ADMIN_SECRET_ON_LOOPBACK=true`. Przy `REQUIRE_AUTH_FOR_LOOPBACK_PROXY=false` przekazywani goście korzystają z lokalnego pominięcia. Przy publicznym proxy lub tunelu zostaw to zabezpieczenie włączone.

### Import zgłasza, że plik nie jest czytelnym archiwum ZIP

Marinara odczytuje karty `.charx`, pakiety `.marinara`, pakiety agentów i własne repozytoria agentów jako archiwa ZIP. Archiwum uszkodzone albo takie, którego zawartość nie zgadza się z jego listą plików, odrzuca z komunikatem **The file is not a readable ZIP archive** (albo **Could not read .marinara package**). Zwykle przyczyną jest niepełne pobranie: pobierz plik ponownie. Jeśli archiwum przygotowujesz samodzielnie, utwórz je jeszcze raz opcją kompresji w systemie, narzędziem `zip` albo 7-Zip.

**Package contains too many files** oznacza, że pakiet agenta lub repozytorium zawiera więcej niż 8 192 pliki. **.marinara package has too many entries** oznacza, że pakiet `.marinara` zawiera więcej niż 8 elementów. Usuń nadmiarowe pliki i spróbuj ponownie.

<a id="desktop-app-problems"></a>

## Problemy z aplikacją desktopową

Ta sekcja dotyczy [aplikacji desktopowej](installation/desktop-app.md). Jej komunikaty błędów podają plik dziennika, `logs/server.log` w folderze danych. Zanim go udostępnisz, usuń z niego prywatne treści.

| Komunikat lub objaw | Rozwiązanie |
| --- | --- |
| **Marinara Engine could not start** (Nie udało się uruchomić aplikacji Marinara Engine), a port jest już zajęty | Działa inna aplikacja Marinara. Zamknij ją. Możesz też ustawić inny numer w `PORT` w pliku `.env`, który podaje komunikat. |
| **Marinara Engine cannot copy this data** (Aplikacja Marinara Engine nie może skopiować tych danych) | Komunikat podaje przyczynę. Najczęściej wcześniejsza aplikacja Marinara nadal działa. Zamknij ją, a potem spróbuj ponownie. |
| **Marinara Engine cannot find its data folder** (Aplikacja Marinara Engine nie może znaleźć swojego folderu danych) | Podłącz dysk, na którym jest ten folder, a potem kliknij **Try again** (Spróbuj ponownie). Jeśli folder został przeniesiony, kliknij **Wybierz jego obecną lokalizację**. |
| **Marinara Engine was not updated** (Aplikacja Marinara Engine nie została zaktualizowana) | Komunikat podaje przyczynę. Nadal masz poprzednią wersję i nic się w niej nie zmieniło. |
| **The newest release has no update file for this app** (Najnowsze wydanie nie ma pliku aktualizacji dla tej aplikacji) | W wydaniu nie ma jeszcze pliku dla twojego systemu. Spróbuj ponownie później. |
| Telefon nie może otworzyć aplikacji Marinara | Aplikacja odpowiada na początku tylko własnemu komputerowi. Zobacz [Dostęp dla innych urządzeń](installation/desktop-app.md#let-other-devices-connect). |
| Okno jest zamknięte, a w zasobniku nie ma ikony | Uruchom aplikację jeszcze raz. Okno wróci. |
| Po użyciu przycisku mikrofonu pojawia się błąd | Zamiana mowy na tekst nie działa w oknie aplikacji. Wybierz **Open in browser** (Otwórz w przeglądarce) w menu ikony w zasobniku i dyktuj tam. |

> **Ostrzeżenie:** **Use the default folder** (Użyj domyślnego folderu) w komunikacie o folderze danych uruchamia aplikację z tym, co jest w domyślnym folderze, a może nie być w nim nic. Aplikacja przestaje wtedy używać drugiego folderu.

<a id="android-app-problems"></a>

## Problemy z aplikacją na system Android

Ta sekcja dotyczy [aplikacji na system Android](installation/android-app.md), `marinara-engine-android-app.apk`. Aplikację Marinara w środowisku Termux opisuje sekcja [Problemy ze środowiskiem Termux](#termux-problems).

| Komunikat lub objaw | Rozwiązanie |
| --- | --- |
| Nie ma przycisku **Start Marinara Engine** (uruchomienie aplikacji Marinara Engine), a ekran prosi o aktualizację Android System WebView lub Chrome | Zaktualizuj w Google Play aplikację wymienioną na ekranie, a potem otwórz Marinara Engine ponownie. Do tego czasu możesz się połączyć z aplikacją Marinara na innym urządzeniu. |
| **This phone's storage is full.** (Pamięć tego telefonu jest pełna.) | Zwolnij trochę miejsca, a potem dotknij **Try again**. |
| **Marinara Engine stopped three times in a row** (Marinara Engine zatrzymała się trzy razy z rzędu) | Telefonowi brakuje pamięci. Zamknij inne aplikacje, a potem dotknij **Try again**. |
| **Nothing answered there.** (Nic tam nie odpowiedziało.) | Sprawdź, czy Marinara działa na drugim urządzeniu, czy wpuszcza ono inne urządzenia i czy telefon jest w tej samej sieci. |
| **Android keeps the app off your network.** (Android nie wpuszcza aplikacji do twojej sieci.) | Dotknij **Open the app's settings** (otwórz ustawienia aplikacji). W uprawnieniach zezwól na **Nearby devices** (urządzenia w pobliżu). Potem dotknij **Try again**. |
| **This phone does not trust the Engine's certificate.** (Ten telefon nie ufa certyfikatowi serwera.) | Użyj certyfikatu od zaufanego urzędu albo adresu `http://` w sieci domowej. |
| Odpowiedź urywa się po wyjściu z aplikacji | Zobacz [Wychodzenie z aplikacji w trakcie odpowiedzi](installation/android-app.md#leave-the-app-during-a-reply). |
| Strona logowania Google się nie otwiera, gdy logujesz się przez proxy logowania | Google pokazuje tę stronę tylko w przeglądarce. Wybierz inny sposób logowania albo użyj własnego logowania aplikacji Marinara. |
| Plik JSON jest za duży, żeby go zaimportować | W aplikacji Marinara, z której pochodzi, użyj **Download backup** (pobranie kopii zapasowej), a potem zaimportuj ten plik ZIP. |
| `Import failed: ENOSPC: no space left on device` | Import potrzebuje wolnego miejsca równego około dwukrotności rozmiaru pliku. Zwolnij trochę miejsca, a potem zaimportuj ponownie. |

<a id="iphone-and-ipad-app-problems"></a>

## Problemy z aplikacją na iPhone'a i iPada

Ta sekcja dotyczy [aplikacji na iPhone'a i iPada](installation/iphone-app.md). Jeśli otwierasz aplikację Marinara w przeglądarce Safari lub z ikony na ekranie początkowym, zobacz [Przewodnik po PWA na iOS / iPadOS](installation/ios-pwa.md).

| Komunikat lub objaw | Rozwiązanie |
| --- | --- |
| Nie ma przycisku **Start Marinara Engine** (uruchomienie aplikacji Marinara Engine), a ekran prosi o aktualizację systemu iOS lub iPadOS | Zaktualizuj system w ustawieniach urządzenia w **General → Software Update** (Ogólne → Uaktualnienia), a potem otwórz Marinara Engine ponownie. Do tego czasu możesz się połączyć z aplikacją Marinara na innym urządzeniu. |
| **This phone's storage is full.** (Pamięć tego telefonu jest pełna.) | Zwolnij trochę miejsca, a potem dotknij **Try again** (spróbuj ponownie). |
| **Marinara Engine stopped three times in a row** (Marinara Engine zatrzymała się trzy razy z rzędu) | Urządzeniu brakuje pamięci. Zamknij inne aplikacje, a potem dotknij **Try again**. |
| **Nothing answered there.** (Nic tam nie odpowiedziało.) | Sprawdź, czy Marinara działa na drugim urządzeniu, czy wpuszcza ono inne urządzenia i czy twój iPhone lub iPad jest w tej samej sieci. |
| **This phone does not let the app reach your network.** (Ten telefon nie wpuszcza aplikacji do twojej sieci.) | W ustawieniach urządzenia otwórz **Privacy & Security → Local Network** (Prywatność i ochrona → Sieć lokalna) i włącz Marinara Engine. Potem dotknij w aplikacji **Try again**. |
| **This phone opens http:// only on your own network** (Ten telefon otwiera http:// tylko w twojej własnej sieci) | Użyj adresu IP, nazwy bez kropek albo nazwy z końcówką `.local`. Przy każdym innym adresie użyj `https://`. |
| **This phone does not trust the Engine's certificate.** (Ten telefon nie ufa certyfikatowi serwera.) | Użyj certyfikatu od zaufanego urzędu albo adresu `http://` w sieci domowej. |
| **This phone keeps the app off the camera.** (Ten telefon nie daje aplikacji dostępu do aparatu.) | Dotknij **Open the app's settings** (otwórz ustawienia aplikacji) i włącz aparat albo wpisz adres. |
| Odpowiedź urywa się po wyjściu z aplikacji | Zobacz [Wychodzenie z aplikacji w trakcie odpowiedzi](installation/iphone-app.md#leave-the-app-during-a-reply). |
| Strona logowania Google się nie otwiera, gdy logujesz się przez proxy logowania | Google pokazuje tę stronę tylko w przeglądarce. Wybierz inny sposób logowania albo użyj własnego logowania aplikacji Marinara. |
| **Some API keys are needed again** (Niektóre klucze API są znowu potrzebne) | Twoje dane pochodzą z innego urządzenia i przyszły bez klucza, który odblokowuje klucze API. Wpisz każdy klucz ponownie w **Connections** (Połączenia). |
| Przy agencie widać "Not downloaded on this device. Get it again to use it." | Pobierz agenta ponownie w **Biblioteka → Agenci**. Jego dane nadal tam są. |
| Plik JSON jest za duży, żeby go zaimportować | W aplikacji Marinara, z której pochodzi, użyj **Download backup** (pobranie kopii zapasowej), a potem zaimportuj ten plik ZIP. |
| `Import failed: ENOSPC: no space left on device` | Import potrzebuje więcej wolnego miejsca, niż zajmuje plik. Zwolnij trochę miejsca, a potem zaimportuj ponownie. |

<a id="android-problems"></a>

<a id="termux-problems"></a>

## Problemy ze środowiskiem Termux

Ta sekcja dotyczy aplikacji Marinara w środowisku Termux, z plikiem APK dla środowiska Termux, `marinara-engine-android.apk`, albo bez niego. "Aplikacja" oznacza tu aplikację z tego pliku APK. Aplikację na system Android, która nie potrzebuje środowiska Termux, opisuje sekcja [Problemy z aplikacją na system Android](#android-app-problems).

<a id="android-app-stuck-on-connecting-or-waiting-for-server"></a>

### Aplikacja z pliku APK dla środowiska Termux stoi na Connecting albo Waiting for Server

Aplikacja z pliku APK dla środowiska Termux to niewielka nakładka na środowisko Termux, linuksową aplikację terminala dla systemu Android, w której działa właściwy serwer aplikacji Marinara.

1. Dotknij **Install / Start Marinara**.
2. Jeśli system Android prosi o instalację aplikacji Termux, zatwierdź kolejne pytania.
3. Jeśli system Android prosi o zgodę na uruchamianie poleceń w aplikacji Termux, udziel jej.
4. Poczekaj, aż program uruchamiający wystartuje serwer, a potem wróć do aplikacji.

Aplikacja tworzy własne prywatne poświadczenie localhost i loguje się automatycznie. Nigdy nie wklejasz żadnego sekretu. Nie dodawaj `null`, `http://null` ani sekretu APK do `CSRF_TRUSTED_ORIGINS`.

Sprawdź też, czy aplikacja i Termux używają tego samego portu. Domyślnie jest to `7860`. Jeśli aplikację zbudowano z innym portem, ustaw pasujący `PORT` w pliku `.env` środowiska Termux.

<a id="android-localhost-opens-the-login-page-or-returns-401503"></a>

### Android localhost otwiera stronę logowania albo zwraca 401/503

Instalacje środowiska Termux zarządzane przez plik APK chronią localhost prywatnym sekretem osobnym dla każdej instalacji, a aplikacja loguje się automatycznie. Jeśli strona logowania pojawia się wewnątrz aplikacji, zainstaluj [najnowszy plik APK dla środowiska Termux](https://github.com/Pasta-Devs/Marinara-Engine/releases/latest/download/marinara-engine-android.apk), ponownie dotknij **Install / Start Marinara** i wróć, gdy Termux skończy pracę.

Błąd wymieniający źródło `null` oznacza starszą parę APK i serwera. Edycja `.env` tego nie naprawi. Zaktualizuj plik APK i aplikację Marinara.

Żeby otworzyć przeglądarkę na tym samym telefonie, dotknij **Open in browser** (otwórz w przeglądarce) na ekranie uruchamiania Android, a potem **Retry connection** (ponów połączenie). Po restarcie serwera albo wygaśnięciu sesji otwórz ją ponownie w ten sam sposób. Aby wrócić na ekran uruchamiania, użyj **Ustawienia → Wygląd → Układ → Otwórz program uruchamiający dla Androida (aplikacja lub przeglądarka)**.

Starsze pliki APK logują się pod `/android-login` wartością z `cat ~/.marinara-engine/android-secret`. Odnośnik dla przeglądarki działa tylko raz i wygasa po minucie, więc otwórz nowy z ekranu uruchamiania.

- **401:** wklejony sekret albo wezwanie uwierzytelniające zostało odrzucone. Odśwież `/android-login` i wklej bieżącą wartość.
- **503:** serwer dostał sekret w złym formacie. Uruchom ponownie za pomocą `./start-termux.sh`. Jeśli program uruchamiający zgłosi, że jego plik sekretu jest nieprawidłowy albo pusty, dotknij **Install / Start Marinara** w aplikacji, żeby utworzyć go ponownie.

Lokalne polecenie `mari` automatycznie odczytuje ten sam plik. Nie umieszczaj sekretu na zrzutach ekranu ani w zgłoszeniach problemów.

### Termux: CANNOT LINK EXECUTABLE "node"

Środowisko Termux wypisuje `CANNOT LINK EXECUTABLE "node"` razem z `cannot locate symbol` lub `library ... not found`. Node.js zaktualizowano bez reszty pakietów środowiska Termux. Aplikacja z pliku APK dla środowiska Termux, `marinara-engine-android.apk`, może się wtedy zatrzymać z komunikatem **Could not verify that this Marinara Android build can safely read your stored data**. Przyczyną nie są twoje dane, a ponowna instalacja pliku APK tego nie naprawi.

1. W środowisku Termux uruchom:

   ```bash
   pkg upgrade -y
   ```

2. Dotknij **Install / Start Marinara** (instalacja i uruchomienie) w aplikacji z pliku APK dla środowiska Termux. Przy instalacji ręcznej uruchom `cd "$HOME/Marinara-Engine" && ./start-termux.sh`.

Jeśli aktualizacja zapyta, czy zachować plik konfiguracyjny, naciśnij Enter, żeby zachować obecny. Aktualne programy uruchamiające i aplikacje z plików APK dla środowiska Termux same przeprowadzają tę aktualizację.

### Termux: brak pamięci podczas budowania klienta

Vite zatrzymuje się z `Reached heap limit` lub `JavaScript heap out of memory`. Zaktualizuj aplikację, a potem ponownie uruchom `./start-termux.sh`. Budowanie klienta korzysta z własnej sterty 1536 MiB, ograniczonej do połowy pamięci RAM urządzenia, ale nigdy mniejszej niż 1280 MiB. Ustawiony przez ciebie limit sterty w `NODE_OPTIONS` ma pierwszeństwo, więc usuń stare ograniczenie 1024 MiB. Przed ponowną próbą zamknij inne aplikacje. Na telefonach z mniej niż około 3 GB RAM nadal może zabraknąć pamięci. Nie usuwaj czatów ani profilu, aby naprawić błąd budowania.

### Termux: brak pliku klienta gościa w trybie wieloosobowym

Uruchamianie zgłasza brak pliku `packages/client/dist/multiplayer/guest.js`. Zaktualizuj aplikację Marinara i ponownie uruchom `./start-termux.sh`, który wykonuje pełne budowanie klienta. Nie musisz włączać trybu wieloosobowego.

### Termux: serwer zatrzymuje się po otwarciu aplikacji Marinara albo Sharp nie może się załadować

Sharp to biblioteka obrazów, której Marinara używa do tworzenia miniatur i sprite'ów. W systemie Android działa przez zapasowy mechanizm oparty na WebAssembly. Zaktualizuj aplikację Marinara i pozwól programowi uruchamiającemu ponownie zainstalować zależności. Jeśli serwer zatrzymuje się, zanim zdążysz przeprowadzić aktualizację, napraw instalację ręcznie w środowisku Termux:

```bash
cd ~/Marinara-Engine
rm -f node_modules/.modules.yaml
SHARP_IGNORE_GLOBAL_LIBVIPS=1 pnpm --config.trustPolicy=off --config.confirmModulesPurge=false install --frozen-lockfile --prefer-offline
./start-termux.sh
```

Czaty i ustawienia pozostają nienaruszone. Jeśli Sharp nadal nie może się załadować, Marinara działa dalej z wyłączonym przetwarzaniem obrazów. Istniejące miniatury nadal się wyświetlają, zamiast nowych pojawia się obraz w pełnym rozmiarze, a generowanie sprite'ów i wbudowane usuwanie tła są niedostępne. Nie zastępuj biblioteki Sharp inną wersją. Zachowaj pełny komunikat błędu do zgłoszenia.

### Aktualizacja w systemie Android zatrzymuje się z kodem wyjścia 134

Systemowi Android zabrakło pamięci na którymś kroku budowania. Ponownie uruchom program uruchamiający:

```bash
./start-termux.sh
```

Jeśli znowu się zatrzyma, zamknij inne aplikacje, otwórz Termux ponownie i spróbuj jeszcze raz.

### Termux zamyka się albo uruchamia ponownie podczas działania aplikacji Marinara

Program uruchamiający prosi o blokadę uśpienia na czas działania serwera i zapisuje każdą sesję w `~/.marinara-engine/logs/`. Po nieoczekiwanym restarcie dołącz do zgłoszenia najnowszy plik `server-*.log`. Jeśli kończy się on bez błędu aplikacji Marinara lub Node, najprawdopodobniej to system Android albo producent telefonu zakończył Termux.

W ustawieniach systemu Android zezwól aplikacji Termux na działanie w tle i wyłącz dla niej optymalizację baterii. Polecenia `termux-wake-lock` i `termux-wake-unlock` są częścią standardowej instalacji Termux. Te ustawienia nie zapobiegną każdemu zamknięciu procesu przez oprogramowanie producenta.

<a id="marinara-stops-responding-until-termux-is-in-the-foreground"></a>

### Aplikacja Marinara przestaje odpowiadać, dopóki Termux nie jest na pierwszym planie

Czaty zawieszają się na komunikacie "Opening chat...", aplikacja zgłasza **Server unreachable** (serwer nieosiągalny), raport **Kopiuj diagnostykę wsparcia** pokazuje przy polach serwera **Unreachable (request timed out)** (nieosiągalny, przekroczono limit czasu żądania), a wszystko wraca do działania w chwili otwarcia Termux. Mechanizm zamrażania aplikacji w pamięci podręcznej w systemie Android wstrzymał proces Termux. Telefon przyjmuje połączenie, ale zamrożony serwer nigdy nie odpowiada. Blokada uśpienia temu nie zapobiega. W logu sesji zamiast błędu widać lukę w znacznikach czasu obejmującą okres zamrożenia.

Wyłącz dla aplikacji Termux optymalizację baterii, zezwól jej na działanie w tle, zablokuj Termux na ekranie ostatnich aplikacji, jeśli telefon to obsługuje, i zostaw widoczne powiadomienie Termux. Jeśli zamrożenia się powtarzają, trzymaj Termux na pierwszym planie albo włączony ekran przez cały czas korzystania z aplikacji Marinara.

### Podczas aktualizacji w systemie Android kończy się miejsce przy instalacji zależności

Duże tymczasowe zużycie miejsca podczas aktualizacji zwykle wynika z magazynu zależności pnpm po kilku wydaniach lub przerwanej ponownej instalacji. Program uruchamiający usuwa stare pakiety, a aktualizacje w aplikacji instalują tylko pakiety dla systemu Android. Jeśli urządzenie nadal jest pełne, zwolnij miejsce i spróbuj ponownie:

```bash
cd Marinara-Engine
git pull --ff-only
pnpm store prune
./start-termux.sh
```

Nie usuwaj folderów `data` ani `storage`, bo zawierają czaty i ustawienia. Jeśli proces nadal się zatrzymuje, zapisz wiersze od `Installing dependencies` i podaj w zgłoszeniu ilość wolnego miejsca oraz pamięci telefonu.

### Aktualizacja w aplikacji zawodzi przy przełączaniu między Stable i Staging w systemie Android

Zmiana kanału wymusza niemal pełną reinstalację zależności, co na pamięci w środowisku Termux trwa długo. Aktualizator w aplikacji daje każdemu krokowi więcej czasu. Jeśli aktualizacja mimo to zawodzi, błąd nazywa krok, który się nie powiódł, i pokazuje końcówkę jego wyniku. Prawdziwy błąd zależności albo pliku blokady pojawia się właśnie tam. Możesz też zaktualizować aplikację ręcznie w środowisku Termux poleceniem ze wskazówki w komunikacie błędu albo najpierw zwolnić miejsce:

```bash
cd Marinara-Engine
pnpm store prune
./start-termux.sh
```

## Problemy z kontenerem Docker

Jeśli rozszerzenie serwerowe zgłasza brak obsługiwanej piaskownicy w kontenerze, zobacz [Rozszerzenie serwerowe zgłasza brak obsługiwanej piaskownicy](#a-server-extension-says-no-supported-sandbox-is-available).

### Odmowa uprawnień do zamontowanego wolumenu w kontenerze

- Wolumen nazwany po aktualizacji: uruchom `docker compose pull && docker compose up -d`. Oficjalny obraz naprawia prawa własności przy starcie.
- Montowanie folderu hosta (bind mount): nadaj folderowi hosta prawo zapisu dla użytkownika i grupy o identyfikatorze `1000` albo użyj wolumenu nazwanego.
- Systemy z SELinux, takie jak Fedora czy RHEL: dodaj do montowania wolumenu przyrostek `:Z`.

### Kontener Lite przestaje działać na Raspberry Pi 4

Jeśli obraz lite restartuje się przy każdym żądaniu do AI na Raspberry Pi 4 albo podobnym urządzeniu ARM, sprawdź kod wyjścia. Kod 132 lub SIGILL (procesor trafił na instrukcję, której nie potrafi wykonać) wskazuje na znany problem po stronie źródła w kompilacji Node w obrazie lite na części układów ARM. Na tym urządzeniu używaj zwykłego obrazu.

## Problemy z rozszerzeniami

### W sekcji Rozszerzenia brakuje sekcji Rozszerzenia zewnętrzne

Sekcja pozostaje ukryta, dopóki nie włączysz obu poniższych ustawień.

1. Ustaw `ENABLE_EXTERNAL_EXTENSIONS=true` w pliku `.env` hosta.
2. Odczekaj chwilę, potem otwórz **Ustawienia → Zaawansowane → Bezpieczeństwo** i włącz **Allow third-party extension imports** (zezwolenie na import rozszerzeń od osób trzecich).

Jeśli przełącznik jest nieaktywny, flaga hosta nadal ma wartość false albo aplikacja nie zauważyła jeszcze zmiany. Upewnij się, że edytowany plik `.env` jest tym aktywnym, opisanym w przewodniku [Konfiguracja serwera](CONFIGURATION.md). W kontenerze Docker jest to zwykle `/app/data/.env`.

Gdy Marinara działa na twoim telefonie lub tablecie w [aplikacji na Androida](installation/android-app.md) albo w [aplikacji na iPhone'a i iPada](installation/iphone-app.md), tego przełącznika nie ma: komunikat w jego miejscu wyjaśnia dlaczego. Żeby używać rozszerzeń od innych osób, otwórz **Settings → Advanced → Engine in this app** (ustawienia, zaawansowane, Marinara Engine w tej aplikacji), dotknij **Connect to another device** (połączenie z innym urządzeniem) i połącz się z aplikacją Marinara na komputerze.

Gdy którekolwiek z tych ustawień jest wyłączone, wpisy rozszerzeń zewnętrznych się nie pojawiają i nie mogą działać. Ponowne włączenie ustawień nie włącza rozszerzeń z powrotem.

### Zaimportowane rozszerzenie przeglądarki jest widoczne, ale nie działa

Otwórz je w **Biblioteka → Rozszerzenia → Rozszerzenia zewnętrzne** i przeczytaj pole **Żądany dostęp** (żądany zakres dostępu). Starsze pakiety `marinara.extension` v1 bez deklaracji uprawnień pokazują **Dostęp do całej strony** (pełny dostęp do strony). Zatwierdź wyłącznie ten dokładny skrót, który sprawdzono i któremu ufasz.

Pakiet ponownie wyeksportowany z pustą listą uprawnień jest traktowany jak bezpieczne rozszerzenie w piaskownicy, a kod, który potrzebuje struktury strony (DOM), nie zadziała. Dodaj `full_page_access` do jego manifestu tylko wtedy, gdy akceptujesz, że kod uzyska dostęp do całej strony, pamięci przeglądarki, sieciowych API i twojej sesji.

Po wyłączeniu rozszerzenia z pełnym dostępem do strony odśwież aplikację Marinara, jeśli pozostał element paska narzędzi, nakładka albo nasłuch zdarzeń. Sprzątanie odbywa się w miarę możliwości, bo kod strony może wywołać skutki uboczne, których Marinara nie śledzi.

<a id="a-server-extension-says-no-supported-sandbox-is-available"></a>

### Rozszerzenie Server Extension zgłasza brak obsługiwanej piaskownicy

Rozszerzenia Server Extensions i surowe polecenia powłoki Professor Mari działają wyłącznie z mechanizmem Seatbelt w systemie macOS albo Bubblewrap w systemie Linux. Na natywnym hoście z systemem Linux zainstaluj `bwrap` i uruchom aplikację Marinara ponownie. Oficjalny obraz Docker zawiera Bubblewrap, ale domyślny kontener nie może tworzyć jego zagnieżdżonych przestrzeni nazw, więc Marinara pozostawia te funkcje wyłączone.

Jeśli akceptujesz szersze uprawnienia kontenera, zapisz poniższy plik jako `docker-compose.override.yml` obok `docker-compose.yml`, a potem utwórz kontener ponownie:

```yaml
services:
  marinara:
    environment:
      MARINARA_DOCKER_USER: root
    cap_add:
      - SYS_ADMIN
    security_opt:
      - apparmor=unconfined
```

> **Ostrzeżenie:** Uruchamianie serwera jako root z `SYS_ADMIN` i bez profilu AppArmor to szerokie podniesienie uprawnień. Nie włączaj tego tylko po to, by ukryć ten komunikat.

Domyślny profil seccomp platformy Docker dostosowuje się do dodanych uprawnień, więc w aktualnych wersjach platformy Docker ustawienie `seccomp=unconfined` nie powinno być potrzebne.

Systemy Windows, Android i inne nieobsługiwane hosty odmawiają uruchamiania rozszerzeń Server Extension. Rozszerzenia Browser Extensions nadal działają w swojej piaskownicy.

<a id="multiplayer-connection-or-turn-problems"></a>

## Problemy z połączeniem lub turami wieloosobowymi

| Objaw | Rozwiązanie |
| --- | --- |
| Niedostępne elementy sterowania | Ustaw `MULTIPLAYER_ENABLED=true` w pliku `.env` każdego gracza, uruchom aplikację Marinara ponownie i wybierz **Włącz tryb wieloosobowy**. Plik APK dla środowiska Termux nie pozwala dołączyć jako gość, a aplikacja Marinara działająca na samym telefonie nie obsługuje trybu wieloosobowego. |
| Nie można utworzyć pokoju | Sprawdź obie ścieżki do plików certyfikatu i klucza w pliku `.env` gospodarza. Wybierz wolny port pokoju, np. `7861`. Zobacz, [jak przygotować adres HTTPS gospodarza](settings/multiplayer.md#prepare-the-hosts-https-address). |
| Zaproszenie nie działa | Sprawdź, czy aplikacja Engine gościa ma dostęp do portu pokoju i ufa certyfikatowi dla dokładnie tej nazwy hosta. W Tailscale połącz obie aplikacje Engine z tą samą siecią i użyj pełnej nazwy `.ts.net`. Nie wyłączaj sprawdzania certyfikatów i zachowaj prywatność zwykłego portu aplikacji Marinara. |
| Certyfikat się zmienił | Poproś o nowy kod. Przed wpisaniem hasła porównaj **Odcisk hosta** z hostem. |
| Oczekiwanie na zatwierdzenie | Poproś hosta, żeby otworzył **Gracze** i wybrał **Zatwierdź**. Historia rozmowy jest widoczna dopiero po zatwierdzeniu. |
| Rozłączono | Pozostaw własną aplikację Marinara uruchomioną podczas ponownego łączenia. Po restarcie dołącz ponownie. Żeby użyć tej samej nazwy persony, poproś hosta o usunięcie twojego starego miejsca. |
| Gra czeka | Sprawdź **Gracze**. Jeśli ktoś jest offline, host może wybrać **Odnotuj pas**, **Usuń gracza** lub **Wstrzymaj sesję**. |
| Mistrz gry jest niedostępny | Sprawdź połączenie AI hosta i limit generowania. Jeśli konfiguracja się nie powiodła, ponownie wybierz **Rozpocznij grę**. Jeśli widzisz **Ponów rundę**, użyj tej opcji, żeby zachować akcje wszystkich graczy. |
| Runda przerwana | Sprawdź zapisaną narrację i stan gry. Jeśli mistrz gry odpowiedział, ale nie udało się zapisać zmian postaci, **Try the round again** dokończy zapis. **Resume session** (wznów sesję) zapisze oczekujące zmiany i przejdzie dalej. |
| Niedostępne polecenie lub brak multimediów | Poproś gospodarza o pozwolenie na [udostępnianie sceny](settings/multiplayer.md#share-a-scene). Sprawdź [Co działa we wspólnym pokoju](settings/multiplayer.md#what-works-in-a-shared-room). Nie instaluj plików ani rozszerzeń od innych graczy. |

Jeśli arkusz zmienił się podczas edycji, skopiuj zmiany, które chcesz zachować. Wybierz **Odrzuć zmiany**, żeby wczytać najnowszy arkusz, a potem wprowadź swoje zmiany ponownie. Jeśli nie ma opcji **Postać**, sprawdź, czy obaj gracze zaktualizowali aplikację Marinara i czy host rozpoczął grę.

Zgłaszając błąd połączenia, podaj tryb, platformę, widoczny błąd i informację, czy zatwierdzenie zadziałało. Nie publikuj zaproszeń, haseł pokoju, tokenów sesji, prywatnych historii ani kluczy API.

<a id="get-more-help"></a>

## Uzyskiwanie dalszej pomocy

<a id="report-a-problem-in-the-app"></a>

### Zgłaszanie problemu w aplikacji

Ten formularz nie wymaga konta w serwisie GitHub ani Discord, ale nikt nie może odpowiedzieć na zgłoszenie.

1. Otwórz **Ustawienia** i kliknij **Zgłoś problem** na dole. Na stronie głównej ta opcja jest też w zakładkach, obok **FAQ**.
2. Wybierz rodzaj problemu i opisz, co się stało. Nie podawaj haseł, kluczy ani danych osobowych.
3. Kliknij **Sprawdź przed wysłaniem**. Zobaczysz całą zawartość zgłoszenia. Żeby coś zmienić, kliknij **Wróć**.
4. Kliknij **Wyślij**.

Jeśli to nie zadziałało, formularz podaje przyczynę i zachowuje wpisany tekst. Kliknij **Spróbuj ponownie**.

Zgłoszenie trafia do zespołu Marinara w serwisie Discord i jest usuwane po 90 dniach. Jak w przypadku każdej otwieranej strony internetowej, żądanie ujawnia też twój adres internetowy oraz adres, pod którym otwierasz aplikację Marinara.

### Pytanie do społeczności

W serwisach GitHub i Discord inni mogą ci odpowiedzieć. Najpierw przygotuj pytanie:

1. Otwórz **Ustawienia → Zaawansowane → Rozwiązywanie problemów** i włącz **Debug mode**. Zapisuje on prompt i odpowiedź w konsoli serwera.
2. Zanotuj system operacyjny, wersję Node.js i pełną treść błędu z konsoli.
3. Zanim cokolwiek udostępnisz, usuń klucze API, tokeny dostępu, sekrety administratora i prywatną treść czatów.

Potem wybierz, gdzie zapytać:

- Przejrzyj [otwarte zgłoszenia](https://github.com/Pasta-Devs/Marinara-Engine/issues).
- Dołącz do serwera [Discord](https://discord.com/invite/KdAkTg94ME).
- Zgłoś błąd w tym samym systemie zgłoszeń w serwisie GitHub, dołączając powyższe informacje.

## Powiązane przewodniki

- [Najczęściej zadawane pytania](FAQ.md)
- [Konfiguracja serwera](CONFIGURATION.md)
- [Dostęp zdalny](REMOTE_ACCESS.md)
- [Aktualizacja aplikacji Marinara Engine](UPGRADING.md)
- [Łączenie z dostawcą AI](connections/connecting-to-a-provider.md)
- [Konfiguracja Sidecar](connections/local-model.md)
- [Game Mode: pierwsze kroki](game/getting-started.md)
- [Przegląd ustawień](settings/settings-overview.md)
- [Gra wieloosobowa](settings/multiplayer.md)

<details>
<summary>Maintainers: updating pinned local runtimes</summary>

Archiwa źródeł generowane przez serwis GitHub nie muszą pozostawać identyczne bajt po bajcie, nawet jeśli zawartość commita się nie zmienia. Nigdy nie "naprawiaj" niezgodności zgłoszonej przez użytkownika, przyjmując bajty z jego komputera ani osłabiając weryfikację. Dane wejściowe środowiska uruchomieniowego przypinaj ponownie wyłącznie w zmianie kodu aplikacji Marinara Engine, która przeszła recenzję:

1. Wybierz niezmienną rewizję lub plik wydania z repozytorium źródłowego i przejrzyj zmiany po stronie źródła.
2. Pobierz artefakt do katalogu tymczasowego, zapisz jego dokładny rozmiar w bajtach i niezależnie oblicz skrót SHA-256.
3. Wpisz rewizję, adres URL, rozmiar i skrót do pliku `runtime-integrity-manifest.ts`. W przypadku MLX wygeneruj ponownie plik `packages/server/src/assets/mlx-runtime-requirements.lock` z pliku `.in`, używając przypiętej wersji uv na Apple Silicon i Python 3.12, przejrzyj każdą zmianę zależności i zaktualizuj `requirementsLockSha256`.
4. Uruchom `pnpm regression:runtime-integrity`, `pnpm check` oraz prawdziwą, czystą instalację środowiska uruchomieniowego na platformie, której dotyczy zmiana.
5. Wydaj sprawdzoną aktualizację aplikacji Marinara Engine, zanim poprosisz użytkowników o ponowną próbę. Nie udostępniaj ręcznego obejścia sumy kontrolnej.

</details>
