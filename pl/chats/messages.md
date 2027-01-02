# Działania na wiadomości: edycja, usuwanie, swipe'y, ponowne generowanie

Każda wiadomość, twoja albo napisana przez AI, ma pasek narzędzi. Służy on do edycji, usuwania, ponownego generowania i ukrywania pojedynczej wiadomości oraz do tworzenia od niej gałęzi.

Na komputerze najedź kursorem na wiadomość, żeby pokazać jej pasek narzędzi. W trybie Roleplay zawiera **Edytuj**, **Kopiuj**, **Utwórz gałąź stąd** i **⋯** (**Więcej działań**), a pod odpowiedzią znajdują się **Wygeneruj ponownie** i strzałki swipe'ów. W trybie Conversation zawiera szybkie reakcje, **Odpowiedz** i **⋯**, a **Edytuj** znajduje się w menu **⋯**. Przy najnowszej odpowiedzi **Wygeneruj ponownie** i strzałki swipe'ów są widoczne bez wskazywania jej. Na telefonie lub tablecie naciśnij i przytrzymaj wiadomość: te same działania otworzą się w wysuwanym panelu. Pod najnowszą odpowiedzią są też **Wygeneruj ponownie**, strzałki swipe'ów i **⋯**; **⋯** otwiera ten panel jednym dotknięciem (przydatne z VoiceOver lub TalkBack, gdzie dwukrotne dotknięcie działa jak pojedyncze).

Gdy czytasz najnowszą wiadomość, czat pozostaje przy niej po zmianie rozmiaru okna, obróceniu tabletu lub wydłużeniu odpowiedzi po edycji. Przewiń w górę, a nad polem wiadomości pojawi się okrągły przycisk ze strzałką **Przejdź do najnowszej wiadomości**, który przeniesie cię z powrotem na dół.

## Pasek narzędzi wiadomości

Najczęściej używane:

- **Edit** (edycja) zmienia tekst wiadomości.
- **Regenerate** (ponowne generowanie) prosi model o nową wersję odpowiedzi AI. Każda taka wersja to swipe.
- **Delete** (usunięcie) usuwa wiadomość.

Przyciski są ikonami. Ich etykiety podaje tabela poniżej. Niektóre pojawiają się tylko w określonych sytuacjach.

