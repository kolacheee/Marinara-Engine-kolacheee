# Konfiguracja syntezy mowy (TTS)

Synteza mowy (TTS) czyta na głos wiadomości czatu i narrację gry. Z tego przewodnika dowiesz się, jak ją włączyć, wybrać usługę głosową i głosy, ustawić automatyczne odtwarzanie i korzystać ze sterowania przy pojedynczej wiadomości.

## Szybki start

1. Otwórz **Biblioteka → Połączenia** i kliknij **Nowe połączenie**.
2. Kliknij zakładkę **Głos**, wybierz usługę i wklej klucz w pole **Klucz API**. Kliknij **Połącz**.
3. Kliknij **Preview** (Odsłuchaj), żeby usłyszeć próbkę.
4. Kliknij **Zadania ›** pod **Model Main**. Kliknij ikonę suwaków na końcu wiersza **Głos**, żeby otworzyć **Ustawienia głosu**, a potem **Odsłuchaj**, żeby usłyszeć próbkę. W czacie kliknij **Czytaj na głos** pod wiadomością. Na telefonie lub tablecie przytrzymaj wiadomość i dotknij **Czytaj na głos**.

## Włączanie syntezy mowy

Prawie wszystkie ustawienia TTS mieszczą się w jednej sekcji. Samo włączenie TTS niczego jeszcze nie odczyta. Odsłania tylko przycisk **Speak** przy każdej wiadomości oraz opcje **Auto-play** (automatyczne odtwarzanie). O tym, co i kiedy zostanie przeczytane, nadal decydujesz ty.

1. Otwórz **Biblioteka → Połączenia** i kliknij **Zadania ›** pod **Model Main**. Na stronie **Zadania** kliknij **Głos**. Otwiera się okno **Model dla: Głos**.
2. Wybierz model głosu z jednego ze swoich połączeń albo silnik głosu na tym urządzeniu, na przykład **Lokalny PocketTTS**. Zadanie **Głos** pokazuje twój wybór.
3. Nie masz jeszcze połączenia głosu? Kliknij **Nowe połączenie** u dołu okna albo **Nowe połączenie** na stronie Połączenia i otwórz zakładkę **Głos**.
4. Aby wyłączyć syntezę mowy, kliknij ponownie **Głos** i wybierz **Turn voice off** (wyłącz głos). Dopóki jest wyłączona, nic nie jest czytane na głos.

Żeby otworzyć **Ustawienia głosu**, kliknij ikonę suwaków na końcu wiersza **Głos** na stronie **Zadania**. Dla silnika głosu na tym urządzeniu, na przykład **Local PocketTTS**, możesz też otworzyć **Biblioteka → Połączenia**, kliknąć go w **Na tym urządzeniu**, a potem kliknąć **Otwórz jego ustawienia**.

**Source** to usługa, która tworzy dźwięk.

- **OpenAI-compatible**: OpenAI albo dowolny serwer naśladujący format TTS od OpenAI. To ustawienie domyślne.
- **ElevenLabs**: usługa głosowa ElevenLabs.
- **PocketTTS**: darmowy serwer głosowy uruchamiany na własnym komputerze.
- **xAI Voice**: usługa głosowa xAI.

Marinara trzyma osobny zapisany profil dla każdego źródła: jego klucz, adres, model, głosy i parametry. Zmiana źródła przywraca wcześniejszą konfigurację tego źródła. Źródło jeszcze nieskonfigurowane startuje z wartościami domyślnymi.

Żądania przechodzą przez własny serwer aplikacji Marinara Engine. Klucz API jest przechowywany na serwerze w postaci zaszyfrowanej. Po zapisaniu klucza pole pokazuje zamaskowane kropki, a prawdziwy klucz nigdy nie wraca do przeglądarki.

### Korzystanie z modelu głosu z połączenia

