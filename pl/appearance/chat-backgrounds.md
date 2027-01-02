# Biblioteka teł

Biblioteka teł zawiera wszystkie obrazy, które mogą pojawić się za czatem: wgrane przez ciebie, namalowane przez agenta Illustrator oraz grafiki dołączone do aplikacji Marinara Engine. Ten przewodnik opisuje wybór obrazu dla czatu, import, tagowanie, foldery, domyślne tło trybu Roleplay i ustawienie **Rozmycie tła**.

Tła zmieniające się wraz z historią (agent Background, przypięte miejsca i obrazy podążające za postacią) opisuje przewodnik [Tła podążające za historią](../roleplay/backgrounds.md). Obrazy malowane przez agenta Illustrator, w tym wersje z deszczem i śniegiem, opisuje przewodnik [Tła tworzone przez agenta Illustrator](../media/scene-backgrounds.md).

Tło czatu widać we wszystkich trybach czatu. W czatach w trybie Conversation gradient z sekcji **Tło Conversation** zostaje nad obrazem, a **Przezroczystość obrazu tła w trybie Conversation** ustawia, jak mocno widać obraz. Zobacz [Ustawienia wyglądu](appearance-settings.md).

## Gdzie znaleźć bibliotekę

W czacie Roleplay albo Game otwórz **Ustawienia czatu → Tło**. Selektor ustawia tło tego czatu, także na telefonie.

Możesz też otworzyć **Ustawienia → Wygląd** i znaleźć sekcję **Tła**. Zaczyna się od **Tło otwartego czatu**, a kończy tym selektorem. Pomiędzy nimi są **Rozmycie tła**, **Nakładki motywu**, **Przezroczystość obrazu tła w trybie Conversation**, **Tło czatu za panelami bocznymi** i **Tła na liście czatów**.

Selektor pokazuje podgląd tła otwartego czatu albo napis **Domyślne tło**, gdy żadnego nie wybrano. Pod nim masz na jedno dotknięcie do trzech ostatnio używanych teł **Ostatnie**. Przycisk **Przeglądaj bibliotekę** otwiera okno **Biblioteka teł**. Pokazuje też liczbę posiadanych teł. Na telefonie nie ma osobnego przycisku: dotknij obrazu z napisem **Przeglądaj bibliotekę** i liczbą, żeby otworzyć bibliotekę.

## Wybór tła dla czatu

Zanim zaczniesz: otwórz czat, który chcesz zmienić. Wybrany obraz dotyczy tylko tego czatu.

1. Otwórz **Ustawienia czatu → Tło** albo kliknij **Przeglądaj bibliotekę** w **Ustawienia → Wygląd → Tła**.
2. Kliknij obraz. Pojawia się znacznik wyboru, obraz staje się tłem tego czatu, a okno się zamyka.
3. Żeby wrócić do ustawienia domyślnego, kliknij wybrany obraz ponownie albo kliknij X (**Wyczyść zaznaczenie**) na podglądzie.

