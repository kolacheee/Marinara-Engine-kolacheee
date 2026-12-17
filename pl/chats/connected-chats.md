# Łączenie czatu Conversation z czatem Roleplay lub Game

Połącz czat w trybie Conversation z czatem w trybie Roleplay lub Game, żeby oba dzieliły wspólny kontekst. Typowe zastosowanie: w jednym czacie prowadzisz opowieść, a w czacie Conversation, który pozostaje z nią na bieżąco, rozmawiasz o niej poza fabułą (OOC, czyli out-of-character).

Sekcja **Połączone czaty** w panelu **Ustawienia czatu** zawiera dwie różne funkcje. Połączenie **Połączone czaty** łączy czaty jeden do jednego i tworzysz je ręcznie. **Świadomość innych czatów** to przełącznik, który działa samoczynnie i pozwala postaci pamiętać jej pozostałe czaty Conversation.

## Jak działa połączenie

Połączenie łączy jeden czat Conversation z jednym czatem Roleplay lub Game. Każdy czat może mieć w danej chwili tylko jedno połączenie.

- Czat Conversation w każdej turze automatycznie czyta ostatnie wiadomości z połączonego czatu fabularnego wraz z jego bieżącą sceną z trackera World State (miejsce, czas, data, pogoda).
- Czat fabularny nie czyta z powrotem czatu Conversation. Informacje w drugą stronę postacie przekazują za pomocą tagów, opisanych niżej.

## Podłączanie czatu Conversation do czatu Roleplay lub Game

Zanim zaczniesz: przygotuj oba czaty. Zobacz [Zarządzanie listą czatów](managing-chats.md).

1. Otwórz czat Conversation, a w nim panel **Ustawienia czatu**. Zobacz [Przegląd ustawień czatu](chat-settings.md).
2. Otwórz sekcję **Połączone czaty**.
3. Kliknij **Link to Roleplay or Game** (połączenie z czatem Roleplay lub Game).
4. Wyszukaj czat w oknie wyboru, a potem go kliknij.

Sekcja pokazuje teraz nazwę i tryb połączonego czatu oraz mały przycisk rozłączenia.

Jeśli to nie zadziałało: w oknie wyboru pojawiają się wyłącznie czaty, które nie są jeszcze połączone. Najpierw rozłącz ten drugi czat.

Żeby zacząć od czatu Game, otwórz w nim **Ustawienia czatu → Połączone czaty**, kliknij **Link to Conversation** (połączenie z czatem Conversation) i wybierz czat Conversation. Czat Roleplay nie ma przycisku łączenia. Pokazuje połączenie dopiero wtedy, gdy ono istnieje, więc utwórz je od strony czatu Conversation.

### Usuwanie połączenia

Otwórz **Ustawienia czatu → Połączone czaty** i kliknij przycisk rozłączenia (z etykietą **Disconnect**). To kasuje też oczekujące wpływy i zapisane notatki związane z tym połączeniem. Usunięcie czatu również go rozłącza.

## Podążanie za czasem Roleplay

**Follow roleplay time** to przełącznik w sekcji **Połączone czaty** czatu Conversation połączonego z czatem Roleplay lub Game. Pokazuje go też czat Conversation otwarty przez postać Roleplay wiadomością prywatną; podąża wtedy za tym czatem Roleplay. Domyślnie jest wyłączony, więc połączenie do rozmów poza fabułą działa jak wcześniej.

Po włączeniu czas spędzony z postaciami w połączonym czacie liczy się jako czas z nimi w czacie Conversation:

