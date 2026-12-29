# Edytor presetów i menedżer promptów

Preset to zapisany schemat promptu, czyli tekstu, który Marinara wysyła do modelu przy każdej odpowiedzi. Decyduje o tym, co trafia do promptu i w jakiej kolejności: twoje instrukcje, karta postaci, twoja persona, historia czatu, wpisy z lorebooków i inne elementy. Zbuduj go w **Preset Editor** (edytor presetów), a potem przypisz do czatu.

Presety budują cały prompt z sekcji w czatach **Roleplay**. Czaty **Conversation** i **Game** też używają presetu, ale tylko jednego tekstu promptu: jego promptu Conversation albo Game (pola **Conversation Mode** i **Game Mode** w edytorze), a także ustawień **Parametry**. To ten **Preset**, który wybierasz przy rozpoczynaniu czatu Conversation. Zobacz [Czaty Conversation i Game](#conversation-and-game-chats). Presety nie wymagają klucza API, ale do wysłania promptu nadal potrzebne jest działające połączenie. Zobacz [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md).

## Przypisywanie presetu do czatu

Preset nic nie robi, dopóki nie korzysta z niego czat. W czacie **Roleplay** możesz przypisać preset w jednym z dwóch miejsc. Żeby zrobić własny, zobacz [Tworzenie presetu](#create-a-preset).

Z panelu **Presets** (presety):

1. Otwórz czat.
2. W panelu **Presets** znajdź wiersz presetu. Na komputerze najedź kursorem na wiersz, żeby pokazać jego przyciski.
3. Kliknij przycisk **Assign to chat** (przypisanie do czatu) z ptaszkiem. Ptaszek pokazuje, że preset jest w użyciu. Kliknij przycisk ponownie, żeby cofnąć przypisanie.

Z **Ustawienia czatu**:

1. Otwórz czat, a potem **Ustawienia czatu**.
2. Znajdź **Preset promptu** i wybierz preset z listy rozwijanej.

Jeśli preset ma zmienne, otwiera się okno **Skonfiguruj zmienne presetu**. Zobacz [Zmienne presetu](preset-variables.md). Przełączenie na inny preset kasuje wcześniejsze wybory zmiennych.

<a id="create-a-preset"></a>

## Tworzenie presetu

1. Otwórz **Biblioteka → Presety**. Biblioteka znajduje się po prawej.
2. Kliknij **Nowy preset**. Nowy, niezapisany preset otwiera się jako strona.
3. Wpisz nazwę w polu **Name** (nazwa). To pole jest wymagane. Jeśli chcesz, dodaj opis w polu **Description** (opis).
4. Kliknij **Zapisz** u góry. Wcześniej nic nie jest zapisywane. Preset otwiera się w **Edytor presetu** z domyślną kolejnością promptu.
5. Zbuduj prompt w sekcji **Kolejność promptów** po lewej.
6. Kliknij **Save** (zapisanie) w prawym górnym rogu.

Edytor nie zapisuje sam z siebie. Klikaj **Save** po każdej zmianie. Jeśli wychodzisz z niezapisanymi zmianami, ostrzeżenie oferuje **Keep editing** (dalsza edycja), **Discard** (odrzucenie) i **Save & close** (zapisanie i zamknięcie).

Aby wyeksportować preset, otwórz menu **⋯** u góry i wybierz **Eksportuj**. Jeśli masz niezapisane zmiany, Marinara najpierw prosi o zapisanie. Żeby uzyskać plik, który można zaimportować w aplikacji SillyTavern, wybierz **Eksportuj do aplikacji SillyTavern** w tym samym menu. Zobacz [Eksport do aplikacji SillyTavern](#export-for-sillytavern). Aby usunąć preset, otwórz menu **⋯** u góry i wybierz **Usuń preset**. W klasycznym układzie eksport to ikona strzałki w górę (podpowiedź **Eksportuj preset**), a usuwanie to ikona kosza.

<a id="export-for-sillytavern"></a>

### Eksport do aplikacji SillyTavern

Opcja **Eksportuj do aplikacji SillyTavern** zapisuje preset jako preset dopełniania czatu dla aplikacji SillyTavern. Zaimportuj go w panelu **AI Response Configuration** aplikacji SillyTavern. Plik zachowuje:

- kolejność promptów, rolę każdego promptu, jego stan włączenia i wstawianie na określonej głębokości,
- opakowanie XML lub Markdown, zapisane w tekście promptu. Grupa staje się promptem otwierającym i zamykającym, otaczającymi jej prompty,
- znaczniki Character, Persona, World Info, Chat Examples i Chat History jako własne znaczniki aplikacji SillyTavern,
- zmienne presetu, takie jak `{{POV}}`, wypełnione domyślną opcją presetu,
- temperaturę, Top P, Top K, Min P, kary za powtórzenia i wstępne wypełnienie odpowiedzi asystenta,
- skrypty regex powiązane z presetem.

Znaczniki, na które SillyTavern nie ma miejsca, takie jak podsumowanie czatu, przywoływanie pamięci i dane agentów, są pomijane. Opcja **Eksportuj** (własny plik aplikacji Marinara) zachowuje wszystko.

## Strona Presety

**Biblioteka → Presety** wyświetla presety w tabeli z kolumnami **Opis**, **Sekcje**, **Autor**, **Domyślny** i **Zaktualizowano**. U góry są przyciski **Importuj** (wczytanie pliku `.json`) i **Nowy preset**. **Wszystkie** / **Domyślne** zawęża listę, **Tagi** obok wyszukiwarki pokazuje tylko presety z wybranymi tagami (importowane presety mają tag **Zaimportowane** i tag źródła, na przykład **ST**), **Lista** / **Galeria** przełącza widok, a menu sortowania oferuje **Ostatnio edytowane**, **Od A do Z**, **Od Z do A** i **Moja kolejność**. Kliknij preset, żeby go otworzyć.

Aby uporządkować presety:

- **⋯** na końcu wiersza (albo kliknięcie wiersza prawym przyciskiem myszy) udostępnia **Duplikuj**, **Przenieś do folderu**, **Eksportuj**, **Eksportuj do aplikacji SillyTavern**, **Zaznacz** i **Usuń**. **Duplikuj** tworzy edytowalną kopię i otwiera ją – w ten sposób dostosujesz wbudowany preset. Presetu domyślnego nie można usunąć.
- Przeciągnij wiersz nad inny lub pod niego, żeby ustawić własną kolejność. Menu sortowania przełączy się na **Moja kolejność**.
- **Nowy folder** (ikona folderu obok tytułu) grupuje presety. Przeciągnij preset na folder albo użyj **Przenieś do folderu**.
- **Usuń** przenosi utworzony przez ciebie preset do **Ostatnio usunięte**, z przyciskiem **Cofnij** w komunikacie potwierdzenia. Przywróć go tam w ciągu 30 dni. Usunięcie wbudowanego presetu przywraca zamiast tego jego ustawienia domyślne. Zobacz [Ostatnio usunięte](../chats/managing-chats.md#recently-deleted).
- **Zaznacz** (ikona zaznaczenia obok tytułu) pozwala wybrać kilka presetów, a potem użyć **Przenieś do folderu**, **Eksportuj** (jeden plik `marinara-presets.zip`) albo **Usuń** na pasku u dołu.

Skrypty regex mają własną stronę, [Biblioteka → Skrypty regex](../extending/regex-scripts.md), podobnie jak własne narzędzia: [Biblioteka → Własne narzędzia](../extending/custom-tools.md).

## W układzie klasycznym: panel Presets

Panel ma cztery zakładki: **Prompty**, **Regexy**, **Narzędzia** i **Konfiguracje czatu**. Każda ma u góry ten sam rząd przycisków i pole wyszukiwania. W zakładce **Prompty** użyj **Utwórz preset**, żeby utworzyć preset, **Importuj preset**, żeby wczytać plik `.json`, albo **Zaznacz presety**, żeby wyeksportować lub usunąć kilka naraz; **Zaznacz wszystkie presety** zaznacza każdy preset widoczny w wynikach wyszukiwania. Zakładka **Regexy** zawiera skrypty regex; zobacz [Skrypty regex](../extending/regex-scripts.md#manage-your-scripts). Zakładka **Narzędzia** zawiera własne narzędzia; zobacz [Własne narzędzia](../extending/custom-tools.md). Zakładka **Konfiguracje czatu** zawiera konfiguracje czatu; zobacz [Konfiguracje czatu](../chats/settings-profiles.md#the-chat-setups-tab).

- Pole **Search presets** (wyszukiwanie presetów) filtruje listę.
- Menu sortowania oferuje opcje **Manual order** (kolejność ręczna), **A-Z**, **Z-A**, **Newest**, **Oldest**, **Most tokens** (najwięcej tokenów) i **Fewest tokens** (najmniej tokenów). Rozmiar obejmuje tylko tekst włączonych sekcji, czyli instrukcje, które preset wysyła zawsze. Sekcje znaczników, takie jak postać, lorebook i historia czatu, są wypełniane osobno dla każdego czatu i nie wliczają się do rozmiaru. Szacunek widać w każdym wierszu. Przy **Manual order** przeciągnij wiersz albo naciśnij <kbd>Alt</kbd>+<kbd>Up</kbd> lub <kbd>Alt</kbd>+<kbd>Down</kbd> na zaznaczonym wierszu. Na ekranie dotykowym naciśnij i przytrzymaj wiersz, żeby go podnieść.
- **New folder** (nowy folder) grupuje presety. Przeciągnij preset na folder, a nazwę folderu zmień podwójnym kliknięciem lub podwójnym stuknięciem. Foldery mogą zawierać foldery: zobacz [Foldery wewnątrz folderów](../characters/library-organization.md#folders-inside-folders).

Każdy wiersz pokazuje nazwę, format opakowania, liczbę sekcji i autora. Plakietka **DEFAULT** oznacza preset domyślny. Kliknij wiersz, żeby go otworzyć.

## Strony panelu Preset Editor

Lewa kolumna edytora wyświetla strony presetu pod nagłówkiem **Preset**, a pod nimi **Kolejność promptów**, czyli listę jego sekcji. Kliknij stronę lub sekcję, żeby otworzyć ją po prawej. Na telefonie edytor otwiera listę tych samych stron; **Przegląd** nosi tam nazwę **Szczegóły**. W klasycznym układzie strony są zakładkami u góry, a **Kolejność promptów** to zakładka **Sekcje**.

| Strona | Zawartość |
| --- | --- |
| **Overview** | Nazwa, opis, format opakowania i autor. |
| **Prompty trybów** | Prompty trybów dla czatów Conversation i Game oraz **Ustawienia historii gry**. Zakładka **Prompty** w klasycznym układzie. |
| **Zmienne** | Zmienne presetu. Zobacz [Zmienne presetu](preset-variables.md). |
| **Prompts** | Prompty trybów dla czatów Conversation i Game. |
| **Regex** | Skrypty regex powiązane z tym presetem oraz **Scoped regex default** (domyślny tryb skryptów regex przypisanych do postaci). Zobacz [Skrypty regex](../extending/regex-scripts.md). |
| **Kolejność promptów** | Struktura promptu, zbudowana z bloków i znaczników. Zobacz [Sekcje i znaczniki](#sections-and-markers). |

### Przegląd

- **Name** to tytuł widoczny w panelu **Presets**.
- **Description** to krótkie podsumowanie.
- **Format opakowania** decyduje o tym, jak sekcje są formatowane (zobacz [Formaty opakowania](#wrap-formats)).
- **Author** (autor) to opcjonalna nazwa twórcy, przydatna przy udostępnianiu presetu.
- **Tagi** porządkują presety dla filtra **Tagi** na stronie Presety. Wpisz tag i naciśnij Enter albo kliknij **×** przy tagu, żeby go usunąć.

Dwa kafelki tylko do odczytu pokazują liczniki **Sections** i **Groups**.

### Prompty trybów

- **Conversation Mode** to pole tekstowe na prompt trybu Conversation w tym presecie. Zostaw je puste, żeby używać wbudowanego promptu.
- **Roleplay Mode** nie da się tu edytować. Tryb Roleplay korzysta z promptu złożonego z twoich sekcji w **Sections**.
- **Game Mode** to pole tekstowe na prompt trybu Game w tym presecie. Zostaw je puste, żeby używać wbudowanego promptu.
- **Ustawienia historii gry** przenosi styl historii, przemoc i granice treści do trybu Game Mode. Zobacz [Ustawienia historii gry](#game-story-settings).

<a id="game-story-settings"></a>

#### Ustawienia historii gry

Preset może zawierać styl historii, poziom przemocy i granice treści dla trybu Game Mode, aby nie trzeba było ustawiać ich dla każdej gry. Zobacz [Styl historii, przemoc i granice treści](../game/story-settings.md#story-style-violence-and-content-boundaries).

1. Na stronie **Prompty trybów**, pod **Ustawienia historii gry**, włącz **Przenieś ustawienia historii do gier korzystających z tego presetu**.
2. Wybierz **Styl historii** i poziom **Przemoc**. Opcja **Zgodnie z kategorią** zachowuje domyślną przemoc wynikającą z kategorii każdej gry.
3. Opcjonalnie: wpisz **Granice treści**, po jednej w wierszu.
4. Kliknij **Zapisz**.

Gdy wybierzesz preset dla gry na stronie konfiguracji albo w **Ustawienia czatu → Preset promptu**, gra przejmuje styl historii i przemoc presetu. Granice presetu są dodawane do granic, które gra już ma, więc żadne własne granice gry nie znikają. Późniejsze zmiany presetu nie zmieniają gier, które już go wybrały. Ustawienie jest zachowywane przy duplikowaniu, eksporcie i imporcie presetu.

## Edycja Marinara's Universal Preset

**Marinara's Universal Preset** to wbudowany preset, oznaczony jako **Wbudowany** w panelu **Presety**. Otwórz go i edytuj tak jak każdy inny preset. Twoje zmiany pozostają po aktualizacji aplikacji Marinara Engine.

Aby cofnąć zmiany, przywróć wersję wbudowaną:

1. Otwórz preset. Gdy różni się od wersji wbudowanej, na górnym pasku pojawia się ikona okrągłej strzałki (podpowiedź **Przywróć domyślne**).
2. Kliknij ją, a potem **Przywróć domyślne**, aby potwierdzić. Zapisane i niezapisane zmiany presetu zostają zastąpione.

Usunięcie presetu z panelu **Presety** również przywraca jego wartości domyślne zamiast go usuwać, więc czaty, które go używają, zachowują go.

Gdy aktualizacja przynosi nową wersję presetu, Marinara wprowadza ją tylko wtedy, gdy preset nie ma twoich zmian. Jeśli je ma, twoje zmiany zostają, a **Przywróć domyślne** zastępuje twój preset nową wersją.

Preset dostarcza tekst promptu, ale żadnych parametrów generowania, więc jego strona **Parametry** nie ma ustawień. Jego starsze zapisane ustawienia próbkowania, rozumowania, formatowania i tokenów są ignorowane, a zamiast nich obowiązują ustawienia twojego połączenia, nadpisania czatu i wartości domyślne aplikacji.

<a id="sections-and-markers"></a>

## Sekcje i znaczniki

W sekcji **Kolejność promptów** budujesz prompt. Sekcje składają się w całość od góry do dołu.

1. Kliknij **Dodaj sekcję**.
2. Wybierz **Blok promptu**, znacznik albo sekcję agenta. Lista jest pogrupowana według treści wstawianej przez sekcje, a pole wyszukiwania znajduje je po nazwie lub opisie. **In preset** pokazuje, co preset już zawiera.

**Prompt block** to tekst, który piszesz samodzielnie: instrukcje systemowe, zasady tonu, wszystko, co ma być w każdym prompcie. Znacznik nie ma własnego tekstu. Marinara wypełnia go bieżącą zawartością czatu w chwili wysyłania promptu.

| Znacznik | Co wstawia |
| --- | --- |
| **Character Info** | Szczegóły karty aktywnej postaci. |
| **Persona** | Szczegóły twojej aktywnej persony. |
| **Chat History** | Wiadomości czatu. |
| **Ostatnia historia** | Najnowsze wiadomości z **Historia czatu**. Zobacz [Dzielenie historii przez Recent History](#split-the-history-with-recent-history). |
| **Chat Summary** | Zebrane podsumowanie czatu. |
| **Starsze podsumowania** | Starsze podsumowania przywoływane przez **Wyszukiwanie semantyczne** dla odpowiedzi, pobrane z **Podsumowanie czatu**. Zobacz [Przenoszenie przywołanych podsumowań przez Older Summaries](#move-recalled-summaries-with-older-summaries). |
| **Dialogue Examples** | Przykładowe dialogi postaci. |
| **Lorebook Marker (All)** | Wszystkie aktywne wpisy z lorebooków. |
| **Lorebook Marker (Before)** | Wpisy z lorebooków ustawione na wstawianie przed. |
| **Lorebook Marker (After)** | Wpisy z lorebooków ustawione na wstawianie po. |
| **Przywoływanie pamięci** | Wspomnienia, które funkcja [Memory Recall](../agents/memory.md) znajduje dla każdej odpowiedzi. Bez tego znacznika trafiają tuż przed historię czatu. |

Wiersz znacznika ma plakietkę **MARKER**. W większości znaczników nie da się nic wpisać. Używaj **Lorebook Marker (All)**, chyba że chcesz rozdzielić wpisy z lorebooków na te przed i te po.

Pięć rzadziej używanych znaczników:

- **Current scene summary** (podsumowanie bieżącej sceny) i **Recalled scenes** (przywołane sceny) umieszczają podsumowania tworzone przez Advanced Memory Recall. Bez znacznika **Recalled scenes** pojawiają się one przed historią czatu. Zobacz [Advanced Memory Recall](../agents/advanced-memory.md#preset-placement).
- **Podsumowania publiczne innych** umieszcza publiczne podsumowania pozostałych postaci w grupowym czacie Roleplay w trybie Indywidualnie z włączoną opcją **Podsumowania publiczne innych**. Umieść go obok **Character Info** lub **Persona**, żeby opisy całej obsady były razem. Bez tego znacznika lub gdy jest ukryty, podsumowania trafiają tuż po pierwszej wiadomości systemowej. Zobacz [Czaty grupowe](../chats/group-chats.md).
- **Current Wardrobe** (bieżąca garderoba) umieszcza notatkę o tym, co każda postać ma na sobie w tym czacie. Bez tego znacznika trafia ona tuż po historii czatu. Ukryj znacznik, żeby pominąć notatkę. Zobacz [Tworzenie i edycja postaci](../characters/creating-and-editing-characters.md).
- Znacznik **Karty z makrami ID** umieszcza karty postaci, które wciągasz do promptu, wpisując identyfikator karty postaci w podwójnych nawiasach klamrowych. Bez tego znacznika trafiają w domyślne miejsce. Zobacz [Makra promptów](macros.md).

Bez włączonego znacznika **Dialogue Examples** niepuste przykładowe dialogi trafiają do **Character Info** za scenariuszem, w formacie opakowania presetu. Dodaj ten znacznik, żeby wybrać ich miejsce. Marinara nigdy nie wstawia ich dwa razy.

Jeśli czat ma aktywne lorebooki, a preset nie ma żadnego znacznika lorebooka, pojawia się ostrzeżenie: "Add a lorebook marker when this preset should receive active lorebook entries." Dodaj taki znacznik, żeby wpisy dotarły do modelu. Zobacz [Lorebooki – przegląd](../lorebooks/overview.md).

Jeśli masz własnych agentów z włączoną opcją "inject as section", menu dodawania pokazuje **Sekcje agentów**. Każda z nich wstawia najnowszy wynik danego agenta, a dookoła można dopisać własne instrukcje.

### Edycja sekcji

1. Kliknij nazwę sekcji albo jej strzałkę, żeby ją rozwinąć.
2. Zmień jej **Name** albo rolę (**System**, **User** lub **Assistant**).
3. W sekcji **Prompt block** edytuj **Content** (treść). To pole obsługuje [makra](macros.md).
4. Kliknij **Save** w prawym górnym rogu.

Kontrolki wiersza:

- **Duplicate** (powielenie) kopiuje sekcję.
- Ikona oka włącza ją lub wyłącza.
- **Delete** (usunięcie) ją usuwa.
- Aby zmienić kolejność, przeciągnij uchwyt, użyj strzałek w górę i w dół albo przytrzymaj palec na sekcji na ekranie dotykowym.

### Grupy

Grupa zamyka kilka sekcji w jednym pojemniku.

1. W sekcji **Kolejność promptów** kliknij **Grupy**, a potem **Nowa grupa**.
2. Kliknij nazwę grupy, żeby ją zmienić.
3. Rozwiń sekcję i wybierz grupę z jej listy rozwijanej **Group**.

Przy formacie **XML** grupa staje się jednym tagiem nadrzędnym. Przy **Markdown** staje się jednym nagłówkiem. Sekcje jednej grupy, które nie leżą obok siebie, dostają każda własny tag lub nagłówek. Usunięcie grupy nie usuwa jej sekcji. Sekcje zostają, ale nie należą już do żadnej grupy.

### Pozycja i głębokość

Każda sekcja ma w swoim edytorze ustawienie **Position** (pozycja).

- **Ordered (in sequence)** (po kolei) umieszcza sekcję tam, gdzie stoi na liście. To zwykły wybór.
- **Depth (from end of chat)** (głębokość od końca czatu) umieszcza ją określoną liczbę wiadomości przed końcem czatu, według liczby **Depth**. Głębokość 0 oznacza miejsce za ostatnią wiadomością. Używaj tego do przypomnień, które model ma widzieć blisko najnowszych wiadomości. Gdy **Przetwarzanie końcowe wiadomości** ma wartość **Łącz wiadomości o tej samej roli** (domyślną), sekcja System umieszczona w ten sposób albo za sekcją **Historia czatu** jest wysyłana wewnątrz wiadomości, za którą się znalazła, niezależnie od tego, czy jest to twoja wiadomość, czy wiadomość AI.

<a id="wrap-formats"></a>

## Formaty opakowania

Pole **Format opakowania** na stronie **Przegląd** ustala, jak opakowana jest każda sekcja.

| Format | Wynik |
| --- | --- |
| **XML** | Każda sekcja jest umieszczona w tagach. Grupy stają się tagami nadrzędnymi. To ustawienie domyślne. |
| **Markdown** | Każda sekcja dostaje nagłówek. Grupy stają się nagłówkami wyższego poziomu. |
| **NONE** | Bez opakowania. Treść jest wysyłana w takiej formie, w jakiej ją zapisano. |

XML pasuje do większości modeli. Pozostałe formaty wypróbuj tylko wtedy, gdy model lepiej odpowiada bez tagów.

Aby wysłać jeden **Prompt block** bez jego tagu lub nagłówka, rozwiń go i włącz przełącznik **Send without wrapper** (wysyłanie bez opakowania). Tag grupy nadal może go otaczać, więc jeśli blok ma być zupełnie bez opakowania, usuń go z grupy. Znaczniki zawsze zachowują swoje opakowanie, a przełącznik jest ukryty, gdy format to **NONE**.

<a id="conversation-and-game-chats"></a>

## Czaty Conversation i Game

Te czaty nie budują promptu z sekcji. Korzystają z jednego promptu trybu, pobranego z pola **Conversation Mode** albo **Game Mode** presetu, lub z wbudowanego promptu, gdy to pole jest puste. Lista **Preset** na ekranie nowego czatu Conversation wybiera ten prompt, a później można go zmienić w Ustawieniach czatu. W **Ustawienia czatu** sekcja **Preset promptu** ma listę rozwijaną **Prompt source** (źródło promptu) z twoimi presetami. Na początku stoi na **Default conversation prompt** albo **Default game prompt**, a gdy nie masz żadnych presetów, pokazuje **No presets available**. W panelu **Presets** przycisk przypisania pokazuje "Prompt presets are not available in conversation mode."

Pod listą rozwijaną plakietka pokazuje, skąd pochodzi prompt.

| Plakietka | Znaczenie |
| --- | --- |
| **Default** | Wbudowany prompt. |
| **Preset** | Prompt wybranego presetu. |
| **Style** | Prompt wybranego stylu promptu mistrza gry. Tylko czaty Game. |
| **Custom** | Zmiana lokalna, obowiązująca tylko w tym czacie. Ma pierwszeństwo przed wszystkimi pozostałymi. |

Pole tekstowe pokazuje prompt, który jest w użyciu. Edytuj je, żeby utworzyć lokalną kopię dla tego czatu. Jeśli twój tekst dokładnie odpowiada presetowi lub wartości domyślnej, Marinara traktuje go jako niezmieniony. Dopóki istnieje własna zmiana, widać ikonę resetowania (podpowiedź **Reset to default prompt**).

Czaty Game mają więcej kontrolek. **Story style**, **Violence**, **Content boundaries** i **Rating guidelines** (Wytyczne kategorii treści) określają, co może zawierać historia gry. Zobacz [Zmiana ustawień podczas gry](../game/story-settings.md#change-them-during-a-game). Dwie kolejne kształtują prompt. **GM prompt style** (styl promptu mistrza gry) zastępuje tylko prompt trybu Game, a lokalna zmiana w czacie nadal ma pierwszeństwo. **Extra instructions** (dodatkowe instrukcje) dodaje tekst do promptu trybu Game, do 2000 znaków, na przykład "Write in the style of Terry Pratchett."

<a id="order-sections-for-prompt-caching"></a>

## Kolejność sekcji a pamięć podręczna promptów

Pamięć podręczna promptów pozwala usłudze ponownie wykorzystać już odczytany początek promptu, dzięki czemu długie czaty kosztują mniej i odpowiadają szybciej. Usługa ponownie wykorzystuje prompt tylko do pierwszego tekstu, który zmienił się od poprzedniej wiadomości. Dlatego tekst, który się nie zmienia, trzymaj blisko początku, a ten, który zmienia się często, umieszczaj pod koniec promptu. Rozliczanie i minimalna długość tekstu zapisywanego w pamięci podręcznej zależą od dostawcy i modelu.

Tekst, który często zmienia się między wiadomościami:

- **Przywołane wspomnienia.** Domyślnie znajdują się przed historią czatu, więc gdy się zmieniają, usługa nie może ponownie wykorzystać historii z pamięci podręcznej. Aby samodzielnie wybrać ich miejsce, dodaj do presetu znacznik **Przywoływanie pamięci**. Przeciągnij go pod sekcję **Historia czatu** albo ustaw jego pole **Pozycja** na **Głębokość (od końca czatu)**, aby umieścić go wewnątrz historii. Wspomnienia odczytane przed historią pomagają zachować większą zgodność odpowiedzi z nimi, więc domyślnie pozostają przed historią.
- **Przywołane podsumowania.** Podsumowania, które przywołuje **Semantic retrieval**, zmieniają się w ten sam sposób. Znacznik **Older Summaries** przenosi je pod historię. Zobacz [Przenoszenie przywołanych podsumowań za pomocą Older Summaries](#move-recalled-summaries-with-older-summaries).
- **Szczegóły zmieniające się w trakcie historii**, takie jak wpisy lorebooków lub sekcje agentów. Umieść je między **Chat History** a **Recent History**. Zobacz [Podział historii za pomocą Recent History](#split-the-history-with-recent-history).
- **Bloki decyzyjne i zmienne presetu.** Zmieniona gałąź decyzji lub wartość zmiennej zmieniona przez decyzję zatrzymuje ponowne wykorzystanie promptu od tego miejsca. Niezmieniony wcześniejszy fragment nadal można wykorzystać. Zobacz [Bloki decyzyjne i pamięć podręczna promptu](#decision-blocks-and-prompt-caching).
- **Przycięta historia czatu.** Gdy **Limit context messages** usuwa najstarszą wiadomość co turę, początek historii zmienia się co turę. Zobacz [Usuwanie starych wiadomości partiami](generation-parameters.md#drop-old-messages-in-steps).

Przy bezpośrednim koncie Anthropic z włączonym **Włącz zapis promptu w pamięci podręcznej** (włącz pamięć podręczną promptu) Marinara oznacza koniec promptu systemowego oraz wiadomość czatu oddaloną o **Głębokość pamięci podręcznej** (głębokość pamięci podręcznej) wiadomości od najnowszej (domyślnie 5). Zmiana przed historią może unieważnić zapis do granicy promptu systemowego i późniejszą historię. Zmiana po oznaczonej granicy historii może zachować część z pamięci podręcznej. Gdy czat ma podsumowanie, trzecie oznaczenie trafia tuż przed **Past Events**: tura zapisująca nowe podsumowanie wysyła ponownie Past Events i historię, a wcześniejszy prompt systemowy nadal jest odczytywany z pamięci podręcznej. Modele Claude w OpenRouter otrzymują to samo oznaczenie. Zobacz aktualny [przewodnik Anthropic po pamięci podręcznej promptu](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) lub [przewodnik OpenAI po pamięci podręcznej promptu](https://developers.openai.com/api/docs/guides/prompt-caching).

<a id="decision-blocks-and-prompt-caching"></a>

### Bloki decyzyjne i pamięć podręczna promptu

Sekcja może zawierać blok decyzyjny `{{#if decision:"..."}}`, dzięki czemu ta część jest wysyłana tylko wtedy, gdy stwierdzenie o czacie jest prawdziwe. Zobacz [Pytanie modelu decyzyjnego](conditional-prompts.md#asking-the-decision-model).

Bloki decyzyjne, które często się zmieniają, umieszczaj pod koniec promptu, na przykład w instrukcjach po historii lub notatce autora o małej głębokości. Trzymaj decyzję blisko początku tylko wtedy, gdy jej odpowiedź rzadko się zmienia. Opcje zmiennych presetu działają tak samo, ponieważ ich tekst trafia tam, gdzie pojawia się `{{name}}`. Własna pamięć podręczna odpowiedzi aplikacji Marinara, która ponownie wykorzystuje odpowiedzi na decyzje przy ponownym generowaniu, jest oddzielna od pamięci podręcznej promptów dostawcy. Zobacz [Ponowne wykorzystanie odpowiedzi](conditional-prompts.md#answer-reuse).

Stwierdzenia w wyłączonych sekcjach i grupach nigdy nie są zadawane i nie liczą się do **Decision statements per turn** (stwierdzenia decyzyjne na turę).

## Sprawdzanie, co dostało AI

**Peek prompt** pokazuje kompletnie złożony prompt dla danej wiadomości. To najszybszy sposób na zdiagnozowanie dziwnej odpowiedzi. Zobacz [Peek Prompt: zobacz, co dostał model AI](../chats/peek-prompt.md).

<a id="split-the-history-with-recent-history"></a>

## Dzielenie historii przez Recent History

**Recent History** wstawia najnowsze wiadomości czatu w swoim miejscu na liście, a **Chat History** wstawia starsze. Sekcje umieszczone między tymi dwoma znacznikami trafiają między starsze i nowsze wiadomości. Wykorzystaj to do szczegółów, które zmieniają się w trakcie historii, takich jak miejsce sceny lub obecne osoby. Szczegóły, które nigdy się nie zmieniają, pozostają nad **Chat History**.

1. W sekcji **Kolejność promptów** kliknij **Dodaj sekcję**, potem **Ostatnia historia**. Trafia za **Historia czatu**.
2. Rozwiń i ustaw **Ostatnie wiadomości** (domyślnie 4).
3. Przeciągnij zmienne sekcje, np. **Lorebook Marker** lub agenta, pomiędzy.
4. Kliknij **Zapisz**.

Model czyta zmiany blisko nowych wiadomości i lepiej je pamięta. Starsze pozostają stałe i można je ponownie wykorzystać z pamięci podręcznej. Claude umieszcza punkt pamięci na końcu starszych wiadomości.

- **Maks. wiadomości** w **Historia czatu** liczy obie części. Puste wysyła wszystko.
- Przy mniej niż **Ostatnie wiadomości** wszystkie trafiają do **Ostatnia historia**.
- Sekcja z ustawieniem **Depth (from end of chat)** liczy tylko wiadomości czatu. Głębokość większa niż **Recent messages** umieszcza ją wśród starszych wiadomości i uniemożliwia ponowne wykorzystanie ich z pamięci podręcznej.
- Bez **Historia czatu** wysyła całość. **Ostatnia historia** przed nim lub drugi egzemplarz nic nie wysyła. Wiersz ostrzega w każdym przypadku.
- **XML**: starsze w `<chat_history>`, nowsze w `<recent_history>`, najnowsza w `<last_message>`.
- Starsze wersje nie znają **Ostatnia historia** i mogą odrzucić import presetu.

<a id="move-recalled-summaries-with-older-summaries"></a>

## Przenoszenie przywołanych podsumowań przez Older Summaries

W długim czacie Roleplay z włączonym **Semantic retrieval** odpowiedź dostaje najnowsze podsumowania oraz starsze, które pasują do tego, co dzieje się teraz. Bez tego znacznika **Chat Summary** zawiera jedne i drugie. Z nim **Chat Summary** zachowuje najnowsze podsumowania, a **Older Summaries** wstawia przywołane podsumowania w swoim miejscu. Zobacz [Semantic retrieval](../agents/memory.md#semantic-retrieval).

Ta kolejność dobrze się sprawdza:

1. **Chat Summary**: najnowsze podsumowania, tuż przed wiadomościami, które po nich następują.
2. **Historia czatu**: starsze wiadomości.
3. **Older Summaries**: starsze podsumowania pasujące do tego, co dzieje się teraz.
4. Znaczniki lorebooków i inne zmienne sekcje.
5. **Ostatnia historia**: najnowsze wiadomości.

Przywołane podsumowania mogą zmieniać się z każdą wiadomością. Pod **Historia czatu** nie wykluczają już historii z pamięci podręcznej promptu.

Żeby dodać znacznik, kliknij **Dodaj sekcję**, a potem **Starsze podsumowania**. Trafia tuż przed **Ostatnia historia**. Bez **Ostatnia historia** trafia tuż za **Podsumowanie czatu** i możesz przeciągnąć go niżej.

- Liczba ostatnich i przywołanych podsumowań pochodzi z suwaków pod **Wyszukiwanie semantyczne** w panelu **Podsumowanie czatu** tego czatu.
- Gdy **Wyszukiwanie semantyczne** jest wyłączone lub nie ma źródła embeddingów, każde podsumowanie zostaje w **Podsumowanie czatu**, a znacznik niczego nie wysyła.
- Gdy znacznik jest ukryty, przywołane podsumowania wracają do **Podsumowanie czatu**.
- Przy włączonej funkcji Advanced Memory znacznik niczego nie wysyła, bo Advanced Memory samo rozmieszcza podsumowania.
- Używany jest tylko pierwszy znacznik **Starsze podsumowania** w presecie.
- **Podejrzyj prompt** pokazuje, dokąd trafiło każde podsumowanie, pod plakietką **Exact Text Model Request**. Jego **Live preview** niczego nie przywołuje, więc tam każde podsumowanie jest w **Podsumowanie czatu**.
- Starsze wersje aplikacji Marinara nie znają **Starsze podsumowania** i mogą odrzucić preset z tym znacznikiem podczas importu.

## Powiązane przewodniki

- [Zmienne presetu](preset-variables.md)
- [Makra promptów](macros.md)
- [Parametry generowania](generation-parameters.md)
- [Konfiguracje czatu](../chats/settings-profiles.md)
- [Panel **Chat Settings** – przegląd](../chats/chat-settings.md)
- [Peek Prompt: zobacz, co dostał model AI](../chats/peek-prompt.md)
