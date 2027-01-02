# Persony

Persona to karta postaci, która reprezentuje cię w czacie: twoje imię, twój opis i inne opcjonalne szczegóły. Marinara wysyła je w każdym prompcie (prompt to tekst, który Marinara wysyła do AI), żeby AI wiedziało, z kim rozmawia. Możesz mieć wiele person i wybierać jedną dla każdego czatu. Jak użyć persony, opisuje [Wybór persony w czacie](choosing-your-persona.md).

## Tworzenie persony

1. Otwórz **Biblioteka**, a potem **Persony**.
2. Kliknij **Nowa persona** u góry. Nowa, niezapisana persona otwiera się jako strona. (Kafelek **Nowa persona** w siatce oferuje też szablon.)
3. Opcjonalnie kliknij **Wybierz awatar**, żeby dodać obraz, tak jak przy tworzeniu postaci.
4. Wpisz nazwę w polu **Nazwa**. To jedyne wymagane pole.
5. Napisz **Opis**: swoje imię, wygląd i sposób zachowania.
6. Kliknij **Zapisz** u góry. Wcześniej nic się nie zapisuje.

Persona zostaje zapisana i otwiera się w edytorze persony, gdzie możesz uzupełnić resztę. W klasycznym układzie **Nowa persona** otwiera zamiast tego okno **Utwórz personę**.

Potem wybierz ją w czacie, w którym chcesz jej używać. Zobacz [Wybór persony w czacie](choosing-your-persona.md).

## Co robi persona

Marinara wysyła twoją personę do AI w każdym prompcie. Wybierz w czacie **None** (brak), żeby nie wysyłać żadnej persony. Bez persony AI zwraca się do ciebie "User".

Makro `{{user}}` to symbol zastępczy. Marinara zamienia je na nazwę persony przed wysłaniem promptu. Jeśli twoja persona nazywa się Alex, `{{user}}` staje się Alex. Zobacz [Makra promptów](../prompts/macros.md).

## Strona Persony

