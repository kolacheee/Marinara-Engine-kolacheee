# Konfiguracje czatu

Konfiguracja czatu to nazwany zestaw ustawień czatu wielokrotnego użytku: połączenia, presetu promptu, agentów, narzędzi, tłumaczenia, przywoływania pamięci, parametrów zaawansowanych i innych. Zastosuj ją w innym czacie, zamiast ustawiać te opcje od nowa.

Konfiguracje czatu znajdują się na górze panelu **Ustawienia czatu**: kliknij **Edytuj** u góry ustawień czatu, żeby pokazać wiersz **Konfiguracja czatu**. Działają w trybach Conversation i Roleplay. Czaty Game nie pokazują kontrolek konfiguracji czatu.

Czym innym jest **preset promptu**. Decyduje on o strukturze promptu systemowego (tekstu, który Marinara wysyła do AI) i o wartościach generowania, a edytuje się go na stronie **Biblioteka → Presety**. Zobacz [Edytor presetów i menedżer promptów](../prompts/presets.md). Konfiguracja czatu to szerszy zestaw, który może zawierać preset promptu jako jeden z elementów.

## Zastosowanie konfiguracji czatu

1. Otwórz czat, który chcesz zmienić, a potem otwórz **Ustawienia czatu**. Zobacz [Ustawienia czatu](chat-settings.md).
2. Kliknij **Edytuj** u góry ustawień czatu (na telefonie lub tablecie ikonę ołówka).
3. Rozwiń listę **Konfiguracja czatu** u góry (z etykietą **Zastosuj konfigurację czatu do tego czatu**) i wybierz konfigurację czatu po nazwie. Wpisanie `chat setup` w polu **Znajdź ustawienie** też cię tam przeniesie.
4. Kliknij **Gotowe**.

Czat zmienia się od razu. Jeśli konfiguracja czatu włącza albo wyłącza **Hide summarised messages** (ukrywanie podsumowanych wiadomości), podsumowane wiadomości czatu w tej samej chwili zostają ukryte przed modelem albo znów stają się dla niego widoczne.

