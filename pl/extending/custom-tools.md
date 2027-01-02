# Własne narzędzia i wywoływanie funkcji

Własne narzędzie (nazywane też funkcją) pozwala AI wykonać drobną akcję w trakcie czatu. Akcja może zwrócić stały fragment tekstu, odpytać adres internetowy albo uruchomić krótki skrypt na serwerze. Użyj go, gdy chcesz, żeby AI coś sprawdziło albo obliczyło, zamiast zgadywać.

Wywoływanie funkcji oznacza, że AI prosi aplikację o wykonanie akcji, a potem wykorzystuje wynik w odpowiedzi. Aplikacja Marinara Engine ma już wbudowane narzędzia, takie jak rzuty kością, wyszukiwanie w lorebookach i aktualizacje stanu gry. Twoje własne narzędzia działają obok nich. Własne narzędzie nie jest przypięte do karty postaci. Włączasz je dla czatu albo przypinasz do agenta (pomocnika, który działa obok czatu).

> **Uwaga:** Narzędzia wymagają połączenia, które je obsługuje. Połączenia subskrypcyjne Claude i Grok ignorują definicje narzędzi, dlatego panel **Ustawienia czatu** pokazuje dla nich informację i wyłącza kontrolki narzędzi. Polecenia tekstowe i znaczniki kości nadal działają.

## Tworzenie narzędzia

Zanim zaczniesz: twoje narzędzia znajdują się na stronie **Własne narzędzia**. Otwórz **Biblioteka → Własne narzędzia**. Lista narzędzi jest po lewej, a edytor wybranego narzędzia po prawej. Możesz też zacząć tworzyć narzędzie z poziomu czatu przez **Ustawienia czatu → Wywoływanie funkcji → Dodaj funkcje → Nowa własna funkcja**. W klasycznym układzie narzędzia znajdują się w sekcji **Funkcje** panelu **Presety** (ikona klucza). Jeśli otwierasz aplikację Marinara z innego urządzenia, najpierw zapisz sekret administratora w **Ustawienia → Zaawansowane → Bezpieczeństwo**. Musi on być zgodny z `ADMIN_SECRET` serwera; zobacz przewodnik [Konfiguracja serwera](../CONFIGURATION.md).

Na pierwszą próbę wybierz **Stały wynik** (stały wynik): nie potrzebuje niczego więcej.

<a id="creating-a-tool"></a>