Jeśli masz już dodane połączenie **Audio** (zobacz [Obsługiwani dostawcy AI](../connections/providers-reference.md#audio)), nie musisz ponownie wpisywać jego danych. Jego modele głosu pojawiają się w oknie wyboru **Głos**.

1. Kliknij **Głos** na stronie **Zadania** i wybierz model.
2. Kliknij ikonę suwaków na końcu wiersza **Głos**, żeby otworzyć **Ustawienia głosu**. Wybierz głosy i pozostałe ustawienia.

Marinara używa wtedy adresu, klucza, modelu i wartości **Limit czasu żądania (sekundy)** tego połączenia, więc ustawienia głosu nie pokazują tych pól. Klucz zostaje w połączeniu i nigdy nie jest kopiowany do ustawień głosu ani wysyłany do przeglądarki. Zmiany w połączeniu, na przykład nowy klucz, działają od razu.

Głosy, prędkość i pozostałe ustawienia mowy są zapisywane osobno dla każdego połączenia. Dwa połączenia tego samego typu nigdy ich nie współdzielą. Twoje ustawienia czterech zwykłych usług głosowych pozostają bez zmian.

Jeśli wybrane połączenie zostanie usunięte albo nie da się go użyć, wiersz pokazuje **The voice connection is missing** (brak połączenia głosu) i nic nie jest odczytywane, dopóki nie wybierzesz innego modelu głosu. Marinara nigdy nie przełącza się sama.

## Ustawianie adresu, klucza i modelu

Okno **Nowe połączenie** pyta tylko o klucz lub adres. Żeby zmienić je później, kliknij **⋯** przy połączeniu w **Połączenia**, a potem **Edytuj**. Pomiń ten krok, jeśli wybrano połączenie Audio. Te dane pochodzą z połączenia.

1. Sprawdź pole **Adres**. Każda usługa wpisuje tu wartość domyślną (tabela niżej). Zmieniaj ją tylko przy korzystaniu z serwera proxy albo z serwera uruchamianego samodzielnie. Dla **Zgodne z OpenAI** adres może wskazywać `/v1` serwera albo pełny URL mowy zakończony na `/audio/speech`.
2. Wklej klucz w pole **API key**. Żeby zachować dotychczasowy klucz, zostaw zamaskowane kropki. Żeby go usunąć, wyczyść pole.
3. Sprawdź pole **Model**. Każde źródło wpisuje tu model domyślny. Można wpisać inny model obsługiwany przez usługę.

| Source | Domyślny Base URL | Model domyślny | Głos domyślny |
| --- | --- | --- | --- |
| OpenAI-compatible | `https://api.openai.com/v1` | `tts-1` | `alloy` |
| ElevenLabs | `https://api.elevenlabs.io` | `eleven_multilingual_v2` | brak, trzeba wybrać samodzielnie |
| PocketTTS | `http://localhost:8000` | `pocket-tts` | `alba` |
| xAI Voice | `https://api.x.ai/v1` | `grok-tts` | `eve` |

W przypadku źródła **ElevenLabs** lista **Model** wczytuje modele mowy dostępne na twoim koncie. Wybierz zwykły model mowy. Identyfikatory modeli zawierające `ttv` należą do modeli projektowania głosu, które nie potrafią czytać tekstu. Po wyborze takiego modelu odtwarzanie kończy się błędem z informacją, że trzeba użyć modelu mowy.

### PocketTTS

PocketTTS nie jest wbudowany w aplikację Marinara Engine. Zainstaluj osobno [oficjalny serwer PocketTTS](https://github.com/kyutai-labs/pocket-tts) i uruchom go poleceniem `uvx pocket-tts serve`. Marinara nie pobiera go ani nim nie zarządza. Oficjalny serwer używa `http://localhost:8000`. Zostaw tę wartość **Base URL**, chyba że zmienisz host lub port. Marinara wykrywa oficjalne wieloczęściowe API `/tts`. Własne adresy [adaptera PocketTTS zgodnego z OpenAI](https://github.com/teddybear082/pocket-tts-openai_streaming_server) nadal działają.

### Własny serwer mowy

Wybierz **Własny serwer mowy**, jeśli uruchamiasz serwer mowy przyjmujący format mowy OpenAI, taki jak Kokoro lub AllTalk. Marinara go nie instaluje ani nie uruchamia.

1. Otwórz **Biblioteka → Połączenia** i kliknij **Nowe połączenie**.
2. Kliknij **Głos** wśród przycisków typów, a potem **Własny serwer mowy**. Ma tag **Samodzielnie hostowane**.
3. Wpisz adres w polu **Adres serwera**. Może to być adres `/v1` serwera, taki jak `http://localhost:8880/v1`, albo pełny URL mowy zakończony na `/audio/speech`.
4. Jeśli serwer wymaga klucza, wklej go w pole **Klucz API (opcjonalnie)**. Kliknij **Połącz**.
5. Pod **Znaleziono u dostawcy … – użyj do:** zaznacz **Głos**, a potem kliknij **Gotowe**.

Adres zakończony na `/audio/speech` jest używany do mowy dokładnie tak, jak go wpiszesz. Do ścieżki każdego innego adresu dopisywane jest `/audio/speech`. Parametry zapytania, takie jak `?api-version=2`, pozostają w każdym żądaniu. Lista głosów i lista modeli pochodzą z tego samego serwera.

Jeśli to nie zadziałało: błąd "TTS provider unreachable" oznacza, że Marinara nie mogła połączyć się z serwerem. Sprawdź, czy serwer działa i czy **Adres serwera** zawiera właściwy host i port.

### Limit czasu żądania

Marinara czeka na każdą wypowiadaną kwestię do 60 sekund. Serwer głosu działający na twoim komputerze, zwłaszcza na laptopie, może potrzebować więcej czasu na długą kwestię. Zwiększ **Limit czasu żądania (sekundy)** w sekcji **Więcej** w **Ustawienia głosu** (na stronie **Zadania** kliknij ikonę suwaków na końcu wiersza **Głos**). Zakres wynosi od 10 do 3 600 sekund.

Połączenie Audio ma własne pole **Limit czasu żądania (sekundy)**, pod **Domyślny głos** w oknie **Edytuj model** jego modelu i w **Ustawienia głosu**. Czaty, które mówią przez połączenie Audio, także wybrane dla zadania **Głos**, używają tego limitu. Limit w **Ustawienia głosu** dotyczy mowy z tych ustawień, w tym przycisku **Podgląd**. Jeśli kwestia trwa zbyt długo, komunikat błędu podaje, ile sekund Marinara czekała i które ustawienie trzeba zwiększyć.

## Wybór głosów

Każda mówiąca osoba korzysta z **Shared voice** (wspólnego głosu), dopóki nie przypiszesz postaci lub personie własnego głosu. Sekcja **Who speaks** (kto mówi) w **Voice settings** (ustawienia głosu) zawiera obie możliwości.

### Jeden głos dla wszystkich

Wybierz głos w polu **Shared voice** (wspólny głos). Żeby wczytać prawdziwą listę głosów usługi, wpisz jej dane i kliknij **Refresh voices from provider** (odświeżenie głosów od dostawcy, ikona okrągłej strzałki). Odświeżenie najpierw zapisuje sekcję, więc świeżo wpisany klucz działa od razu. Przed nawiązaniem połączenia aplikacja pokazuje krótką wbudowaną listę, żeby pole nie było puste. Błąd usługi jest pokazywany wprost, zamiast przedstawiać listę zastępczą jako udane odświeżenie.

Oficjalny serwer PocketTTS nie ma punktu końcowego listy głosów, więc Marinara pokazuje wbudowane głosy i zachowuje obok listy pole tekstowe na inną wbudowaną nazwę lub obsługiwany URL głosu. Zgodne serwery adapterów mogą zwracać własną listę i przyjmować własne identyfikatory lub ścieżki.

W przypadku źródła **ElevenLabs** wybór głosu jest obowiązkowy. Marinara wczytuje całą bibliotekę połączenia: głosy osobiste, głosy przestrzeni roboczej, zapisane i domyślne. Okno wyboru ma pole wyszukiwania i licznik wczytanych głosów. Na starcie widnieje w nim "Select an ElevenLabs voice", a odtwarzanie jest zablokowane do czasu wybrania prawdziwego głosu.

### Głosy wybrane dla postaci i person

1. W ramce **Character and persona voices** (głosy postaci i person) kliknij **Add voice** (dodanie głosu).
2. Wskaż postać lub personę na liście po lewej, a głos na liście po prawej.
3. Powtórz to dla każdej z nich.

Głos postaci można też ustawić na zakładce **Voice** w oknie **Character Editor**. Ten wybór zmienia ten sam wiersz. Przycisk **Refresh** (odświeżenie) w tej ramce wczytuje ponownie listę głosów. Postacie trzeba utworzyć wcześniej. Jeśli nie ma żadnej, aplikacja poprosi o dodanie postaci lub persony przed przypisywaniem głosów.

Postać bez własnego głosu korzysta z głosu karty o pasującej nazwie, na przykład oryginału kopii AU. W przeciwnym razie używa wspólnego głosu. Zobacz [Tworzenie i edycja postaci](../characters/creating-and-editing-characters.md).

Linia zaczynająca się od imienia postaci w czacie lub twojej persony i dwukropka, na przykład `Lilya: I was hoping you'd stop by!`, jest czytana głosem tej postaci, a imię i dwukropek są pomijane. Pole **Nazwa wyświetlana** postaci działa tak samo.

### Głos narratora

Narracja to tekst, którego nie wypowiada żadna konkretna postać, na przykład opis sceny albo kwestie mistrza gry.

1. W ramce **Narrator voice** (głos narratora) włącz **Use separate narrator voice** (osobny głos narratora).
2. Zostaw **Źródło głosu narratora** na **Takie samo jak dla głosów postaci** albo wybierz inny model głosu do narracji.
3. Wybierz głos.

Aplikacja używa go, gdy mówiącym w danej kwestii jest Narrator, GM, Game Master albo System, w wiadomościach trybu Roleplay i trybu Conversation, w narracji oddzielonej od dialogów przez **Rozpoznawanie mówiących w trybie Roleplay**, a także w narracji trybu Game Mode bez wskazanego mówcy. Przy źródle ElevenLabs wybierz tu głos narratora. Jeśli zostawisz to pole puste, narracja korzysta z głosu zastępczego tylko wtedy, gdy ustawiony jest głos globalny.

**Źródło głosu narratora** zawiera modele głosu z twoich połączeń Audio i usługi głosowe, które selektor **Głos** oznacza jako **To urządzenie**, takie jak **Lokalny PocketTTS** oraz, po pobraniu wbudowanego modelu głosu, **Wbudowany model (TTS)**. Narracja korzysta wtedy z tego źródła i głosu wybranego pod nim, a postacie i persony zachowują główny model głosu. Na przykład wbudowany model może czytać narrację za darmo, a ElevenLabs – dialogi. Jeśli zostawisz pole głosu puste, narracja używa domyślnego głosu tego źródła. ElevenLabs nie ma własnego głosu domyślnego, więc wybierz tu głos albo ustaw **Domyślny głos** w jego modelu. Bez niego narracja wraca do modelu głosów postaci.

Jeśli to połączenie zostanie usunięte albo źródło przestanie być dostępne, na przykład po usunięciu wbudowanego modelu, narracja wraca do modelu głosów postaci i głosu narratora. **Ustawienia głosu** informują o tym pod **Źródło głosu narratora**, dopóki nie wybierzesz innego źródła.

### Losowe głosy postaci NPC (tylko w trybie Game Mode)

Ta funkcja przydziela zapasowe głosy pobocznym postaciom w grze, które śledzi tryb Game Mode. W trybie Roleplay ani Conversation nie ma żadnego efektu.

1. W ramce **Random NPC voices** (losowe głosy postaci NPC) włącz **Use default voices for random NPCs** (domyślne głosy dla losowych postaci NPC).
2. Zaznacz głosy w polach **Male NPC defaults** (domyślne głosy męskie) i **Female NPC defaults** (domyślne głosy żeńskie).

Śledzona postać NPC bez własnego głosu dostaje stały wybór z pasującej puli i zachowuje go przez całą sesję. Postać NPC z przypisanym głosem zostaje przy tym głosie. Postacie NPC o niejasnej płci wybierają z obu pul. Jeśli aplikacja nie znajdzie głosów oznaczonych jako męskie lub żeńskie, każda pula korzysta z pełnej listy.

Żeby samodzielnie wybrać głos jednej postaci NPC, użyj jej wiersza w dzienniku przygody. Zobacz [Głosy postaci NPC](../game/party-and-npcs.md#npc-voices).

## Format dźwięku i prędkość

Ustawienie **Audio format** (format dźwięku) to **MP3** (wartość domyślna) albo **WAV**. Format WAV przydaje się przy serwerach lokalnych, które nie potrafią tworzyć plików MP3. Ta kontrolka jest ukryta dla źródła ElevenLabs, które zawsze używa formatu MP3. Dla źródła xAI Voice jest widoczna, ale nic nie zmienia, bo xAI zawsze zwraca MP3.

Zakres suwaka **Speed** (prędkość) zależy od źródła:

| Source | Zakres |
| --- | --- |
| OpenAI-compatible | od 0,25 do 4,0 normalnej prędkości |
| PocketTTS | od 0,25 do 4,0 przy zgodnych adapterach. Oficjalny serwer sam steruje prędkością. |
| ElevenLabs | od 0,7 do 1,2 normalnej prędkości |
| xAI Voice | od 0,7 do 1,5 normalnej prędkości |

Zapisana prędkość spoza zakresu jest sprowadzana do najbliższej dozwolonej wartości. Dla źródła ElevenLabs są jeszcze dwie kontrolki: **Language** (język; wymusza język albo zostaje na **Auto detect**, czyli automatycznym wykrywaniu) i **Stability** (stabilność; od większej ekspresji do większej powtarzalności).

## Auto-play: automatyczne odtwarzanie

Każdy przełącznik **Auto-play** każe aplikacji czytać jeden rodzaj nowej wiadomości od razu po jej wygenerowaniu. Wszystkie wymagają włączonego **Use text to speech**. Każdy startuje wyłączony.

- **Roleplay messages**: nowe odpowiedzi w trybie Roleplay.
- **Conversation messages**: nowe odpowiedzi w trybie Conversation.
- **Game narration**: nowa narracja i wiersze walki w trybie Game Mode.
- **Progressive playback**: gdy odpowiedź ma kilka wierszy, odtwarza pierwszy od razu, bez czekania na całą odpowiedź.
- **Only read dialogues**: czyta wyłącznie kwestie ujęte w cudzysłów lub oznaczone jako mówione i pomija zwykłą narrację.

Automatyczne odtwarzanie uruchamia się raz, przy najnowszej odpowiedzi, w chwili jej zakończenia. Nie czyta ponownie starych wiadomości po ponownym otwarciu czatu ani przy przewijaniu.

W trybie Roleplay przygotowanie głosu zaczyna się zaraz po zapisaniu głównej odpowiedzi. Jeśli włączony agent przepisuje odpowiedź, na przykład Prose Guardian, Marinara czeka na ostateczny tekst.

### Efekty dźwiękowe w trybie Roleplay

Gdy automatyczne odtwarzanie albo **Czytaj na głos** czyta odpowiedź w trybie Roleplay, każdy dźwięk z funkcji **Sygnały dźwiękowe** odtwarza się tam, gdzie postać go wpisała, między dwiema wypowiadanymi kwestiami. Kwestia z dźwiękiem pośrodku jest czytana w dwóch częściach, z dźwiękiem między nimi. Następna kwestia nie czeka na zakończenie dźwięku.

- Jeśli dźwięk jest jeszcze tworzony, odczyt czeka na niego do 20 sekund. Jeśli tworzenie się nie uda, odczyt trwa dalej bez dźwięku.
- Przy włączonym **Czytaj tylko dialogi** dźwięk z nieodczytywanej narracji odtwarza się przed następną wypowiadaną kwestią.
- Starsze odpowiedzi nie zapisywały położenia dźwięków, więc **Czytaj na głos** czyta je bez dźwięków.

Gdy nic nie czyta odpowiedzi, każdy dźwięk odtwarza się, gdy tylko jest gotowy.

### Filtry tekstu i wskazówki dotyczące emocji

Te filtry działają przy ręcznym i automatycznym odtwarzaniu, także dla narracji Game i rozpoznawania mówców w trybie Roleplay. Bloki kodu, emoji i naklejki są domyślnie pomijane. Pozostałe dwa filtry są początkowo wyłączone.

- **Skip text inside HTML and custom tags** (pomijaj tekst wewnątrz znaczników HTML i własnych znaczników): usuwa zawartość znaczników, na przykład ukryty blok `<simulation>...</simulation>`. Znaczniki mówców używane do wyboru głosów zostają.
- **Skip fenced code blocks** (pomijaj ogrodzone bloki kodu).
- **Skip text inside square brackets** (pomijaj tekst w nawiasach kwadratowych).
- **Pomijaj emoji i naklejki**: pomija emoji, kody emoji takie jak `:wave:` i naklejki. Wiadomość zawierająca tylko emoji lub naklejki nie jest odczytywana.

Włącz **Roleplay speaker extractor** (rozpoznawanie mówców w trybie Roleplay), aby zobaczyć opcję **Enable emotion indicators** (włącz oznaczenia emocji). Dodaje ona wskazówki dotyczące głosu bez zmiany słów kwestii. Gdy oznaczenia emocji są włączone, tekst w nawiasach kwadratowych trafia do usługi syntezy mowy nawet przy włączonej opcji **Skip text inside square brackets**. Dotyczy to także notatek. Aby notatki w nawiasach nie były odczytywane, wyłącz oznaczenia emocji i zostaw pomijanie włączone. Wskazówki takie jak `[Low, steady voice, restrained urgency]` pozostają w całości, gdy długa kwestia jest dzielona. Znane oznaczenia mówców i scen nadal są usuwane. O tym, jak wykorzystać daną wskazówkę, decyduje model mowy. Gdy model jest przypisany do zadania **Głos**, a **Game narration** i oznaczenia emocji są włączone, wskazówki mogą też trafiać do dialogów w scenach, w drużynie i podczas walki w trybie Game Mode.

## Odczytanie pojedynczej wiadomości

Gdy model jest przypisany do zadania **Głos**, na pasku narzędzi pod każdą wiadomością postaci lub narratora pojawia się przycisk **Czytaj na głos** (ikona głośnika). Na telefonie lub tablecie przytrzymaj wiadomość i dotknij **Czytaj na głos** w otwartych akcjach.

- Kliknij **Speak**, żeby odczytać wiadomość. W czasie pobierania dźwięku przycisk pokazuje stan wczytywania.
- Przy włączonym **Rozpoznawanie mówiących w trybie Roleplay** przycisk **Czytaj na głos** przy odpowiedzi w trybie Roleplay najpierw pyta moduł rozpoznawania, kto wypowiada każdą kwestię, chyba że zrobiło to już automatyczne odtwarzanie. To jedno dodatkowe żądanie, a stan wczytywania obejmuje czas oczekiwania.
- Kliknij go ponownie w trakcie odtwarzania, żeby przerwać. Podpowiedź brzmi wtedy **Stop speaking**.
- Wiadomość bez tekstu do odczytania, na przykład sam obrazek albo same emoji i naklejki przy włączonej opcji **Pomijaj emoji i naklejki**, pokazuje **Brak dialogu do przeczytania** i pozostaje nieaktywna. Przy włączonym **Rozpoznawanie mówiących w trybie Roleplay** przycisk **Czytaj na głos** pozostaje aktywny przy odpowiedzi Roleplay z samymi emoji lub naklejkami, ale niczego nie czyta.

W trakcie odczytywania wiadomości pojawiają się przyciski **Pause speaking**, **Resume speaking** i **Restart speaking**. Przycisk z ikoną głośnika otwiera suwak **Line volume** w zakresie od 0 do 100 procent (domyślnie 50). Ta głośność jest niezależna od miksera w trybie Game Mode i od głośności rozmowy w trybie Conversation.

Jeśli to nie zadziałało, zobacz [Rozwiązywanie problemów](#troubleshooting).

## Zapisane nagrania

Marinara zapisuje wygenerowany dźwięk w przeglądarce, żeby nie tworzyć tej samej kwestii dwa razy. Panel **Cached clips** pokazuje na bieżąco ich liczbę i łączny rozmiar. Kliknij **Export cached TTS clips** (ikona pobierania), żeby zapisać wszystkie zachowane nagrania jako osobne pliki dźwiękowe. Pamięć podręczna sama usuwa najstarsze nagrania. W aplikacji nie ma przycisku czyszczenia. Żeby ją opróżnić, wyczyść dane przeglądarki.

## TTS w poszczególnych trybach czatu

- Tryb **Roleplay** korzysta z przełącznika **Roleplay messages** i z przycisków **Speak**. Zobacz [Tryb Roleplay: pierwsze kroki](../roleplay/getting-started.md).
- Tryb **Conversation** korzysta z przełącznika **Conversation messages** i z tych samych przycisków. Rozmowy audio opisuje przewodnik [Rozmowy audio i wideo w trybie Conversation](../conversation/calls.md).
- Tryb **Game Mode** korzysta z przełącznika **Game narration**. Jego mikser ma kanał **TTS** obok kanałów **Master**, **Music**, **Sound Effects** i **Ambient**. Ten kanał ustawia głośność mówionego dźwięku w grze i startuje na 100 procent. Zobacz [Kontrolki gry](../game/getting-started.md#the-games-controls).

### Phonetic name (wymowa w rozmowach)

Jeśli głos przekręca nazwę postaci albo persony, uzupełnij pole **Phonetic name** (nazwa fonetyczna) i wpisz, jak nazwa ma brzmieć. W oknie **Character Editor** pole to jest na zakładce **Voice**. W oknie **Persona Editor** znajduje się przy polach z podstawowymi informacjami. Działa wyłącznie podczas rozmów audio i wideo w trybie Conversation. Przycisk **Speak**, automatyczne odtwarzanie i narracja w trybie Game Mode je pomijają.

## Rozwiązywanie problemów

- **Nic nie jest odczytywane**: sprawdź, czy zadanie **Głos** na stronie **Zadania** nie jest ustawione na **Wyłączone**. Potem sprawdź właściwy przełącznik **Auto-play** albo użyj przycisku **Speak** przy wiadomości.
- **Wiersz Głos pokazuje The voice connection is missing**: połączenie używane przez model głosu zostało usunięte albo nie da się go użyć. Wybierz inny model głosu. Zobacz [Korzystanie z modelu głosu z połączenia](#use-a-voice-model-from-a-connection).
- **Brak głosów na liście**: zapisz sekcję z włączonym TTS i poprawnym kluczem, a potem kliknij **Refresh voices from provider**. Oficjalny serwer PocketTTS korzysta z wbudowanej listy aplikacji Marinara Engine. W przypadku zgodnego adaptera PocketTTS sprawdź, czy `<Base URL>/v1/voices` odpowiada.
- **ElevenLabs nie mówi**: wybierz prawdziwy głos, a nie tekst zastępczy "Select an ElevenLabs voice". Sprawdź, czy w polu **Model** jest model mowy, a nie model projektowania głosu z `ttv` w identyfikatorze.
- **Kwestia urywa się z komunikatem "No audio after 60 s"**: serwer głosu potrzebuje więcej czasu. Zwiększ **Request timeout (seconds)** w miejscu wskazanym w komunikacie. Zobacz [Limit czasu żądania](#request-timeout).
- **Własny serwer pod adresem lokalnym jest blokowany**: włącz `TTS_LOCAL_URLS_ENABLED` w pliku `.env`. Dzięki temu Marinara sięgnie po adres lokalny lub prywatny w przypadku serwerów w stylu ElevenLabs. PocketTTS i serwery zgodne z OpenAI, takie jak **Własny serwer mowy**, tego nie potrzebują. Zobacz [Konfiguracja serwera](../CONFIGURATION.md).
- **Szybki test**: kliknij **Preview** w sekcji, żeby odtworzyć krótką próbkę z bieżącymi ustawieniami.

## Odniesienie: muzyka, efekty dźwiękowe i Gacha Forge

Te sekcje dotyczą zaawansowanych konfiguracji.

### Muzyka i efekty dźwiękowe Game na zgodnym serwerze audio

1. W **Biblioteka → Połączenia → Nowe połączenie** kliknij **Muzyka**, a potem **Własny serwer muzyki**. Wpisz **Adres serwera** i klucz, a potem kliknij **Połącz**. Otwiera się edytor modelu połączenia. Aby zamiast tego zmienić istniejące połączenie **Muzyka i efekty dźwiękowe**, otwórz je przez **Edytuj model** i wybierz **Własny zgodny serwer**.
2. Sprawdź adres i klucz, a następnie wpisz model serwera muzyki lub efektów dźwiękowych.
3. Ustaw **Generation API format** (format API generowania) i wpisz ścieżki endpointów udostępnianych przez serwer. Pusta ścieżka oznacza, że dana funkcja jest niedostępna.
4. Włącz **Music generation** (generowanie muzyki), **Sound-effect generation** (generowanie efektów dźwiękowych) albo oba przełączniki.
5. Wybierz to połączenie podczas konfiguracji gry albo w jej ustawieniach audio. Połączenie do mowy pozostaw wybrane osobno w ustawieniach głosu zadania **Głos**.

Ścieżki endpointów są dopisywane do Base URL połączenia. Dla `http://localhost:8002/v1` użyj `chat/completions`, aby otrzymać `/v1/chat/completions`. Lokalne endpointy HTTP wymagają `TTS_LOCAL_URLS_ENABLED=true` w `.env`.

Obsługiwane są dwa formaty API:

- **Prompt JSON → MP3 audio** wysyła `{ "model": "your-model", "prompt": "the requested sound", "duration": 5, "response_format": "mp3" }` i oczekuje bajtów MP3. Muzyka Game używa długości utworu kontekstowego (domyślnie 120 sekund). Efekty dźwiękowe żądają 5 sekund.
- **Chat Completions → inline audio (ACE-Step compatible)** wysyła `model`, jeden wpis użytkownika w `messages`, `stream: false` oraz `audio_config` z polami `duration`, `instrumental: true` i `format: "mp3"`. Przyjmuje osadzone audio MP3 z `choices[0].message.audio`: tablicę adresów audio ACE-Step zawierającą URL danych base64 albo obiekt z polem `data` w base64. Zobacz [kontrakt API zgodnego z ACE-Step](https://github.com/ace-step/ACE-Step-1.5/blob/main/docs/en/Openrouter_API_DOC.md). Zdalne adresy wyników i asynchroniczne API zadań nie są obsługiwane.

Włączaj tylko funkcje faktycznie obsługiwane przez serwer. Sam endpoint mowy zgodny z OpenAI nie oznacza obsługi muzyki ani efektów dźwiękowych. Usługa taka jak Infermatic musi udostępniać jeden z tych formatów albo adapter. Jej działający endpoint muzyczny nie został tu zweryfikowany. Do natywnego generowania przez ElevenLabs lub SunoAPI użyj odpowiedniego źródła w kategorii **Music & Sound Effects**. Zobacz [opis połączeń](../connections/providers-reference.md#music--sound-effects).

Wygenerowana muzyka kontekstowa powstaje raz na obszar lub poziom starcia i jest używana ponownie. Powtarzane efekty dźwiękowe korzystają z pamięci podręcznej audio. Błąd generowania pozostawia pamięć podręczną dostępną do ponownej próby.

### Dialogi i dźwięk w pakiecie Gacha Forge

Gacha Forge w wersji 1.11.0 lub nowszej korzysta z połączenia wybranego dla zadania **Głos** i jego przypisań głosów do postaci. - Włącz **Read character dialogue** (czytanie dialogów postaci), żeby odczytywać dialogi zaimportowanych postaci z przypisanym głosem. Ta opcja jest w kroku **Lore** (wiedza o świecie) podczas tworzenia nowego świata albo we własnych ustawieniach świata pakietu Gacha Forge dla istniejącego świata. Narracja, myśli, wygenerowane jednostki bez identyfikatora postaci w aplikacji Marinara Engine oraz postacie bez głosu pozostają nieme. Sama nazwa nigdy nie pożycza głosu innej postaci.

- Wybranego połączenia Audio można używać, gdy zadanie **Głos** nie jest **Wyłączone**.
- Wbudowana muzyka i efekty dźwiękowe Game nie wymagają połączenia do generowania. Żeby tworzyć nowe utwory, włącz **Generate music and sound effects** (generowanie muzyki i efektów dźwiękowych) w pakiecie Gacha Forge i wybierz połączenie Music & Sound Effects w polu **Audio connection** (połączenie audio). To pole pojawia się po włączeniu generowania. Utwory ekranu głównego, walki, bossów, scen fabularnych i historii postaci są generowane przy pierwszej potrzebie, a potem używane ponownie. Te żądania korzystają z twojego konta w usłudze.
- Przycisk wyciszenia w prawym górnym rogu wycisza jednocześnie muzykę, dialogi i efekty dźwiękowe. Ustawienia wizualne pakietu Gacha Forge mają osobne regulatory głośności tych trzech kanałów, w tym głośność zerową, oraz pauzę automatycznego odtwarzania (domyślnie **3 sekundy**, po zakończeniu odsłaniania tekstu i ewentualnej wypowiadanej kwestii). Wybory nadal czekają na gracza. Opuszczenie sceny anuluje wypowiadany dialog. Opuszczenie świata zatrzymuje jego dźwięk.

Zaktualizuj zarówno zainstalowany pakiet Gacha Forge, jak i aplikację Marinara Engine, żeby otrzymać te opcje.

## Powiązane przewodniki

- [Rozmowy audio i wideo w trybie Conversation](../conversation/calls.md)
- [Synchronizacja ust z syntezą mowy](../agents/avatars.md#lip-sync-with-text-to-speech) dla awatarów 2D i 3D
- [Tryb Roleplay: pierwsze kroki](../roleplay/getting-started.md)
- [Game Mode: pierwsze kroki](../game/getting-started.md)
- [Obsługiwani dostawcy AI](../connections/providers-reference.md)
- [Tworzenie i edycja postaci](../characters/creating-and-editing-characters.md)
- [Konfiguracja serwera](../CONFIGURATION.md)
