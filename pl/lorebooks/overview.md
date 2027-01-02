# Lorebooki – przegląd

Lorebook to zbiór faktów o świecie, które AI czyta, gdy w czacie padną ich słowa kluczowe. Zapisz w nim miejsca, frakcje, historie postaci i zasady, żeby nie powtarzać ich w każdej wiadomości.

Każdy lorebook zawiera wpisy. Wpis składa się z wyzwalających słów kluczowych i bloku tekstu. Kiedy słowo kluczowe pojawi się w niedawnych wiadomościach, Marinara dodaje tekst wpisu do promptu, czyli tekstu wysyłanego do modelu przy jednej odpowiedzi. W innych narzędziach lorebooki nazywają się też World Info.

Na przykład wpis ze słowem kluczowym `Eldoria` i poniższym tekstem sprawia, że AI zna to miasto za każdym razem, gdy ktoś o nim wspomni.

```text
Eldoria is a rainy port city ruled by a council of nine merchants.
```

Dopasowanie po słowach kluczowych działa z każdym modelem i nie wymaga konfiguracji. Żeby dopasowywać wpisy po znaczeniu, a nie po dokładnych słowach, zobacz [Wyszukiwanie semantyczne w lorebookach](semantic-search.md).

## Tworzenie lorebooka i dodawanie wpisu

1. Otwórz **Biblioteka**, a potem **Księgi wiedzy**. Na komputerze Biblioteka jest paskiem bocznym po prawej; na telefonie lub tablecie w pionie jest pełną stroną otwieraną przyciskiem **Biblioteka** w prawym górnym rogu.
2. Kliknij **Nowy lorebook** u góry. Nowy, niezapisany lorebook otwiera się jako strona.
3. Wpisz nazwę w polu **Name** (nazwa). To pole jest wymagane.
4. Jeśli chcesz, dodaj opis w polu **Description** (opis).
5. Wybierz kategorię w polu **Category** (kategoria). Domyślnie jest to **Other**. Jeśli zamierzasz podpiąć ten lorebook do postaci, wybierz **Character**, bo lista wyboru w postaci pokazuje tylko tę kategorię.
6. Kliknij **Zapisz** u góry. Wcześniej nic nie jest zapisywane. Lorebook zostaje zapisany i otwiera się jako strona z listą wpisów po lewej. Nie ma zakładek: **Ustawienia lorebooka** u góry zawierają ustawienia całego lorebooka.
8. Kliknij **Nowy wpis** nad listą wpisów. Nowy wpis o nazwie **Nowy wpis** otwiera się w edytorze wpisu. Na komputerze zajmuje prawą stronę; na telefonie lub tablecie w pionie otwiera się na całą stronę.
9. Wpisz nazwę w polu **Nazwa**, na przykład `Eldoria`.
10. W polu **Klucze główne** wpisz `Eldoria` i naciśnij <kbd>Enter</kbd>.
11. W polu **Treść** napisz tekst dla AI.
12. Kliknij **Zapisz** u góry. Do tego czasu u góry widać **Niezapisane zmiany**, a po zapisie **Zapisano**.

Od teraz wpis dołącza do promptu za każdym razem, gdy jego słowo kluczowe pasuje. Słowa kluczowe, pozycję i czas działania opisuje przewodnik [Wpisy lorebooka: słowa kluczowe, pozycja i czas działania](entries.md).

Jeśli to nie zadziałało: sprawdź, czy lorebook jest aktywny w czacie (zobacz niżej), czy jego przełącznik **Włączone** jest włączony i czy słowo kluczowe pada w kilku ostatnich wiadomościach. Marinara przeszukuje tylko tyle wiadomości, ile wskazuje ustawienie **Głębokość skanowania**.

## Włączanie lorebooka w czacie

AI dostaje wpisy lorebooka tylko wtedy, gdy lorebook jest aktywny w otwartym czacie. Są trzy sposoby.

| Sposób | Gdzie go ustawić | Aktywny w |
| --- | --- | --- |
| Globalnie | Przełącznik **Aktywny w każdym czacie (globalny)** w **Ustawienia lorebooka**, włączony | Każdym czacie |
| Przez powiązanie | **Powiązane postacie** i **Powiązane persony** w **Ustawienia lorebooka** albo edytor postaci lub persony | Czatach z tą postacią lub personą |
| Dodany do jednego czatu | **Ustawienia czatu → Lorebooki** albo przycisk czatu w wierszu panelu **Lorebooki** | Tylko tym czacie |

