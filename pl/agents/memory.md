# Memory Recall i podsumowania czatu

Każdy model AI czyta naraz tylko ograniczoną ilość tekstu. Ten limit nazywa się oknem kontekstu. W długim czacie najstarsze wiadomości wypadają poza to okno i AI o nich zapomina. Marinara Engine (dalej: Marinara) ma kilka sposobów, żeby przywrócić tę historię. Ten przewodnik pokazuje, jak włączyć każdy z nich i co zrobić, gdy nie działa.

## Którą funkcję pamięci wybrać?

Zacznij od **Przywoływanie pamięci**. Działa bez dodatkowej konfiguracji, bo własna wyszukiwarka aplikacji Marinara (opcja **Brak (wbudowany model lokalny)**) działa na twoim komputerze (z wyjątkiem wersji Lite i systemu Android). Podsumowania dodaj, gdy czaty zrobią się bardzo długie.

| Funkcja | Co robi | Gdzie działa |
| --- | --- | --- |
| **Przywoływanie pamięci** | Przeszukuje starsze wiadomości, które nie mieszczą się już w prompcie, pod kątem fragmentów związanych z twoją ostatnią wiadomością i dodaje te fragmenty. | We wszystkich trybach |
| **Podsumowania** (Roleplay) | Zastępuje stare wiadomości krótkimi streszczeniami. | Roleplay |
| **Podsumowania** (Conversation) | Podsumowuje każdy dzień, a potem każdy tydzień. Zawsze włączone. | Conversation |
| [**Advanced Memory Recall**](advanced-memory.md) (zaawansowane przywoływanie pamięci) | Wspólnie zarządza bieżącą historią, podsumowaniami scen i przywołanymi fragmentami. Opcjonalne, używane zamiast Memory Recall. | Roleplay i Game Mode |

Memory Recall i podsumowania robią co innego i mogą działać jednocześnie. Memory Recall i Advanced Memory Recall nie mogą, dlatego wybiera się je wspólnym ustawieniem w **Ustawienia czatu → Przywoływanie pamięci**: **Pamięć** może mieć wartość **Wyłączona**, **Prosta** albo **Zaawansowana**.

- **Prosta** to Memory Recall: przywołuje powiązane starsze wiadomości i dodaje je do promptu.
- **Zaawansowana** to Advanced Memory Recall: tworzy i odświeża wspomnienia na potrzeby długich czatów w trybie Roleplay. Pojawia się tylko w trybach Roleplay i Game Mode. Czaty Conversation oferują opcje **Wyłączona** i **Prosta**.
- **Wyłączona** niczego nie przywołuje.

