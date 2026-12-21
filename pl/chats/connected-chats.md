# Łączenie czatu Conversation z czatem Roleplay lub Game

Połącz czat w trybie Conversation z czatem w trybie Roleplay lub Game, żeby oba dzieliły wspólny kontekst. Przy czacie Roleplay wybierasz, czym jest Conversation: miejscem do rozmów o fabule z zewnątrz (OOC) czy wymianą wiadomości z jej postaciami.

Sekcja **Połączone czaty** w panelu **Ustawienia czatu** zawiera dwie różne funkcje. Połączenie **Połączone czaty** łączy czaty jeden do jednego i tworzysz je ręcznie. **Świadomość innych czatów** to przełącznik, który działa samoczynnie i pozwala postaci pamiętać jej pozostałe czaty Conversation.

## Jak działa połączenie

Połączenie łączy jeden czat Conversation z jednym czatem Roleplay lub Game. Każdy czat może mieć w danej chwili tylko jedno połączenie.

- Czat Conversation w każdej turze automatycznie czyta ostatnie wiadomości z połączonego czatu fabularnego wraz z jego bieżącą sceną z trackera World State (miejsce, czas, data, pogoda). W trybie Roleplay opcja [Szczegóły fabuły](#story-details) dodaje postacie i pozwala wyłączyć oba te elementy.
- Postacie przekazują informacje w drugą stronę poleceniami opisanymi niżej. Gdy połączenie jest częścią fabuły Roleplay, twoje nowe wiadomości też do niej trafiają. W przeciwnym razie czat fabularny nie czyta czatu Conversation.

## Podłączanie czatu Conversation do czatu Roleplay lub Game

Zanim zaczniesz: przygotuj oba czaty. Zobacz [Zarządzanie listą czatów](managing-chats.md).

1. Otwórz czat Conversation, a w nim panel **Ustawienia czatu**. Zobacz [Przegląd ustawień czatu](chat-settings.md).
2. Otwórz sekcję **Połączone czaty**.
3. Kliknij **Link to Roleplay or Game** (połączenie z czatem Roleplay lub Game).
4. Wyszukaj czat w oknie wyboru, a potem go kliknij.

Sekcja pokazuje teraz nazwę i tryb połączonego czatu oraz mały przycisk rozłączenia. Kliknij nazwę, żeby otworzyć ten czat. W przypadku Roleplay pojawia się też pytanie, [czym jest Conversation](#out-of-character-or-part-of-the-story).

Jeśli to nie zadziałało: w oknie wyboru pojawiają się wyłącznie czaty, które nie są jeszcze połączone. Najpierw rozłącz ten drugi czat.

Żeby zacząć od czatu Roleplay lub Game, otwórz w nim **Ustawienia czatu → Połączone czaty**, kliknij **Link to Conversation** (połączenie z czatem Conversation) i wybierz czat Conversation.

### Usuwanie połączenia

Otwórz **Ustawienia czatu → Połączone czaty** i kliknij przycisk rozłączenia (z etykietą **Disconnect**). To kasuje też oczekujące wpływy i zapisane notatki związane z tym połączeniem. Usunięcie czatu również go rozłącza.

## Poza fabułą czy w jej ramach

Pod połączonym czatem sekcja **Połączone czaty** zawiera wybór **The Conversation is** (czym jest Conversation). Wybór jest wspólny dla ustawień obu czatów, więc możesz zmienić go w dowolnym z nich:

- **Out of character**: rozmawiasz o fabule z zewnątrz. Fabuła i Conversation pozostają oddzielne: to, co tam piszesz, nie jest częścią fabuły, a wiadomości między tobą a postacią trafiają do czatów prywatnych. Nowe połączenie zaczyna w tym trybie.
- **Part of the story**: wymieniasz wiadomości z postaciami w czacie Conversation w ramach fabuły. Zobacz [Kiedy połączenie jest częścią fabuły](#when-the-link-is-part-of-the-story).

Możesz przełączyć tryb w każdej chwili. To, co powiedziano poza fabułą, pozostaje poza nią także po przełączeniu.

Niektóre połączenia zaczynają inaczej lub nie dają wyboru:

- Połączenie prywatnego czatu z czatem Roleplay, który go otworzył, zachowuje go jako część fabuły, bo już nią był.
- Połączenia sprzed wprowadzenia tego wyboru działają jak wcześniej: są częścią fabuły, jeśli włączono **Uwzględniaj czas w trybie Roleplay** lub **Allow character DMs**, a poza nią, jeśli nie. Jeśli takie połączenie jest teraz poza fabułą, wiadomości z fabuły już do niego nie trafiają.
- Połączenie z czatem Game nie daje wyboru, podobnie jak trwająca scena.

## Wspólny czas

**Time together** to przełącznik w sekcji **Połączone czaty** czatu Conversation połączonego z czatem Roleplay lub Game. Pokazuje go też prywatny czat otwarty przez Roleplay; uwzględnia wtedy ten czat Roleplay. Domyślnie jest wyłączony i wcześniej nazywał się **Uwzględniaj czas w trybie Roleplay**.

Po włączeniu czas spędzony z postaciami w połączonym czacie liczy się jako czas z nimi w czacie Conversation:

- Autonomiczne wiadomości czekają, gdy grasz w połączonym czacie. Nowa tura kończy trwającą serię kolejnych wiadomości, tak jak odpowiedź w czacie Conversation. Odstępy, czasy oczekiwania i limit dzienny pozostają bez zmian.
- Autonomiczne wiadomości nie mówią już postaciom, że milczysz lub jesteś poza czatem.
- **Ostatni kontakt** na karcie obecności uwzględnia wiadomości postaci w połączonym czacie.

Działa tak samo niezależnie od tego, czy Conversation jest poza fabułą, czy w jej ramach.

## Kiedy połączenie jest częścią fabuły

Conversation to wtedy wiadomości tekstowe między tobą a postaciami fabuły, a nie rozmowa o niej z zewnątrz:

- Roleplay otrzymuje przekazywane informacje jako wiadomości tekstowe znane postaciom, a nie notatki spoza fabuły.
- Roleplay nie udostępnia już postaciom tagu `<ooc>`.
- Wiadomość prywatna z Roleplay, od narratora lub twoje `/dm`, wiąże oba czaty na pewien czas. Trwa to do 8 rund, gdzie runda to twoja wiadomość i odpowiedzi na nią. Gdy czat przekaże coś przez `[influence]` lub znów napiszesz w Roleplay, powiązanie kończy się po kolejnych 2 rundach. Każde następne `[influence]` znów daje 2 rundy, ale nigdy nie przekracza limitu 8. Następna wiadomość prywatna rozpoczyna ten czas od nowa.
- W tym czasie postacie w Conversation kierują się czasem fabuły: godziną i datą z trackera World State w Roleplay lub z jego ostatnich wiadomości. Rzeczywisty zegar i dzisiejsze harmonogramy postaci nie trafiają do promptu. Postać, która według harmonogramu jest zajęta lub offline, odpowiada bez czekania. Status ustawiony przez ciebie nadal obowiązuje. Potem wracają zegar i harmonogramy. Godziny wiadomości w czacie, obecność i wiadomości autonomiczne zawsze używają czasu rzeczywistego.
- Zegar obok imienia postaci u góry Conversation pokazuje, że następna wiadomość użyje czasu fabuły. Wybierz imię, żeby zobaczyć tamtejszą godzinę i liczbę pozostałych rund.
- Wiadomości wymienione w tym czasie trafiają do historii Roleplay w twojej następnej turze jako karta **Texts with**. Późniejsza rozmowa pozostaje w Conversation. Zobacz [Wiadomości trafiają do fabuły](#texts-join-the-story).
- Postacie Conversation dowiadują się, że ich wiadomości są częścią fabuły, i są zachęcane do przekazywania istotnych informacji przez `[influence]`.

Prywatny czat otwarty przez Roleplay (zobacz [Pisanie do postaci z fabuły](#text-a-character-from-the-story)) zawsze jest częścią fabuły.

## Co wie drugi czat

Połączony Conversation lub prywatny czat otwarty z Roleplay czyta ostatnie 20 wiadomości Roleplay przed każdą odpowiedzią. Czyta je jako wydarzenia: tekst narratora z osadzonymi wiadomościami, które wysłał, oraz wiersze kart, takie jak "Ylli napisał prywatnie do Raven". Narracja dociera do każdego takiego czatu. Wiadomość, odpowiedź lub przekazana informacja trafia tylko do czatu, którego postać ją wysłała lub otrzymała, więc prywatny tekst do Raven nigdy nie pojawi się w grupie bez Raven. **Podejrzyj prompt** pokazuje ten sam tekst, który otrzymuje odpowiedź.

### Szczegóły fabuły

**Story details** to przełącznik w sekcji **Połączone czaty** obu połączonych czatów oraz prywatnego czatu otwartego przez Roleplay. Domyślnie jest włączony. Gdy jest włączony, Conversation zawsze zna:

- **Scenę**: miejsce, czas, datę i pogodę z trackera World State w Roleplay.
- **Jej postacie**, zgodnie z ostatnim zapisem [Character Tracker](../agents/built-in-agents.md#character-tracker) w Roleplay: nastrój, strój, obecność w bieżącej scenie i miejsce. Dla nieobecnych podaje, gdzie i kiedy fabuła ostatnio je pokazała.
- **Ich myśli i cele.** W czacie z jedną postacią i w grupie, w której każda odpowiada osobno (**Indywidualnie**), postać dostaje tylko własne. W grupie **Scalone (narrator)** jedna odpowiedź powstaje dla wszystkich, więc otrzymuje myśli i cele wszystkich wraz z imionami. Gdy regenerujesz własną wiadomość, prompt nie zawiera niczyich myśli ani celów.

W Conversation poza fabułą wszystko to jest oznaczone jako część fabuły: postacie wiedzą, co osoba, którą grają, tam nosi, czuje i myśli.

Wyłącz tę opcję, a Conversation nie otrzyma żadnych z tych danych, także po późniejszym połączeniu z innym Roleplay. Wydarzenia z Roleplay nadal do niego docierają, podobnie jak czas fabuły podczas odpowiedzi na wiadomość prywatną.

Cel pochodzi z własnego pola **Goal** lub **Goals** na karcie trackera postaci. Miejsce i czas wymagają trackera World State.

W Conversation nie uruchamia się żaden tracker i nie kosztuje to dodatkowego żądania. Pole ukryte na karcie trackera lub wyłączone w ustawieniach Character Tracker nie trafia do promptu. Jeśli Character Tracker jest wyłączony w Roleplay, Conversation otrzymuje tylko scenę. Połączenie z Game nie ma tego przełącznika.

## Funkcja Świadomość innych czatów

**Świadomość innych czatów** to przełącznik w sekcji **Połączone czaty** czatu Conversation. Jego opis brzmi "Characters know what happens in their other chats". Kiedy postać występuje w kilku czatach Conversation, potrafi pamiętać to, co wydarzyło się w pozostałych, i o tym wspominać. Marinara dobiera te czaty po wspólnej postaci, a nie po wspólnym użytkowniku. Przełącznik jest domyślnie włączony i nie wymaga połączenia.

Każdy wiersz podaje, kto mówił. Odpowiedź w scalonym czacie grupowym jest dzielona na wiersze dla poszczególnych postaci, karta **From** z Roleplay jest odczytywana jako treść fabuły, a informacja przekazana przez `[influence]` jako przekazana informacja. Wiadomości ukryte przed postacią pozostają ukryte także w jej innych czatach.

## Przekazywanie informacji przez połączenie

Postacie zapisują te polecenia w swoich wiadomościach, a Marinara usuwa je z widocznego tekstu. Nie musisz nic robić. W ten sposób oba czaty komunikują się ze sobą. Starsze tagi `<influence>` i `<note>` nadal działają.

| Polecenie | Co robi |
| --- | --- |
| `[influence]` | Jednorazowa wskazówka z Conversation dla połączonego czatu fabularnego lub z prywatnego czatu dla Roleplay, który go otworzył. Korzysta z niej następna odpowiedź fabularna. Roleplay zachowuje ją w historii tej odpowiedzi, więc późniejsze tury nadal ją znają, a gdy połączenie jest częścią fabuły, wiedzą też, czy pochodzi z prywatnych wiadomości, czy z grupy. Regeneracja używa jej ponownie, a po błędzie dostaje ją następna odpowiedź. Game używa jej raz, gdy zaczyna się następna odpowiedź. |
| `[note]` | Zapisuje trwały fakt z Conversation lub prywatnego czatu w czacie fabularnym. Zostaje w prompcie czatu fabularnego w każdej turze, dopóki go nie usuniesz. |
| `<ooc>` | Pozwala postaci z czatu Roleplay wyjść z fabuły i odpowiedzieć w połączonym czacie Conversation. Marinara publikuje tam ten tekst. |

### Wiadomości trafiają do fabuły

Gdy połączenie jest częścią fabuły oraz w każdym prywatnym czacie otwartym przez Roleplay, teksty po wiadomości prywatnej należą do fabuły [tak długo, jak oba czaty są powiązane](#when-the-link-is-part-of-the-story). Twoja następna tura w Roleplay najpierw dodaje nowe teksty do historii:

- Każdy czat dostaje jedną kartę nad twoją wiadomością: **Texts with Raven**, **Private texts with Raven** dla czatu prywatnego albo **Texts in** z nazwą grupy. Wiadomości czekające w kilku czatach trafiają tam jednocześnie. Narrator czyta je słowo w słowo, a podsumowania i wspomnienia uwzględniają je jak resztę fabuły. Nie wymaga to dodatkowego żądania do modelu.
- Karta zawiera 20 najnowszych wiadomości od ostatniej tury i podaje liczbę pominiętych wcześniejszych wiadomości. Długie wiadomości są skracane.
- Pozostała rozmowa pozostaje w swoim czacie. Gdy postać przekazuje z niej coś przez `[influence]`, dołączane są tylko twoja wiadomość i odpowiedzi na nią. Działa to także wtedy, gdy między twoją wiadomością a odpowiedzią wykonasz turę w Roleplay.
- Za pierwszym razem dodawane są tylko wiadomości nowsze niż ostatnia odpowiedź Roleplay, żeby stary czat nie zapełnił fabuły.
- Teksty już widoczne w fabule nie są dodawane ponownie: wiadomość prywatna narratora, twój tekst wysłany przez `/dm` i odpowiedź **Text from**. Wiadomości ukryte przed AI lub jedną z postaci Roleplay są pomijane.
- Karta zachowuje wiadomości w ich ówczesnej postaci. Późniejsza edycja lub usunięcie wiadomości w czacie jej nie zmienia. Możesz usunąć kartę, a te teksty nie wrócą.
- Regenerowanie lub kontynuowanie odpowiedzi niczego nie dodaje; nowe wiadomości czekają na twoją następną turę. Sceny i hostowane pokoje nie otrzymują karty.

Połączenie poza fabułą nie dodaje do niej wiadomości.

### Podgląd informacji przekazanych przez połączenie

Karty pokazują, co przeszło z jednego czatu do drugiego. Każda ma przycisk **Otwórz czat** prowadzący do drugiego czatu, a długi tekst ma **Pokaż wszystko**. Po usunięciu drugiego czatu karta pozostaje jako zapis bez przycisku.

- **Text from Raven**, w odpowiedzi Roleplay: wiadomość prywatna wysłana przez narratora, ze zdjęciem Raven, pokazana tam, gdzie została napisana w fabule. Podaje nazwę czatu, jeśli to grupa (**Text from Raven in GalChat**), lub **Private text from Raven**, jeśli wiadomość trafiła do prywatnego czatu.
- **From** i nazwa czatu Roleplay, nad wiadomością prywatną w Conversation: wiadomość Roleplay, na którą odpowiada wiadomość prywatna.
- **Passed to** i nazwa czatu Roleplay, pod odpowiedzią Conversation: to, co odpowiedź przekazała przez `[influence]`.
- **You texted Raven**, w czacie Roleplay, z którego wysłano tekst: twoja wiadomość wysłana z fabuły przez **Text a character** lub `/dm`. Pokazuje **privately** dla czatu prywatnego albo nazwę czatu docelowego.
- **Text from Raven**, w Roleplay po twojej wiadomości: pierwsza odpowiedź Raven, z takim samym tytułem. Regeneracja odpowiedzi aktualizuje kartę.
- **Texted from** i nazwa czatu Roleplay, nad tym tekstem w Conversation: miejsce wysłania, z przyciskiem **Otwórz czat** do powrotu.
- **From your texts with Raven**, w Roleplay zaraz po ostatniej odpowiedzi narratora: to, co przekazał Conversation. W scalonym czacie grupowym pojawia się nazwa czatu zamiast imienia odpowiadającej postaci. Karta pojawia się od razu po wysłaniu. Następna odpowiedź Roleplay z niej korzysta.
- **Texts with Raven**, w Roleplay nad twoją wiadomością: nowe wiadomości z tego czatu. Zobacz [Wiadomości trafiają do fabuły](#texts-join-the-story).

### Pisanie do postaci z fabuły

Żeby napisać do postaci bez opuszczania Roleplay, otwórz menu plusa obok pola wiadomości i wybierz **Text a character** lub wpisz `/dm`. Wybierz odbiorcę i napisz tekst. Przy połączonym czacie Conversation listę otwiera też **Everyone in the linked chat**: tekst trafia tam jak zwykła wiadomość, a grupa odpowiada jak zawsze. Gdy wybierzesz jedną postać, a połączony czat ma ich kilka, tekst zaczyna się od `@Name`, żeby odpowiedziała ta postać. Pole **Send to** pozwala wybrać **Linked chat** lub **Private chat**. Bez połączonego Conversation lub gdy postaci nie ma w tym czacie tekst trafia do prywatnego czatu z nią, który Marinara tworzy za pierwszym razem.

Gdy połączony Conversation jest [poza fabułą](#out-of-character-or-part-of-the-story), wiadomości do jednej postaci zawsze trafiają do czatu prywatnego i nie ma pola **Send to**. Wiadomość do **Everyone in the linked chat** jest wtedy zwykłą wiadomością poza fabułą: grupa odpowiada jak zawsze, Roleplay nie pokazuje karty, a narrator jej nie czyta.

Dla każdej innej wiadomości:

- Tekst trafia do tego czatu jako twoja wiadomość pod kartą **From** z nazwą czatu Roleplay i stanem fabuły.
- Postać odpowiada od razu, nawet jeśli według harmonogramu jest zajęta lub offline. Fabuła ma własny czas, więc odpowiedź pomija rzeczywisty harmonogram i wynikający z niego status postaci. Jeśli ustawisz jej status **Offline** przez `/status`, też odpowie, jakby sprawdziła telefon. W grupowym Conversation odpowiada wybrana postać: `@Name` wskazuje ją grupie. Na tekst do **Everyone in the linked chat** odpowiadają zwykli rozmówcy.
- Roleplay nie odpowiada. Pokazuje kartę **You texted**, a narrator czyta tekst w następnej turze.
- Pierwsza odpowiedź postaci wraca do Roleplay jako karta **Text from**. Do tego czasu narrator przez dwie kolejne odpowiedzi dostaje informację, że postać jeszcze nie odpowiedziała, żeby nie napisał odpowiedzi za nią.
- Prywatny czat czyta ostatnie wiadomości i scenę Roleplay tak jak połączony Conversation. Postacie mogą przekazywać informacje z powrotem do tego Roleplay i tylko do niego przez `[influence]` i `[note]`, z takimi samymi kartami jak w połączonym czacie. Późniejsze wiadomości trafiają do fabuły w twojej następnej turze.
- Usunięcie karty **You texted** usuwa tekst w czacie, a usunięcie tekstu usuwa kartę. Odpowiedź postaci i karta **From** pozostają, ale karta **Text from** odpowiedzi też znika. Usunięcie odpowiedzi usuwa jej kartę **Text from**; usunięcie tej karty pozostawia odpowiedź.

```text
/dm Raven "Running late, save me the window seat."
/dm private Raven Just between us.
/dm group Who wants to come hang out?
```

Przy `group` tekst trafia do wszystkich w połączonym czacie, bez wybierania postaci. Gdy czat jest poza fabułą, jest to zwykła wiadomość w tym czacie i nie należy do fabuły.

### Notatki z rozmowy

Fakty zapisane tagiem `[note]` pojawiają się w sekcji **Notatki z rozmowy** w panelu **Ustawienia czatu** czatu fabularnego. Przy każdej notatce jest przycisk usuwania. **Clear all notes** (usunięcie wszystkich notatek) po potwierdzeniu usuwa je wszystkie i tej operacji nie da się cofnąć. Gdy nie ma żadnych notatek, sekcja informuje, że pojawią się w niej notatki objęte tagiem `[note]`.

## Przeskakiwanie między połączonymi czatami

Gdy połączenie istnieje, w obu czatach pojawia się przycisk **Połączony czat** (ikona podwójnej strzałki). Na komputerze zaczyna w prawym górnym rogu i można go przeciągać. W klasycznym układzie na telefonie otwórz menu **Narzędzia czatu** z trzema kropkami, otwórz **Połączony czat** i wybierz **Przełącz na** z nazwą drugiego czatu.

Żeby trzymać tę kontrolkę wewnątrz panelu Ustawienia czatu, wybierz **Przywróć w: Ustawienia czatu**. Pojawia się wtedy jako osobna sekcja **Connected chat**. Użyj przycisku wydzielania w tej sekcji, żeby znów zrobić z niej osobne okno.

## Pozostałe kontrolki w tej sekcji

- **Discord webhook URL** (adres URL webhooka Discord): pole bez etykiety, z samym tekstem zastępczym, który zaczyna się od `https://discord.com/api/webhooks/`. Wklej adres URL webhooka, żeby kopiować wiadomości czatu na kanał Discord. Ta funkcja ma własny przewodnik.
- **Allow Noodle references** (zezwolenie na odwołania do Noodle): pozwala osi czasu Noodle pobierać ostatnie wiadomości z tego czatu. Domyślnie jest wyłączony i pojawia się tylko wtedy, gdy zainstalowano Noodle.
- **Allow character DMs** (zezwolenie na wiadomości prywatne od postaci, w trybie Roleplay): pozwala postaci z czatu Roleplay rozpocząć z tobą, prosto z fabuły, nowy czat Conversation na wiadomości prywatne. Domyślnie jest wyłączony i działa nawet bez połączenia. Jeśli Roleplay jest połączony z czatem Conversation będącym częścią fabuły i postać do niego należy, wiadomość trafia tam. Pozostali piszą do ciebie w czacie prywatnym. Nad wiadomością karta **From** z nazwą czatu Roleplay pokazuje wiadomość Roleplay, na którą odpowiada. Postać czyta tę kartę jako kontekst fabuły, a nie tekst napisany przez ciebie w wiadomości prywatnej. Odpowiedź Roleplay pokazuje kartę **Text from** w miejscu wysłania wiadomości prywatnej, a narrator pamięta ją w późniejszych turach. Narrator może też wysłać wiadomość do prywatnego czatu z tą postacią zamiast do połączonego czatu.

Gdy odpowiadasz na wiadomość prywatną postaci, Conversation otrzymuje informację, że to wymiana tekstów, a spotkanie z tą postacią osobiście trwa dalej w Roleplay. Przekazuje wynik rozmowy przez `[influence]`, gdy polecenie jest włączone, zamiast zaczynać scenę przez `[scene]`. Plany z innymi postaciami w tym samym czacie nadal mogą rozpocząć scenę.