Lorebook nie może być jednocześnie globalny i powiązany. Przy wyłączonym przełączniku (**Wyłączone: tylko tam, gdzie jest powiązany poniżej**) tekst obok przełącznika mówi, gdzie lorebook jest aktywny, na przykład **Jeszcze nigdzie nieaktywny**. Włączenie przełącznika kasuje przy zapisie powiązania z postaciami i personami.

Żeby nadać innemu lorebookowi te same powiązania, kliknij **Kopiuj powiązania** w zakładce **Przegląd**, otwórz drugi lorebook, kliknij **Wklej powiązania** i zapisz. Wklejanie dodaje powiązania do tych, które lorebook już ma.

Aktywny lorebook nadal musi mieć włączony przełącznik **Enabled**. Powiązania opisuje przewodnik [Podpinanie lorebooków do postaci i person](linking-to-characters.md).

## Ustawienia lorebooka

Otwórz lorebook i kliknij **Ustawienia lorebooka** u góry, żeby ustawić zachowanie całego lorebooka. Po zmianie kliknij **Zapisz**.

| Ustawienie | Do czego służy | Domyślnie |
| --- | --- | --- |
| **Głębokość skanowania** | Ile ostatnich wiadomości Marinara sprawdza pod kątem słów kluczowych. 0 przeszukuje cały czat. | 2 |
| **Budżet tokenów** | Największa liczba tokenów, jaką ten lorebook może dodać do jednej odpowiedzi. 0 oznacza brak limitu. | 2048 |
| **Limit wpisów** | Największa liczba wpisów, jaką ten lorebook może dodać do jednej odpowiedzi. Zakres od 1 do 1000. | 100 |
| **Maksymalna głębokość** | Dodatkowe przebiegi rekurencji. Widoczne tylko przy włączonym przełączniku **Recursive**. Zakres od 1 do 10. | 3 |

Tokeny to małe kawałki tekstu, które liczą modele; w języku angielskim token to mniej więcej trzy czwarte słowa. Działanie każdego limitu i znaczenie rekurencji opisuje przewodnik [Limity tokenów i rekurencja w lorebookach](token-budgets.md).

Sekcja **Ustawienia lorebooka** ma też takie przełączniki. **Włączone** i **Aktywny w każdym czacie (globalny)** zajmują pełną szerokość wierszy pod **Tagi**, z przełącznikiem po prawej, tak jak w ustawieniach.

- **Włączone** (**Wpisy mogą się aktywować**) włącza i wyłącza cały lorebook. Domyślnie jest włączony.
- **Aktywny w każdym czacie (globalny)** sprawia, że lorebook jest aktywny w każdym czacie.
- **Recursive** pozwala, żeby tekst aktywowanego wpisu wyzwalał kolejne wpisy. Domyślnie jest wyłączony.
- **Vectors** pozwala dopasowywać wpisy także po znaczeniu. Nowy lorebook zaczyna od wartości opcji **Wektory włączone dla nowych lorebooków** w **Ustawienia → Zaawansowane → Funkcje** (domyślnie wyłączonej) albo od wyboru dokonanego w oknie **Utwórz lorebook**. Słowa kluczowe działają w obu przypadkach.

Panel **Semantic search (embeddings)** pod przełącznikami opisuje przewodnik [Wyszukiwanie semantyczne w lorebookach](semantic-search.md).

## Dodawanie obrazu do lorebooka

Obraz jest widoczny na stronie **Lorebooki** (w tabeli i na kafelkach galerii) oraz na listach wyboru lorebooków.

1. Otwórz lorebook i kliknij **Ustawienia lorebooka**. Pole **Obraz** znajduje się obok **Nazwa** i **Kategoria** (w wąskim oknie pod nimi).
2. Kliknij **Prześlij** (lub **Zastąp**) i wybierz plik albo kliknij **Wygeneruj z AI**, żeby utworzyć okładkę przy użyciu połączenia do generowania obrazów. Przycisk **Wygeneruj z AI** pojawia się po skonfigurowaniu takiego połączenia.
3. Kliknij **Dostosuj kadrowanie** (albo mały obraz). Przeciągnij kwadrat na obrazie, żeby wybrać widoczną część, i przeciągnij jego rogi, żeby zmienić rozmiar.
4. Kliknij **Zapisz**.

Nowy obraz początkowo nie jest przycięty. Żeby usunąć obraz, otwórz **Dostosuj kadr** i kliknij **Usuń**.

W klasycznym układzie obraz znajduje się w sekcji **Obraz** u góry zakładki **Przegląd** lorebooka, z tymi samymi przyciskami.

## Strona lorebooków