Otwórz **Biblioteka → Persony**. Działa jak [strona postaci](library-organization.md#the-characters-page): karty z portretami, **Importuj**, **Nowa persona** (pusta lub z szablonu), pole wyszukiwania, menu sortowania (**Od A do Z**, **Od Z do A**, **Ostatnie**, **Najnowsze**, **Najstarsze**, **Najwięcej tokenów**, **Najmniej tokenów**, **Moja kolejność**) i rozmiary kart. W odróżnieniu od strony Postacie nie ma przycisku **Tagi**. W **Widok listy** kliknij kartę, żeby otworzyć personę w edytorze person. W **Widok siatki** kliknij obraz, żeby zobaczyć personę w powiększeniu, a potem kliknij **Edytuj personę**, żeby otworzyć edytor.

Działają tu te same narzędzia co na stronie postaci: **⋯** na karcie (**Duplikuj**, **Przenieś do folderu**, **Eksportuj**, **Zaznacz**, **Usuń**), przeciąganie kart do **Moja kolejność**, **Nowy folder** (foldery mogą zawierać foldery: zobacz [Foldery wewnątrz folderów](library-organization.md#folders-inside-folders)) i **Zaznacz**, które pozwala eksportować wiele person naraz jako `marinara-personas.zip` lub je usuwać. Zobacz [Działania na karcie](library-organization.md#a-cards-actions).

## W klasycznym układzie: panel Persony

Klasyczny panel **Persony** pokazuje te same foldery i kolejność w formie listy. Kliknij wiersz, żeby otworzyć tę personę w edytorze persony.

| Kontrolka | Do czego służy |
| --- | --- |
| **Pobierz** (pobranie) | Otwiera [Card Browser](bot-browser.md), w którym znajdziesz też persony z serwisu PlotLight. |
| **Otwórz bibliotekę** (otwarcie biblioteki) | Otwiera pełnoekranową bibliotekę Persona Library, z tą samą siatką i podglądem co biblioteka Character Library. |
| **New** | Tworzy personę. |
| **Import** (import) | Otwiera okno **Importuj personę**. |
| **Select** (zaznaczanie) | Włącza tryb zaznaczania do zbiorczego usuwania i eksportu. |
| Pole wyszukiwania | Tekst zastępczy **Search personas/tags** (szukaj person/tagów). Przeszukuje nazwę, opis, komentarz i tagi. Wyszukiwanie po tagach opisuje sekcja [Wyszukiwanie](library-organization.md#search). |
| Lista rozwijana sortowania | **Manual order** (kolejność ręczna), **A-Z**, **Z-A**, **Newest** (najnowsze), **Oldest** (najstarsze), **Najwięcej tokenów** albo **Najmniej tokenów** (szacowany rozmiar, widoczny też w każdym wierszu). |
| **Nowy folder** | Tworzy folder. |
| **Tags** (tagi) | Rozwija listę tagów do filtrowania. |

W kolejności **Kolejność ręczna** przeciągnij wiersz albo naciśnij <kbd>Alt</kbd>+<kbd>Up</kbd> lub <kbd>Alt</kbd>+<kbd>Down</kbd> na wierszu, który ma fokus. Na ekranie dotykowym naciśnij i przytrzymaj wiersz, żeby go podnieść. Po najechaniu na wiersz pojawiają się **Duplikuj** (duplikowanie) i **Usuń** (usunięcie). Przy wielu personach panel wczytuje kolejne w trakcie przewijania. Gdy nie ma żadnej persony, panel wyświetla **Nie ma jeszcze person.**.

## Edytor persony

Edytor persony otwiera się jako strona we własnej zakładce. Ścieżka u góry pokazuje **Biblioteka › Persony ›** i nazwę persony; kliknij **Persony**, żeby wrócić do listy. U góry strony znajdziesz:

- **Zapisz**. Gdy nie ma nic do zapisania, widnieje **Zapisano**, a po zmianie pojawia się **Niezapisane zmiany** z przyciskiem **Zapisz**. <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>Cmd</kbd>+<kbd>S</kbd> na komputerze Mac) też zapisuje. **Zapisz** zachowuje numer wersji persony.
- **Zapisz wersję**. Strzałka obok **Zapisz** otwiera opcje **Zapisz** i **Zapisz wersję**; ta druga podnosi numer wersji o jeden krok (1.0 → 1.1), tak jak w [edytorze postaci](creating-and-editing-characters.md). <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (<kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd> na komputerze Mac) robi to samo.
- Menu **⋯** (**Więcej działań**) z opcjami **Zapytaj Professor Mari**, **Eksportuj**, **Przenieś do postaci**, **Dodaj personę jako postać**, **Duplikuj** i **Usuń personę**.

Po lewej są awatar (**Dodaj obraz** i **Prześlij**; przy skonfigurowanym połączeniu do generowania obrazów przycisk z różdżką może też go wygenerować), pole tytułu lub komentarza na krótką etykietę w rodzaju `Modern AU version`, tagi, **Zapytaj Professor Mari** i **Pomóż mi to wypełnić**.

Nic nie zapisuje się samo. Jeśli opuszczasz edytor z niezapisanymi zmianami, Marinara najpierw pyta: **Zapisz**, **Nie zapisuj** albo **Edytuj dalej**.

**W tej personie** pokazuje części persony: **Karta** (z polem **Opis**), **Lorebook persony** i **Szczegóły**. Kliknij część, żeby do niej przejść. Pozostałe części mają **+**: **Obrazy**, **Kolory**, **Profil Conversation**, **Statystyki Roleplay** i **Game**. Kliknij część, żeby dodać ją do strony.

W bardzo szerokim oknie edytor persony ma obok pól taki sam panel **Inspektor** jak edytor postaci (zobacz [Inspektor w bardzo szerokim oknie](creating-and-editing-characters.md#the-inspector-on-a-very-wide-window)). Jego **Podgląd** pokazuje pola **Opis**, **Osobowość**, **Wygląd** i **Historia postaci** persony, z `{{user}}` jako jej nazwą, oraz **Czaty z tą personą**.

Edytor persony działa jak edytor postaci opisany w przewodniku [Tworzenie i edycja postaci](creating-and-editing-characters.md). Poniższe uwagi opisują różnice.

| Część | Uwagi dotyczące person |
| --- | --- |
| **Szczegóły** | Dane tożsamości i informacje biblioteczne. Zobacz listę pod tą tabelą. |
| **Karta** | Zobacz niżej [Karta](#card). |
| **Profil Conversation** | Pola używane wyłącznie w trybie Conversation. Zobacz [Profile w trybie Conversation Mode](../conversation/profiles.md). |
| **Lorebook** | Przypisz wpisy lorebooka, które włączają się, gdy ta persona jest w czacie. Zobacz [Lorebooki – przegląd](../lorebooks/overview.md). |
| **Obrazy** | **Arkusz postaci**, **Sprite'y** (grafiki postaci do trybów Game i Roleplay, z opcjami **Ekspresje**, **Cała postać**, **Klipy** i **Prześlij folder**) oraz **Galeria** (obrazy i filmy referencyjne, z opcjami **Prześlij obrazy persony** i **Prześlij wideo persony**). Zobacz [Sprite'y postaci](sprites.md) i [Galerie postaci i person](galleries.md). |
| **Colors** | Kolory nazwy, dialogu i pola wiadomości. Zobacz [Kolory postaci i Statystyki Roleplay](colors-and-stats.md). |
| **Statystyki Roleplay** i **Game** | Paski stanu, atrybuty RPG i bloki Game Mode. Zobacz niżej [Statystyki Roleplay i Game Mode](#roleplay-stats-and-game-mode). |

**Szczegóły** pokazuje:

- **Persona ID** z przyciskiem **Copy** (kopiowanie).
- Kadrowanie awatara.
- **Name** i **Creator** (autor).
- **Other names** (inne nazwy), czyli przezwiska, pełne imiona i nazwiska lub tytuły, których używa persona. W czatach Roleplay mogą przybierać kolor imienia. Zobacz [Kolor imienia w wiadomościach](choosing-your-persona.md#color-your-name-in-messages).
- **Phonetic name** (nazwa fonetyczna), używany tylko wtedy, gdy synteza mowy (text-to-speech) czyta twoje imię.
- **Tytuł / komentarz**, krótka etykieta.
- **Version** (wersja), domyślnie `1.0`, z przełącznikiem **Historia wersji**.
- **Tags**.
- **Notatki twórcy**, nigdy niewysyłane do AI.

<a id="card"></a>

### Karta

**Karta** zawiera pola, które opisują cię dla AI. **Opis** jest zawsze widoczny; pozostałe pola zaczynają jako przyciski **+** pod nim. Każde pole pokazuje szacowaną liczbę tokenów.

| Pole | Co wpisać | Wysyłane do AI |
| --- | --- | --- |
| **Summary** (podsumowanie) | Ogólny opis do biblioteki i podglądów. | Nie |
| **Description** | Twoja ogólna tożsamość i rola. | W każdym prompcie |
| **Personality** (osobowość) | Temperament, zachowanie, nawyki językowe. | Tak |
| **Backstory** (historia postaci) | Historia, pochodzenie, relacje. | Tak |
| **Appearance** (wygląd) | Wygląd, ubiór, szczegóły wizualne. | Tak |
| **Scenario** (scenariusz) | Twoja domyślna sytuacja w roleplayach. | Tak |
| **Publiczne podsumowanie** | Karta bez prywatnych informacji. | Tylko przez `{{personaPublicFace}}` albo źródło **Persona** agenta ustawione na **Publiczne podsumowanie** |
| **Przykładowy dialog** | Przykładowe wymiany zdań. Rozdzielaj je znacznikiem `<START>`. Używaj `{{user}}` dla swojej persony, a `{{char}}` dla drugiej postaci. | Tak |

Zakładka **Tagi obrazów** w sekcji **Wygląd**, z jej polem **Tagi negatywne**, oraz **Publiczne podsumowanie** działają tak jak u postaci. Zobacz [Karta](creating-and-editing-characters.md#card). Czat w trybie Roleplay może też wysyłać twoje **Publiczne podsumowanie** zamiast reszty karty. Zobacz [Wysyłanie tylko publicznego podsumowania](choosing-your-persona.md#send-only-your-public-summary). Pola tekstowe obsługują makra.

Te funkcje działają tak samo jak u postaci, tylko ich przedmiotem jest persona:

- Przycisk z różdżką nad każdym polem pisze je za ciebie. Zobacz [Generowanie pola karty różdżką](creating-and-editing-characters.md#write-a-card-field-with-the-wand).
- **Garderoba** w sekcji **Wygląd** zawiera stroje i przemiany, które można wybrać w czacie w **Ustawienia czatu → Garderoba**. Zobacz [Ubieranie postaci za pomocą garderoby](creating-and-editing-characters.md#dress-a-character-with-the-wardrobe).
- **Dodaj alternatywne pole** pod każdym polem daje wybranym czatom inną wersję tego pola. Lista **Active in** (aktywne w) pokazuje tylko czaty, które używają tej persony, a przypisania są wstrzymywane, gdy czat wybierze inną personę. Każdy wariant można nazwać, a między wariantami przełączać się w **Ustawienia czatu → Warianty pól karty**. Zobacz [Alternatywne pola w wybranych czatach](creating-and-editing-characters.md#use-an-alternate-field-in-selected-chats).
- **Historia wersji** jest w sekcji **Szczegóły**. Przed pierwszą edycją wyświetla `Previous persona states will appear here after the next edit.` **Reset** usuwa wszystkie migawki i ustawia wersję na 1.0. Zobacz [Historia wersji](creating-and-editing-characters.md#version-history).

<a id="roleplay-stats-and-game-mode"></a>

### Statystyki Roleplay i Game Mode

Sekcja **Statystyki Roleplay** ma dwa osobne bloki. Oba zasilają pasek HUD, czyli panel statystyk widoczny na ekranie w trakcie czatu.

- **Włącz statystyki persony** włącza paski stanu, czyli wskaźniki potrzeb takich jak głód i nastrój. Świeżo włączony blok ma na starcie paski Satiety, Energy, Hygiene i Mood, każdy z wartością 100 na 100. Agent **Persona Stats** dostosowuje je w miarę rozwoju historii.
- **Włącz statystyki Roleplay** włącza pule (Pools), czyli paski takie jak HP i MP, oraz atrybuty (Attributes), czyli liczby takie jak siła. Oba wyjaśnia przewodnik [Kolory postaci i Statystyki Roleplay](colors-and-stats.md). Świeżo włączony blok ma na starcie HP i MP z wartością 100 na 100 oraz STR, DEX, CON, INT, WIS i CHA z wartością 10. Te wartości są wysyłane razem z personą na potrzeby walki i trybu Game Mode oraz opcjonalnych rzutów. Agenci ich nie aktualizują.

**Własne pola trackera** to pola tekstowe, które trackery na bieżąco aktualizują, na przykład obrażenia. Zobacz [Własne pola trackera](colors-and-stats.md#tracker-custom-fields).

W sekcji **Game** blok **Ikona trybu Game** ustawia obraz twojego tokenu podczas walki w trybie Game Mode. Zobacz [Ikona trybu Game Mode](colors-and-stats.md#game-mode-icon). Gdy jest zainstalowany zestaw zasad Game Mode (zbiór reguł do gier w stylu stołowych RPG), blok **Karty zestawów zasad** (arkusze zestawów zasad) przechowuje twoją konfigurację początkową dla tego zestawu. Zobacz [Arkusze zestawów zasad](colors-and-stats.md#ruleset-sheets). Ustawione tu wartości są domyślnymi wartościami startowymi dla nowych czatów.

## Import i eksport person

Aby zaimportować personę, kliknij **Importuj** na stronie **Persony**. Okno **Importuj personę** przyjmuje pliki `.marinara` i `.json`, także kilka naraz. Plik z aplikacji Marinara Engine odtwarza pełne szczegóły, sprite'y i strukturę galerii. Zwykły plik JSON z innego narzędzia jest mapowany pole po polu na nową personę. Nazwa jest wymagana. Przy każdym pliku widać oznaczenie powodzenia albo niepowodzenia.

Aby wyeksportować personę, kliknij **⋯**, a potem **Eksportuj** w edytorze albo użyj **Eksportuj** w trybie zaznaczania. Okno **Eksportuj** oferuje dwa formaty:

| Format | Co dostajesz |
| --- | --- |
| **Natywny Marinara** | Wszystkie szczegóły persony z aplikacji Marinara Engine, sprite'y i przypisane lorebooki. Użyj go do przenoszenia persony między instalacjami aplikacji Marinara Engine. |
| **Compatible JSON** | Tylko podstawowe pola persony, dla innych narzędzi. |

Eksport zbiorczy pobiera jeden plik zip z osobnym plikiem dla każdej persony.

## Duplikowanie i usuwanie persony

Aby utworzyć kopię, kliknij **Duplikuj** w wierszu albo **Duplikuj** w menu **⋯** edytora. Kopia nosi nazwę "{oryginalna nazwa} (Copy)" i zachowuje wszystkie pola karty, kolory, statystyki i pola zakładki Convo. Żaden czat nie zmienia swojej persony.

Aby usunąć personę, kliknij **Usuń** w wierszu albo w menu **⋯** edytora, a potem potwierdź. Persona trafia do **Ostatnio usunięte**, a komunikat potwierdzenia ma przycisk **Cofnij**. Przez 30 dni możesz przywrócić ją z sekcji [Ostatnio usunięte](../chats/managing-chats.md#recently-deleted). Aby ją otworzyć, kliknij **Ostatnio usunięte** (kosz ze strzałką przywracania) u góry listy czatów albo przejdź do **Ustawienia → Dane → Ostatnio usunięte**, a potem wybierz **Persony** w menu **Pokaż**. Aby usunąć wiele person, kliknij **Więcej działań** (**⋯**), potem **Zaznacz persony**, zaznacz persony i użyj **Usuń** na pasku zaznaczenia. Jeśli usunięcie się nie powiedzie, te persony pozostają zaznaczone, więc da się spróbować ponownie.

<a id="move-a-card-between-characters-and-personas"></a>

## Przenoszenie karty między Postaciami a Personami

**Przenieś do postaci** w menu **…** edytora Persona Editor i **Przenieś do person** (przeniesienie do person) w menu edytora Character Editor przenoszą tę samą kartę do drugiej biblioteki. Nic nie jest kopiowane. Karta zachowuje czaty, galerię, wersje, lorebooki i głos, a edytor pozostaje na niej otwarty.

- Niezapisane zmiany są najpierw zapisywane. Jeśli zapis się nie powiedzie, karta zostaje na swoim miejscu.
- Każda biblioteka ma własne foldery, więc karta jest usuwana ze swoich folderów.
- Komunikat przez kilka sekund oferuje **Cofnij**. Przenosi kartę z powrotem do folderów, w których była wcześniej.
- Professor Mari pozostaje postacią.
- Jeśli grasz tą kartą w czacie, po przeniesieniu nadal nią grasz. Jej lorebooki, strój i historia wiadomości w tym czacie zostają zachowane.
- Istniejąca gra zachowuje gracza po przeniesieniu. W nowej grze możesz wybrać gracza tylko spośród swoich person.

Aby zachować kartę i zamiast tego utworzyć niezależną kopię w drugiej bibliotece, użyj **Dodaj personę jako postać** albo **Importuj postać jako personę**.

## Dodanie persony jako postaci

**Dodaj personę jako postać** w menu **⋯** edytora tworzy nową kartę wśród twoich postaci. Kopiuje pola karty i awatar, ale nie galerię ani arkusz postaci. Na nowej karcie ustaw ponownie trzy rzeczy: kadrowanie awatara, ikonę **Ikona trybu Game** pochodzącą z galerii i czaty używające alternatywnego pola. Persona pozostaje bez zmian. Edycję nowej karty opisuje przewodnik [Tworzenie i edycja postaci](creating-and-editing-characters.md).

## Powiązane przewodniki

- [Wybór persony w czacie](choosing-your-persona.md)
- [Kolory postaci i Statystyki Roleplay](colors-and-stats.md)
- [Tworzenie i edycja postaci](creating-and-editing-characters.md)
- [Profile w trybie Conversation Mode](../conversation/profiles.md)
- [Makra](../prompts/macros.md)
