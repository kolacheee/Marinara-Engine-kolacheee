# Tryb Conversation: pierwsze kroki

Tryb Conversation to tryb czatu w stylu komunikatora: jedna postać lub kilka, pasek wpisywania i przewijana historia, jak w rozmowie z przyjacielem przez SMS-y. Nie ma w nim mistrza gry ani grafik scen. Postacie mogą też pisać do ciebie pierwsze, trzymać się tygodniowych harmonogramów, wysyłać selfie i grać w gry stołowe, a te funkcje istnieją tylko w tym trybie.

## Rozpocznij czat w trybie Conversation

Zanim zaczniesz: dodaj połączenie w panelu **Connections** (połączenia; zobacz [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md)) i miej co najmniej jedną postać. Persona, czyli karta postaci, która reprezentuje ciebie, jest opcjonalna (zobacz [Persony użytkownika: tworzenie i edycja](../characters/personas.md)).

1. Kliknij **Conversation** na ekranie głównym. Możesz też otworzyć czaty (**Biblioteka** w prawym górnym rogu, a potem **Czaty** u góry paska bocznego), wybrać zakładkę **Conversation** i kliknąć **Nowy**.
2. Strona **Nowa rozmowa** otwiera się w osobnej zakładce. Kliknij tytuł u góry, żeby nadać czatowi nazwę (opcjonalnie).
3. W sekcji **Kto** wybierz co najmniej jedną postać w **Rozmówcy**, a swoją personę w **Twoja persona**. **Dodaj losową postać** dodaje postać wybraną rzutem kością spośród tych, których jeszcze nie ma w czacie. Karta z pytaniami do ciebie może oferować **Utwórz swoją personę** w sekcji **Twoja persona** i zadaje pytania po kliknięciu **Start**. Zobacz [Konfiguracja gracza](../characters/interactive-onboarding.md).
4. W sekcji **Sposób mówienia** sprawdź **Model** i **Preset**. Ustawienia domyślne sprawdzają się w większości czatów.
5. Opcjonalnie: kliknij **Więcej opcji**, żeby zobaczyć **Wiadomości i komendy**, **Własny prompt** i **Parametry** (zobacz tabelę niżej).
6. Kliknij **Start** u dołu.

Jedna postać tworzy czat prywatny. Dwie lub więcej tworzą czat grupowy, bez żadnego dodatkowego trybu. Zasady kolejności wypowiedzi opisuje [Czaty grupowe w trybach Conversation i Roleplay](../chats/group-chats.md).

Jeśli to nie zadziałało: dolny pasek mówi, czego brakuje: **Wybierz model, aby rozpocząć** albo **Dodaj rozmówcę, aby rozpocząć**. Wszystko na tej stronie możesz później zmienić w **Ustawienia czatu**. **Zapisz jako domyślne** zachowuje ustawienia strony jako punkt wyjścia dla nowych rozmów.

Czat Conversation nie zaczyna się od powitania postaci (jej pola **Pierwsza wiadomość**). To ty piszesz najpierw, a <kbd>Enter</kbd> wysyła wiadomość.

## Wybierz opcje automatyzacji

Znajdziesz je w **Więcej opcji → Wiadomości i komendy**.

| Opcja | Domyślnie | Co robi |
| ----------------------- | ------- | --------------------------------------------------------------------------------- |
| **Autonomiczne wiadomości** | Włączona | Postacie piszą do ciebie pierwsze, gdy przez jakiś czas milczysz. |
| **Harmonogramy** | Wyłączona | Tworzy tygodniowy plan dnia dla każdej postaci, określający dostępność i opóźnienia odpowiedzi. |
| **Commands** (komendy) | Wyłączona | Główny przełącznik działań, które postać podejmuje sama. |

Włącz **Harmonogramy**, a potem wybierz swoją strefę czasową w polu, które się pojawi. W **Ustawienia czatu** jest ten sam przełącznik. Harmonogramy i limity odezwań opisuje [Harmonogramy postaci i wiadomości autonomiczne](schedules.md).

Zmienisz je później w **Ustawienia czatu → Autonomiczne wiadomości**. Jeśli postacie piszą zbyt często, wyłącz tam **Autonomiczne wiadomości** albo ustaw swoją obecność na **Do Not Disturb**.

## Wybierz, których komend może używać postać

Komendy to działania, które postać podejmuje sama. Nie wpisujesz ich. Po konfiguracji otwórz **Ustawienia czatu → Agents → Commands**. Główny przełącznik **Commands** steruje wszystkimi rodzinami: gdy jest wyłączony, żadna rodzina nie działa.

Każda rodzina ma własny przełącznik. Wszystkie są na początku włączone z wyjątkiem **Videos** i **Gallery Pictures**, które musisz włączyć samodzielnie. Rodziny należące do opcjonalnego agenta pokazują się dopiero po zainstalowaniu tego agenta w **Biblioteka → Agenci**.

