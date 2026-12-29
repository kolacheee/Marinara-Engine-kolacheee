# Wybór persony w czacie

Każdy czat ma własną personę, czyli kartę postaci, która cię reprezentuje. Możesz ją wybrać w panelu Ustawienia czatu, podczas tworzenia czatu albo szybkim przełącznikiem obok pola wiadomości.

Zanim zaczniesz: utwórz personę. Zobacz [Persony](personas.md).

Wybór dotyczy tylko tego czatu, więc różne czaty mogą używać różnych person. Wybierz **None** (brak), żeby nie używać persony. AI nazywa cię wtedy "User" i nie dostaje żadnych szczegółów persony. Dotyczy to trybów Conversation, Roleplay i Game Mode.

## Szybkie przełączanie w otwartym czacie

To najszybszy sposób. Na komputerze przycisk persony to mały okrągły przycisk z awatarem obok pola wiadomości. Jego podpowiedź pokazuje nazwę persony albo napis **Wybierz personę**, gdy żadna persona nie jest ustawiona (przycisk pokazuje wtedy ikonę osoby). W otwartym menu wiersz **Brak** ma napis **Nie wybrano persony**.

1. Kliknij przycisk z awatarem. Otwiera się menu o nazwie **Personas** (persony).
2. Kliknij personę, żeby przełączyć się od razu, albo kliknij **None**, żeby nie używać persony.

Persony są pogrupowane według folderów. Te bez folderu pojawiają się w grupie **Bez grupy**. Przycisk **Nowa persona** na końcu listy tworzy personę bez wychodzenia z czatu: wpisz nazwę i wybierz **Utwórz personę**. Nowa persona staje się personą tego czatu, a ty pozostajesz w czacie. W komunikacie, który się pojawi, wybierz **Edytuj szczegóły**, żeby otworzyć jej stronę i ją wypełnić.

Na telefonie przełączanie person dzieli menu z przełączaniem modeli. Dotknij przycisku **Model i persona** obok pola wiadomości (pokazuje inicjał persony albo ikonę osoby, gdy żadna persona nie jest ustawiona), a potem otwórz zakładkę **Persony**. Zakładka **Modele** jest w tym samym menu.

Przełączenie persony w trakcie czatu nie zmienia wcześniejszych wiadomości. Każda już wysłana wiadomość zachowuje personę, z którą ją wysłano.

## Z panelu Ustawienia czatu

1. Otwórz **Ustawienia czatu** przyciskiem w prawym górnym rogu czatu, chyba że przycisk przeniesiono w inne miejsce.
2. Znajdź sekcję **Persona**. Jej tekst pomocy zaczyna się od "Your persona defines who you are in this chat."
3. Kliknij **Wybierz personę**. Gdy persona jest już ustawiona, przycisk ma napis **Zmień personę**. Wcześniej sekcja pokazuje napis "Nie wybrano persony."
4. Wyszukaj personę w oknie wyboru (tekst zastępczy **Search personas**) i ją kliknij.

Żeby wyczyścić wybór persony, kliknij X obok niej albo wybierz **None** w oknie wyboru.

Jeśli to nie zadziałało: możesz wybrać tylko te persony, które już utworzono. Najpierw utwórz personę albo użyj opcji **Utwórz swoją personę** w oknie wyboru (zobacz [Konfiguracja gracza](interactive-onboarding.md)).

W trybie Game Mode ta sekcja opisuje twoją drużynę w grze, ale nadal ma etykietę **Persona**.

<a id="color-your-name-in-messages"></a>

### Kolor imienia w wiadomościach

W czacie Roleplay sekcja **Persona** ma opcję **Koloruj imię persony w tekście**. Nadaje ona imieniu persony, jej nazwie wyświetlanej w trybie Conversation oraz wpisom **Other names** (inne nazwy) w wiadomościach kolor imienia persony. Dopóki nie zmienisz tej opcji, dziedziczy ustawienie **Koloruj imiona postaci w tekście** z sekcji **Postacie**. Postać o tym samym imieniu zachowuje swój kolor. Żeby zobaczyć efekt, ustaw kolor imienia persony w sekcji **Colors** (kolory) edytora persony.

<a id="send-only-your-public-summary"></a>

### Wysyłanie tylko publicznego podsumowania

W czacie w trybie Roleplay sekcja **Persona** ma też opcję **Wysyłaj publiczne podsumowanie**. Włącz ją, żeby zachować sekrety swojej persony przed postaciami: przy każdej odpowiedzi wysyłane są wtedy imię persony i jej **Publiczne podsumowanie** zamiast pól **Opis**, **Osobowość**, **Historia postaci**, **Wygląd**, **Scenariusz** i **Przykładowy dialog**. Atrybuty RPG nadal są wysyłane. Opcja jest domyślnie wyłączona i ustawiana osobno dla każdego czatu.

- Persona z pustym polem **Publiczne podsumowanie** jest wysyłana w całości.
- Funkcja Podszyj się nadal odczytuje pełną personę, bo model pisze wtedy w twoim imieniu.
- Agenci korzystają z własnego źródła **Persona**. Zobacz [Inne ustawienia](../agents/custom-agents.md#other-settings).
- Makra takie jak `{{persona}}` lub `{{personaBackstory}}` w presecie nadal wysyłają to, co wskazują. Przełącznik zmienia działanie znacznika **Persona** w presecie. Zobacz [Presety](../prompts/presets.md).

Zobacz [Karta](personas.md#card), żeby dowiedzieć się, co wpisać w polu **Publiczne podsumowanie**.

## Podczas tworzenia czatu

Strona konfiguracji nowego czatu ma pole **Twoja persona**. Korzysta z tego samego okna wyboru z polem wyszukiwania i z opcji **Brak**. Na stronie **Nowa gra** to pole znajduje się w sekcji **Drużyna**, a czat zachowuje ten wybór.

W czacie w trybie Roleplay albo Conversation okno wyboru może też oferować opcję **Utwórz swoją personę**, która zadaje pytania z karty postaci i tworzy personę. Zobacz [Konfiguracja gracza](interactive-onboarding.md).

## Granie jako postać

Żeby użyć karty postaci jako swojej tożsamości, włącz **Show characters in Persona pickers** (pokaż postacie w wyborze persony) w sekcji **Ustawienia → Czatowanie → Pole wiadomości**. Okna wyboru pokazują wtedy grupę **Play as a character** (granie jako postać) z listą twoich postaci.

## Powiązane przewodniki

- [Persony](personas.md)
- [Konfiguracja gracza](interactive-onboarding.md)
- [Panel **Chat Settings** – przegląd](../chats/chat-settings.md)