- Autonomiczne wiadomości czekają, gdy grasz w połączonym czacie. Nowa tura kończy trwającą serię kolejnych wiadomości, tak jak odpowiedź w czacie Conversation. Odstępy, czasy oczekiwania i limit dzienny pozostają bez zmian.
- Autonomiczne wiadomości nie mówią już postaciom, że milczysz lub jesteś poza czatem.
- **Ostatni kontakt** na karcie obecności uwzględnia wiadomości postaci w połączonym czacie.
- Połączenie staje się częścią fabuły. Zobacz [Kiedy połączenie jest częścią fabuły](#when-the-link-is-part-of-the-story).

## Kiedy połączenie jest częścią fabuły

Połączenie czatów Conversation i Roleplay jest częścią fabuły, gdy w czacie Conversation włączono **Follow roleplay time** lub w czacie Roleplay włączono **Allow character DMs**. Conversation to wtedy wiadomości tekstowe między tobą a postaciami fabuły, a nie rozmowa o niej z zewnątrz:

- Roleplay otrzymuje przekazywane informacje jako wiadomości tekstowe znane postaciom, a nie notatki spoza fabuły.
- Roleplay nie udostępnia już postaciom tagu `<ooc>`.
- Postacie Conversation dowiadują się, że ich wiadomości są częścią fabuły, gdy przekazują coś przez `<influence>`.

## Funkcja Świadomość innych czatów

**Świadomość innych czatów** to przełącznik w sekcji **Połączone czaty** czatu Conversation. Jego opis brzmi "Characters know what happens in their other chats". Kiedy postać występuje w kilku czatach Conversation, potrafi pamiętać to, co wydarzyło się w pozostałych, i o tym wspominać. Marinara dobiera te czaty po wspólnej postaci, a nie po wspólnym użytkowniku. Przełącznik jest domyślnie włączony i nie wymaga połączenia.

## Przekazywanie informacji przez połączenie

Postacie zapisują te tagi w swoich wiadomościach. Nie musisz nic robić. W ten sposób oba czaty komunikują się ze sobą.

| Tag | Co robi |
| --- | --- |
| `<influence>` | Jednorazowa wskazówka z czatu Conversation dla połączonego czatu fabularnego. Korzysta z niej następna odpowiedź fabularna. Roleplay zachowuje ją w historii tej odpowiedzi, więc późniejsze tury nadal ją znają; regeneracja odpowiedzi używa jej ponownie, a po błędzie dostaje ją następna odpowiedź. Game używa jej raz, gdy zaczyna się następna odpowiedź. |
| `<note>` | Zapisuje trwały fakt z czatu Conversation w czacie fabularnym. Zostaje w prompcie czatu fabularnego w każdej turze, dopóki go nie usuniesz. |
| `<ooc>` | Pozwala postaci z czatu Roleplay wyjść z fabuły i odpowiedzieć w połączonym czacie Conversation. Marinara publikuje tam ten tekst. |

### Podgląd informacji przekazanych przez połączenie

Karty pokazują, co przeszło z jednego czatu do drugiego. Każda ma przycisk **Otwórz czat** prowadzący do drugiego czatu, a długi tekst ma **Pokaż wszystko**. Po usunięciu drugiego czatu karta pozostaje jako zapis bez przycisku.

- **Text from Raven**, w odpowiedzi Roleplay: wiadomość prywatna wysłana przez narratora, ze zdjęciem Raven, pokazana tam, gdzie została napisana w fabule.
- **From** i nazwa czatu Roleplay, nad wiadomością prywatną w Conversation: wiadomość Roleplay, na którą odpowiada wiadomość prywatna.
- **Passed to** i nazwa czatu Roleplay, pod odpowiedzią Conversation: to, co odpowiedź przekazała przez `<influence>`.
- **You texted Raven**, w czacie Roleplay, z którego wysłano tekst: twoja wiadomość wysłana z fabuły przez **Text a character** lub `/dm`. Pokazuje **privately** dla czatu prywatnego albo nazwę czatu docelowego.
- **Texted from** i nazwa czatu Roleplay, nad tym tekstem w Conversation: miejsce wysłania, z przyciskiem **Otwórz czat** do powrotu.
- **From your texts with Raven**, w Roleplay zaraz po ostatniej odpowiedzi narratora: to, co przekazał czat Conversation. Pojawia się od razu po wysłaniu. Następna odpowiedź Roleplay korzysta z tego i widzi kilka ostatnich wiadomości, które do tego doprowadziły, aż do wiadomości prywatnej Raven, jeśli to odpowiedź na nią.

### Pisanie do postaci z fabuły

Żeby napisać do postaci bez opuszczania Roleplay, otwórz menu plusa obok pola wiadomości i wybierz **Text a character** lub wpisz `/dm`. Wybierz odbiorcę i napisz tekst. Przy połączonym czacie Conversation listę otwiera też **Everyone in the linked chat**: tekst trafia tam jak zwykła wiadomość, a grupa odpowiada jak zawsze. Gdy wybierzesz jedną postać, a połączony czat ma ich kilka, tekst zaczyna się od `@Name`, żeby odpowiedziała ta postać. Przy połączonym czacie Conversation pole **Send to** pozwala wybrać **Linked chat** lub **Private chat**; bez połączenia lub gdy postaci nie ma w połączonym czacie tekst trafia do prywatnego czatu z nią, który Marinara tworzy za pierwszym razem.

- Tekst trafia do tego czatu jako twoja wiadomość pod kartą **From** z nazwą czatu Roleplay i stanem fabuły.
- Postać odpowiada od razu, nawet jeśli według harmonogramu jest zajęta. W grupowym czacie Conversation odpowiada wybrana postać: `@Name` wskazuje ją grupie. Na tekst do **Everyone in the linked chat** odpowiadają zwykli rozmówcy.
- Roleplay nie odpowiada. Pokazuje kartę **You texted**, a narrator czyta tekst w następnej turze.
- Prywatny czat czyta ostatnie wiadomości i scenę Roleplay tak jak połączony czat Conversation, ale nic z tej rozmowy nie wraca do fabuły.
- Usunięcie karty **You texted** usuwa tekst w czacie, a usunięcie tekstu usuwa kartę. Odpowiedź postaci i karta **From** pozostają.

```text
/dm Raven "Running late, save me the window seat."
/dm private Raven Just between us.
/dm group Who wants to come hang out?
```

Przy `group` tekst trafia do wszystkich w połączonym czacie, bez wybierania postaci.

### Notatki z rozmowy

Fakty zapisane tagiem `<note>` pojawiają się w sekcji **Notatki z rozmowy** w panelu **Ustawienia czatu** czatu fabularnego. Przy każdej notatce jest przycisk usuwania. **Clear all notes** (usunięcie wszystkich notatek) po potwierdzeniu usuwa je wszystkie i tej operacji nie da się cofnąć. Gdy nie ma żadnych notatek, sekcja informuje, że pojawią się w niej notatki objęte tagiem `<note>`.

## Przeskakiwanie między połączonymi czatami

Gdy połączenie istnieje, w obu czatach pojawia się przycisk **Połączony czat** (ikona podwójnej strzałki). Na komputerze zaczyna w prawym górnym rogu i można go przeciągać. W klasycznym układzie na telefonie otwórz menu **Narzędzia czatu** z trzema kropkami, otwórz **Połączony czat** i wybierz **Przełącz na** z nazwą drugiego czatu.

Żeby trzymać tę kontrolkę wewnątrz panelu Ustawienia czatu, wybierz **Przywróć w: Ustawienia czatu**. Pojawia się wtedy jako osobna sekcja **Connected chat**. Użyj przycisku wydzielania w tej sekcji, żeby znów zrobić z niej osobne okno.

## Pozostałe kontrolki w tej sekcji

- **Discord webhook URL** (adres URL webhooka Discord): pole bez etykiety, z samym tekstem zastępczym, który zaczyna się od `https://discord.com/api/webhooks/`. Wklej adres URL webhooka, żeby kopiować wiadomości czatu na kanał Discord. Ta funkcja ma własny przewodnik.
- **Allow Noodle references** (zezwolenie na odwołania do Noodle): pozwala osi czasu Noodle pobierać ostatnie wiadomości z tego czatu. Domyślnie jest wyłączony i pojawia się tylko wtedy, gdy zainstalowano Noodle.
- **Allow character DMs** (zezwolenie na wiadomości prywatne od postaci, w trybie Roleplay): pozwala postaci z czatu Roleplay rozpocząć z tobą, prosto z fabuły, nowy czat Conversation na wiadomości prywatne. Domyślnie jest wyłączony i działa nawet bez połączenia. Jeśli Roleplay jest połączony z czatem Conversation, wiadomość trafia tam. Nad wiadomością karta **From** z nazwą czatu Roleplay pokazuje wiadomość Roleplay, na którą odpowiada. Postać czyta tę kartę jako kontekst fabuły, a nie tekst napisany przez ciebie w wiadomości prywatnej. Odpowiedź Roleplay pokazuje kartę **Text from** w miejscu wysłania wiadomości prywatnej, a narrator pamięta ją w późniejszych turach. Narrator może też wysłać wiadomość do prywatnego czatu z tą postacią zamiast do połączonego czatu.

Gdy odpowiadasz na wiadomość prywatną postaci, Conversation otrzymuje informację, że to wymiana tekstów, a spotkanie z tą postacią osobiście trwa dalej w Roleplay. Przekazuje to przez `<influence>`, gdy tag jest włączony, zamiast zaczynać scenę przez `[scene]`. Plany z innymi postaciami w tym samym czacie nadal mogą rozpocząć scenę.