Otwórz **Biblioteka → Księgi wiedzy**. U góry są przyciski **Przeglądaj online** (lorebooki do pobrania z serwisu Chub, zobacz [Importowanie i eksportowanie lorebooków](import-export.md#download-a-lorebook-from-chub)), **Importuj** (zobacz [Import i eksport lorebooków](import-export.md)) i **Nowy lorebook**. Poniżej:

- **Wszystkie rodzaje** zawęża listę do lorebooków typu **Globalny**, **Świat**, **Postać**, **NPC** lub **Księga zaklęć**.
- **Lista** i **Galeria** przełączają widok między tabelą a kafelkami z obrazami.
- Menu sortowania oferuje opcje **Ostatnio edytowane**, **Od A do Z**, **Od Z do A** i **Moja kolejność**.

Kliknij lorebook, żeby go otworzyć.

W bardzo szerokim oknie (około 2560 pikseli lub więcej) panel boczny obok listy pokazuje lorebook, nad którym znajduje się wskaźnik myszy (albo ten, do którego przejdziesz klawiaturą): wpisy w tabeli ze słowami kluczowymi, tokenami i informacją o tym, kiedy każdy się aktywuje, oraz tekst klikniętego wpisu. Kliknięcie lorebooka albo naciśnięcie <kbd>Enter</kbd> otwiera go, jak na każdym innym ekranie. Jego edytor jest wtedy wyśrodkowany i ma taką samą szerokość jak pozostałe strony biblioteki. Panel ma przyciski **Otwórz edytor**, **Otwórz obok** (widok podzielony) i **Ukryj panel**. Zobacz [panel boczny](../characters/library-organization.md#very-wide-windows-the-side-panel).

### Organizowanie lorebooków

- **⋯** na końcu wiersza (albo kliknięcie wiersza prawym przyciskiem myszy) udostępnia opcje **Tagi**, **Duplikuj**, **Przenieś do folderu**, **Eksportuj**, **Zaznacz** i **Usuń**. Na ekranie dotykowym naciśnij i przytrzymaj wiersz. **Duplikuj** kopiuje lorebook ze wszystkimi wpisami i otwiera kopię. **Tagi** dodaje do lorebooka jeden z tagów strony albo go zdejmuje, a **Nowy tag…** tworzy nowy.
- Przeciągnij wiersz nad inny lub pod niego, żeby ustawić własną kolejność. Menu sortowania przełączy się na **Moja kolejność**.
- **Nowy folder** (ikona folderu obok tytułu) dodaje folder biblioteki. Przeciągnij na niego lorebook albo użyj opcji **Przenieś do folderu**. Te foldery są niezależne od folderów wpisów wewnątrz lorebooka. Kliknij folder, żeby go zwinąć, a z jego menu **⋯** zmień nazwę lub usuń go. Usunięcie folderu zachowuje jego lorebooki.
- **Usuń** przenosi lorebook do sekcji **Ostatnio usunięte**, z przyciskiem **Cofnij** w komunikacie potwierdzającym. Przywróć go tam w ciągu 30 dni, a wróci z wpisami i powiązaniami z postaciami oraz czatami. Zobacz [Ostatnio usunięte](../chats/managing-chats.md#recently-deleted).
- **Zaznacz** (ikona zaznaczenia obok tytułu) dodaje pole wyboru do każdego wiersza. Wybierz lorebooki, a potem użyj paska na dole: **Przenieś do folderu**, **Włączone lub wyłączone**, **Eksportuj** (jeden plik `marinara-lorebooks.zip`) lub **Usuń**.

## W klasycznym układzie: panel lorebooków

Klasyczny panel pokazuje te same foldery i kolejność w formie listy. U góry panelu przycisk **Pobierz** otwiera przeglądarkę kart z lorebookami do pobrania, a **Otwórz bibliotekę** otwiera bibliotekę lorebooków, czyli całostronicowy widok twoich lorebooków z obrazami, opisami i liczbą wpisów. Kliknij tam lorebook, żeby zobaczyć go w powiększeniu; **Edytuj lorebook** otwiera edytor, a **Aktywny** włącza lub wyłącza lorebook we wszystkich czatach.

Poniżej są dwa przyciski.

- **Dodaj** otwiera okno **Utwórz lorebook**.
- **Importuj** otwiera pasek **Importuj lorebook** u góry strony, z opcjami importu i przyciskiem **Przeglądaj…**. Zobacz [Importowanie i eksportowanie lorebooków](import-export.md).

Pod przyciskami:

- Pole **Search lorebooks** filtruje po nazwie, opisie, nazwach powiązanych postaci i person oraz po tagach. Działa tu też `tag:name`.
- **Tagi** obok pola wyszukiwania pokazują tylko lorebooki ze wszystkimi wybranymi tagami albo **Bez tagów**. Zobacz [Tagi](../characters/library-organization.md#tags).
- Lista **Sort order** oferuje **Manual order** (kolejność ręczna), **A-Z**, **Z-A**, **Newest**, **Oldest**, **Najwięcej tokenów** i **Najmniej tokenów**. Sortowanie według rozmiaru korzysta z szacowanej wielkości wszystkich wpisów lorebooka, także wyłączonych, którą widać też w każdym wierszu. Przy opcji **Manual order** przeciągnij lorebooki na miejsce albo użyj <kbd>Alt</kbd>+<kbd>Up</kbd> i <kbd>Alt</kbd>+<kbd>Down</kbd>.
- **Więcej działań** (trzy kropki) zawiera opcję **Zaznacz lorebooki**, która włącza wybór wielu elementów, aby użyć **Włącz**, **Wyłącz**, **Przenieś**, **Eksportuj** lub **Usuń** dla kilku lorebooków naraz.
- **Nowy folder** tworzy folder biblioteki. Przeciągnij na niego lorebook. Na telefonie przytrzymaj lorebook, a potem go przeciągnij. Te foldery są niezależne od folderów wpisów wewnątrz lorebooka. Foldery mogą zawierać foldery: zobacz [Foldery wewnątrz folderów](../characters/library-organization.md#folders-inside-folders).

Każdy wiersz ma przycisk dodający lorebook do otwartego czatu oraz przyciski **Kopiuj** (kopiowanie, tworzy kopię lorebooka) i **Usuń** (usunięcie). Pojawiają się po najechaniu kursorem na wiersz, a na urządzeniach mobilnych widać je zawsze. Wyłączony lorebook ma plakietkę **WYŁ.**. Kliknij obrazek, żeby go wgrać albo podmienić.

### Kategorie

Kategoria to etykieta porządkująca bibliotekę. Nie zmienia tego, kiedy lorebook się aktywuje. Zakładki to **Wszystkie**, **Aktywny** (lorebooki związane z otwartym czatem), **Świat**, **Postać**, **NPC**, **Księga zaklęć** i **Inne**. Kategorię lorebooka zmienisz w **Ustawienia lorebooka**, gdzie **Inne** nazywa się **Bez kategorii**.

## Zapisywanie zestawu lorebooków

Zestaw lorebooków to nazwana grupa lorebooków, których używasz razem, na przykład lorebooków jednego świata. Wybierasz od razu całą grupę zamiast każdego lorebooka osobno. Zestaw wskazuje twoje lorebooki i ich nie kopiuje.

1. Na stronie **Księgi wiedzy** kliknij **Zestawy** (obok **Książki**), a potem **Nowy zestaw**. W klasycznym panelu **Księgi wiedzy** kliknij **Nowy zestaw**; nowy zestaw otworzy się pod **Zestawy lorebooków**.
2. Wpisz nazwę w **Nazwa zestawu**.
3. Kliknij **Choose lorebooks** (wybór lorebooków) i zaznacz lorebooki należące do zestawu. Każda zmiana zapisuje się automatycznie.

Aby edytować zestaw, kliknij go pod **Zestawy lorebooków**. **Usuń zestaw** usuwa zestaw, pozostawiając lorebooki w bibliotece. Usunięty lorebook znika ze wszystkich zestawów.

Wybierz zestaw w **Użyj zapisanego zestawu** nad **Wybierz lorebooki**. Po utworzeniu zestawu pole pojawia się tutaj:

- **Więcej opcji → Księgi wiedzy** na stronie konfiguracji nowego roleplayu.
- Stałe lorebooki źródłowe agenta, np. Knowledge Router. Zobacz [Źródła wiedzy: agenci wyszukiwania i routingu](../agents/knowledge-sources.md#choose-the-sources).

Zestaw zastępuje wybrane lorebooki. Potem możesz je dodawać i usuwać dla czatu lub agenta bez zmiany zapisanego zestawu.

## Powiązane przewodniki

- [Wpisy lorebooka: słowa kluczowe, pozycja i czas działania](entries.md)
- [Limity tokenów i rekurencja w lorebookach](token-budgets.md)
- [Wyszukiwanie semantyczne w lorebookach](semantic-search.md)
- [Podpinanie lorebooków do postaci i person](linking-to-characters.md)
- [Importowanie i eksportowanie lorebooków](import-export.md)
- [Źródła wiedzy: agenci Knowledge Retrieval i Knowledge Router](../agents/knowledge-sources.md)
