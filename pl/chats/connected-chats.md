# Łączenie czatu Conversation z czatem Roleplay lub Game

Połącz czat w trybie Conversation z czatem w trybie Roleplay lub Game, żeby oba dzieliły wspólny kontekst. Przy czacie Roleplay wybierasz, czym jest Conversation: miejscem do rozmów o fabule z zewnątrz (OOC) czy wymianą wiadomości z jej postaciami.

Sekcja **Połączone czaty** w panelu **Ustawienia czatu** zawiera dwie różne funkcje. Połączenie **Połączone czaty** łączy czaty jeden do jednego i tworzysz je ręcznie. **Cross-chat awareness** (świadomość innych czatów) nie wymaga połączenia: pozwala postaci pamiętać jej pozostałe czaty Conversation. Zobacz [Cross-Chat Awareness](#cross-chat-awareness).

## Jak działa połączenie

Połączenie łączy jeden czat Conversation z jednym czatem Roleplay lub Game. Każdy czat może mieć w danej chwili tylko jedno połączenie.

- Czat Conversation w każdej turze automatycznie czyta ostatnie wiadomości z połączonego czatu fabularnego, razem z jego bieżącą sceną z trackera World State (miejsce, godzina, data, pogoda). W przypadku Roleplay opcja [Szczegóły fabuły](#story-details) dodaje też dane o postaciach. Wyłącz ją, żeby pominąć zarówno scenę, jak i dane o postaciach.
- Postacie przekazują informacje w drugą stronę za pomocą poleceń. Zobacz [Przekazywanie informacji przez połączenie](#passing-information-across-the-link). Gdy połączenie jest częścią fabuły Roleplay, twoje nowe wiadomości również dołączają do tej fabuły. W przeciwnym razie czat fabularny nie odczytuje czatu Conversation.

## Podłączanie czatu Conversation do czatu Roleplay lub Game

Zanim zaczniesz: przygotuj oba czaty. Zobacz [Zarządzanie listą czatów](managing-chats.md).

1. Otwórz czat Conversation, a w nim panel **Ustawienia czatu**. Zobacz [Przegląd ustawień czatu](chat-settings.md).
2. Otwórz sekcję **Połączone czaty**.
3. Kliknij **Link to Roleplay or Game** (połączenie z czatem Roleplay lub Game).
4. Wyszukaj czat w oknie wyboru, a potem go kliknij.

Sekcja pokazuje wtedy nazwę i tryb połączonego czatu oraz mały przycisk rozłączenia. Kliknij nazwę, żeby otworzyć ten czat. Przy Roleplay pyta też, [czym jest czat Conversation](#out-of-character-or-part-of-the-story).

Jeśli to nie zadziałało: w oknie wyboru pojawiają się wyłącznie czaty, które nie są jeszcze połączone. Najpierw rozłącz ten drugi czat.

Żeby zacząć od czatu Roleplay lub Game, otwórz w nim **Ustawienia czatu → Połączone czaty**, kliknij **Link to Conversation** (połączenie z czatem Conversation) i wybierz czat Conversation.

### Usuwanie połączenia

Otwórz **Ustawienia czatu → Połączone czaty** i kliknij przycisk rozłączenia (z etykietą **Disconnect**). To kasuje też oczekujące wpływy i zapisane notatki związane z tym połączeniem. Usunięcie czatu również go rozłącza.

<a id="out-of-character-or-part-of-the-story"></a>

## Poza fabułą czy w jej ramach

Pod połączonym czatem sekcja **Połączone czaty** zawiera wybór **The Conversation is** (czym jest Conversation). Wybór jest wspólny dla ustawień obu czatów, więc możesz zmienić go w dowolnym z nich:

- **Out of character** (poza fabułą): rozmawiasz o fabule z zewnątrz. Fabuła i czat Conversation pozostają rozdzielone: to, co tam piszesz, nie jest częścią fabuły, a wiadomości między tobą a postacią trafiają do czatów prywatnych. Nowe połączenie zaczyna się w ten sposób.
- **Part of the story**: wymieniasz wiadomości z postaciami w czacie Conversation w ramach fabuły. Zobacz [Kiedy połączenie jest częścią fabuły](#when-the-link-is-part-of-the-story).

Możesz przełączyć tryb w każdej chwili. To, co powiedziano poza fabułą, pozostaje poza nią także po przełączeniu.

Niektóre połączenia zaczynają inaczej lub nie dają wyboru:

- Czat prywatny połączony z Roleplay, z którego go otwarto, pozostaje częścią fabuły, bo już nią był.
- Połączenie z Game nie daje wyboru, podobnie jak trwająca scena.

## Wspólny czas

**Time together** to przełącznik w sekcji **Połączone czaty** czatu Conversation połączonego z czatem Roleplay lub Game. Pokazuje go też prywatny czat otwarty przez Roleplay; uwzględnia wtedy ten czat Roleplay. Domyślnie jest wyłączone.

Po włączeniu czas spędzony z postaciami w połączonym czacie liczy się jako czas z nimi w czacie Conversation:

- Autonomiczne wiadomości czekają, gdy grasz w połączonym czacie. Nowa tura kończy trwającą serię kolejnych wiadomości, tak jak odpowiedź w czacie Conversation. Odstępy, czasy oczekiwania i limit dzienny pozostają bez zmian.
- Wiadomości autonomiczne nie mówią postaciom, że milczysz lub cię nie ma.
- **Ostatni kontakt** na karcie obecności uwzględnia wiadomości postaci w połączonym czacie.

Działa tak samo niezależnie od tego, czy Conversation jest poza fabułą, czy w jej ramach.

<a id="when-the-link-is-part-of-the-story"></a>

## Kiedy połączenie jest częścią fabuły

Conversation to wtedy wiadomości tekstowe między tobą a postaciami fabuły, a nie rozmowa o niej z zewnątrz:

- Roleplay otrzymuje przekazywane informacje jako wiadomości tekstowe znane postaciom, a nie notatki spoza fabuły.
- Roleplay nie oferuje swoim postaciom tagu `<ooc>`.
- Wiadomość prywatna z Roleplay, wysłana przez narratora albo przez ciebie poleceniem `/dm`, tymczasowo wiąże oba czaty. Pozostają związane przez maksymalnie 8 rund, a runda to twoja wiadomość i odpowiedzi na nią. Gdy czat przekaże coś poleceniem `[influence]` albo znów napiszesz w Roleplay, czaty pozostają związane jeszcze przez 2 rundy. Każde następne `[influence]` ponownie ustawia liczbę pozostałych rund na 2, ale łączna liczba nigdy nie przekracza 8. Następna wiadomość prywatna wiąże czaty na nowo.
- W tym czasie postacie z czatu Conversation kierują się czasem fabuły: godziną i datą z trackera World State w Roleplay albo tym, co pokazują jego ostatnie wiadomości. Prawdziwy zegar i dzisiejsze harmonogramy postaci nie trafiają do promptu. Postać, która według harmonogramu jest zajęta lub offline, odpowiada na twoją wiadomość bez czekania. Status, który ustawisz samodzielnie, nadal się liczy. Gdy powiązanie ustaje, prompt znów używa rzeczywistego czasu i harmonogramów. Godziny wiadomości w czacie, obecność i wiadomości autonomiczne zawsze pozostają w czasie rzeczywistym.
- Zegar obok imienia postaci u góry Conversation pokazuje, że następna wiadomość użyje czasu fabuły. Wybierz imię, żeby zobaczyć tamtejszą godzinę i liczbę pozostałych rund.
- Wiadomości wymienione w tym czasie trafiają do historii Roleplay w twojej następnej turze jako karta **Texts with**. Późniejsza rozmowa pozostaje w Conversation. Zobacz [Wiadomości trafiają do fabuły](#texts-join-the-story).
- Postacie z czatu Conversation dowiadują się, że ich wiadomości tekstowe są częścią fabuły, i są zachęcane, żeby przekazywać poleceniem `[influence]` to, co jest w niej ważne.

Prywatny czat otwarty przez Roleplay (zobacz [Pisanie do postaci z fabuły](#text-a-character-from-the-story)) zawsze jest częścią fabuły.

## Co wie drugi czat

Połączony Conversation lub prywatny czat otwarty z Roleplay czyta ostatnie 20 wiadomości Roleplay przed każdą odpowiedzią. Marinara przedstawia je jako zdarzenia: tekst narratora z osadzonymi wiadomościami, które wysłał, oraz wiersze kart, takie jak "Ylli napisał prywatnie do Raven". Narracja fabuły dociera do każdego takiego czatu. Wiadomość tekstowa, odpowiedź albo coś przekazanego dociera tylko do czatu, w którym jedna z jego postaci to wysłała lub dostała, więc prywatna wiadomość do Raven nigdy nie pojawi się w czacie grupowym, w którym Raven nie ma. **Podejrzyj prompt** pokazuje ten sam tekst, który otrzymuje odpowiedź.

<a id="story-details"></a>

### Szczegóły fabuły

**Story details** to przełącznik w sekcji **Połączone czaty** obu połączonych czatów oraz prywatnego czatu otwartego przez Roleplay. Ta opcja jest domyślnie włączona. Gdy jest włączony, Conversation zawsze zna:

- **Scenę**: miejsce, czas, datę i pogodę z trackera World State w Roleplay.
- **Jej postacie**, zgodnie z ostatnim zapisem [Character Tracker](../agents/built-in-agents.md#character-tracker) w Roleplay: nastrój, strój, obecność w bieżącej scenie i miejsce. Dla nieobecnych podaje, gdzie i kiedy fabuła ostatnio je pokazała.
- **Myśli i cele.** W czacie z jedną postacią oraz w grupie, w której każda postać odpowiada osobno (**Individual**), postać dostaje tylko własne myśli i cele. W trybie Merged (**Grouped** w czacie Conversation) powstaje jedna wspólna odpowiedź, więc prompt zawiera myśli i cele wszystkich postaci wraz z ich imionami. Gdy ponownie generujesz własną wiadomość, do promptu nie trafiają niczyje myśli ani cele.

W czacie Conversation poza fabułą wszystkie te dane są oznaczone jako część fabuły. Postacie wiedzą, co noszą, czują i myślą bohaterowie, których tam grają.

Gdy wyłączysz tę opcję, czat Conversation przestanie otrzymywać te dane, nawet jeśli później połączysz go z innym czatem Roleplay. Nadal dowiaduje się, co wydarzyło się w Roleplay, a przy odpowiedzi na wiadomość bezpośrednią nadal kieruje się czasem fabuły.

Cel pochodzi z własnego pola **Goal** lub **Goals** na karcie trackera postaci. Miejsce i czas wymagają trackera World State.

W czacie Conversation nie uruchamia się żaden tracker. Nie wymaga to dodatkowego żądania do modelu. Pola ukryte na karcie trackera lub wyłączone w ustawieniach agenta Character Tracker są pomijane. Gdy Character Tracker jest wyłączony w Roleplay, do czatu Conversation trafia tylko scena. Przy połączeniu z czatem Game ten przełącznik się nie pojawia.

<a id="cross-chat-awareness"></a>

### Funkcja Świadomość innych czatów

**Świadomość innych czatów** to przełącznik w sekcji **Połączone czaty** czatu Conversation. Jego opis brzmi "Characters know what happens in their other chats". Kiedy postać występuje w kilku czatach Conversation, potrafi pamiętać to, co wydarzyło się w pozostałych, i o tym wspominać. Marinara dobiera te czaty po wspólnej postaci, a nie po wspólnym użytkowniku. Ta opcja jest domyślnie włączona.

W prompcie każdy wiersz z innego czatu podaje, kto mówił. Odpowiedź w czacie grupowym w trybie Merged jest dzielona na jeden wiersz na postać, karta **From** z Roleplay jest odczytywana jako treść narracji, a informacje przekazane w odpowiedzi poleceniem `[influence]` są oznaczone jako przekazane. Wiadomości ukryte przed postacią pozostają przed nią ukryte także w jej pozostałych czatach.

<a id="passing-information-across-the-link"></a>

## Przekazywanie informacji przez połączenie

Postacie zapisują te polecenia w swoich wiadomościach, a Marinara usuwa je z tekstu, który widzisz. Nie musisz nic robić. Tagi `<influence>` i `<note>` też działają.

| Polecenie | Co robi |
| --- | --- |
| `[influence]` | Jednorazowa wskazówka z czatu Conversation dla połączonego czatu fabularnego albo z czatu prywatnego dla Roleplay, który go otworzył. Wykorzystuje ją najbliższa odpowiedź fabuły. Roleplay zachowuje ją w historii tej odpowiedzi, więc jest dostępna także w późniejszych turach. Gdy połączenie jest częścią fabuły, historia zapisuje też, czy wskazówka pochodzi z prywatnych wiadomości tekstowych, czy z czatu grupowego. Jeśli wygenerujesz tę odpowiedź ponownie, użyje jej znowu, a jeśli odpowiedź się nie uda, dostanie ją następna. Game używa jej raz, gdy zaczyna się następna odpowiedź. |
| `[note]` | Zapisuje trwały fakt z czatu Conversation lub z czatu prywatnego w czacie fabularnym. Zostaje w prompcie czatu fabularnego w każdej turze, dopóki go nie usuniesz. |
| `<ooc>` | Pozwala postaci z czatu Roleplay wyjść z fabuły i odpowiedzieć w połączonym czacie Conversation. Marinara publikuje tam ten tekst. |

### Notatki z rozmowy

Fakty zapisane tagiem `[note]` pojawiają się w sekcji **Notatki z rozmowy** w panelu **Ustawienia czatu** czatu fabularnego. Przy każdej notatce jest przycisk usuwania. **Clear all notes** (usunięcie wszystkich notatek) po potwierdzeniu usuwa je wszystkie i tej operacji nie da się cofnąć. Gdy nie ma żadnych notatek, sekcja informuje, że pojawią się w niej notatki objęte tagiem `[note]`.

<a id="texts-join-the-story"></a>

### Wiadomości trafiają do fabuły

Gdy połączenie jest częścią fabuły, oraz w każdym czacie prywatnym otwartym przez Roleplay, wiadomości tekstowe po wiadomości prywatnej są traktowane jako zdarzenia w tej fabule, [dopóki oba czaty są ze sobą związane](#when-the-link-is-part-of-the-story). Twoja następna tura w Roleplay najpierw dodaje nowe wiadomości do jego historii:

- Każdy czat dostaje jedną kartę nad twoją wiadomością: **Texts with Raven**, **Private texts with Raven** dla czatu prywatnego albo **Texts in** i nazwę czatu dla grupy. Wiadomości tekstowe czekające w kilku czatach docierają wszystkie naraz. Narrator czyta wiadomości tekstowe słowo w słowo, a streszczenia i wspomnienia uwzględniają je jak resztę fabuły. Nie wymaga to dodatkowego zapytania do modelu.
- Karta zawiera najnowsze 20 wiadomości od ostatniej tury i podaje, ile wcześniejszych pominęła. Długie wiadomości są skracane.
- Inne wiadomości nie są dodawane do fabuły. Gdy postać przekaże coś z nich poleceniem `[influence]`, dodawane są też twoja wiadomość i odpowiedzi na nią, i nic więcej. Działa to także wtedy, gdy między twoją wiadomością a tą odpowiedzią była twoja tura w Roleplay.
- Za pierwszym razem dodawane są tylko wiadomości tekstowe nowsze niż ostatnia odpowiedź Roleplay, żeby stary czat nie zapełnił fabuły.
- Wiadomości tekstowe, które fabuła już pokazuje, nie są dodawane ponownie: wiadomość prywatna wysłana przez narratora, wiadomość wysłana przez `/dm` i odpowiedź na nią na karcie **Text from**. Wiadomości ukryte przed AI albo przed jedną z postaci Roleplay nie są dodawane.
- Karta zachowuje wiadomości tekstowe takimi, jakie były. Późniejsza edycja lub usunięcie wiadomości w czacie jej nie zmienia. Możesz usunąć kartę, a te wiadomości tekstowe nie wrócą.
- Ponowne wygenerowanie lub kontynuowanie odpowiedzi niczego nie dodaje; nowe wiadomości tekstowe czekają na twoją następną turę. Sceny i hostowane pokoje nie dostają karty.

Połączenie poza fabułą nie dodaje do niej wiadomości.

### Podgląd informacji przekazanych przez połączenie

Karty pokazują, co wysłano z jednego czatu do drugiego. Każda ma przycisk **Open chat** (otwórz czat) prowadzący do drugiego czatu, a długi tekst ma **Show all** (pokaż wszystko). Gdy drugi czat zostanie usunięty, karta zostaje jako zapis, bez przycisku.

- **Text from Raven**, w odpowiedzi Roleplay: wiadomość prywatna wysłana przez narratora, ze zdjęciem Raven, pokazana tam, gdzie została napisana w fabule. Podaje nazwę czatu, jeśli to grupa (**Text from Raven in GalChat**), lub **Private text from Raven**, jeśli wiadomość trafiła do prywatnego czatu.
- **From** i nazwa czatu Roleplay, nad wiadomością prywatną w Conversation: wiadomość Roleplay, na którą odpowiada wiadomość prywatna.
- **Passed to** i nazwa czatu Roleplay, pod odpowiedzią Conversation: to, co odpowiedź przekazała przez `[influence]`.
- **You texted Raven**, w czacie Roleplay, z którego wysłano tekst: twoja wiadomość wysłana z fabuły przez **Text a character** lub `/dm`. Pokazuje **privately** dla czatu prywatnego albo nazwę czatu docelowego.
- **Text from Raven**, w Roleplay po twojej wiadomości: pierwsza odpowiedź Raven, z takim samym tytułem. Regeneracja odpowiedzi aktualizuje kartę.
- **Texted from** i nazwa czatu Roleplay, nad tym tekstem w Conversation: miejsce wysłania, z przyciskiem **Otwórz czat** do powrotu.
- **From your texts with Raven** w Roleplay zaraz po ostatniej odpowiedzi narratora: to, co przekazał czat Conversation. Czat grupowy w trybie Merged jest wymieniony zamiast postaci, która odpowiedziała. Karta pojawia się, gdy tylko czat Conversation przekaże informacje. Twoja następna odpowiedź Roleplay jej używa.
- **Texts with Raven**, w Roleplay nad twoją wiadomością: nowe wiadomości z tego czatu. Zobacz [Wiadomości trafiają do fabuły](#texts-join-the-story).

<a id="text-a-character-from-the-story"></a>

## Pisanie do postaci z fabuły

Żeby napisać do postaci bez opuszczania Roleplay, otwórz menu przycisku plusa obok pola wiadomości i wybierz **Text a character** (napisz do postaci) albo wpisz `/dm`. Wybierz, do kogo piszesz, i napisz wiadomość. Przy połączonym czacie Conversation lista zaczyna się też od **Everyone in the linked chat** (wszyscy w połączonym czacie): wiadomość trafia tam jak zwykła, a grupa odpowiada jak zwykle. Gdy wybierzesz jedną postać, a w połączonym czacie jest ich kilka, wiadomość zaczyna się od `@Name`, żeby ta postać odpowiedziała. **Send to** (wyślij do) pozwala wybrać **Linked chat** (połączony czat) albo **Private chat** (czat prywatny). Bez połączonego czatu Conversation albo gdy tej postaci w nim nie ma, wiadomość trafia do czatu prywatnego z nią, który Marinara tworzy za pierwszym razem.

Gdy połączony Conversation jest [poza fabułą](#out-of-character-or-part-of-the-story), wiadomości do jednej postaci zawsze trafiają do czatu prywatnego i nie ma pola **Send to**. Wiadomość do **Everyone in the linked chat** jest wtedy zwykłą wiadomością poza fabułą: grupa odpowiada jak zawsze, Roleplay nie pokazuje karty, a narrator jej nie czyta.

Dla każdej innej wiadomości:

- Tekst trafia do tego czatu jako twoja wiadomość pod kartą **From** z nazwą czatu Roleplay i stanem fabuły.
- Postać odpowiada od razu, nawet jeśli jej harmonogram mówi, że jest zajęta lub offline. Fabuła ma własny czas, więc odpowiedź pomija harmonogram postaci w czasie rzeczywistym i status, który on ustawia. Jeśli ustawisz postać na **Offline** poleceniem `/status`, też odpowie, jakby zajrzała do telefonu. W grupowym czacie Conversation odpowiada postać, którą wybrano: `@Name` kieruje grupę na nią. Na wiadomość do **Everyone in the linked chat** odpowiadają te postacie co zwykle.
- Roleplay nie odpowiada. Pokazuje kartę **You texted**, a narrator czyta tekst w następnej turze.
- Pierwsza odpowiedź postaci pojawia się w Roleplay jako karta **Text from**. Zanim się pojawi, narrator otrzymuje przy tworzeniu swoich dwóch następnych odpowiedzi informację, że postać jeszcze nie odpowiedziała, żeby nie napisał jej odpowiedzi sam.
- Czat prywatny czyta ostatnie wiadomości i scenę Roleplay tak jak połączony czat Conversation. Jego postacie mogą przekazywać informacje z powrotem do tego Roleplay poleceniami `[influence]` i `[note]`, i tylko do niego, z tymi samymi kartami co w połączonym czacie. Późniejsze wiadomości tekstowe stamtąd dołączają do fabuły przy twojej następnej turze.
- Usunięcie karty **You texted** usuwa tekst w czacie, a usunięcie tekstu usuwa kartę. Odpowiedź postaci i karta **From** pozostają, ale karta **Text from** odpowiedzi też znika. Usunięcie odpowiedzi usuwa jej kartę **Text from**; usunięcie tej karty pozostawia odpowiedź.

```text
/dm Raven "Running late, save me the window seat."
/dm private Raven Just between us.
/dm group Who wants to come hang out?
```

Przy `group` tekst trafia do wszystkich w połączonym czacie, bez wybierania postaci. Gdy czat jest poza fabułą, jest to zwykła wiadomość w tym czacie i nie należy do fabuły.

<a id="switching-between-connected-chats"></a>

## Przeskakiwanie między połączonymi czatami

Gdy połączenie istnieje, w obu czatach pojawia się przycisk **Połączony czat** (ikona podwójnej strzałki). Na komputerze zaczyna w prawym górnym rogu i można go przeciągać. W klasycznym układzie na telefonie otwórz menu **Narzędzia czatu** z trzema kropkami, otwórz **Połączony czat** i wybierz **Przełącz na** z nazwą drugiego czatu.

Żeby trzymać tę kontrolkę wewnątrz panelu Ustawienia czatu, wybierz **Przywróć w: Ustawienia czatu**. Pojawia się wtedy jako osobna sekcja **Connected chat**. Użyj przycisku wydzielania w tej sekcji, żeby znów zrobić z niej osobne okno.

## Pozostałe kontrolki w tej sekcji

- **Discord mirror** (Lustro Discord): pole z tekstem zastępczym zaczynającym się od `https://discord.com/api/webhooks/`. Wklej adres URL webhooka, żeby kopiować wiadomości czatu na kanał Discord. Zobacz [Kopiowanie wiadomości do serwisu Discord](../integrations/discord-mirror.md).
- **Allow Noodle references** (zezwolenie na odwołania do Noodle): pozwala osi czasu Noodle pobierać ostatnie wiadomości z tego czatu. Domyślnie jest wyłączony i pojawia się tylko wtedy, gdy zainstalowano Noodle.
- **Allow character DMs** (zezwolenie na wiadomości prywatne od postaci, w trybie Roleplay): pozwala postaci z czatu Roleplay rozpocząć z tobą, prosto z fabuły, nowy czat Conversation na wiadomości prywatne. Domyślnie jest wyłączony i działa nawet bez połączenia. Jeśli Roleplay jest połączony z czatem Conversation będącym częścią fabuły i postać do niego należy, wiadomość trafia tam. Pozostali piszą do ciebie w czacie prywatnym. Nad wiadomością karta **From** z nazwą czatu Roleplay pokazuje wiadomość Roleplay, na którą odpowiada. Postać czyta tę kartę jako kontekst fabuły, a nie tekst napisany przez ciebie w wiadomości prywatnej. Odpowiedź Roleplay pokazuje kartę **Text from** w miejscu wysłania wiadomości prywatnej, a narrator pamięta ją w późniejszych turach. Narrator może też wysłać wiadomość do prywatnego czatu z tą postacią zamiast do połączonego czatu.

Gdy odpowiadasz na wiadomość prywatną postaci, czat Conversation dowiaduje się, że to pisanie wiadomości tekstowych i że spotkanie z tą postacią osobiście toczy się dalej w Roleplay. Postać przekazuje to, co z tych wiadomości wynika, poleceniem `[influence]`, gdy to polecenie jest włączone, zamiast zaczynać scenę przez `[scene]`. Plany z innymi postaciami w tym samym czacie nadal mogą zacząć scenę.

## Powiązane przewodniki

- [Tryb Conversation: pierwsze kroki](../conversation/getting-started.md): wiadomości autonomiczne i harmonogramy.
- [Tryb Roleplay: pierwsze kroki](../roleplay/getting-started.md): fabularna strona połączenia.
- [Peek Prompt: co dostało AI](peek-prompt.md): sprawdzanie, co jeden czat odczytał z drugiego.
- [Komendy slash](slash-commands.md): `/dm` i pozostałe komendy.