Przełączenie zachowuje wspomnienia przygotowane przez obie funkcje. Tryb Game Mode ma Memory Recall oraz opcjonalnie Advanced Memory Recall (zobacz [W trybie Game Mode](advanced-memory.md#in-game-mode)). Nie ma własnej funkcji podsumowań.

Agenci do pobrania [Long-Term Memory](built-in-agents.md#long-term-memory) i [Memory Nag](built-in-agents.md#memory-nag) to osobne pakiety z własnymi magazynami wspomnień.

## Memory Recall

Memory Recall korzysta z embeddingów. Embedding to liczbowy odcisk palca znaczenia wiadomości. Marinara zapisuje wcześniejsze wiadomości w małych grupach, nazywanych fragmentami. Porównuje odcisk palca nowej wiadomości z zapisanymi odciskami i dodaje do promptu najbliższe fragmenty.

### Włączanie Memory Recall

1. Otwórz czat i kliknij **Ustawienia czatu**.
2. Znajdź sekcję **Memory Recall**.
3. Ustaw **Pamięć** na **Prosta**.

Ustawienie działa osobno dla każdego czatu. Domyślnie ma wartość **Prosta** w czatach Conversation oraz w czatach Roleplay i Game, które mają aktywną scenę. W pozostałych czatach ma domyślnie wartość **Wyłączona**.

Dopóki **Pamięć** nie jest ustawione na **Prosta**, Marinara nie tworzy nowych fragmentów dla czatu, chyba że czyta je któryś z jego własnych agentów. Te, które już istnieją, pozostają. Gdy wybierzesz **Prosta**, Marinara nadrabia zaległości w tle i tworzy fragmenty z wiadomości napisanych w międzyczasie. Możesz dalej czatować. W długim czacie trwa to chwilę. Jeśli do embeddingów służy połączenie, te starsze wiadomości trafiają wtedy do jego usługi.

Jeśli to nie zadziałało: Memory Recall potrzebuje źródła embeddingów (następna sekcja). Jeśli żadnego nie ustawisz, Marinara korzysta z opcji **Własne wyszukiwanie Marinara**, więc większość osób może pominąć tę sekcję. Sprawdź, czy sekcja **Przywoływanie pamięci** w ogóle się pojawia. Niektóre kontenerowe wersje aplikacji Marinara Engine, znane jako Marinara Lite, całkowicie ją wyłączają.

<a id="set-the-embedding-source-optional"></a>

### Ustawianie źródła embeddingów (opcjonalnie)

Memory Recall potrzebuje modelu, który tworzy odciski palca. Jeśli nic nie ustawisz, Marinara korzysta z opcji **Własne wyszukiwanie Marinara** (zobacz niżej), co dla większości osób jest najprostszym rozwiązaniem. Żeby zamiast tego korzystać z usługi, ustaw ją w koncie, a nie w ustawieniach czatu.

Zanim zaczniesz: potrzebujesz połączenia, które oferuje embeddingi. Zobacz [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md).

1. Otwórz **Connections** (Połączenia) i przejdź do edycji konta.
2. Znajdź sekcję **Semantic search (embeddings)** (wyszukiwanie semantyczne).
3. Wpisz nazwę modelu embeddingów, na przykład `text-embedding-3-small`.
4. Opcjonalnie: ustaw **Embedding endpoint URL** (adres URL endpointu embeddingów), żeby zmienić adres.
5. Opcjonalnie: użyj **Embedding provider** (dostawca embeddingów), żeby pożyczyć klucz i adres z innego połączenia. **Same as this provider** (ten sam dostawca) zachowuje własny klucz i adres tego połączenia.

Część usług nie oferuje embeddingów. Marinara prosi wtedy o wybranie osobnego połączenia do embeddingów, na przykład połączenia zgodnego z OpenAI, połączenia Google albo wbudowanego modelu.

Żeby wszędzie używać jednego źródła, wybierz je dla zadania **Embeddingi** w zakładce **Zadania** w **Połączenia** (**Zadania ›** pod **Model Main**). Korzystają z niego połączenia, które nie mają własnego modelu embeddingów. Własne ustawienie połączenia nadal ma pierwszeństwo.

Gdy nie ma połączenia do embeddingów ani domyślnego ustawienia **Embeddingi**, Marinara korzysta z opcji **Własne wyszukiwanie Marinara**: małego modelu, który pobiera jeden raz, gdy jest po raz pierwszy potrzebny, i uruchamia na twoim komputerze bez klucza API. Nie działa on w wersjach Lite ani w systemie Android. Aby uzyskać lepsze wyniki, zwłaszcza w językach innych niż angielski, pobierz wbudowany model embeddingów w **Biblioteka → Połączenia → Na tym urządzeniu → Embeddingi**. Działa w programie instalowanym przy pobieraniu [Sidecar](../connections/local-model.md).

To samo ustawienie napędza wyszukiwanie semantyczne w lorebookach, więc konfigurujesz je raz dla obu funkcji.

### Przeglądanie zapisanych wspomnień i zarządzanie nimi

1. Otwórz **Ustawienia czatu → Memory Recall**.
2. Kliknij **Access memories for this chat** (dostęp do wspomnień tego czatu). Otworzy się okno **Memories for This Chat** (wspomnienia tego czatu). Przy włączonym Advanced Memory przeglądarka pozostaje w panelu bocznym Roleplay.

Okno pokazuje liczbę zapisanych fragmentów i przybliżoną liczbę tokenów. Każda karta fragmentu pokazuje zakres dat, liczbę wiadomości, czas utworzenia i status.

| Status | Znaczenie |
| --- | --- |
| **Vectorized** | Odcisk palca jest gotowy i można go przeszukiwać. |
| **Waiting for vector** | Odcisk palca dopiero powstaje. |
| **Embedding unavailable** | Żadne źródło embeddingów nie mogło go zbudować. |

Na pasku narzędzi są ikony eksportu, importu, przebudowy i wyczyszczenia wspomnień.

- Ikona kosza przy fragmencie otwiera okno **Forget Memory**. Potwierdź przyciskiem **Forget**.
- Ikona wyczyszczenia wszystkiego otwiera okno **Clear Memories**. Potwierdź przyciskiem **Clear**. Usuwa to wspomnienia do przywoływania, a nie wiadomości czatu.
- Ikona odświeżania przebudowuje każdy fragment z bieżących wiadomości. Użyj jej po zmianie modelu embeddingów.
- Eksport zapisuje plik `.marinara.json`. Import przyjmuje pliki `.json` lub `.marinara` i dołącza ich zawartość.

<a id="what-memory-recall-adds"></a>

### Co dodaje Memory Recall

Memory Recall przywołuje tylko wiadomości, których prompt już nie zawiera. Dopóki cały czat mieści się w oknie kontekstu, nic nie dodaje, bo AI już czyta każdą wiadomość. Gdy starsze wiadomości zostają pominięte, żeby prompt się zmieścił, przywoływanie przeszukuje właśnie je.

- Fragment jest przywoływany tylko wtedy, gdy żadnej z jego wiadomości nie ma w prompcie.
- Przywołane wspomnienia też zajmują miejsce. Po ich dodaniu najstarsze wiadomości, które jeszcze by się zmieściły, mogą zostać pominięte, żeby zwolnić to miejsce. Przywoływanie może odzyskać także je.
- Wiadomości pominięte przez **Limit wiadomości w kontekście** są traktowane jako znajdujące się poza promptem.
- Wspomnienia zaimportowane z innego czatu mogą być przywoływane w dowolnym momencie.

Żeby przywoływanie mogło wybierać dowolne wcześniejsze wiadomości, włącz opcję **Przywołuj z całego czatu**, która pojawia się pod ustawieniem **Pamięć**, gdy ma ono wartość **Prosta**. Wspomnienia często powtarzają wtedy wiadomości, które prompt już zawiera. Powtórzenia kosztują tokeny, a ponieważ wspomnienia znajdują się przed historią czatu i zmieniają się co turę, pamięć podręczna promptów usługi nie może ponownie wykorzystać historii.

Przywołane wspomnienia trafiają tuż przed historię czatu. Żeby samodzielnie wybrać ich miejsce, dodaj do presetu czatu znacznik **Przywoływanie pamięci**. Zobacz [Kolejność sekcji a pamięć podręczna promptów](../prompts/presets.md#order-sections-for-prompt-caching). W prompcie trybu Conversation umieszcza je makro `{{memories}}`.

Podgląd na żywo w [Podglądzie promptu](../chats/peek-prompt.md) nie uruchamia Memory Recall. Przy włączonym przywoływaniu może pokazywać więcej historii, niż trafia do generowania odpowiedzi.

### Jak zachowuje się Memory Recall

- Marinara tworzy fragmenty w tle po każdej odpowiedzi, dopóki **Pamięć** jest ustawione na **Prosta**. W innych przypadkach robi to tylko wtedy, gdy czat używa [własnego agenta](custom-agents.md), który ma **Vectors/embeddings** oraz źródło **Przywołane wspomnienia**.
- Fragment powstaje dopiero z co najmniej 5 nowych wiadomości.
- Słabe dopasowania są pomijane, więc przywoływanie może nic nie zwrócić, nawet gdy wspomnienia istnieją. Na przywołane wspomnienia przypada tylko niewielka część promptu.
- Po zmianie modelu embeddingów stare fragmenty przestają pasować. Przebuduj je.
- Usunięcie wiadomości czatu usuwa też jego fragmenty.

<a id="summaries-in-roleplay"></a>

## Podsumowania w trybie Roleplay

W trybie Roleplay sekcja **Podsumowania** ściska starsze wiadomości w krótkie streszczenia, nazywane wpisami podsumowania. Każdy wpis może napisać AI albo ty, a każdy da się włączyć i wyłączyć.

Otwórz **Ustawienia czatu** i rozwiń sekcję **Podsumowania** pod **Księgi wiedzy**. Na komputerze możesz wydzielić ją do osobnego okna. Zobacz [Otwieranie sekcji w osobnym oknie](../chats/windows-and-layouts.md#pop-a-section-out-into-its-own-window).

### Tworzenie wpisu podsumowania

1. W sekcji **Summary scope** (zakres podsumowania) wybierz **Last** (ostatnie), żeby objąć najnowsze wiadomości, albo **Range** (zakres), żeby wskazać zakres wiadomości.
2. Kliknij **Generate** (generuj), żeby AI napisało wpis, albo **Write** (napisz), żeby wpisać go samodzielnie.

Każdy wpis pokazuje tytuł, zakres źródłowy lub liczbę wiadomości, ramy czasowe, jeśli je ma, oraz szacowaną liczbę tokenów. Ramy czasowe określają, kiedy w fabule dzieją się opisane wydarzenia, na przykład "Dzień 3, wieczór". AI wypełnia je, gdy wymaga tego prompt podsumowania; wbudowany prompt tego wymaga. Możesz też ustawić je przez **Edytuj**. Możesz go włączyć lub wyłączyć, rozwinąć, zmienić przyciskiem **Edit** (edytuj) albo usunąć przyciskiem **Delete** (usuń). **Show Inactive** (pokaż nieaktywne) i **Hide Inactive** (ukryj nieaktywne) zmieniają to, co pokazuje lista. **Activate All** (aktywuj wszystkie) i **Deactivate All** (dezaktywuj wszystkie) przełączają naraz wszystkie wpisy.

Żeby zmienić kilka wpisów, zaznacz je (na komputerze kliknij z wciśniętym klawiszem Shift, żeby zaznaczyć zakres), a potem użyj **Enable selected** (włącz zaznaczone) lub **Disable selected** (wyłącz zaznaczone).

Jeśli włączone jest **Przeglądaj wyniki agentów**, podsumowania AI czekają na twoje zatwierdzenie. Zobacz [Zatwierdzanie zapisów agentów i Agent Suite](approvals-and-agent-suite.md).

### Automatic Summaries

Panel **Automatic Summaries** (automatyczne podsumowania) dba o aktualność podsumowań w trakcie rozmowy.

1. Włącz **Enabled** (włączone).
2. W polu **Every** (co) ustaw, ile wiadomości, twoich i AI, mija między podsumowaniami. Domyślnie jest to 5, a zakres wynosi od 1 do 200.
3. Ustaw **Czytaj wstecz**, czyli na ile najnowszych odpowiedzi AI czeka podsumowanie. Domyślna wartość to 1: najnowsza odpowiedź jest podsumowywana po nadejściu kolejnej, więc jej swipe nigdy nie zmienia odpowiedzi już objętej podsumowaniem. 0 uwzględnia najnowszą odpowiedź. Zakres wynosi od 0 do 20.
4. Opcjonalnie: kliknij **Podsumuj starsze wiadomości**, żeby podsumować starszy czat, który nigdy nie miał podsumowań. Pojawi się pasek postępu. Kliknij **Stop** (zatrzymaj), żeby przerwać wcześniej.

Każde automatyczne podsumowanie obejmuje tylko wiadomości, których nie obejmuje jeszcze żadne podsumowanie. Liczenie zaczyna się po najnowszej wiadomości objętej dowolnym podsumowaniem, więc po użyciu **Podsumuj starsze wiadomości** lub własnym podsumowaniu następne automatyczne czeka na liczbę nowych wiadomości z pola **Co**. W czacie bez podsumowań pierwsze automatyczne obejmuje tylko najnowsze wiadomości. Dla pozostałych użyj **Podsumuj starsze wiadomości**.

**Automatycznie łącz starsze podsumowania** jest domyślnie wyłączone. Włącz i ustaw **Gdy jest więcej niż** (początkowo 10, zakres 2–100). Gdy nowe automatyczne podsumowanie przekroczy tę liczbę aktywnych podsumowań poza rozdziałami, wszystkie poza najnowszym stają się jednym **Rozdział** przy użyciu **Prompt łączenia**. Rozdział zachowuje zakres i kolejność wiadomości oraz etykietę **Rozdział** na liście. Rozdziały pozostają takie, jak zostały napisane: późniejsze łączenia ich nie ruszają, więc wczesne wydarzenia nie są streszczane w kółko i nie tracą szczegółów. Dopiero przekroczenie tej samej liczby rozdziałów łączy wszystkie poza najnowszym, co wymaga długiego czatu. Dzieje się to zaraz po zapisie podsumowania, gdy jego blok i tak się zmienia, bez dodatkowego przerywania pamięci podręcznej promptu. Przy błędzie wpisy pozostają bez zmian.

### Prompt podsumowania, dostawca i rozmiar wyniku

- **Summary Prompt** (prompt podsumowania): kliknij **Edit**, żeby zmienić instrukcje, których używa AI. Kliknij **Templates** (szablony), żeby zarządzać zapisanymi promptami przyciskami **New template** (nowy szablon), **Duplicate** (duplikuj), **Edit** i **Delete**. Szablony są globalne: wybranie jednego w czacie Roleplay zmienia prompt we wszystkich czatach Roleplay.
- **Summary Provider** (dostawca podsumowań): połączenie, które pisze podsumowania. W pierwszej kolejności używa domyślnego połączenia agentów, a w drugiej własnego połączenia czatu.
- **Maximum output size** (maksymalny rozmiar wyniku): jak długie może być podsumowanie. Domyślnie jest to 4096 tokenów, a zakres wynosi od 1 do 32768.

### Źródła kontekstu

Określają, co model podsumowujący dostaje poza promptem i podsumowywanymi wiadomościami; wybiera się je jak źródła kontekstu agenta. Każde żądanie podsumowania wymienia też imiona wszystkich postaci czatu, również nieobecnych w bieżącej scenie, żeby podsumowanie używało właściwych imion. Dotyczy to **Generuj**, **Zakres**, **Uzupełnij** i automatycznych podsumowań; **Połącz** nie dostaje żadnego z tych danych.

- **Characters** (postacie): karty wszystkich postaci czatu. **Public Face** (publiczny wizerunek) wysyła tylko imię i Public Face każdej z nich. Domyślnie włączone, ustawione na **Wizerunek publiczny**.
- **Persona**: karta twojej persony, w opcji **Public Face** albo **Full card** (pełna karta). Domyślnie włączone, ustawione na **Wizerunek publiczny**.
- **Dane trackera**: tracker według stanu na ostatnią podsumowywaną wiadomość albo tylko wybrane sekcje, a także data, czas i miejsce przy każdej ich zmianie w tych wiadomościach. Domyślnie wyłączone.
- **Wpisy lorebooka**: wpisy zawsze aktywne i te, których słowa kluczowe występują gdziekolwiek w podsumowywanych wiadomościach, niezależnie od głębokości skanowania lorebooka. Domyślnie wyłączone.
- **Notatki autora**: bieżące notatki autora czatu. Domyślnie wyłączone.

Podobnie jak poniższe opcje wyświetlania, dotyczą wszystkich czatów Roleplay, dopóki nie zmienisz ich w jednym czacie. Wtedy **Zapisz jako domyślne** ustawia wybór tego czatu jako domyślny, a **Resetuj** do niego wraca.

### Opcje wyświetlania

- **Summary headers & present range**: oznacza każdy wpis w prompcie odpowiedzi jego wiadomościami, ramami czasowymi i tytułem, na przykład `Messages #40–#55 · Day 3 — The harbor`, oraz podaje, które wiadomości prompt wysyła w całości. Ten wiersz trafia do bloku `<context>` tuż przed najnowszą wiadomością, razem z danymi trackera, ponieważ zmienia się przy każdej wiadomości. Domyślnie wyłączone. Dotyczy wszystkich czatów Roleplay, chyba że zmienisz ustawienie w jednym czacie. Wtedy **Zapisz jako domyślne** ustawia wybór tego czatu jako domyślny, a **Resetuj** do niego wraca.
- **Prywatne notatki**: pozwala podsumowaniom zachowywać fakty znane tylko niektórym postaciom. Domyślnie wyłączone, z opcjami **Zapisz jako domyślne** i **Resetuj** jak wyżej. Zobacz [Prywatne notatki](#private-notes).
- **Hide summarised messages** (ukrywanie podsumowanych wiadomości): ukrywa surowe wiadomości, gdy obejmie je podsumowanie. Domyślnie wyłączone.
- **Recent message tail** (końcówka najnowszych wiadomości): określa, ile najnowszych wiadomości pozostaje widocznych nawet przy włączonym ukrywaniu. Domyślnie jest to 10. Działa każda liczba całkowita od 0 w górę. Wartość 0 ukrywa całą podsumowaną porcję. Wyższe wartości zwiększają rozmiar i koszt promptów.
- **Collapse hidden messages** (zwijanie ukrytych wiadomości): zmienia wygląd ukrytych wiadomości w zapisie czatu.

Końcówka ogranicza podsumowane wiadomości. Podsumowana wiadomość starsza niż końcówka od razu przestaje trafiać do promptu, jeszcze zanim ukryje ją następne podsumowanie. Starsza wiadomość, której nie obejmuje jeszcze żadne podsumowanie, nadal jest wysyłana, bo jej pominięcie oznaczałoby jej utratę. Gdy są takie wiadomości, sekcja Podsumowania pokazuje ich liczbę pod **Recent message tail**. Kliknij **Podsumuj starsze wiadomości**, żeby je podsumować.

Przy włączonym **Usuwaj stare wiadomości etapami** (Ustawienia czatu → Parametry zaawansowane) końcówka odlicza od najnowszej wiadomości objętej podsumowaniem zamiast od najnowszej wiadomości. Podsumowane wiadomości opuszczają wtedy prompt tylko w turze zapisu nowego podsumowania, więc początek historii czatu pozostaje taki sam między podsumowaniami i pamięć podręczna promptu nadal go wykorzystuje. Zobacz [Usuwanie starych wiadomości etapami](../prompts/generation-parameters.md#drop-old-messages-in-steps).

<a id="private-notes"></a>

### Prywatne notatki

Niektóre fakty należą tylko do części postaci: sekret, kłamstwo znane tylko kłamcy, scena, której inna postać nie widziała. Przy włączonych **Prywatnych notatkach** model podsumowujący może dodać takie fakty do wpisu jako prywatne notatki, każdorazowo wskazując postacie, które je znają. Notatka wskazuje postacie po imieniu; imię niepasujące do żadnej postaci czatu jest pomijane, a notatka bez znanego imienia również zostaje pominięta.

W prompcie odpowiedzi każda postać widzi tylko notatki, które ją wskazują, po wspólnym tekście podsumowania, jako jeden blok na grupę postaci, na przykład `[Known only to Kaito: Kaito took the key from the desk.]`. W scalonym czacie grupowym postacie odpowiadające razem współdzielą jeden prompt: każdy blok pojawia się raz, z oznaczeniem postaci, które wskazuje, a model dostaje informację, kto go zna, zamiast pokazywania go wyłącznie tym postaciom. Notatki są dopasowywane według imienia postaci, więc dwie postacie o tym samym imieniu dzielą je. Agenci, którym wysyła się podsumowanie czatu, Advanced Memory i embeddingi podsumowania nigdy nie widzą prywatnych notatek. Agent, który edytuje prompt odpowiedzi, czyta ten prompt takim, jaki jest, razem z notatkami.

Przy włączonych **Prywatnych notatkach** karta **Prompt podsumowania** otrzymuje zakładkę **Prywatne notatki**. Jej prompt mówi modelowi podsumowującemu, co jest prywatne i jak zapisać każdą notatkę. Wbudowany prompt prosi o fakty w trzeciej osobie, z krótką wypowiedzią faktycznie wygłoszoną przez postać, jeśli pokazuje jej sposób mówienia, żeby później dało się odtworzyć jej głos. Wybierz **Edytuj**, żeby zmienić prompt na miejscu, na przykład poprosić każdą postać o wspomnienie w pierwszej osobie; działa to również w czacie z jedną postacią. **Przywróć domyślne** przywraca wbudowany prompt. Aplikacja dodaje format odpowiedzi po twoim prompcie, więc edycja nie może zepsuć odczytu notatek. Prompt dotyczy wszystkich czatów, a prompt importu pamięci długoterminowej nigdy go nie otrzymuje.

Rozwiń wpis, żeby przeczytać jego notatki. W **Edit** zmień tekst notatki, wybierz, kto ją zna, dodaj notatkę przyciskiem **Add private note** albo usuń którąś. Wpis może zawierać notatki i nie mieć tekstu podsumowania.

Gdy wpisy są łączone, skracany jest tylko tekst podsumowania. Ich notatki przechodzą bez zmian, każda z etykietą wpisu, z którego pochodzi, na przykład `Messages #12–#20 — The harbor`. Wpisów, które razem mają ponad 50 notatek, nie da się połączyć. Najpierw usuń część notatek.

Wyłączenie **Private notes** zatrzymuje nowe notatki. Zapisane już notatki zostają w swoich wpisach i nadal trafiają do swoich postaci; usuń je w **Edit**, żeby się ich pozbyć. Przy włączonym Advanced Memory odpowiedzi dostają podsumowania przez Advanced Memory, które używa tylko ich wspólnego tekstu, więc żadna postać nie otrzymuje prywatnych notatek.

<a id="semantic-retrieval"></a>

### Wyszukiwanie semantyczne

Długie czaty gromadzą wiele podsumowań. Przy włączonym **Wyszukiwanie semantyczne** odpowiedź zachowuje najnowsze podsumowania i przywołuje tylko starsze pasujące do bieżących wydarzeń, zamiast wysyłać wszystkie. Wymaga źródła embeddingów, tego samego co Memory Recall (zobacz [Ustawianie źródła embeddingów](#set-the-embedding-source-optional)). Przy włączonym Advanced Memory to ono obsługuje przywoływanie podsumowań, a to ustawienie nie jest używane.

- **Najnowsze podsumowania** są zawsze zachowywane.
- **Starsze podsumowania** określa, ile starszych wpisów może przywołać odpowiedź.
- **Próg istotności** odrzuca zbyt słabo dopasowane podsumowania.

Odpowiedź otrzymuje oba rodzaje w sekcji **Podsumowanie czatu** presetu, najpierw przywołane. Żeby wysłać przywołane podsumowania gdzie indziej, na przykład po historii czatu, dodaj znacznik **Starsze podsumowania** do presetu. Zobacz [Przenoszenie przywołanych podsumowań znacznikiem Older Summaries](../prompts/presets.md#move-recalled-summaries-with-older-summaries).

Żeby porównać podsumowania z rozmową, Marinara zamienia każde na wektor (embedding) i zapisuje go z czatem. Przy włączonym wyszukiwaniu semantycznym każde podsumowanie dostaje wektor wkrótce po zapisie lub edycji, niezależnie od tego, czy napiszesz je samodzielnie, utworzy je automatyczne podsumowanie, uzupełnianie czy łączenie. Pod suwakami Podsumowanie czatu pokazuje, ile podsumowań ma wektor, na przykład `12/15 summaries vectorized`, oraz model embeddingów, który je tworzy:

- **Zwektoryzuj brakujące (N)** tworzy brakujące wektory od razu. Użyj po włączeniu wyszukiwania semantycznego w czacie, który ma już podsumowania.
- **Zwektoryzuj wszystko ponownie** tworzy każdy wektor od nowa. Użyj po zmianie modelu embeddingów.

<a id="see-which-summaries-a-reply-used"></a>

### Sprawdzanie, których podsumowań użyła odpowiedź

Pod **Podsumowaniem czatu** sekcja **Aktywny kontekst** w **Ustawieniach czatu** wymienia podsumowania użyte w ostatniej odpowiedzi, tak jak wpisy lorebooków. Wiersz z liczbą podaje ich liczbę i przybliżoną liczbę tokenów. **Podsumowanie czatu** na liście u góry otwiera panel podsumowania czatu.

- **PRZYWOŁANE**: starsze podsumowanie przywrócone przez wyszukiwanie semantyczne, z wynikiem dopasowania, na przykład `Vector 0.312`.
- **OSTATNIE**: jedno z najnowszych podsumowań, które wyszukiwanie semantyczne zawsze zachowuje.
- **ZAWSZE**: wysłane, ponieważ wyszukiwanie semantyczne jest wyłączone albo włączone, lecz nie mogło wybrać podsumowań (na przykład z powodu braku źródła embeddingów).

Najpierw są przywołane podsumowania, potem ostatnie. Każdy wiersz pokazuje objęte wiadomości, na przykład `#12–#40`, oraz wiersz `Known only to …` dla każdej grupy postaci wskazanych w prywatnych notatkach. Wybierz wiersz, żeby przeczytać tekst i notatki. **Otwórz** przechodzi do tego wpisu w panelu podsumowania czatu.

Odpowiedź napisana przez starszą wersję aplikacji Marinara nie ma takiego zapisu. Do następnej odpowiedzi lista pokazuje orientacyjnie najnowsze podsumowania; przywołane podsumowania pojawią się po tej odpowiedzi. Przy włączonym Advanced Memory aktywny kontekst pokazuje jeden wiersz zamiast poszczególnych wpisów, ponieważ to Advanced Memory decyduje, co otrzyma każda odpowiedź.

<a id="when-messages-change"></a>

### Gdy wiadomości się zmieniają

Każdy wpis podsumowania pamięta tekst objętych wiadomości. Gdy edytujesz jedną z nich, przełączysz swipe na inną wersję lub ją usuniesz, wpis pokazuje **Wiadomości zmienione**. Ukrywanie i pokazywanie wiadomości się nie liczy. Wpisy utworzone przed dodaniem tej funkcji są śledzone od pierwszego sprawdzenia przez podsumowanie czatu, więc wcześniejsze edycje nie są widoczne.

Oznaczony wpis oferuje dwa przyciski i nic się nie zmienia, dopóki nie wybierzesz jednego:

- **Podsumuj ponownie** pisze wpis od nowa na podstawie jego wiadomości, także tych, które ukrył, z bieżącym **Promptem podsumowania** i źródłami kontekstu. Wiadomość samodzielnie ukryta przed AI pozostaje pominięta i wpis przestaje ją obejmować. Wpis zachowuje miejsce na liście, stan włączenia i ukryte przez siebie wiadomości. Jeśli wpis był edytowany ręcznie, podsumowanie czatu najpierw pyta, ponieważ zastąpi twoje zmiany. Pyta też przy wpisach sprzed rozpoczęcia śledzenia, bo nie wie, czy były edytowane. Przy włączonych **Prywatnych notatkach** nowe notatki zastępują stare; przy wyłączonych wpis zachowuje notatki. Wpisu obejmującego ponad 500 wiadomości nie można podsumować ponownie.
- **Zachowaj bez zmian** pozostawia tekst i usuwa oznaczenie do kolejnej zmiany wiadomości.

Połączenie oznaczonego wpisu daje również oznaczony wpis wynikowy. Przy włączonym Advanced Memory wpisy nigdy nie są oznaczane: Advanced Memory samodzielnie aktualizuje swoje podsumowania.

### Usuwanie wiadomości

Usuwanie wiadomości aktualizuje też wpisy podsumowań, niezależnie od tego, czy wiadomości trafiają do zakładki **Kosz**:

- Wpis, którego wszystkie wiadomości zostaną usunięte, jest usuwany razem z nimi.
- Usunięcie ostatnich wiadomości czatu usuwa też każdy wpis obejmujący którąś z nich, tak jak **Utwórz gałąź od tego miejsca** pomija takie wpisy. Wpis dodany ręcznie przyciskiem **Napisz** w sekcji **Ostatnie** nie obejmuje żadnych wiadomości, więc pozostaje.
- Wpis, który traci część wiadomości, ale zachowuje pozostałe, pozostaje bez zmian i pokazuje **Wiadomości zmienione**. Zobacz [Gdy wiadomości się zmieniają](#when-messages-change).

Pozostałe wiadomości ukryte przez usunięty wpis są ponownie pokazywane, tak jak przy samodzielnym usunięciu wpisu. Przywrócenie wiadomości z zakładki **Kosz** nie przywraca ich wpisów.

### Scalone czaty grupowe

W scalonym czacie grupowym jedna odpowiedź przemawia w imieniu wszystkich postaci. Część wpisu napisana dla określonych postaci, na przykład `{{#if char == "Kaito"}}…{{/if}}`, jest zachowywana dla każdej postaci, której dotyczy, i oznaczana informacją, kto ją zna, na przykład "known only to Kaito". Części, które dostaje tylko **Narrator** (narrator) z Advanced Memory, pozostają pominięte. W czatach grupowych, w których postacie odpowiadają po kolei, oraz w czatach z jedną postacią każda postać czyta wpisy tak jak dotychczas, a Narrator czyta każdą część.

## Podsumowania w trybie Conversation

Czaty Conversation podsumowują każdy dzień kalendarzowy, a zakończone tygodnie łączą w podsumowanie tygodnia. Prompt zawiera potem tylko podsumowania tygodni, podsumowania dni z bieżącego tygodnia i dzisiejsze wiadomości. Działa to samodzielnie i nie da się tego wyłączyć.

### Edycja podsumowań

1. Otwórz czat Conversation i kliknij **Ustawienia czatu**.
2. Znajdź sekcję **Podsumowania**.
3. Kliknij **Edytuj podsumowania**.

Okno pokazuje najpierw tygodnie, a potem dni, których jeszcze nie połączono w podsumowanie tygodnia. Rozwiń wpis, żeby edytować jego tekst w polu **Summary** (podsumowanie) i wiersze **Key Details** (kluczowe szczegóły).

### Ustawianie, kiedy kończy się dzień

- **Godzina zmiany dnia**: godzina, o której na potrzeby podsumowań zaczyna się nowy dzień. Domyślnie jest to 4 AM. Możesz wybrać dowolną godzinę od 12 AM do 11 AM. Wiadomości sprzed tej godziny liczą się do dnia poprzedniego. Wybierz porę, o której nie piszesz. Jeśli zmienisz to ustawienie, gdy podsumowania już istnieją, Marinara ostrzega, że starsze podsumowania powstały przy poprzedniej godzinie.
- **Końcówka ostatnich wiadomości**: ile dzisiejszych najnowszych wiadomości zostaje w dosłownym brzmieniu po podsumowaniu. Domyślnie jest to 10. Wyższe wartości zwiększają rozmiar i koszt promptów.

### Uzupełnianie brakujących dni

Dzień może nie mieć podsumowania, na przykład po imporcie starego czatu. W oknie panel **Missing Summaries** (brakujące podsumowania) ma przycisk **Backfill** (uzupełnij). Ponawia on próbę dla najwyżej 14 ostatnich dni naraz. Zmiana modelu podsumowań nie przepisuje istniejących wpisów dziennych ani tygodniowych.

## Advanced Memory Recall (Roleplay i Game Mode)

<a id="fixing-memory-problems"></a>
<a id="optional-decision-model"></a>
<a id="deciding-who-sees-new-messages"></a>
<a id="turn-it-on"></a>
<a id="settings"></a>
<a id="prepare-existing-history"></a>
<a id="re-scan-scenes"></a>
<a id="character-recollections"></a>
<a id="in-game-mode"></a>
<a id="advanced-memory-reference"></a>
<a id="how-scenes-are-detected-and-summarized"></a>
<a id="the-live-window-and-the-budget"></a>
<a id="what-recall-returns"></a>
<a id="access-memories-for-this-chat"></a>
<a id="who-can-read-a-scene"></a>
<a id="how-decision-recall-works"></a>
<a id="preset-placement"></a>
<a id="limits"></a>

Advanced Memory Recall to opcjonalny tryb, który wspólnie zarządza oknem bieżącej historii, podsumowaniami ciągłości i starymi fragmentami. Dzieli czat na sceny, podsumowuje każdą zakończoną scenę i przywołuje sceny oraz dokładne wiadomości, które mają znaczenie dla danej odpowiedzi. Działa bez przełącznika Agents i nie wymaga pobieranego agenta. Konfigurację, ustawienia i szczegóły działania opisuje osobny przewodnik: [Advanced Memory Recall](advanced-memory.md). Przejdź od razu do sekcji [Naprawianie problemów z pamięcią](advanced-memory.md#fixing-memory-problems), [Opcjonalny model decyzyjny](advanced-memory.md#optional-decision-model) lub [Decydowanie, kto widzi nowe wiadomości](advanced-memory.md#deciding-who-sees-new-messages). Szczegóły działania znajdziesz w sekcji [Szczegółowy opis Advanced Memory](advanced-memory.md#advanced-memory-reference).

<a id="troubleshooting"></a>

## Rozwiązywanie problemów

| Problem | Rozwiązanie |
| --- | --- |
| Memory Recall nic nie przywołuje | Sprawdź, czy skonfigurowane jest źródło embeddingów. Jeśli fragmenty mają status **Embedding unavailable**, ustaw model w sekcji **Semantic search (embeddings)** albo użyj wbudowanego modelu. Zobacz [Konfiguracja Sidecar](../connections/local-model.md). |
| Fragmenty mają status **Waiting for vector** | Daj im czas. Odciski powstają po odpowiedziach, dopóki **Pamięć** jest ustawione na **Prosta**. |
| Nic nie wydaje się powiązane | Przywoływanie dodaje tylko blisko powiązane wspomnienia. To normalne, że nic nie dodaje. |
| Memory Recall nic nie dodaje, gdy czat jest krótki | To oczekiwane zachowanie. Przywoływanie dodaje tylko wiadomości, które nie mieszczą się już w oknie kontekstu. Zobacz [Co dodaje Memory Recall](#what-memory-recall-adds). |
| Przywoływanie pogorszyło się po zmianie modelu embeddingów | Użyj ikony przebudowy w oknie **Memories for This Chat**. |
| Podsumowania nie powstają | Czat potrzebuje działającego połączenia tekstowego. **Podsumowania** w trybie Roleplay używają **Summary Provider**. Jeśli żadne nie działa, generowanie zostaje pominięte. |
| Podsumowania AI nigdy się nie pojawiają | **Przeglądaj wyniki agentów** może czekać na twoje zatwierdzenie. |
| Podsumowanie utknęło | Nieudane podsumowania są ponawiane po chwili. Uruchom **Podsumuj starsze wiadomości** (Roleplay) albo **Backfill** (Conversation). |

W przypadku innych problemów zobacz [Rozwiązywanie problemów w aplikacji Marinara Engine](../TROUBLESHOOTING.md).

## Powiązane przewodniki

- [Konfiguracja Sidecar](../connections/local-model.md)
- [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md)
- [Tryb Conversation: pierwsze kroki](../conversation/getting-started.md)
- [Tryb Roleplay: pierwsze kroki](../roleplay/getting-started.md)
- [Rozwiązywanie problemów w aplikacji Marinara Engine](../TROUBLESHOOTING.md)