1. Otwórz **Biblioteka → Własne narzędzia** i kliknij **Nowe narzędzie**. Otwiera się pusty edytor narzędzia.
2. Wpisz nazwę małymi literami w formacie snake_case, np. `check_weather`. Dokładnie tej nazwy AI używa do wywołania narzędzia. Nazwa zaczyna się od małej litery, a dalej zawiera małe litery, cyfry i podkreślenia.
3. Wypełnij pole **Description** (opis). Napisz je jak instrukcję dla AI, bo AI czyta je, żeby zdecydować, kiedy wywołać narzędzie. Przykład: `Get the current weather for a city the user names.`
4. Dodaj parametry, których narzędzie potrzebuje (zobacz [Dodawanie parametrów](#add-parameters)).
5. Wybierz typ z listy rozwijanej **Typ wykonania**: **Stały wynik**, **Webhook** albo **Skrypt**. Opis typu pojawia się pod listą.
6. Wypełnij pole właściwe dla tego typu (zobacz [Wybór typu wykonania](#choose-an-execution-type)).
7. Kliknij **Save** (zapis). Obok przycisku mignie zielony napis **Saved**.

Zasady dotyczące nazw i opisów:

- Nazwa ma od 1 do 100 znaków. Opis ma od 1 do 500 znaków.
- Dwa narzędzia nie mogą mieć tej samej nazwy, a narzędzie nie może używać nazwy wbudowanej, takiej jak `roll_dice`, `update_game_state`, `set_expression`, `trigger_event`, `search_lorebook`, `web_search`, `web_fetch` czy `update_about_me`. Przy kolizji pojawia się komunikat, np. `"your_name" is a reserved built-in tool name.`
- Jeśli wychodzisz z edytora z niezapisanymi zmianami, pasek oferuje **Keep editing** (dalsza edycja), **Discard** (odrzucenie) i **Save & close** (zapisanie i zamknięcie).

## Zarządzanie narzędziami

Na stronie **Własne narzędzia** każde narzędzie na liście pokazuje nazwę, typ i liczbę parametrów oraz przełącznik włącz/wyłącz. Kliknij narzędzie, żeby je edytować.

- **Importuj** nad listą wczytuje narzędzia z pliku `.zip` lub `.json`. Narzędzia Webhook i Script są importowane jako wyłączone, żeby można je było sprawdzić przed włączeniem.
- **Eksportuj wszystko** zapisuje wszystkie narzędzia do `marinara-functions.zip`. Jeśli zawierają adres webhooka, Marinara najpierw cię ostrzega, bo adres może zawierać klucz.
- **⋯** przy narzędziu (lub kliknięcie go prawym przyciskiem myszy) udostępnia **Eksportuj**, **Zaznacz** i **Usuń**.
- **Zaznacz** nad listą pozwala wybrać kilka narzędzi, a potem użyć **Eksportuj** lub **Usuń** na pasku pod listą.

W klasycznym układzie nagłówek **Narzędzia** zawiera **Create tool** (utwórz narzędzie), **Import tools from ZIP or JSON** i **Export tools to ZIP**, a każdy wiersz ma **Edit tool** (edytuj narzędzie) i **Usuń narzędzie**.

<a id="add-parameters"></a>

## Dodawanie parametrów

Parametry to dane wejściowe, które AI przesyła przy wywołaniu narzędzia. Każdy ma nazwę, typ, znacznik wymagalności i opis.

1. W grupie **Parametry** (parametry) kliknij **Dodaj parametr** (dodanie parametru).
2. Wpisz nazwę, np. `city`.
3. Wybierz typ: `string`, `number`, `boolean`, `array` albo `object`.
4. Włącz **Required** (wymagany), jeśli AI zawsze musi przesłać tę wartość.
5. Napisz opis, który mówi AI, co ta wartość oznacza, np. `The city name to look up, such as Tokyo.`
6. Opcjonalnie: dla parametru `string` lub `number` podaj w **Dozwolone wartości** wartości, które AI może wysłać. Wpisz je oddzielone przecinkami, na przykład `celsius, fahrenheit`, i naciśnij Enter. Zostaw pole puste, aby akceptować dowolną wartość.

AI widzi tę listę przy wywoływaniu narzędzia. Jeśli wyśle inną wartość, Marinara odrzuca wywołanie i podaje AI dozwolone wartości, żeby mogło spróbować ponownie. Wielkość liter ma znaczenie: `Celsius` to nie `celsius`. Aby usunąć wartość, kliknij **×** obok niej. Zmiana typu czyści listę.

> **Uwaga:** Modele Gemini nie potrafią odczytać listy liczb. Wpisz liczby także w opisie, żeby AI znało je przed pierwszym wywołaniem.

Kolejne wiersze dodaje przycisk **Dodaj parametr**, a wiersz usuwa jego przycisk z minusem. Wiersz z pustą nazwą znika przy zapisie.

Jeśli AI nigdy nie wywołuje zaimportowanego narzędzia, jego parametry mogą być niepoprawne, a wtedy aplikacja pomija narzędzie bez informowania cię o tym. Usuń parametry i dodaj je ponownie ręcznie.

<a id="choose-an-execution-type"></a>

## Wybór typu wykonania

### Stały wynik

Narzędzie typu **Stały wynik** za każdym razem zwraca ten sam tekst. Nie potrzebuje żadnej zewnętrznej usługi. Jego opis brzmi **Po wywołaniu zwraca stały tekst.**

Jedyne pole to **Stały wynik**, wieloliniowe pole tekstowe. Jeśli zostawisz je puste, narzędzie zwraca `OK`.

Przykład: narzędzie o nazwie `store_hours` bez parametrów, z takim polem **Stały wynik**:

```text
We are open Monday to Friday, 9am to 5pm. We are closed on weekends.
```

Gdy AI wywoła `store_hours`, otrzymuje ten tekst razem z nazwą narzędzia i przesłanymi argumentami i może podać użytkownikowi twoje godziny otwarcia.

### Webhook

Narzędzie typu **Webhook** wysyła wywołanie pod adres internetowy i zwraca AI odpowiedź tej usługi. Webhook to adres, który przyjmuje dane i odsyła dane z powrotem. Jego opis brzmi **Sends a POST request to an external URL.**

Jedyne pole to **Webhook URL** (adres webhooka). Aplikacja wysyła żądanie POST, czyli przesyła dane do usługi internetowej. Treść żądania to JSON, prosty tekstowy format zapisu uporządkowanych danych, o takim kształcie:

```json
{ "tool": "your_tool_name", "arguments": { ... } }
```

Jeśli włączysz **Include hidden chat context** (dołączenie ukrytego kontekstu czatu), treść żądania zawiera też wartość `context`. Usługa odpowiada w formacie JSON albo zwykłym tekstem, a ta odpowiedź wraca do AI.

Adres webhooka często zawiera tajny token, więc po zapisaniu pole **Webhook URL** pokazuje kropki zamiast adresu. Zostaw kropki, żeby zachować zapisany adres, albo zastąp je nowym adresem.

Przykład: narzędzie o nazwie `check_weather` z jednym wymaganym parametrem tekstowym `city` i takim polem **Webhook URL**:

```text
https://api.example.com/weather
```

Gdy AI wywoła je z `city` ustawionym na Tokyo, twoja usługa sprawdza pogodę i odpowiada, a AI wykorzystuje tę odpowiedź w swojej wiadomości.

Limity:

- Odpowiedź ma limit 512 KB.
- Każde wywołanie ma limit czasu. Domyślnie to 60 sekund (`CUSTOM_TOOL_TIMEOUT_MS`).
- Domyślnie dozwolone są tylko adresy `https://`. Adresy prywatne i lokalne, takie jak `localhost` czy adres w sieci domowej, są blokowane, dopóki administrator serwera na nie nie zezwoli. Zobacz przewodnik [Konfiguracja serwera](../CONFIGURATION.md).
- Jeśli wywołanie się nie powiedzie albo przekroczy limit czasu, AI otrzymuje wynik z błędem, a czat toczy się dalej.

Jeśli to nie zadziałało: sprawdź, czy adres zaczyna się od `https://` i czy jest osiągalny. Adres lokalny pozostaje zablokowany, dopóki administrator na niego nie zezwoli. Wolna usługa może przekroczyć limit 60 sekund.

### Script

Narzędzie typu **Script** uruchamia krótki fragment kodu JavaScript na serwerze i zwraca wynik. JavaScript to popularny język programowania. Jego opis brzmi **Runs a JavaScript expression server-side.**

Narzędzia skryptowe są domyślnie wyłączone. Jeśli serwer ich nie włączył, **Skrypt** jest wyszarzony na liście rozwijanej **Typ wykonania**, a bursztynowy baner informuje: **Narzędzia typu Script są wyłączone na tym serwerze.** Żeby je włączyć, administrator serwera dopisuje tę linię do pliku `.env` serwera. Marinara sama wykrywa zmianę, więc restart nie jest potrzebny (zobacz [Przełączniki funkcji](../settings/features.md#server-switches-in-env)); potem odśwież stronę.

```text
CUSTOM_TOOL_SCRIPT_ENABLED=true
```

Gdy Marinara działa w aplikacji mobilnej na samym telefonie, włącz zamiast tego **Run custom script tools** (uruchamianie własnych narzędzi skryptowych) w **Settings → Advanced → Custom script tools** (ustawienia, zaawansowane, własne narzędzia skryptowe). Zmiana działa od razu.

Jedyne pole to **Treść skryptu** (treść skryptu). Skrypt czyta `args` (wartości przesłane przez AI) i musi zwrócić wynik instrukcją `return`. Dostępne są `JSON`, `Math` i `Date`.

Przykład: narzędzie o nazwie `add_numbers` z dwoma wymaganymi parametrami liczbowymi `x` i `y` oraz takim polem **Treść skryptu**:

```js
const result = args.x + args.y;
return { sum: result };
```

Gdy AI wywoła je z `x` równym 2 i `y` równym 3, narzędzie zwraca sumę 5. Jeśli skrypt zgłosi błąd, AI otrzymuje wynik z błędem.

Aby śledzić działanie skryptu, zapisuj informacje w jego konsoli za pomocą `console.log`, `console.info`, `console.debug`, `console.warn` lub `console.error`:

```js
console.log("Adding", args);
```

AI nigdy nie widzi tych danych. Znajdziesz je w dwóch miejscach:

- W logu serwera, z nazwą narzędzia. `console.warn` i `console.error` tworzą ostrzeżenie, które log pokazuje domyślnie. Pozostałe trzy pojawiają się tylko na poziomie `debug`. Zobacz [Poziomy logowania](../CONFIGURATION.md#logging-levels).
- Przy błędzie w sekcji **Ostatnie błędy** narzędzia, jeśli wywołanie się nie powiodło. Zobacz [Sprawdzanie, jak narzędzie działa w czatach](#see-how-a-tool-does-in-your-chats).

Marinara zachowuje pierwsze 20 wpisów z każdego wywołania i do 512 znaków z każdego wpisu, także gdy skrypt zgłosi błąd lub przekroczy limit czasu. `args` i `context` mogą zawierać tekst z czatu, więc sprawdź log przed udostępnieniem.

Skrypt uruchamia prawdziwy kod na twoim serwerze, wewnątrz piaskownicy (odgrodzonego obszaru, który ogranicza możliwości kodu):

- Brak dostępu do sieci i do plików.
- Brak dostępu do zmiennych środowiskowych i sekretów serwera.
- Limit czasu. Domyślnie to 60 sekund.

Piaskownica nie jest pełną izolacją na poziomie systemu operacyjnego. Ktoś, kto może tworzyć narzędzia, nadal może napisać skrypt marnujący procesor albo pamięć. Włączaj narzędzia skryptowe tylko na serwerach, którym ufasz, i zachowaj ostrożność przy skryptach napisanych przez inne osoby.

Jeśli to nie zadziałało: gdy **Skrypt** jest wyszarzony, poproś administratora o ustawienie `CUSTOM_TOOL_SCRIPT_ENABLED=true`, a potem odśwież stronę. Gdy Marinara działa na telefonie, włącz zamiast tego **Run custom script tools**.

### Dołączanie ukrytego kontekstu czatu

Narzędzia typu **Webhook** i **Script** mogą otrzymywać dodatkowe dane czatu, których AI nie widzi jako danych wejściowych narzędzia. Włącz **Include hidden chat context** w edytorze narzędzia (domyślnie wyłączone). Twoje narzędzie otrzymuje wtedy wartość `context`, która może zawierać:

- tryb czatu;
- nazwę aktywnej persony i nazwy postaci;
- zapisane zmienne czatu;
- w trybie Game Mode stan gry.

Dzięki temu narzędzie może dopasować wynik, a AI nie musi przesyłać wszystkich tych danych.

## Włączanie narzędzi w czacie

Samo utworzenie narzędzia nie sprawia, że AI z niego korzysta. Trzeba jeszcze włączyć korzystanie z narzędzi w czacie.

1. Otwórz czat, a potem **Ustawienia czatu**.
2. Otwórz sekcję **Wywoływanie funkcji** (ikona klucza).
3. Włącz **Pozwól modelowi używać narzędzi**. Jego opis brzmi **Allow AI to call functions (dice rolls, game state, etc.)**. W nowym czacie jest domyślnie wyłączony.
4. Sprawdź, czy działa: zadaj AI pytanie, na które odpowiada twoje narzędzie, np. "Jakie są godziny otwarcia sklepu?" w przypadku przykładu `store_hours`. Odpowiedź powinna wykorzystać tekst narzędzia.

Gdy **Pozwól modelowi używać narzędzi** jest włączone, a poniżej nic nie dodano, czat może korzystać ze wszystkich globalnie włączonych narzędzi, które obsługuje: z narzędzi wbudowanych oraz z każdego własnego narzędzia, którego przełącznik w **Biblioteka → Własne narzędzia** jest włączony. Czaty Game wymagają też **Let the GM search lore** (pozwól postaci GM przeszukiwać lorebooki) dla `search_lorebook`.

> **Uwaga:** Kilka wbudowanych narzędzi pozostaje wyłączonych, dopóki ich nie zaznaczysz, nawet przy włączonej opcji **Pozwól modelowi używać narzędzi**. Jednym z nich jest `web_fetch`, bo pozwala AI wybierać adres strony do odczytania. Narzędzia Spotify działają tak samo.

Aby ograniczyć czat do wybranego zestawu:

1. Kliknij **Dodaj funkcje**. Otwiera się okno wyboru z polem wyszukiwania, które dopasowuje tylko nazwy narzędzi.
2. Zaznacz narzędzia, które chcesz. Lista łączy narzędzia wbudowane i własne.
3. Kliknij **Dodaj wybrane**.

Po dodaniu choćby jednego narzędzia w tym czacie działają tylko dodane narzędzia. **Nowa własna funkcja**, przycisk pod **Dodaj funkcje**, otwiera edytor nowego narzędzia.

Czaty Game mogą używać osobnego połączenia do planowania narzędzi. Jego koszt i działanie opisuje sekcja [Opcjonalne planowanie narzędzi i wyszukiwanie w lorebookach](../game/getting-started.md#optional-tool-planning-and-lore-searches).

Jeśli to nie zadziałało: upewnij się, że **Pozwól modelowi używać narzędzi** jest włączone, że narzędzie jest na liście czatu (jeśli dodano konkretne narzędzia) i że przełącznik narzędzia w **Biblioteka → Własne narzędzia** jest włączony. Jaśniejszy opis w polu **Description** i jaśniejsze opisy parametrów pomagają AI zdecydować, kiedy je wywołać.

## Przypinanie narzędzi do agenta

Narzędzie można też dać agentowi zamiast czatowi.

1. Otwórz **Biblioteka → Agenci** i otwórz agenta.
2. Otwórz jego grupę **Narzędzia / wywoływanie funkcji** (narzędzia i wywoływanie funkcji).
3. Włącz narzędzia, z których ten agent może korzystać.

Nadal trzeba włączyć **Pozwól modelowi używać narzędzi** w sekcji **Wywoływanie funkcji** czatu. Przypomina o tym stopka edytora agenta. Agentów ogólnie opisuje przewodnik [Tworzenie własnych agentów](../agents/custom-agents.md).

<a id="see-how-a-tool-does-in-your-chats"></a>

## Sprawdzanie, jak narzędzie działa w czatach

Marinara może liczyć, jak często AI wywołuje każde własne narzędzie i jak często wywołanie się nie udaje. Dzięki temu sprawdzisz, czy AI wysyła błędne wartości, czy zawodzi samo narzędzie.

1. Przejdź do **Ustawienia → Zaawansowane → Lorebooki** i włącz **Statystyki lorebooków i narzędzi**. Domyślnie ta opcja jest wyłączona. Zliczane są tylko wywołania wykonane, gdy jest włączona.
2. Użyj narzędzia w czacie lub przez agenta.
3. Otwórz **Biblioteka → Własne narzędzia** i kliknij narzędzie. Grupa **Użycie** na dole edytora pokazuje **Wywołania**, **Nieudane wywołania** i **Ostatnie wywołanie**.

**Ostatnie błędy** pokazują pięć ostatnich błędów, od najnowszego. Każdy ma czas i argumenty, czyli wartości wysłane przez AI. Długie argumenty są skracane. Jeśli skrypt zapisał coś w konsoli przed błędem, kliknij **Dane wyjściowe konsoli**, aby to przeczytać. Na liście narzędzi każde narzędzie z nieudanymi wywołaniami informuje o nich na czerwono, na przykład **Nieudane wywołania: 2 z 9**.

Błąd zaczynający się od `Invalid arguments` oznacza, że AI wysłało niewłaściwe wartości, więc narzędzie nie zostało uruchomione. Opisz parametry jaśniej albo wyłącz **Wymagane** dla wartości, bez której narzędzie może działać. Potem kliknij **Wyczyść statystyki**, aby zacząć liczenie od nowa.

Usunięcie narzędzia usuwa jego statystyki. Eksport narzędzia ich nie zawiera.

Log serwera otrzymuje też ostrzeżenie o każdym nieudanym wywołaniu, nawet przy wyłączonym przełączniku. Ostrzeżenie podaje nazwę narzędzia, jego typ i błąd, ale nigdy adres webhooka. Argumenty pojawiają się w logu tylko na poziomie `debug`. Zobacz [Poziomy logowania](../CONFIGURATION.md#logging-levels).

## Eksport i import narzędzi

- Żeby wyeksportować jedno narzędzie, otwórz je i wybierz **Eksportuj** w menu **⋯** u góry edytora albo wybierz **Eksportuj** w menu **⋯** narzędzia na liście. Zapisuje się plik `.json`.
- Żeby wyeksportować wszystkie narzędzia, kliknij **Eksportuj wszystko** nad listą.
- Żeby zaimportować, kliknij **Importuj** nad listą i wskaż plik `.json` albo `.zip`. Komunikat podaje, ile narzędzi zaimportowano.

W klasycznym układzie są to **Export tool**, **Export tools to ZIP** i **Import tools from ZIP or JSON**.

Eksport pomija każdy zapisany **Webhook URL**. Po zaimportowaniu narzędzia Webhook wpisz jego adres ponownie.

Zaimportowane narzędzia typu Webhook i Script zapisują się zawsze wyłączone, z wyłączonym **Include hidden chat context**, nawet jeśli plik prosi o którekolwiek z tych ustawień. Marinara pokazuje wtedy typ, adres webhooka i uprawnienia, o które prosił plik. Otwórz każde zaimportowane narzędzie, sprawdź je i włącz tylko wtedy, gdy mu ufasz. Narzędzia statyczne zachowują stan włączenia zapisany w pliku importu.

Import pomija każde narzędzie, którego nazwa koliduje z istniejącym lub wbudowanym narzędziem. Pakiety agentów nie zawierają własnych narzędzi: wyeksportuj je i przejrzyj osobno, a potem przypnij je po zaimportowaniu agenta.

## Powiązane przewodniki

- [Tworzenie własnych agentów](../agents/custom-agents.md)
- [Integracja z Home Assistant](../integrations/home-assistant.md)
- [Konfiguracja serwera](../CONFIGURATION.md)
