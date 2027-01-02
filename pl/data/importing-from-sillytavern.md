# Importowanie z SillyTavern

Przenieś dane z aplikacji SillyTavern do aplikacji Marinara Engine. Możesz zaimportować jeden plik naraz albo przeskanować cały folder SillyTavern i zaimportować wszystko od razu.

Przechodzisz z Character.AI albo JanitorAI? Zobacz [Przejście z Character.AI lub JanitorAI](coming-from-character-ai.md).

## Co można przenieść

| Dane z SillyTavern | W aplikacji Marinara Engine |
| --- | --- |
| Postacie | Postacie |
| Czaty i czaty grupowe | Czaty |
| Presety | Presety (sekcje promptu i ustawienia samplerów presetu) |
| World Info | Lorebooki (notatki, które AI czyta, gdy w czacie padną określone słowa) |
| Tła | Tła czatu |
| Persony | Persony (profil, który występuje w twoim imieniu) |
| Skrypty regex | Skrypty regex (reguły znajdź-i-zamień dla tekstu): przypisane do poszczególnych kart i presetów oraz globalne z pliku `settings.json` (import folderu) |
| Powiązania lorebooków | Lorebook World Info karty, lorebook persony, dodatkowe lorebooki postaci i lorebooki włączone dla wszystkich czatów (import folderu) |
| Zmienne czatu, rozumowanie | Zmienne czatu i rozumowanie każdej odpowiedzi |

## Szybki import pojedynczych plików

1. Otwórz **Ustawienia → Dane → Import z SillyTavern**.
2. Kliknij przycisk dla swojego typu pliku.
3. Wybierz plik. **Importuj postać (JSON/PNG)**, **Importuj preset (JSON)** i **Importuj lorebook (JSON)** otwierają to samo okno co **Importuj** w Bibliotece, z tymi samymi opcjami i takim samym raportem o tym, co przeniesiono, a czego nie.

| Przycisk | Plik |
| --- | --- |
| **Importuj postać (JSON/PNG)** | Karta postaci w pliku `.json` lub `.png`. |
| **Importuj czat (JSONL)** | Dziennik czatu w pliku `.jsonl` (jeden rekord JSON w każdym wierszu, czyli format, w którym SillyTavern zapisuje czaty). |
| **Importuj preset (JSON)** | Preset w pliku `.json`. |
| **Importuj lorebook (JSON)** | Plik World Info w formacie `.json`. |

Nad przyciskami opcje **Oznacz jako zaimportowane** i **Tag źródła** (obie domyślnie włączone) dodają tagi **Zaimportowane** i **ST** do importowanych elementów. Odznacz jedną z nich, żeby nie dodawać danego tagu. Okno, które się otwiera, zaczyna z tym samym wyborem. Importowane elementy zachowują swoje nazwy i opisy. Skrypt regex to reguła znajdź-i-zamień dla tekstu. Zobacz [Importowanie i eksportowanie kart postaci](../characters/import-export.md).

Jeśli karta postaci zawiera w środku lorebook, pasek Importuj postać pyta, co z nim zrobić: **Importuj lorebook** zachowuje go jako lorebook do ponownego użycia, **Importuj jako ukryty** zachowuje powiązanie z postacią, ale ukrywa go na liście lorebooków, a **Bez importu** importuje tylko postać.

Po zaimportowaniu karty jej wiersz podaje, co z nią przeniesiono: skrypty regex, notatkę postaci (zachowaną jako **Prompt na głębokości**), wpisy lorebooka przeniesione w najbliższe miejsce i lorebook World Info. Karta wskazuje nazwę swojego lorebooka World Info i zostaje z nim powiązana, gdy lorebook o tej nazwie jest tutaj dostępny. W przeciwnym razie wiersz podaje jego nazwę. Zaimportuj go przez **Importuj lorebook (JSON)**, a zostanie wtedy powiązany z kartą.

Pojedynczy plik World Info nie ma własnej głębokości skanowania ani ustawienia rekurencji, bo SillyTavern przechowuje je w ustawieniach globalnych. Otrzymuje głębokość skanowania 2 z wyłączonym skanowaniem rekurencyjnym, chyba że jego wpisy używają przełączników rekurencji (wtedy rekurencja jest włączona), a import podaje, które ustawienie wybrano. Zmień je w ustawieniach lorebooka.

Przycisk **Importuj czat (JSONL)** tworzy czat w trybie Roleplay, chyba że plik zapisuje inny tryb, i od razu go otwiera. Raport podaje, co przeniesiono: notatkę autora, personę, zmienne czatu i wiadomości, które pozostają ukryte przed AI. Pozostaje widoczny, dopóki nie klikniesz **Zamknij**. Jeśli żadna persona nie ma imienia użytkownika czatu, raport oferuje **Utwórz personę "name"**, co tworzy tę personę i przypisuje ją do czatu.