| Rodzina | Co może zrobić postać | Wymaga agenta |
| --------------------------------- | ------------------------------------------- | -------------------------------------- |
| **Schedule Updates** | Zmienić swój aktualny status. | Nie |
| **Cross-Post** | Wysłać wiadomość do innego czatu. | Nie |
| **Memories** | Tworzyć wspomnienia dla innych postaci. | Nie |
| **Scenes** | Rozpocząć scenę z pełnym zanurzeniem. | Nie |
| **Influence** | Wpływać na połączony czat. | Nie |
| **Notes** | Zapisywać trwałe notatki dla połączonego czatu. | Nie |
| **Reactions** | Reagować na wiadomości plakietkami emoji. | Nie |
| **Gallery Pictures** | Wysłać obraz z własnej galerii. | Nie |
| **Selfies** | Poprosić o wygenerowane selfie. | Illustrator |
| **Videos** | Wysyłać krótkie wiadomości wideo. | Illustrator |
| **Music** | Odtwarzać utwory przez aktywny odtwarzacz muzyki. | Music DJ |
| **Haptics** | Sterować podłączonymi urządzeniami haptycznymi. | Haptic Feedback |
| **Calls** | Zadzwonić do ciebie. | Calls |
| **UNO** | Rozpocząć grę w UNO lub ją przyjąć. | UNO |
| **Chess** | Przyjąć wyzwanie do szachów. | Chess |
| **Poker** | Zasiąść do gry w Texas Hold'em. | Poker |
| **8-Ball Pool** | Rozstawić bile do gry w bilard. | 8-Ball Pool |
| **Tic-Tac-Toe** | Przyjąć wyzwanie do kółka i krzyżyka. | Tic-Tac-Toe |
| **Rock-Paper-Scissors** | Przyjąć partię. | Rock-Paper-Scissors |
| Inne gry, nazwane od danej gry | Rozpocznij albo zaakceptuj tę grę. | Ta gra, np. Blackjack lub Wordle |

Informacje o **Influence** i **Notes** znajdziesz w [Łączenie czatu Conversation z czatem Roleplay lub Game](../chats/connected-chats.md). Ostatnia kolumna podaje agenta, którego trzeba zainstalować z **Biblioteka → Agenci**.

**Gallery Pictures** pokazuje każdej postaci opisy najwyżej 20 najnowszych obrazów z jej własnej galerii, a postać wybiera pasujący obraz. Obrazy bez opisu oraz oznaczone jako emoji lub naklejki nie są proponowane. Dodawanie opisów opisuje sekcja [Opisywanie obrazów](../characters/galleries.md#describe-pictures).

## Twój status obecności

Twoja obecność to kolorowa plakietka na dole listy czatów. Jest taka sama w każdym czacie. Kliknij ją, aby wybrać status:

| Status | Znaczenie |
| ------------------ | ---------------------------------- |
| **Active** (aktywny) | Jesteś online. |
| **Idle** (bezczynny) | Jesteś nieobecny. |
| **Do Not Disturb** (nie przeszkadzać) | Zatrzymuje wiadomości autonomiczne. |
| **Invisible** (niewidoczny) | Ukrywa twój status przed modelami. |

Jeśli pozostajesz **Active** i przez 10 minut nic nie robisz, aplikacja ustawia **Idle**, a po twoim powrocie znów ustawia **Active**. Jeśli sam wybierzesz status, ta automatyczna zmiana zatrzymuje się, dopóki nie wybierzesz **Active** ponownie. Status **Idle** nie zatrzymuje odezwań postaci.

Obok plakietki jest pole statusu, które gdy jest puste, pokazuje "Twój status". Wpisz tam swoją bieżącą aktywność (do 120 znaków), aby postacie o niej wiedziały. Ostatnie wpisy pojawiają się w sekcji **Recent status** (ostatni status), więc możesz użyć ich ponownie. **×** obok ostatniego wpisu usuwa go z listy; bieżący status zostaje.

## Reaguj i otrzymuj powiadomienia

Użyj przycisku **Add reaction** (dodaj reakcję) przy wiadomości, aby zareagować emoji. Późniejsze odpowiedzi widzą twoją reakcję. Gdy komenda **Reactions** jest włączona, postacie mogą reagować na twoje wiadomości i na swoje nawzajem.

Gdy postać pisze w czacie, którego nie oglądasz, na krawędzi ekranu pojawia się dymek z awatarem. Kliknij go, aby otworzyć ten czat, albo kliknij jego X, aby go zamknąć. Na telefonie kilka dymków zwija się w jedną grupę, którą można stuknąć.

## Warto wiedzieć

Czat w trybie Conversation nie używa pola **First Message** karty postaci ani jej kolorów **Dialogue Highlight Color** i **Message Box Color**. Kolor **Name Display Color** nadal koloruje imię nad każdą wiadomością. Zobacz [Gdzie widać ustawione kolory](../characters/colors-and-stats.md#where-your-colors-show).

## Powiązane funkcje

- [Selfie](selfies.md): postacie wysyłają wygenerowane zdjęcia samych siebie.
- [Rozmowy audio i wideo w trybie Conversation](calls.md)
- [Gry stołowe w trybie Conversation](table-games.md): rozpocznij grę poleceniem `/uno`, `/chess`, `/poker`, `/8ball`, `/tictactoe` lub `/rps`.
- [Harmonogramy postaci i wiadomości autonomiczne](schedules.md)
- [Profile w trybie Conversation Mode (nazwa wyświetlana, About Me, zachowanie)](profiles.md)
- [Własne emoji, naklejki i GIF-y](emoji-stickers-gifs.md)
- [Łączenie czatu Conversation z czatem Roleplay lub Game](../chats/connected-chats.md)

## Rozwiązywanie problemów

| Objaw | Rozwiązanie |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Postacie piszą zbyt często | Wyłącz **Autonomiczne wiadomości**, ustaw **Do Not Disturb** albo oznacz więcej godzin jako nieobecność w [harmonogramach](schedules.md). |
| Jedna postać odpowiada na wszystko w grupie | Ustaw, kto się odzywa, w [czatach grupowych](../chats/group-chats.md). |
| Postać zapomina wcześniejszy czat | Użyj modelu z większym oknem kontekstu (ile tekstu model czyta naraz) albo dodaj kluczowe fakty do wpisu lorebooka. |
| Selfie nie przypomina postaci | Zobacz [Selfie](selfies.md). |

Więcej pomocy: [Rozwiązywanie problemów w aplikacji Marinara Engine](../TROUBLESHOOTING.md).