| Przycisk | Do czego służy |
| --- | --- |
| **Copy** (kopiowanie) | Kopiuje tekst wiadomości. |
| **Edit** | Otwiera wiadomość do edycji. |
| **Regenerate** | Tworzy nowy swipe (kolejną wersję odpowiedzi). Tylko na wiadomościach AI. Także na twoich wiadomościach w trybie Roleplay i na twoich wiadomościach utworzonych przez Impersonate w trybie Conversation. |
| **Delete** | Usuwa wiadomość. |
| **Translate** (tłumaczenie) / **Hide translation** (ukrycie tłumaczenia) | Tłumaczy wiadomość na twój język, a potem chowa tłumaczenie. |
| **Add reaction** (dodanie reakcji) | Otwiera wybór emoji. Tylko w trybie Conversation. |
| **Zmień mówiącego** | Tylko w czatach grupowych. Przypisuje wiadomość AI innej postaci, a w trybie Roleplay także narratorowi. Zobacz [Zmiana autora wiadomości](#change-who-said-a-message). |
| **Hide from AI** (ukrycie przed AI) / **Unhide from AI** (odkrycie przed AI) | Wstrzymuje lub wznawia wysyłanie tej wiadomości do modelu. W czacie grupowym w trybie Roleplay ma nazwę **Wybierz, przed kim to ukryć** i otwiera wybór postaci. |
| **Bookmark, pin or note** (dodaj zakładkę, przypnij lub dodaj notatkę) | Dodaje wiadomość do zakładek, przypina ją, żeby zostawała w prompcie także poza limitem historii (do 10 na czat), albo dodaje **Private note** (prywatną notatkę). Model nigdy nie widzi notatki, chyba że włączysz **Narrator widzi notatkę**. Działa to w czatach z jedną postacią i w czatach grupowych, w których postacie odpowiadają osobno. |
| **Maski** | Tylko w trybie Roleplay, gdy komenda **Maski** jest włączona. Pokazuje prawdę ukrytą za określeniami maskującymi w wiadomości, żeby można było ją przeczytać, zmienić lub usunąć. Zobacz [Ukrywanie prawdy za określeniem](../roleplay/commands.md#hide-a-truth-behind-a-phrase). |
| **Branch from here** (utworzenie gałęzi stąd) | Kopiuje czat aż do tej wiadomości do nowej gałęzi. Niedostępne w czatach sceny. |
| **Clone from here** (klonowanie od tego miejsca) | Kopiuje czat sceny aż do tej wiadomości do nowego czatu w trybie Roleplay. Tylko w czatach sceny. |
| **Peek prompt** (podejrzenie promptu) | Pokazuje dokładny prompt tej odpowiedzi. Tylko na najnowszej wiadomości AI. |
| **Stored guidance** (zapisana wskazówka) | Pokazuje wskazówkę, która pokierowała tą odpowiedzią. Tylko przy odpowiedziach powstałych na podstawie wskazówki albo przez Impersonate. |
| **View model thoughts** (podgląd myśli modelu) | Otwiera ukryte rozumowanie modelu. Tylko wtedy, gdy model zwrócił rozumowanie. |
| **Show original before rewrite** (pokazanie oryginału) / **Show rewritten version** (pokazanie wersji przepisanej) | Przełącza między tekstem oryginalnym a przepisanym, gdy agent (pomocnik działający obok odpowiedzi) przepisał wiadomość. |
| **Oznacz jako nowy początek** | Tylko w trybie Roleplay. Gdy włączona jest funkcja Advanced Memory (pamięć długoterminowa aplikacji Marinara Engine), pamięć modelu o czacie zaczyna się od tej wiadomości. Zobacz [Memory Recall i podsumowania czatu](../agents/memory.md). |
| **Wstrzymaj czytanie** / **Wznów czytanie** / **Czytaj od nowa** | Steruje odczytem na głos, gdy włączona jest funkcja Text to Speech (synteza mowy, czyli głos czytający wiadomości) i trwa odczyt. |

Więcej: [Peek Prompt](peek-prompt.md), [Gałęzie czatu](branches.md), [Sceny](../roleplay/scenes.md) (czat sceny to krótki czat w trybie Roleplay odgałęziony od innego czatu), [Tłumaczenie wiadomości](../integrations/message-translation.md), [Konfiguracja syntezy mowy (TTS)](../media/tts-setup.md), [Sterowane generowanie i Impersonate](guided-and-impersonate.md), [prywatne notatki](../roleplay/commands.md#your-private-notes).

## Edytowanie wiadomości

1. Otwórz wiadomość do edycji:
   - W trybie Roleplay kliknij **Edytuj** (ołówek) przy wiadomości.
   - W trybie Conversation kliknij **⋯** (**Więcej działań**) przy wiadomości, a potem **Edytuj**.
   - Na telefonie lub tablecie przytrzymaj wiadomość i dotknij **Edytuj**.
2. Zmień tekst.
3. Kliknij **Zapisz** (**zapisz** w trybie Conversation) albo naciśnij <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> na komputerze Mac). Sam <kbd>Enter</kbd> zaczyna nowy wiersz. Na komputerze przyciski pokazują klawisze: **Esc anuluj** i **Ctrl+Enter zapisz**.
4. Aby zakończyć bez zapisywania, kliknij **Anuluj** (**anuluj** w trybie Conversation) albo naciśnij <kbd>Esc</kbd>.

Dwa ustawienia w **Ustawienia → Czatowanie → Edycja i swipe'y** pozwalają szybciej zacząć edycję. Oba są domyślnie włączone.

- **Strzałka w górę edytuje ostatnią wiadomość**: naciśnij <kbd>Up</kbd>, gdy pole wiadomości jest puste, żeby edytować najnowszą wiadomość, swoją lub AI. <kbd>Ctrl</kbd>+<kbd>Up</kbd> edytuje zamiast tego twoją ostatnią wiadomość. Kursor zaczyna na końcu tekstu, a zapisanie lub anulowanie przenosi cię z powrotem do pola wiadomości.
- **Podwójne kliknięcie edytuje wiadomości**: kliknij dwukrotnie albo dotknij dwukrotnie wiadomości w trybie Roleplay.

<a id="delete-a-message"></a>

## Usuwanie wiadomości

1. Kliknij **Delete** na wiadomości. Otwiera się okno **Usuń wiadomość**.
2. Wybierz jedną z opcji.

| Opcja | Do czego służy |
| --- | --- |
| **Delete only this swipe (1/3)** (usunięcie tylko tego swipe'a) | Usuwa swipe, który właśnie widzisz. Pojawia się tylko wtedy, gdy wiadomość ma więcej niż jeden swipe. |
| **Delete all other swipes** (usunięcie wszystkich pozostałych swipe'ów) | Zachowuje oglądany swipe i usuwa resztę. Pojawia się tylko wtedy, gdy wiadomość ma więcej niż jeden swipe. |
| **Delete this message** (usunięcie tej wiadomości) | Usuwa wiadomość razem ze wszystkimi jej swipe'ami. |
| **Delete more** (usunięcie kolejnych) | Zaznacza tę wiadomość i każdą poniżej, a potem otwiera pasek zaznaczania. |
| **Cancel** | Zamyka okno. |

Na pasku zaznaczania klikaj wiadomości, żeby dodać je do zaznaczenia. **Zaznacz wszystkie wiadomości powyżej** i **Zaznacz wszystkie wiadomości poniżej** rozszerzają zaznaczenie, **Odznacz wszystko** je czyści, a **Usuń zaznaczone** usuwa zaznaczone wiadomości. Pasek pokazuje, ile wiadomości jest zaznaczonych.

Usunięte wiadomości trafiają do kosza czatu. Aby przywrócić wiadomość, kliknij **Cofnij** w powiadomieniu albo użyj **Przywróć** w zakładce **Kosz** wyszukiwania wiadomości czatu w ciągu 30 dni.

## Swipe'y: alternatywne odpowiedzi

Swipe to jedna wersja odpowiedzi AI. Jedna wiadomość może mieścić kilka swipe'ów, więc da się porównać odpowiedzi i zostawić tę, która ci się podoba. W trybach Conversation i Roleplay odpowiedzi AI mają kontrolkę swipe'ów, która pokazuje aktywny swipe i łączną liczbę, na przykład "2/4". Żeby pojawiała się dopiero, gdy wiadomość ma co najmniej dwa swipe'y, wyłącz **Zawsze pokazuj menu swipe'ów** w **Ustawienia → Wygląd**.

- **Previous swipe** (poprzedni swipe) i **Next swipe** (następny swipe) przechodzą po kolejnych swipe'ach.
- Pole liczbowe przenosi do wybranego swipe'a. Wpisz numer i naciśnij <kbd>Enter</kbd>. Etykieta pola to **Jump to swipe 1-N**.
- Gdy widzisz najnowszy swipe, przycisk do przodu zmienia się w **Generate next swipe** (wygenerowanie kolejnego swipe'a) i tworzy nowy swipe.

Ostatniego swipe'a nie da się usunąć. Aplikacja zgłasza wtedy "Cannot delete the last remaining swipe". Użyj zamiast tego opcji **Usuń tę wiadomość**.

<a id="touch-gestures"></a>

## Gesty dotykowe

W nowym układzie na telefonie lub tablecie przesunięcia i długie naciśnięcia zastępują przyciski, które na komputerze pojawiają się po najechaniu kursorem.

- **Przesuń najnowszą odpowiedź** w lewo lub w prawo, żeby przełączać się między jej swipe'ami. Przesunięcie w lewo za ostatni wariant wyświetla pytanie "Wygenerować nową odpowiedź?", zanim powstanie nowa, bo nowa odpowiedź wymaga żądania.
- **Przesuń tytuł** na górnym pasku w lewo lub w prawo, żeby przełączać się między otwartymi kartami. Ekran główny liczy się jako karta przed pierwszą z nich. Działa to w układzie telefonu, którego tablet używa w pionie; w poziomie tablet pokazuje zamiast tego pasek kart.
- **Przesuń czat** na liście czatów w lewo, żeby pokazać opcje **Przypnij**, **Zmień nazwę**, **Tagi** i **Usuń**.
- **Naciśnij i przytrzymaj wiadomość**, żeby zobaczyć jej działania: Wygeneruj ponownie, Edytuj, Kopiuj, Utwórz gałąź i pozostałe. Przytrzymanie wiadomości nie zaznacza jej tekstu. Aby skopiować część wiadomości, otwórz **Edytuj** i zaznacz tam słowa. Przy najnowszej odpowiedzi **⋯** pod nią otwiera te same działania jednym dotknięciem.
- **Naciśnij i przytrzymaj czat** na liście czatów, żeby zobaczyć te same działania.

Wyłącz gesty przesuwania opcją **Gesty przesuwania na ekranach dotykowych** w **Ustawienia › Gesty dotykowe** na telefonie albo na końcu **Ustawienia › Ogólne** na tablecie. Przytrzymanie działa niezależnie od tego ustawienia. Zobacz [Skróty i gesty](../home/shortcuts-and-gestures.md#turning-swipes-off).

Przy pierwszym uruchomieniu aplikacji Marinara Engine na telefonie, tablecie lub komputerze krótkie oprowadzenie pokazuje, gdzie co jest na danym urządzeniu, w tym gesty na ekranach dotykowych. Po pierwszej odpowiedzi czatu może pojawić się krótka wskazówka; czat pokazuje najwyżej jedną podczas wizyty. Pomoc dla każdego trybu otwiera się przez **Co jest na tym ekranie?** w Ustawieniach czatu (zobacz [Pomoc dla każdego trybu czatu](../home/tutorial.md#help-for-each-chat-mode)). Oprowadzenie możesz uruchomić ponownie, a wskazówki zresetować w **Ustawienia › Ogólne › Potwierdzenia i pomoc › Przewodniki**.

## Czytanie starszych wiadomości

Czat otwiera się na najnowszych wiadomościach. W trybach Conversation i Roleplay przewiń na samą górę, a kolejne starsze wiadomości wczytają się same, dwukrotnie. Potem przewijaj dalej ponad górną krawędź albo pociągnij palcem w dół. Obok **Ciągnij dalej** wypełnia się pierścień. Gdy pojawi się **Puść, aby wczytać**, puść. Możesz też kliknąć **Wczytaj więcej** u góry. Pozostaniesz w tym samym miejscu.

W długim czacie Marinara wyświetla tylko jego część naraz. Gdy cofniesz się daleko, przyciski **Pokaż nowsze** i **Najnowsze** u dołu przeniosą cię z powrotem do nowszych wiadomości. Liczbę wiadomości wczytywanych naraz zmienisz opcją **Wiadomości na stronę** w **Ustawienia → Czatowanie**.

<a id="regenerate-continue-and-retry"></a>

## Ponowne generowanie, kontynuacja i ponowna próba

Te trzy działania wyglądają podobnie, ale robią co innego.

| Działanie | Wynik |
| --- | --- |
| **Regenerate** | Nowy swipe. Oryginał zostaje zachowany. Na ekranie dotykowym aplikacja pyta "Wygenerować nową odpowiedź?" tylko za pierwszym razem, a na komputerze nigdy; po wybraniu **Generuj** nie pyta ponownie (przywróć pytanie opcją **Pytaj przed regenerowaniem na ekranach dotykowych** w **Ustawienia › Czatowanie › Edycja i swipe'y**). Gdy opcja **Kieruj wariantami i regeneracją tekstem z pola czatu** jest włączona, a pole wiadomości zawiera tekst, przycisk nosi nazwę **Wygeneruj ponownie (z kierowaniem)**. |
| **Pisz dalej** (lub `/continue`) | Dalszy tekst w tej samej wiadomości, bez nowego swipe'a. |
| **Send** (wysłanie) przy pustym polu | Świeża odpowiedź. |

### Kontynuowanie odpowiedzi

Otwórz **⋯** przy ostatniej odpowiedzi AI i wybierz **Pisz dalej** (na telefonie lub tablecie przytrzymaj wiadomość). Model podejmuje wątek tam, gdzie urwała się jego ostatnia odpowiedź, a nowy tekst pojawia się stopniowo w tej samej wiadomości, w oglądanym swipe'ie. Pisz dalej pojawia się tylko przy ostatniej wiadomości czatu, jeśli jest ona odpowiedzią AI.

Aby Pisz dalej było widoczne przy wiadomości, wybierz je w **Ustawienia → Czatowanie → Przyciski wiadomości**. Przycisk znajduje się pod wiadomością, obok **Wygeneruj ponownie**.

Możesz też wpisać `/continue` (albo `/cont`) w polu wpisywania i wysłać:

```text
/continue
```

Marinara wstawia pustą linię przed nowym tekstem. Aby doklejać go wprost do ostatniego znaku, wyłącz **Ustawienia → Czatowanie → Odpowiedzi → Dodawaj nowy wiersz przed tekstem Pisz dalej**.

### Ponowna próba przy pustym polu

Jeśli ostatnia wiadomość jest twoja, a pole wpisywania jest puste, przycisk **Send** zamiast wysyłać, ponawia próbę. W trybie Roleplay **Send** przy pustym polu rozpoczyna też nową turę już po odpowiedzi AI. Nigdy nie dopisuje niczego do poprzedniej odpowiedzi. Zobacz [Wysyłanie wiadomości i streaming](sending-and-streaming.md#retry-without-retyping).

## Ukrywanie wiadomości przed AI

Kliknij **Hide from AI**, żeby w kolejnych turach wiadomość nie trafiała do promptu. Nadal ją widzisz, z etykietą **Hidden from AI** (ukryte przed AI). Kliknij **Unhide from AI**, żeby znów ją wysyłać.

W czacie grupowym w trybie Roleplay ta opcja ma nazwę **Wybierz, przed kim to ukryć** (albo **Zmień, przed kim to jest ukryte**, gdy wiadomość jest już ukryta) i otwiera wybór awatarów. Wybierz awatar grupy, żeby ukryć wiadomość przed wszystkimi, albo jedną lub kilka postaci, żeby ukryć ją tylko przed nimi. Znacznik z przekreślonym okiem na wiadomości pokazuje, kto jej nie widzi. W czacie z jedną postacią przycisk od razu ukrywa albo odkrywa wiadomość.

Jeśli ukryjesz wiadomość przed jedną postacią, a wiadomość zawiera szept do niej, ta postać nadal dostaje ten szept, ale nie resztę wiadomości. Ukrycie przed wszystkimi usuwa też szepty. Zobacz [Szepty i sekrety](../roleplay/commands.md#whispers-and-secrets).

Aby ukryć zakres wiadomości, użyj komend `/hide` i `/unhide`. Zobacz [Lista komend slash](slash-commands.md). Numery wiadomości zaczynają się od 1 przy pierwszej wiadomości.

Gdy w funkcji Advanced Memory włączona jest opcja **Decyduj, kto widzi nowe wiadomości**, nowe wiadomości w czacie grupowym, w którym postacie odpowiadają po kolei, są automatycznie ukrywane przed nieobecnymi postaciami. Twój własny wybór zawsze ma pierwszeństwo. Zobacz [Decydowanie, kto widzi nowe wiadomości](../agents/advanced-memory.md#deciding-who-sees-new-messages).

<a id="change-who-said-a-message"></a>

## Zmiana autora wiadomości

W czacie grupowym możesz przypisać wiadomość AI komuś innemu bez jej usuwania.

1. Otwórz **⋯** (**Więcej działań**) przy wiadomości i kliknij **Zmień mówiącego**. Na komputerze możesz też kliknąć wiadomość prawym przyciskiem myszy.
2. Wybierz postać. W trybie Roleplay możesz też wybrać **Narrator**.

Wiadomość pokazuje nowego autora, a w późniejszych turach jest czytana jako jego wypowiedź. Tekst, swipe'y, rozumowanie i czas pozostają bez zmian.

- Razem z wiadomością zmieniają się wszystkie swipe'y, które ma w tej chwili, także napisane przez różnych autorów. Swipe wygenerowany później należy do tego, kto go napisze.
- Jeśli wiadomość była ukryta przed wybraną postacią, ta postać może ją znowu czytać.
- Wiadomość **Grouped** (grupowo) w trybie Conversation, która podaje w tekście imiona mówiących, nie ma przycisku **Change speaker**. Zamiast tego zmień imiona w tekście.

## Otwieranie karty postaci z wiadomości

Kliknij lub dotknij zdjęcia postaci obok jej wiadomości, żeby zobaczyć je w pełnym rozmiarze. Przycisk **Otwórz kartę postaci {name}** (ikona osoby) w przeglądarce zdjęcia zamyka ją i otwiera kartę tej postaci, dzięki czemu możesz edytować postać bez przechodzenia przez ustawienia czatu. W odpowiedzi grupowej z obracającymi się zdjęciami otwiera postać widoczną w chwili dotknięcia.

<a id="message-display-toggles"></a>

## Przełączniki wyświetlania wiadomości

Znajdują się w **Ustawienia → Czatowanie → Informacje o wiadomości**.

| Przełącznik | Domyślnie | Co pokazuje |
| --- | --- | --- |
| **Show message numbers** (pokazywanie numerów wiadomości) | Wyłączony | Numer na każdej wiadomości – te same numery, których używają `/goto`, `/hide` i `/unhide`. |
| **Show token usage on messages** (pokazywanie zużycia tokenów na wiadomościach) | Wyłączony | Tokeny promptu i odpowiedzi dla każdej odpowiedzi AI (token to mały kawałek tekstu, który liczy model), a jeśli dane są dostępne, także trafienia w pamięci podręcznej i czas odpowiedzi. |
| **Show model name on messages** (pokazywanie nazwy modelu na wiadomościach) | Wyłączony | Model, który napisał każdą odpowiedź. |
| **Show when older messages were left out** (pokazywanie, kiedy pominięto starsze wiadomości) | włączone | Informację pod odpowiedzią, na przykład "1109 older messages not sent", gdy starsze wiadomości nie zmieściły się w prompcie. Informacje o uciętej albo pustej odpowiedzi pokazują się zawsze. |

## Powiązane przewodniki

- [Wysyłanie wiadomości i odpowiedzi strumieniowe](sending-and-streaming.md): wysyłanie, zatrzymywanie i ponawianie odpowiedzi.
- [Gałęzie czatu](branches.md): **Utwórz gałąź od tego miejsca** i lista gałęzi.
- [Sterowane generowanie i Impersonate](guided-and-impersonate.md): sterowane ponowne generowanie i zapisane wskazówki.
- [Komendy slash](slash-commands.md): `/continue`, `/hide`, `/unhide` i `/goto`.
