# Porządkowanie połączeń

Ten przewodnik opisuje, jak utrzymać porządek wśród połączeń i modeli na stronie **Połączenia** (**Biblioteka → Połączenia**): oznaczanie gwiazdką, sortowanie, edycję, usuwanie, funkcję Shuffle, foldery i eksport. Jak dodać konto, opisuje [Łączenie z dostawcą AI](connecting-to-a-provider.md).

## Lista połączeń

Pod sekcją **Model Main** strona pokazuje po jednej karcie na połączenie. Karta wymienia modele oznaczone gwiazdką, a u dołu ma opcje **Przeglądaj wszystkie modele (…)** i **Klucz, adres, saldo ›**. Sekcja **Na tym urządzeniu** zawiera [Sidecar](local-model.md), model wbudowany, oraz pozostałe składniki, które Marinara uruchamia na swoim komputerze. Wiersz modelu pokazuje jego nazwę i plakietki, takie jak zadanie, które model wykonuje (**Main**, **Agenci**, **Obrazy**), **dostrojony** przy modelu z własnymi ustawieniami, jego cenę albo **Plan** przy modelach wliczonych w subskrypcję. Połączenie lokalne albo na własnym serwerze może też pokazywać pozycję **Domyślny** z opisem "Dowolny model załadowany na serwerze", bez gwiazdki. Zobacz [Używanie dowolnego modelu załadowanego na serwerze](local-self-hosted.md#use-whatever-model-the-server-has-loaded).

Nad kartami pojawiają się kolejne narzędzia, gdy lista się rozrasta:

- Pole **Szukaj połączeń i modeli** filtruje listę w trakcie pisania. Pojawia się, gdy masz około ośmiu modeli lub trzech połączeń.
- **Wszystkie rodzaje** ogranicza listę do połączeń typu **Czat**, **Obrazy**, **Wideo** albo **Głos**. Pojawia się, gdy masz więcej niż jeden rodzaj połączenia.
- **Według połączenia** / **Według folderu** pojawia się po utworzeniu folderu (zobacz [Foldery](#folders)).

Niektóre połączenia sięgają do modeli kilku twórców, na przykład NanoGPT albo serwer proxy. Ich modele są zgrupowane pod nagłówkami takimi jak **via NanoGPT**.

### Działania na połączeniu

Kliknij **⋯** w wierszu połączenia:

| Akcja | Do czego służy |
| --- | --- |
| **Edytuj połączenie** | Otwiera jego ustawienia: **Nazwa**, **Adres**, **Klucz API**, **Używaj tego połączenia** (wyłącz połączenie bez usuwania), **Zużycie i saldo** oraz **Więcej opcji** z polami **Żądania na minutę** i **Równoległe żądania**. Klucz i adres są sprawdzane podczas wpisywania. Połączenia, których nie da się tak sprawdzić, na przykład usługi wymagające logowania i usługi mediów, mają zamiast tego przycisk **Testuj połączenie**. **Usuń połączenie** znajduje się w menu **⋯** edytora. |
| **Zastąp klucz** | Pozwala wkleić nowy klucz. Jeśli stary klucz jest też na innych połączeniach, Marinara pyta, czy zaktualizować również je. |
| **Dodaj model** | Otwiera listę modeli połączenia. |

Żeby usunąć połączenie, otwórz **Edytuj połączenie**, kliknij **⋯** u góry i wybierz **Usuń połączenie**. W klasycznym układzie **Usuń połączenie** znajduje się na dole okna. Marinara prosi o potwierdzenie i w sekcji **Używane przez** wymienia, co korzysta z jego modeli: czaty, agentów, modele i zadania. Kliknij **Usuń wraz z modelami (N)**, żeby usunąć połączenie i jego modele. Te czaty i zadania będą wtedy potrzebować innego modelu. Jeśli jakiegoś modelu nie da się usunąć, edytor wymienia go pod komunikatem **To połączenie nadal ma modele. Najpierw usuń:**. Otwórz każdy z tych modeli i usuń go.

### Ikony dostawców

Każde połączenie pokazuje ikonę swojej usługi. Ikony są dostarczane razem z aplikacją Marinara Engine i nigdy nie są wczytywane z internetu. Połączenie z własnym adresem pokazuje ikonę znanego serwera lub pośrednika, gdy jego adres albo nazwa zawiera nazwę takiego serwera, na przykład Ollama, LM Studio, KoboldCpp, Bifrost albo LiteLLM. W przeciwnym razie pokazuje pierwszą literę swojej nazwy. W klasycznym układzie możesz wybrać własną ikonę: kliknij obrazek konta, a potem wybierz logo usługi, prześlij własny obraz albo użyj liter.

## Modele oznaczone gwiazdką

Gwiazdka oznacza modele, które chcesz szybko znajdować. Modele oznaczone gwiazdką są wymienione w grupie **Starred** (oznaczone gwiazdką) blisko góry każdego selektora modeli: w oknach **Model for** (model dla) na stronie **Zadania**, w oknie **Model for this chat** (model dla tego czatu) oraz w polach modelu w **Ustawienia czatu** i w edytorze agenta.

Aby oznaczyć model gwiazdką, kliknij jego gwiazdkę w wierszu modelu albo na liście **Dodaj model** połączenia. Przydzielenie modelowi zadania też go zapisuje.

Aby usunąć gwiazdkę, kliknij ją ponownie. Marinara usuwa model i przez kilka sekund pokazuje **Cofnij**. Model zostaje, bez gwiazdki, gdy używa go czat, ma zadanie na stronie **Zadania**, ma własne ustawienia albo jest ostatnim modelem swojego połączenia. Komunikat podaje powód.

## Edycja i usuwanie modelu

Kliknij wiersz modelu, żeby otworzyć okno **Edytuj model** ze wszystkimi jego ustawieniami. **Export model** (eksport modelu) zapisuje go do pliku (zobacz [Eksport i import](#export-and-import)). Aby przydzielić modelowi zadanie, kliknij to zadanie na stronie **Zadania** (**Zadania ›** pod **Model Main**) i wybierz tam model.

Na komputerze możesz przeciągnąć wiersz modelu na czat, żeby użyć tego modelu w czacie.

### Działania na modelu

Kliknij **⋯** na końcu wiersza modelu albo kliknij wiersz prawym przyciskiem myszy:

| Akcja | Do czego służy |
| --- | --- |
| **Otwórz** | Otwiera ustawienia modelu. |
| **Duplikuj** | Tworzy pełną kopię z tymi samymi ustawieniami. Pozostajesz na liście; komunikat potwierdzenia ma przycisk **Otwórz**. |
| **Przenieś do folderu** | Umieszcza model w folderze (zobacz [Foldery](#folders)). Jeśli model jest w folderze, jego nazwa pojawia się dalej w nawiasie. |
| **Przenieś do połączenia…** | Przenosi model do innego połączenia. Model używa wtedy klucza tamtego połączenia. Razem z nim przechodzą jego nazwa, obrazek, zadania i czaty, a opcje usługi wracają do ustawień domyślnych. |
| **Ustaw jako domyślny dla…** | Przydziela modelowi zadanie, tak samo jak wybranie go na stronie **Zadania**. Znacznik zaznaczenia pokazuje zadania, które model już ma. |
| **Przenieś do połączenia…** | Przenosi model do innego konta. Model używa wtedy klucza tamtego konta. Razem z nim przechodzą jego nazwa, obrazek, zadania i czaty, a opcje usługi wracają do ustawień domyślnych. |
| **Przenieś do folderu** | Umieszcza model w folderze (zobacz [Foldery](#folders)). |
| **Duplikuj** | Tworzy pełną kopię z tymi samymi ustawieniami i ją otwiera. |
| **Dodaj do Shuffle** / **Usuń z Shuffle** | Zobacz [Funkcja Shuffle](#shuffle). Model należący do puli ma w swoim wierszu tag **Shuffle**. |
| **Eksportuj** | Zapisuje model do pliku. |
| **Remove** (usunięcie) | Usuwa model po potwierdzeniu. Okno potwierdzenia wymienia, co z niego korzysta. |

<a id="folders"></a>

## Foldery

Foldery grupują twoje modele, na przykład **RP** i **Work**. Model należy do jednego folderu.

1. Kliknij **⋯** na modelu i wybierz **Przenieś do folderu**.
2. Wybierz folder albo kliknij **New folder…** (nowy folder), wpisz nazwę i kliknij **Create** (utwórz).
3. Aby zobaczyć foldery, zmień **Według połączenia** na **Według folderu** w menu obok menu sortowania.

W widoku **Według folderu** każdy folder wymienia swoje modele z nazwami ich połączeń, a modele bez folderu są w grupie **Poza folderami**. Kliknij **⋯** na folderze albo kliknij go prawym przyciskiem myszy, żeby zmienić jego nazwę lub go usunąć. To samo menu zawiera opcje **Nowy podfolder** i **Przenieś folder**: foldery mogą zawierać inne foldery, zobacz [Foldery wewnątrz folderów](../characters/library-organization.md#folders-inside-folders). Folder umieszczony w innym folderze jest w nim wyświetlany. Usunięcie folderu zachowuje jego modele: wraz z podfolderami trafiają do folderu nadrzędnego albo do grupy **Poza folderami**. Klasyczny panel pokazuje te same foldery i pozwala też nadać folderowi ikonę i kolor.

<a id="shuffle"></a>

## Funkcja Shuffle

Funkcja Shuffle pozwala czatowi wybierać inny model przy każdej odpowiedzi. Przydaje się, gdy żądania mają się rozkładać na kilka usług albo modeli.

1. Kliknij **⋯** na każdym modelu, który ma trafić do puli, i wybierz **Add to Shuffle**.
2. W czacie otwórz okno **Model for this chat** z pola wiadomości albo **Ustawienia czatu → Connection → Model** (ustawienia czatu, połączenie, model) i wybierz **Shuffle** (losowanie).

Każda odpowiedź losuje wtedy model z twojej puli Shuffle.

<a id="pick-some-models-more-often"></a>

### Częstsze wybieranie niektórych modeli

Każdy model w puli ma taką samą szansę, dopóki nie nadasz modelom wag. Użyj wag, gdy jeden model ma pisać większość odpowiedzi, a pozostałe mają je urozmaicać.

1. Otwórz **Ustawienia → Zaawansowane → Limity czasu i ponawianie** i włącz **Shuffle z wagami**. Możesz też wyszukać `weighted` w ustawieniach.
2. W czacie otwórz **Model dla tego czatu** i wybierz **Shuffle**.
3. Wpisz wagę w polu obok każdego modelu w puli, a potem naciśnij <kbd>Enter</kbd> albo kliknij poza polem.

Szansa modelu to jego waga podzielona przez sumę wszystkich wag. Przy wagach 1, 4 i 2 trzy modele piszą średnio odpowiednio 1, 4 i 2 z każdych 7 odpowiedzi. Procent obok każdego pola pokazuje ten udział. Model czekający na sprawdzenie lub taki, którego połączenie jest wyłączone albo wymaga klucza, pokazuje **Pominięto** zamiast procentu, ponieważ Shuffle go nie wybiera. Wskaż **Pominięto** kursorem, żeby zobaczyć powód.

Nowy model zaczyna z wagą 1. Waga może być dowolną liczbą od 0,001 do 1000. Liczba spoza tego zakresu zmienia się na najbliższą dozwoloną, więc 0 staje się 0,001. Udział poniżej 0,1% jest pokazywany jako `<0.1%`. Aby usunąć model z puli, odznacz go. Po wyłączeniu **Shuffle z wagami** wagi zostają zachowane, ale nie są używane, a każdy model znów ma taką samą szansę.

Jeśli model wylosowany dla odpowiedzi zawiedzie, a **Main** ma model **If it fails** (jeśli zawiedzie), odpowiedź pisze ten model. Powiadomienie podaje model, który zawiódł, i krótki powód, na przykład "key rejected", "rate limited" albo "not found", wraz z kodem błędu, jeśli usługa go przesłała. Odpowiedź zachowuje małą etykietę **Fallback** (połączenie zapasowe). Dotknij jej albo wskaż ją kursorem, żeby znów zobaczyć tę samą informację.

Wybór w oknie **Model for this chat** zmienia tylko ten czat. Aby zmienić model dla nowych czatów, kliknij **Model Main** u góry strony Połączenia.

## W klasycznym układzie

Klasyczny panel Połączenia ma kilka dodatkowych narzędzi. Przełącz się na niego opcją **Nowy układ (podgląd przebudowy interfejsu)** w **Ustawienia → Wygląd → Motyw** i wróć w ten sam sposób. Oba układy używają tych samych połączeń.

- Menu **⋯** modelu zawiera też **Zmień obraz**.
- Menu **⋯** połączenia zawiera też **Testuj**, **Wybierz modele** (przeniesienie lub usunięcie kilku naraz), **Duplikuj** oraz **Wyłącz** / **Włącz**.
- Menu **Więcej działań** (trzy kropki) u góry panelu zawiera **Zwiń wszystkie połączenia**, **Rozwiń wszystkie połączenia**, **Pokaż tylko wyłączone lub wymagające klucza** i **Pokazuj plakietki kosztów**.

<a id="export-and-import"></a>

## Eksport i import

Połączenia da się wyeksportować do pliku jako kopię zapasową albo po to, żeby przenieść je do innej instalacji, a później zaimportować.

> **Ostrzeżenie:** Eksport nigdy nie zawiera kluczy API. Po imporcie otwórz każde połączenie i wpisz jego klucz jeszcze raz. Nigdy nikomu nie udostępniaj klucza.

- **Eksport jednego modelu:** otwórz go przez **Edit model** i kliknij **Export model** (eksport modelu).
- **Eksport wszystkiego:** kliknij **Eksportuj wszystkie połączenia** (ikonę przesyłania obok **Importuj**) u góry strony Połączenia. Marinara przypomina, że plik nie zawiera kluczy. Kliknij **Eksportuj**.
- **Import:** kliknij **Importuj** u góry strony Połączenia. Upuść na okno jeden plik lub kilka plików (`.json`, `.jsonl` albo `.zip`) albo kliknij, żeby je wskazać. Obejmuje to także wyeksportowany plik `marinara-connections.zip`. Każde zaimportowane połączenie ma pusty klucz, dopóki go nie uzupełnisz.

Jeden model pobiera się jako plik `.connection.json`. Kilka modeli pobiera się razem jako `marinara-connections.zip`. Gwiazdki trafiają do eksportu. Eksport nie zawiera katalogu modeli usługi, więc katalog wczytuje się ponownie przy pierwszym otwarciu modeli połączenia.

## Powiązane przewodniki

- [Łączenie z dostawcą AI](connecting-to-a-provider.md)
- [Panel **Chat Settings** – przegląd](../chats/chat-settings.md)