Żeby zastosować konfigurację czatu do wielu czatów naraz albo przywrócić im ustawienia przez **Domyślne**, zaznacz je na liście czatów. Zobacz [Stosowanie konfiguracji czatu do kilku czatów](managing-chats.md#applying-a-chat-setup-to-several-chats).

Jeśli to nie zadziałało: gdy wartości czatu nie odpowiadają żadnej zapisanej konfiguracji czatu, lista pokazuje **Niestandardowa konfiguracja czatu**. Jeśli zastosowana konfiguracja czatu została usunięta, lista pokazuje **Brak konfiguracji czatu - wybierz konfigurację czatu**. Wybierz inną konfigurację czatu.

## Tworzenie lub edycja konfiguracji czatu

1. Obok listy rozwijanej dotknij **Nowy** z podpowiedzią "Nowa konfiguracja czatu z ustawień tego czatu". Otworzy się kreator konfiguracji czatu z ustawieniami tego czatu w polach. Aby zmienić zapisaną konfigurację czatu, wybierz ją i kliknij **Edytuj**. Domyślnej konfiguracji czatu nie można edytować.
2. Wpisz nazwę w polu **Nazwa konfiguracji czatu**.
3. Wypełnij pola (zobacz tabelę niżej).
4. Dotknij **Save and choose chats…** (zapisanie i wybór czatów).
5. Aby używać konfiguracji czatu w nowych czatach, zaznacz **Ustaw jako domyślny**. Lista zaczyna się od pozycji **Nowe czaty Conversation** albo **Nowe czaty Roleplay**.
6. Zaznacz istniejące czaty, które mają dostać konfigurację czatu teraz.
7. Dotknij **Apply to N chats** (zastosowanie do N czatów) albo **Save** (zapis), jeśli nic nie zaznaczono.

Kreator grupuje pola tak:

| Grupa | Pola |
| --- | --- |
| **Czat** | **Połączenie**, **Preset promptu**, **Agenci**, **Narzędzia** |
| **Fabuła** | **Persona**, **Tło**, **Księgi wiedzy** |
| **Obrazy** | **Styl obrazów** |
| **Za kulisami** | **Parametry**, **Memory & summary** (pamięć i podsumowanie), **Tłumaczenie** |

Jak wypełniać pola:

- Kliknij pole, żeby otworzyć okno wyboru z wyszukiwarką i folderami biblioteki, podobne do okien wyboru presetów i lorebooków. W polu na jeden element wybierz **Brak**, aby je wyczyścić.
- W polach **Agenci** i **Lorebooki** można wybrać kilka elementów: zaznacz je w oknie albo użyj **Dodaj wszystkie** przy folderze. Każdy wybrany element pojawia się pod polem z przyciskiem usuwania, a **Wyczyść wybór** opróżnia pole. **Narzędzia** to lista pól wyboru: zaznacz narzędzie, żeby je włączyć.
- Na komputerze możesz otworzyć pasek boczny biblioteki, nie zamykając edytora, i przeciągnąć element do jego pola.
- Pola **Parametry**, **Pamięć i podsumowanie** i **Tłumaczenie** pokazują tylko, czy konfiguracja czatu je zawiera. Zmień je w ustawieniach czatu, a potem zapisz w konfiguracji czatu.

Na stronie konfiguracji **Nowe odgrywanie roli** przycisk **Użyj konfiguracji czatu** na dole otwiera stronę wyboru konfiguracji czatu z przyciskiem **Nowy** obok pola konfiguracji czatu i **Edytuj** obok zapisanej konfiguracji czatu. Po zapisaniu zostaje wybrana ta konfiguracja czatu. **Zastosuj i rozpocznij** stosuje ją i rozpoczyna roleplay, a **Wstecz** wraca do strony konfiguracji.

<a id="the-chat-setups-tab"></a>

## Zakładka Konfiguracje czatu

Żeby zarządzać konfiguracjami czatu poza czatem, otwórz panel **Presety** i wybierz zakładkę **Konfiguracje czatu**. Zawiera wszystkie konfiguracje czatu trybów Conversation i Roleplay, z pozycją **Domyślna konfiguracja czatu** każdego trybu na początku. Przyciski nad listą (**Wszystkie**, **Conversation**, **Roleplay**) filtrują ją według trybu, a **Szukaj konfiguracji czatu** filtruje ją według nazwy. Pinezka oznacza konfigurację domyślną dla nowych czatów w danym trybie.

- Kliknij konfigurację czatu, żeby otworzyć ją w edytorze konfiguracji czatu na środku ekranu. **Wstecz** zapisuje zmiany, a **Anuluj** je odrzuca. Domyślnych konfiguracji czatu nie można edytować, więc się nie otwierają.
- **Utwórz konfigurację czatu** otwiera pustą konfigurację czatu. Wybierz jej tryb przyciskami **Conversation** i **Roleplay**; zapisana konfiguracja czatu zachowuje swój tryb.
- Najedź na wiersz, żeby przypiąć go jako domyślny, zduplikować, wyeksportować lub usunąć. Na telefonie te przyciski są zawsze widoczne przy prawej krawędzi wiersza.
- **Zaznacz konfiguracje czatu** pozwala wyeksportować lub usunąć kilka naraz. **Zaznacz wszystkie konfiguracje czatu** pomija domyślne konfiguracje czatu, których nie można usunąć. Każda konfiguracja czatu eksportuje się do osobnego pliku.
- **Importuj konfigurację czatu (.json)** wczytuje plik `.marinara-settings-profile.json`.

**Edytuj** w ustawieniach czatu nadal otwiera kreator w oknie nad czatem.

## Zapisywanie ustawień czatu w konfiguracji czatu

Aby zaktualizować konfigurację czatu na podstawie czatu, zastosuj ją, zmień czat, a potem użyj rzędu ikon pod listą rozwijaną.

| Przycisk | Etykieta | Efekt |
| --- | --- | --- |
| Zapisz | **Zapisz bieżące ustawienia czatu w tej konfiguracji czatu** | Zastępuje wartości zapisane w konfiguracji czatu. |
| Zmień nazwę | **Zmień nazwę konfiguracji czatu** | Zmienia nazwę. |
| Importuj | **Importuj konfigurację czatu (.json)** | Wczytuje plik konfiguracji czatu. |
| Eksportuj | **Eksportuj konfigurację czatu (.json)** | Pobiera konfigurację czatu. |
| Usuń | **Usuń konfigurację czatu** | Trwale usuwa konfigurację czatu. |

### Aktualizowanie innych czatów korzystających z konfiguracji czatu

Każdy czat ma własną kopię ustawień konfiguracji czatu, więc samo zapisanie konfiguracji czatu nie zmienia innych czatów. Gdy korzystają z niej inne czaty w tym samym trybie, okno **Inne czaty używają tej konfiguracji czatu** pyta, co zrobić:

- **Zapisz tylko w tej konfiguracji czatu** zapisuje konfigurację czatu i zostawia pozostałe czaty bez zmian.
- **Zapisz i zaktualizuj inne czaty (N)** kopiuje też do tych czatów ustawienia czatu zapisane w konfiguracji czatu. Zastępuje ich własne zmiany tych ustawień, a ustawienie, które w czacie, z którego zapisujesz, ma wartość domyślną, wraca w nich do wartości domyślnej.

Gdy z konfiguracji czatu nie korzysta żaden inny czat, **Zapisz** działa bez pytania. Pokoje gry wieloosobowej nigdy nie są aktualizowane w ten sposób.

<a id="choosing-the-default-chat-setup"></a>

## Wybór domyślnej konfiguracji czatu

Pinezka obok listy rozwijanej oznacza konfigurację czatu używaną automatycznie w nowych czatach w danym trybie. Domyślna może być tylko jedna konfiguracja czatu na tryb. Jej etykiety to **Ustaw tę konfigurację czatu jako domyślną dla nowych czatów w tym trybie**, **Ta konfiguracja czatu jest domyślna dla nowych czatów w tym trybie** i **Wybierz konfigurację czatu, aby ustawić ją jako domyślną**. W kreatorze możesz też zaznaczyć **Ustaw jako domyślny**.

## Import i eksport konfiguracji czatu

**Eksportuj konfigurację czatu (.json)** pobiera plik `.marinara-settings-profile.json`, który można zachować jako kopię zapasową albo udostępnić. **Importuj konfigurację czatu (.json)** tworzy nową konfigurację czatu ze zgodnego pliku i nigdy nie nadpisuje istniejącej. Starsze eksporty nadal da się importować. Nieudany import pokazuje komunikat **Import nie powiódł się**.

Konfiguracje czatu przechowują ustawienia, a nie tajne dane dostawców. Wyeksportowana albo zaimportowana konfiguracja czatu pomija też webhook kopii czatu na Discordzie, adres DeepLX, klucz DeepL, adres Intiface i folder agenta Music DJ. Konfiguracje czatu zapisane w tej instalacji je zachowują. Wyeksportowane pliki nie zawierają persony, lorebooków ani wyborów zmiennych presetu, ponieważ istnieją one tylko w tej instalacji.

## Domyślna konfiguracja czatu

Tryby Conversation i Roleplay mają własną wbudowaną konfigurację **Domyślna konfiguracja czatu**. Jej zastosowanie przywraca sterowane przez nią ustawienia do wartości domyślnych aplikacji Marinara Engine dla danego trybu. Nie da się jej przemianować, nadpisać ani usunąć. Wyłączone kontrolki pokazują komunikaty **Nie można zapisać zmian w domyślnej konfiguracji czatu**, **Nie można zmienić nazwy domyślnej konfiguracji czatu** i **Nie można usunąć domyślnej konfiguracji czatu**.

## Ulubione układy okien

Pinezka obok **Resetuj widok** na pasku tytułu ustawień czatu zapisuje ulubiony układ okien dla nowych czatów. Pinezka obok listy **Konfiguracja czatu** wybiera natomiast domyślną konfigurację czatu. Kolejne kroki opisuje sekcja [Wybieranie układu dla nowych czatów](chat-settings.md#choosing-a-layout-for-new-chats).

Gdy nowy czat korzysta z domyślnej konfiguracji czatu z zapisanym układem, ten układ ma pierwszeństwo przed ulubionym układem. Konfiguracja czatu bez zapisanego układu zachowuje rozmieszczenie czatu, także to pochodzące z ulubionego układu. Konfiguracja czatu nadal stosuje własne ustawienie wskazówek dotyczących układu (starsze konfiguracje czatu bez tego ustawienia pokazują wskazówki) i własny tryb Skrypty regex z zakresem, a jeśli go nie ma, ustawienie domyślne presetu promptu.

## Co zawiera konfiguracja czatu

Konfiguracja czatu zapisuje sposób, w jaki czat rozmawia z modelem:

- Połączenie.
- Preset promptu (w trybie Conversation nazywany źródłem promptu), wraz z wybranymi wartościami jego [zmiennych presetu](../prompts/preset-variables.md). Zastosowanie konfiguracji czatu przekazuje te wybory do czatu. Jeśli konfigurację czatu zapisano, zanim profile przechowywały te wybory, czat zachowuje swoje bieżące.
- Agenci i narzędzia.
- Tłumaczenie, Memory Recall i Parametry zaawansowane.
- Układ okien i przycisków: położenia, rozmiary, przypięcia, blokady, to, które narzędzia są wewnątrz ustawień czatu, a które wydzielone, otwarte okna narzędzi oraz położenia przycisków na komputerach i telefonach. Konfiguracje czatu bez zapisanego układu, takie jak **Domyślna konfiguracja czatu**, zostawiają układ czatu bez zmian.
- To, czy wskazówki dotyczące układu są ukryte. Zastosowanie pozycji **Domyślna konfiguracja czatu** albo starszej konfiguracji czatu bez tej opcji ponownie pokazuje wskazówki.
- Inne opcje czatu wielokrotnego użytku.

Konfiguracja czatu może też przechowywać **wybory początkowe**: personę, lorebooki do włączenia i tło.

- Zastosowanie konfiguracji czatu kopiuje te wybory do czatu. Jeśli któregoś z nich nie zapisano w konfiguracji czatu, czat zachowuje to, co już ma.
- Pozostałe ustawienia konfiguracji czatu nadal zastępują ustawienia czatu.
- Wybory nie są powiązane z profilem. Późniejsze zmiany w czacie nie zmieniają profilu.
- **Zapisz bieżące ustawienia czatu w tej konfiguracji czatu** zastępuje lorebooki konfiguracji czatu tymi dodanymi do czatu przyciskiem **Dodaj lorebook** lub przez zastosowanie konfiguracji czatu. Lorebook utworzony dla czatu przez agenta Lorebook Keeper nie jest zapisywany. Jeśli nie dodano żadnych lorebooków, konfiguracja czatu nie ma ich po zapisie. Konfiguracja czatu zachowuje własną personę i tło. Konfiguracja czatu bez tła przejmuje tło czatu, gdy zapisujesz do niej ustawienia.
- Aktualizacja innych czatów nigdy nie zmienia ich persony, lorebooków ani tła.

Konfiguracja czatu nie zastępuje treści, które należą do czatu: postaci, sprite'ów, podsumowania, tagów, promptu sceny ani **Notatek autora**. Nie zawiera też historii rozmowy ani bieżącego stanu, takiego jak zmienne makr, postacie wyłączone przez ciebie czy pokój gry wieloosobowej. Konfiguracja czatu zapisana we wcześniejszej wersji może nadal zawierać **Notatki autora**, ale jej zastosowanie zachowuje własne notatki czatu.

### Co kopiuje Save and update

**Save and update** (zapisanie i aktualizacja) kopiuje do innych czatów:

- Opcje generowania i kontekstu.
- Opcje czatu grupowego.
- Przełączniki funkcji i komend.
- Agentów i ich opcje.
- Ustawienia pamięci i podsumowań.
- Tłumaczenie.
- Układ okien.
- Wybrane wartości zmiennych presetu, tylko w czatach używających tego samego presetu promptu co konfiguracja czatu.

Każdy czat zachowuje własne:

- Połączenie, preset promptu i własny prompt.
- Fabułę i postacie.
- Lorebooki i tło.
- **Notatki autora** i postęp.
- Ustawienie określające, których komend Roleplay może używać tylko jego narrator.
- Ustawienie określające, czy Noodle może korzystać z jego wiadomości.

Parametry zaawansowane i opisywanie obrazów (włączenie lub wyłączenie oraz wybór połączenia, które opisuje obrazy) zmieniają się tylko w czatach korzystających z połączenia konfiguracji czatu, bo ustawia się je dla tego połączenia. Harmonogramy postaci zmieniają się tylko wtedy, gdy w czacie, z którego zapisujesz, zostały włączone lub wyłączone. Agenci Knowledge Retrieval, Knowledge Router, Lorebook Keeper i Expression Engine pozostają w każdym czacie włączeni lub wyłączeni tak jak wcześniej, z tymi samymi szablonami promptu. Każdy czat zachowuje własny wybór źródeł, lorebooka lub sprite'ów dla tych agentów.

## Powiązane przewodniki

- [Ustawienia czatu](chat-settings.md): ustawienia zapisywane przez profil.
- [Edytor presetów i menedżer promptów](../prompts/presets.md): presety promptów, które można dołączyć do profilu.
- [Okna, panele i układy](windows-and-layouts.md): układ okien, który profil może zapisać.
- [Zarządzanie listą czatów](managing-chats.md#applying-a-chat-setup-to-several-chats): stosowanie profilu do wielu czatów.
