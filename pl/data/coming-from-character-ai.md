# Przejście z Character.AI lub JanitorAI

Marinara Engine (dalej Marinara) służy do tego samego co Character.AI i JanitorAI: rozmawiasz z postaciami. Główna różnica polega na tym, kto uruchamia usługę. Character.AI i JanitorAI to strony internetowe, które robią wszystko za ciebie. Marinara to aplikacja, którą uruchamiasz samodzielnie, i to ty wybierasz model AI piszący odpowiedzi.

## Co jest inne

- **To ty ją uruchamiasz.** Marinara działa na twoim komputerze (albo telefonie, serwerze lub skonfigurowanym przez ciebie domowym komputerze). Twoje postacie i czaty są przechowywane właśnie tam, a nie w serwisie firmy. Zobacz [Gdzie są przechowywane twoje dane](where-data-is-stored.md).
- **To ty zapewniasz model.** Poza Sidecar (zobacz niżej) Marinara nie ma własnego modelu AI. Łączysz ją z usługą AI, zwykle za pomocą klucza API (tajnego kodu z usługi, który pozwala aplikacji Marinara korzystać z twojego konta). Użytkownicy JanitorAI mogą znać to jako "używanie proxy" lub "ustawienia API". Zobacz [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md).
- **Może to kosztować, ale nie musi.** Sama Marinara jest bezpłatna. Większość usług AI pobiera opłaty za użycie, a cena zależy od modelu. Bezpłatne sposoby na początek:
  - **OpenRouter** ma bezpłatne modele. Załóż konto na `openrouter.ai`, a potem dodaj jego klucz w **Połączenia**.
  - **AI Horde** udostępnia bezpłatne modele czatu dzięki wolontariuszom, więc odpowiedzi mogą być powolne. Zobacz [AI Horde](../connections/providers-reference.md#ai-horde).
  - **Sidecar**, model wbudowany działający na komputerze, na którym działa Marinara. Nie wymaga konta, ale jest mały i wolniejszy od dużych usług. Zobacz [Konfiguracja Sidecar](../connections/local-model.md).
- **To ty ustalasz zasady dotyczące treści.** Przy rozpoczynaniu roleplay wybierasz **Treść**: **NSFW** lub **SFW**. To, co model zgodzi się napisać, zależy też od wybranej usługi AI i modelu.
- **Więcej do skonfigurowania, więcej do zmiany.** Prompty, presety, lorebooki i agentów możesz dowolnie edytować. Na początku możesz je pominąć: ustawienia domyślne działają.

Dopiero poznajesz czaty z AI? [Podstawy AI](../home/ai-basics.md) wyjaśniają modele, tokeny i kontekst prostymi słowami.

## Skąd wziąć postacie

- **Przeglądaj online.** Otwórz **Biblioteka**, potem **Postacie** i kliknij **Przeglądaj online**. Wyszukuje postacie w publicznych serwisach bez wychodzenia z aplikacji Marinara. Pierwszym źródłem jest **ChubAI**. **JannyAI** wymienia postacie z JanitorAI, więc większość botów z JanitorAI można tam znaleźć i zaimportować. Kliknij postać, a potem **Importuj**. Możesz też wkleić link do postaci z Chub lub JannyAI w polu wyszukiwania, żeby otworzyć jej kartę. Jeśli nie masz jeszcze postaci, **Przeglądaj postacie online** na ekranie głównym otwiera tę samą stronę. Zobacz [Przeglądarka kart](../characters/bot-browser.md).
- **Zaimportuj plik karty.** Jeśli masz plik karty postaci (`.png`, `.json` lub `.charx`), kliknij **Importuj** na stronie **Postacie**. Działają karty z Chub, JannyAI, SillyTavern i podobnych aplikacji. Zobacz [Importowanie i eksportowanie kart postaci](../characters/import-export.md).
- **Stwórz własną postać.** Kliknij **Nowa postać** albo poproś wbudowaną asystentkę Professor Mari, żeby napisała ją razem z tobą. Character.AI nie pozwala pobierać postaci jako plików kart, więc aby przenieść postać, skopiuj jej powitanie i opis do nowej postaci. Zobacz [Tworzenie i edycja postaci](../characters/creating-and-editing-characters.md).

## Twoja persona

Persona to karta reprezentująca ciebie: twoje imię i opis, tak jak persona w Character.AI lub JanitorAI. Utwórz ją w **Biblioteka → Persony → Nowa persona**, a potem wybierz przy rozpoczynaniu czatu. Zobacz [Persony](../characters/personas.md).

## Dwa sposoby rozmowy: Conversation i Roleplay

Marinara ma dwa codzienne tryby czatu (i trzeci, Game, do gier prowadzonych przez mistrza gry AI):

- **Conversation** przypomina pisanie na komunikatorze. Krótkie wiadomości, <kbd>Enter</kbd> wysyła, a postacie mogą nawet pisać do ciebie pierwsze. Nie używa powitania postaci. Zobacz [Tryb Conversation: pierwsze kroki](../conversation/getting-started.md).
- **Roleplay** jest najbliższy czatowi w Character.AI lub JanitorAI: dłuższe odpowiedzi z narracją, a czat otwiera się powitaniem postaci. <kbd>Enter</kbd> zaczyna nowy wiersz, a <kbd>Ctrl</kbd>+<kbd>Enter</kbd> wysyła. Zobacz [Tryb Roleplay: pierwsze kroki](../roleplay/getting-started.md).

Oba tryby uruchomisz z ekranu głównego.

## Ponowne generowanie, swipe'y i edycja

- **Swipe'y.** Każda odpowiedź AI może mieć kilka wersji, nazywanych swipe'ami. Użyj strzałek pod najnowszą odpowiedzią, żeby się między nimi przełączać; przejście za ostatnią tworzy nową. Na telefonie przesuń odpowiedź w bok. To znane ci ponowne losowanie odpowiedzi.
- **Wygeneruj ponownie** tworzy nową wersję odpowiedzi i zachowuje poprzednie.
- **Edytuj** dowolną wiadomość: swoją lub AI. W trybie Roleplay ołówek znajduje się na wiadomości. W trybie Conversation jest w menu **⋯** wiadomości. Na telefonie naciśnij i przytrzymaj wiadomość. <kbd>Ctrl</kbd>+<kbd>Enter</kbd> zapisuje zmianę.
- Znajdziesz tam też **Usuń** i **Utwórz gałąź stąd** (rozpoczęcie nowego czatu od tego miejsca).

Zobacz [Działania na wiadomościach: edycja, usuwanie, swipe'y, ponowne generowanie](../chats/messages.md).

## Pamięć

Każdy model może przeczytać tylko określoną ilość tekstu naraz. W długim czacie najstarsze wiadomości wypadają z kontekstu, a postać o nich "zapomina". Marinara pomaga na kilka sposobów:

- **Przywoływanie pamięci** znajduje starsze wiadomości związane z tym, co właśnie piszesz, i dodaje je z powrotem. Zacznij od tego.
- **Podsumowania** (w ustawieniach czatu Roleplay) zastępuje stare wiadomości krótkimi streszczeniami.
- **Lorebooki** przechowują fakty o twoim świecie, które AI powinno zawsze znać; są dodawane, gdy pojawią się ich słowa kluczowe.
- **Notatki autora** (Roleplay) to notatka, którą AI czyta przy każdej odpowiedzi.

Model z większym oknem kontekstu też pamięta więcej. Zobacz [Przywoływanie pamięci i podsumowania czatu](../agents/memory.md) oraz [Lorebooki: przegląd](../lorebooks/overview.md).

## Powiązane przewodniki

- [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md)
- [Przeglądarka kart](../characters/bot-browser.md)
- [Przejście z aplikacji SillyTavern](coming-from-sillytavern.md)
- [Podstawy AI](../home/ai-basics.md)