Żeby użyć własnego obrazu, najpierw go zaimportuj (zobacz [Import tła](#import-a-background)).

## Biblioteka teł

Biblioteka łączy obrazy wgrane przez ciebie lub namalowane przez agenta Illustrator z grafikami dołączonymi do aplikacji Marinara Engine. Każdy obraz ma etykietę.

| Etykieta | Znaczenie |
| --- | --- |
| **Moje przesłane** | Obraz wgrany przez ciebie lub namalowany przez agenta Illustrator. Można zmienić jego nazwę, otagować go i usunąć. |
| **Wbudowane** | Jeden z obrazów, które Marinara dodaje do biblioteki przy pierwszym uruchomieniu (Black, ancient_library, city_night i pozostałe). Można zmieniać jego nazwę, tagować go i usuwać tak jak własne obrazy. |
| **Zasób gry** | Grafika z pakietów zasobów gry. Jest tylko do odczytu: nie da się zmienić jej nazwy, otagować jej ani usunąć. |

Opcje **Filtruj według źródła**, czyli **Wszystkie źródła**, **Moje przesłane**, **Wbudowane obrazy** i **Zasoby gry**, pokazują, ile obrazów zawiera każda grupa.

W selektorze czatu stuknięcie lub kliknięcie obrazu ustawia go dla tego czatu; nie ma do tego osobnego przycisku.

<a id="import-a-background"></a>

### Import tła

1. W oknie **Biblioteka teł** znajdź **Importuj tła** obok pola wyszukiwania.
2. Dotknij go albo kliknij i wskaż pliki graficzne. Możesz wybrać kilka naraz. Na komputerze możesz też upuścić na nie pliki.
3. Zaczekaj. W trakcie pracy widać napis **Importing…**.

Nowe obrazy pojawiają się w siatce z etykietą **My upload**.

Każdy plik musi być w formacie JPG, PNG, GIF, WebP lub AVIF i mieć do 20 MB. Marinara sprawdza zawartość pliku, a nie jego nazwę. Plik, który nie jest obrazem, zostanie odrzucony nawet po zmianie nazwy na `.png`.

### Wyszukiwanie i filtrowanie

- Pole **Search backgrounds** (wyszukiwanie teł) filtruje po nazwie, tagu lub źródle. Linia z licznikiem pokazuje, ile obrazów pasuje, na przykład "3 of 20 backgrounds". Kliknij X w polu, żeby je wyczyścić.
- **Sort backgrounds** (sortowanie teł) oferuje **Manual order** (kolejność ręczna), **A-Z**, **Z-A**, **Newest** i **Oldest**. Przy opcji **Manual order** przeciągnij obrazy, żeby zmienić kolejność, albo naciśnij <kbd>Alt</kbd>+<kbd>Up</kbd> lub <kbd>Alt</kbd>+<kbd>Down</kbd> na zaznaczonym obrazie.
- Kafelki folderów **All folders** (wszystkie foldery), **Favorites** (ulubione) i **Unfiled** (poza folderami) oraz po jednym kafelku na każdy folder filtrują według folderów.
- W tagach **Wszystkie** czyści filtry tagów. Rozwiń **Tagi** i wybierz jeden tag lub kilka. Przy domyślnym ustawieniu **Wszystkie (AND)** obraz musi mieć każdy wybrany tag. Przy **Dowolny (OR)** wystarczy jeden.

- **Wersje** (przycisk z warstwami) pojawia się, gdy w bibliotece są wersje obrazu dla pogody lub pory dnia. Gdy jest wyłączony, te wersje leżą pod swoim zwykłym obrazem. Gdy jest włączony, każda jest osobnym obrazem w siatce, z własnym menu **⋯**. Zobacz [Tła tworzone przez agenta Illustrator](../media/scene-backgrounds.md).

Kliknij gwiazdkę na obrazie, żeby dodać go do ulubionych. Nie zmienia to tła domyślnego.

<a id="find-pictures-by-what-they-show"></a>

### Wyszukiwanie obrazów według ich zawartości

Gdy model dla zadania **Embeddingi** odczytuje obrazy, tak jak wbudowany Nemotron-3.5-Embed-1B (zobacz [Wbudowany model embeddingów](../connections/providers-reference.md#built-in-embedding-model)), **Biblioteka → Zasoby → Tła** wyszukuje obrazy według tego, co przedstawiają, a nie tylko nazwy i tagów.

- Wpisz kilka słów, na przykład `rainy rooftop`. Po obrazach z pasującą nazwą lub tagami wiersz **Pictures that look like "rainy rooftop"** (obrazy przypominające "dach w deszczu") wymienia obrazy, które to przedstawiają, nawet jeśli nazywają się `IMG_2041.png`. Filtry źródła, folderu, tagu i ulubionych nadal działają.
- Aby znaleźć kopie i podobne obrazy, otwórz menu **⋯** obrazu i wybierz **Find similar** (znajdź podobne). Najpierw pojawia się ten obraz, a potem najbardziej podobne. Obraz, który najprawdopodobniej jest tym samym obrazem, ma oznaczenie **Same picture?** (ten sam obraz?). Kliknij **Tła** u góry, żeby wrócić.

Marinara odczytuje każdy obraz raz, w tle, począwszy od otwarcia strony. Na procesorze zajmuje to około 10-15 sekund na obraz, więc pierwszy odczyt dużej biblioteki trochę trwa. Jeśli model embeddingów nie odczytuje obrazów, te elementy się nie pojawiają.

Wiersz **Find by picture** (wyszukiwanie według obrazu) pod paskiem narzędzi pokazuje liczbę odczytanych obrazów i pozwala wybrać, kiedy je odczytywać:

- **Read new pictures automatically** (automatyczny odczyt nowych obrazów) (domyślnie) odczytuje każdy nieodczytany obraz, gdy coś ich potrzebuje. **Read pictures only when I ask** (odczyt obrazów tylko na żądanie) nie odczytuje niczego samoczynnie.
- **Read all now** (odczytaj teraz wszystkie) odczytuje każdy nieodczytany obraz. Aby odczytać tylko część, otwórz menu **⋯** folderu i wybierz **Read pictures in this folder** (odczytaj obrazy w tym folderze) albo menu **⋯** obrazu i wybierz **Read this picture now** (odczytaj teraz ten obraz).
- **Wstrzymaj** zatrzymuje odczyt po bieżącym obrazie: do zakończenia jego odczytu wiersz pokazuje "wstrzymanie po odczytaniu tego obrazu", a potem "wstrzymano". **Wznów** kontynuuje odczyt pozostałych obrazów. Odczyt folderu lub obrazu z jego menu **⋯** również wznawia pracę.

Podczas odczytywania obrazów górny pasek pokazuje **Working** (praca w toku). Kliknij, żeby zobaczyć, co działa i z jakim modelem. Ta sama lista pokazuje inne zadania, które aplikacja Engine wykonuje samoczynnie; zobacz [Poruszanie się po aplikacji](../home/welcome.md#finding-your-way-around). Znika, gdy nic nie pracuje.

### Porządkowanie teł w folderach

Foldery porządkują bibliotekę, ale nie przenoszą ani nie ukrywają plików graficznych.

1. Kliknij **Nowy folder**, wpisz nazwę i kliknij **Dodaj**.
2. Dotknij przycisku **Move to folder** (przeniesienie do folderu) na obrazie i wybierz folder. Możesz też przeciągnąć obraz na kafelek folderu. Na telefonie lub tablecie naciśnij i przytrzymaj obraz, a potem go przeciągnij.
3. Żeby wyjąć obraz z folderu, przeciągnij go na **Unfiled**.
4. Wybierz kafelek folderu, żeby zobaczyć przyciski z ołówkiem (**Rename folder**, zmiana nazwy folderu) i koszem (**Delete folder**, usunięcie folderu).

Usunięcie folderu przenosi jego obrazy z powrotem do **Unfiled** i ich nie usuwa. Foldery zapisują się na serwerze i trafiają do kopii zapasowych. Agent **Background** nadal widzi każde tło, także te w folderach.

### Zmiana nazwy tła

Nazwę można zmienić tylko obrazom z etykietą **My upload**.

1. Kliknij ołówek (**Rename background**, zmiana nazwy tła) na obrazie.
2. Wpisz nową nazwę. Rozszerzenia pliku nie trzeba podawać.
3. Kliknij **Save**.

<a id="tag-a-background"></a>

### Tagowanie tła

Otagować można tylko obrazy z etykietą **My upload**.

1. Kliknij ikonę tagu (**Edit tags**, edycja tagów) na obrazie.
2. Wpisz tag w polu **Add tag…**. Marinara podpowiada wcześniej używane tagi.
3. Naciśnij <kbd>Enter</kbd> albo kliknij **Add**.

Żeby usunąć tag, kliknij go podczas edycji tagów.

Tagi zapisuje się małymi literami. Mogą zawierać litery, cyfry, spacje, łączniki i podkreślenia, do 40 znaków każdy.

Oznaczaj obrazy tagami nazywającymi przedstawione miejsca, na przykład `guest bedroom` lub `harbor tavern`. Agent **Background** odczytuje tagi przy wyborze tła, a Illustrator ponownie używa obrazu, którego tag złożony z co najmniej dwóch słów nazywa miejsce z historii, zamiast malować nowy (tagi jednowyrazowe się tu nie liczą). Zobacz [Ponowne używanie posiadanych obrazów](../media/scene-backgrounds.md#reusing-pictures-you-already-have).

### Pobieranie tła

Kliknij ikonę pobierania (**Download background**, Pobierz tło) na dowolnym obrazie, także wbudowanym. W **Biblioteka → Zasoby** służy do tego **Eksportuj** w menu **⋯** obrazu. Na urządzeniu iPhone lub iPad otwiera się arkusz udostępniania. Jeśli się nie otworzy, stuknij **Save file** (Zapisz plik) w wyświetlonym komunikacie.

### Usuwanie tła

Usunąć można tylko obrazy z etykietą **My upload**.

1. Kliknij ikonę kosza (**Delete background**, usunięcie tła) na obrazie.
2. Potwierdź.

Jeśli był to obraz bieżącego tła czatu albo domyślne tło trybu Roleplay, Marinara wraca do tła wbudowanego.

## Ustawianie domyślnego tła trybu Roleplay

Domyślne tło trybu Roleplay to obraz, od którego zaczyna każdy nowy czat w trybie Roleplay.

1. Znajdź obraz w oknie **Biblioteka teł**.
2. Kliknij jego ikonę pinezki (**Set as default for new Roleplay chats**, ustawienie jako domyślne dla nowych czatów w trybie Roleplay).

Na miniaturze pojawia się etykieta **Default** (domyślne). Żeby to cofnąć, kliknij pinezkę na tym obrazie ponownie albo kliknij **Reset Roleplay default** (przywrócenie domyślnego tła trybu Roleplay) nad siatką. Ten przycisk pojawia się tylko wtedy, gdy tło domyślne różni się od wbudowanego.

## Background Blur

**Rozmycie tła** rozmywa tło za czatem, dzięki czemu tekst czyta się łatwiej. Działa na tła we wszystkich trybach czatu.

1. Znajdź suwak **Rozmycie tła** w sekcji **Backgrounds**.
2. Przesuń go w zakresie od 0 do 24. Im wyższa wartość, tym mocniejsze rozmycie.

Przy 0 wartość wyświetla się jako **Off**, a tła pozostają ostre. Domyślnie jest to 0.

## Gdzie zapisują się wybrane tła

| Ustawienie | Gdzie się zapisuje |
| --- | --- |
| Tło czatu | Razem z tym czatem na serwerze. Widzisz go na każdym urządzeniu, na którym otworzysz czat. |
| Foldery i przypisania do nich | Na serwerze, razem z biblioteką. |
| Domyślne tło trybu Roleplay i **Rozmycie tła** | Osobno na każdym urządzeniu. Nie synchronizują się między przeglądarkami ani urządzeniami. |

Pełny model synchronizacji opisują [Ustawienia wyglądu](appearance-settings.md).

## Powiązane przewodniki

- [Tła podążające za historią](../roleplay/backgrounds.md): agent Background, przypięte miejsca i tła z galerii.
- [Tła tworzone przez agenta Illustrator](../media/scene-backgrounds.md): malowane tła i wersje pogodowe. One też trafiają do tej biblioteki.
- [Ustawienia wyglądu](appearance-settings.md): cała zakładka Appearance.