### Import skryptów regex z pliku JSON

SillyTavern eksportuje skrypty regex jako pliki `.json`. Otwórz Biblioteka → **Skrypty regex** i kliknij **Importuj** na górze. Skrypty przypisane do karty przenoszą się z kartą, a globalne z `settings.json` podczas importu folderu.

### Import czatu do wybranego trybu

Żeby wybrać tryb, zaimportuj plik czatu z listy **Czaty**: kliknij kartę wybranego trybu, a potem przycisk **Importuj** (strzałka pobierania) obok **Nowy**. Czat z SillyTavern otworzy się w trybie tej karty. Zobacz [Import czatu jako nowego czatu](../chats/export-import.md#import-a-chat-as-a-new-chat).

<a id="import-a-sillytavern-folder"></a>

## Import folderu SillyTavern

Zanim zaczniesz: gdy aplikacja telefoniczna uruchamia aplikację Marinara na samym telefonie, import folderów jest niedostępny, więc importuj pojedyncze pliki. Kreator czyta pliki na komputerze serwera. Jeśli SillyTavern jest na innym komputerze, najpierw skopiuj jego folder (ten, w którym zainstalowano SillyTavern) na komputer, na którym działa aplikacja Marinara Engine. Na tym komputerze kreator nie wymaga dodatkowej konfiguracji. Aby użyć go z innego urządzenia, ustaw sekret administratora i wpisz go w **Ustawienia → Zaawansowane → Bezpieczeństwo**. Zobacz [Kopia zapasowa i przywracanie danych aplikacji Marinara](backup-and-restore.md) oraz sekcję "Privileged APIs (ADMIN_SECRET)" w [Dokumentacji konfiguracji serwera](../CONFIGURATION.md).

1. Otwórz **Ustawienia → Dane → Import z SillyTavern**.
2. Kliknij **Importuj z folderu SillyTavern**.
3. Wskaż folder SillyTavern. Wybierz folder główny, zwykle ten, który zawiera folder `data/` lub `public/`. Masz do wyboru jeden z tych sposobów:
   - Kliknij **Browse** (przeglądaj) i wskaż folder.
   - Jeśli nie ma okna wyboru folderu (zdalny serwer), otwiera się wbudowana przeglądarka folderów. Pokazuje tylko foldery w folderze domowym użytkownika, który uruchamia serwer. Kliknij **Wybierz ten folder**.
   - Wpisz ścieżkę w polu **Folder**, na przykład `/home/you/SillyTavern`. Wpisana ścieżka działa, jeśli znajduje się wewnątrz folderu domowego użytkownika, który uruchamia serwer. Jeśli na serwerze ustawiono `IMPORT_ALLOWED_ROOTS`, musi zamiast tego znajdować się wewnątrz jednego z wymienionych tam folderów.
4. Kliknij **Skanuj folder**. Aplikacja pokazuje, ile elementów znalazła w każdej kategorii.
5. W oknie **Wybierz dokładnie, co zaimportować** zaznacz elementy, które chcesz zaimportować. Przy każdej kategorii są przyciski **Wszystkie** i **Brak** oraz strzałka, która pokazuje lub ukrywa pojedyncze elementy.
6. Kliknij **Importuj zaznaczone**. Pasek postępu pokazuje bieżący element i liczbę dla każdej kategorii.
7. Gdy wszystko zostało zaimportowane, okno się zamyka, a komunikat **Import zakończony!** pokazuje liczbę elementów w każdej kategorii. Jeśli coś się nie udało, zostało pominięte albo wymaga sprawdzenia, okno pozostaje otwarte: przeczytaj wyniki i kliknij **Gotowe**. Każdy wiersz podaje, ile elementów zaimportowano, a ile pominięto, bo już je masz. Pod licznikami lista **Nie przeniesiono** wymienia dane folderu, które nie mają tutaj odpowiadającej im funkcji, a krótka lista podaje, ile czatów zachowało notatkę autora, personę i zmienne czatu, które nazwy użytkowników z aplikacji SillyTavern nie miały tutaj persony, jak presety rozmieszczają World Info, które ustawienia presetów pominięto i które lorebooki powiązano lub ustawiono jako globalne. Własny lorebook czatu (chat lore w aplikacji SillyTavern) zostaje włączony w tym czacie, gdy folder zawiera ten lorebook. Import pojedynczego czatu włącza go, gdy lorebook o tej nazwie jest już tutaj; w przeciwnym razie wynik podaje jego nazwę i po zaimportowaniu możesz dodać go w **Ustawienia czatu > Lorebooki**.

Opcja **Pomiń to, co już tu jest** (domyślnie włączona) pomija postacie, czaty, persony, presety i lorebooki, które już masz, niezależnie od tego, czy pochodzą z wcześniejszego importu folderu, czy z importu pojedynczych plików. Preset lub lorebook jest uznawany za już obecny, gdy element o tej samej nazwie ma datę pliku, więc plik zmieniony w aplikacji SillyTavern zostaje zaimportowany ponownie jako nowa kopia. Persona z aplikacji SillyTavern o tej samej nazwie co jedna z twoich nie jest kopiowana: jej czaty zostają powiązane z twoją personą. Czat zaimportowany z pojedynczego pliku w starszej wersji nie jest rozpoznawany i zostanie zaimportowany ponownie.

W sekcji **Klawiatura** opcja **Używaj klawiszy SillyTavern (Enter wysyła w trybie Roleplay, ←/→ przełączają swipe'y, → na najnowszym swipe'ie tworzy nowy)** jest domyślnie wyłączona. Zaznacz ją, a po zakończeniu importu Marinara włączy **Wysyłaj klawiszem Enter** dla trybu Roleplay oraz **Strzałki lewo/prawo przełączają swipe'y**, żeby klawisze działały tak jak w aplikacji SillyTavern. Obie opcje to zwykłe ustawienia. Aby uzyskać te same klawisze bez importowania albo ponownie je wyłączyć, użyj **Używaj skrótów klawiszowych SillyTavern** w **Ustawienia → Czatowanie → Pole wiadomości**: jeden przełącznik steruje obiema opcjami (wyłączenie przywraca obie do wartości domyślnych). Możesz też zmienić każdą z nich osobno w sekcjach **Pole wiadomości** i **Edycja i swipe'y**.

Większość elementów jest na początku zaznaczona. Aplikacja zostawia niezaznaczone standardowe presety SillyTavern, takie jak `deterministic`, `neutral` i presety `universal-*`, a baner o tym informuje. Zostaw je niezaznaczone, chyba że naprawdę potrzebujesz ich kopii.

Jeśli skanowanie znajdzie postacie, pojawiają się trzy dodatkowe opcje:

**Tagi karty** (domyślnie **Wszystkie**):

- **Wszystkie** zachowuje tagi ze źródła.
- **Brak** pomija je.
- **Existing only** zachowuje tylko tagi, które już masz.

**Skrypty regex** (domyślnie **Każda postać**):

- **Każda postać** zachowuje skrypty każdej karty przypisane do tej postaci. Czaty z tą postacią zaczynają z opcją **Skrypty regex z zakresem** ustawioną na **Wyłączne**, więc skrypty zmieniają wiadomości tej postaci, tak jak w aplikacji SillyTavern. Zobacz [Skrypty regex](../extending/regex-scripts.md#the-per-chat-scoped-regex-scripts-setting).
- **Globalny** dodaje je do sekcji **Biblioteka → Skrypty regex**, gdzie działają w każdym czacie. Zobacz [Skrypty regex](../extending/regex-scripts.md#manage-your-scripts).

**Lorebooki** (domyślnie **Wszystkie**), dla lorebooków wewnątrz kart postaci:

- **Wszystkie** importuje lorebook każdej karty do biblioteki lorebooków.
- **Ukryte** importuje go jako ukryty w bibliotece lorebooków. Nadal działa dla swojej postaci.
- **Brak** zachowuje lorebooki tylko wewnątrz kart.

Jeśli to nie zadziałało:

- Komunikat "Could not find SillyTavern data directory." oznacza, że aplikacja nie może odczytać tego folderu. Wybierz główny folder SillyTavern.
- "Marinara can only read folders inside your home folder" oznacza, że folder znajduje się poza folderem domowym użytkownika, który uruchamia serwer. Przenieś do niego folder SillyTavern albo poproś osobę prowadzącą serwer o dopuszczenie jego lokalizacji przez ustawienie `IMPORT_ALLOWED_ROOTS`. Jeśli to ustawienie jest ustawione, nawet folder wybrany w oknie musi znajdować się wewnątrz jednego z wymienionych folderów. Zobacz [Konfiguracja serwera](../CONFIGURATION.md).
- Jeśli do **Przeglądaj** trafi wpisana ścieżka spoza folderu domowego, przeglądarka folderów otworzy się zamiast tego w folderze domowym.
- Jeśli jeden element się nie powiedzie, aplikacja pomija go, pracuje dalej i wypisuje go w ostrzeżeniach na ostatnim kroku, na przykład `Character "Foo": error message`.

## Co dzieje się z twoimi danymi

- Pliki czatów należące do jednej postaci trafiają do jednego czatu jako jego gałęzie. Gałąź to kopia czatu, którą kontynuujesz osobno. Każdy czat otrzymuje nazwę swojego pliku z aplikacji SillyTavern, tak jak przy imporcie pojedynczego pliku. Plik, który nadal nazywa się "New Chat", otrzymuje imię postaci.
- Czaty grupowe importują się jako czaty Roleplay w trybie **Indywidualnie**, więc każda postać odpowiada po kolei, w kolejności wypowiedzi z aplikacji SillyTavern. Pojedynczy plik czatu grupowego wiąże każdą odpowiedź z postacią o tym samym imieniu, która już jest w twojej Bibliotece, więc najpierw zaimportuj postacie; wypowiedzi rozmówcy bez dopasowania pozostają bez przypisanej postaci.
- Wiadomości ukryte przed AI w aplikacji SillyTavern pozostają ukryte.
- Importowane elementy zachowują datę ostatniej zmiany pliku źródłowego, a nie datę importu. Każda wiadomość czatu zachowuje datę, z którą zapisała ją aplikacja SillyTavern.
- **Notatka autora** z czatu importuje się razem z głębokością, częstotliwością i rolą. Jeśli SillyTavern umieszczał ją przed lub po tekście historii, Marinara dodaje ją w czacie na jej głębokości, a import o tym informuje. Notatka wyłączona w aplikacji SillyTavern (częstotliwość 0) pozostaje wyłączona. Eksport JSONL zapisuje notatkę z powrotem z kluczami używanymi przez SillyTavern.
- Plik czatu otrzymuje twój domyślny preset promptu, tak jak nowy czat, a import pojedynczego pliku podaje jego nazwę. Bez domyślnego presetu czat nie ma żadnego, a import o tym informuje. Wybierz inny w **Ustawienia czatu > Preset promptu**. Czat zaimportowany jako gałąź zachowuje preset otwartego czatu.
- **Prompt systemowy** karty zawierający `{{original}}` zastępuje **Główny prompt** presetu w czatach Roleplay z jedną postacią, tak jak w aplikacji SillyTavern: `{{original}}` staje się tekstem głównego promptu, więc jest wysyłany raz, a karta pomija swój prompt systemowy. Główny prompt z włączoną opcją **Zabroń nadpisywania** w aplikacji SillyTavern zostaje zachowany, podobnie jak główny prompt presetu w czatach grupowych. Prompt systemowy karty bez `{{original}}` jest wysyłany wewnątrz karty, tak jak wcześniej.
- Czat zostaje powiązany z personą używaną w aplikacji SillyTavern: personą przypisaną na stałe do czatu, a jeśli takiej nie było, personą o tej samej nazwie co użytkownik czatu. Zaimportuj persony w tym samym przebiegu albo wcześniej utwórz personę o tej nazwie. Gdy nie ma dopasowania, czat nie ma persony, a import podaje nazwę brakującej persony.
- Preset zachowuje dwa miejsca na World Info z aplikacji SillyTavern. **World Info (before)** (World Info przed) i **World Info (after)** (World Info po) stają się osobnymi sekcjami, więc wpisy ustawione za postacią nadal trafiają za nią. Preset, który wyłącza jedną z nich, pomija te wpisy, tak jak SillyTavern. Preset z tylko jednym miejscem na World Info otrzymuje jedną sekcję **World Info**, która wysyła obie grupy. Preset zaimportowany w starszej wersji może mieć jedną sekcję **World Info**. Żeby go rozdzielić, zaimportuj go ponownie albo w jego sekcji **Kolejność promptów** dodaj **Znacznik lorebooka (przed)** i **Znacznik lorebooka (po)** w wybranych miejscach i usuń starą sekcję **World Info**.
- Wpisy World Info umieszczone wokół notatki autora w aplikacji SillyTavern trafiają na głębokość 4 z rolą systemową, tam, gdzie jest notatka autora (wpisy za notatką trafiają tuż za tymi przed nią: ich kolejność zwiększa się o 1, a import o tym informuje). Wpisy umieszczone wokół przykładowych wiadomości trafiają za definicje postaci. Import podaje, ile wpisów przeniesiono.
- Preset przenosi ustawienia samplerów: temperaturę, Top P, Top K, Min P, kary za częstotliwość i obecność, wysiłek rozumowania, początek odpowiedzi asystenta i opcję **Scalaj wiadomości systemowe**. To wartości początkowe dla czatów używających presetu; własne wartości połączenia lub czatu nadal mają pierwszeństwo. Maksymalna długość odpowiedzi i rozmiar kontekstu pozostają w połączeniu, a import podaje wartości z pliku, żeby można było je tam ustawić. Kara za powtórzenia nie jest zapisywana w presetach: import podaje jej wartość, którą możesz ustawić w **Parametry zaawansowane**, w sekcji **Samplery dla własnego serwera**, dla połączenia lub czatu. Top A nie ma tu ustawienia i jest pomijane.
- SillyTavern samodzielnie wypełnia prompty znacznikowe (Chat History, Char Description, World Info i podobne), więc niektóre pliki wymieniają je tylko w kolejności promptów. Nadal otrzymują one swoje sekcje, a import je wymienia. Wpisy kolejności promptów bez promptu w pliku są wymieniane jako pominięte. Preset bez sekcji **Historia czatu** nie wysyła żadnych wiadomości czatu: import o tym ostrzega, podobnie jak **Ustawienia czatu > Preset promptu**, gdy czat go używa.
- Lorebooki zostają powiązane tak jak w aplikacji SillyTavern. Lorebook World Info karty jest powiązany z postacią, podobnie jak dodatkowe lorebooki przypisane postaci w `settings.json`. Lorebook persony jest powiązany z personą. Lorebooki włączone w aplikacji SillyTavern dla wszystkich czatów stają się globalne. Lorebook wskazany z nazwy, którego nie ma w folderze ani tutaj, zostaje wymieniony, żeby można było go zaimportować i powiązać w jego ustawieniach. Gdy własny lorebook karty ma tę samą nazwę co jej lorebook World Info, zostaje powiązana tylko kopia z karty.
- Lorebooki z folderu używają ustawień World Info aplikacji SillyTavern z `settings.json`: głębokości skanowania, skanowania rekurencyjnego, limitu kroków rekurencji (brak limitu staje się 10, tutejszym maksimum) i górnego limitu budżetu tokenów. Główny budżet w aplikacji SillyTavern to część kontekstu, co nie ma tutaj odpowiednika, więc lorebooki zachowują 2048 tokenów, chyba że ustawiono górny limit.
- Zmienne czatu (`{{setvar}}` i `{{getvar}}`) stają się jego zmiennymi czatu, a rozumowanie każdej odpowiedzi staje się jej tokiem myślenia.
- Punkt kontrolny staje się gałęzią czatu, z którego pochodzi, odchodzącą za ostatnią wspólną wiadomością, gdy oba są importowane w tym samym przebiegu.
- Notatka postaci z karty trafia do pola **Prompt na głębokości** (karta Zaawansowane), wysyłanym na tej samej głębokości i z tą samą rolą.
- Postacie, persony, lorebooki, presety i czaty otrzymują tagi **Zaimportowane** i **ST**, chyba że odznaczysz **Oznacz jako zaimportowane** lub **Tag źródła** nad przyciskiem **Importuj zaznaczone**. Ich nazwy i opisy pozostają bez zmian.

## Czego nie da się przenieść

Kreator odczytuje tylko kategorie z pierwszej tabeli. Inne dane aplikacji SillyTavern, takie jak globalne ustawienia aplikacji i profile połączeń, nie są importowane. Lista **Nie przeniesiono** w wyniku importu folderu podaje liczbę znalezionych elementów bez odpowiadającej im tutaj funkcji: zestawów Quick Reply, szablonów instruct, szablonów kontekstu i promptów systemowych.

Nie przenoszą się też:

- Skrypty regex działające tylko na komendach slash, World Info lub rozumowaniu, których tutejsze skrypty regex nie obsługują. Import podaje ich liczbę.
- Pozycja notatki autora. Notatka zawsze trafia do czatu na swojej głębokości.
- STscript, logit bias i CFG, które nie mają tutaj odpowiednika. Zobacz [Przejście z SillyTavern](coming-from-sillytavern.md#not-available-or-different).

Czaty zaimportowane przed wprowadzeniem odczytu dat wiadomości dostały czas importu jako daty wiadomości. Żeby poprawić taki czat, usuń go i ponownie zaimportuj jego plik (przy imporcie folderu odznacz **Pomiń to, co już tu jest**).

## Powiązane przewodniki

- [Importowanie i eksportowanie kart postaci](../characters/import-export.md)
- [Importowanie i eksportowanie lorebooków](../lorebooks/import-export.md)
- [Eksport i import czatów](../chats/export-import.md)
- [Skrypty regex](../extending/regex-scripts.md)
