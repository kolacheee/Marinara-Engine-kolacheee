# Parametry generowania

Parametry generowania to ustawienia, które decydują o tym, jak model pisze każdą odpowiedź, na przykład **Temperatura** (losowość) i **Maksymalna liczba tokenów wyjściowych** (maksymalna długość odpowiedzi). Presety i połączenia dostarczają wartości domyślne, a sekcja **Parametry zaawansowane** w **Ustawienia czatu** nadpisuje je dla jednego czatu. Wartości domyślne dobrze sprawdzają się w zwykłym czacie i w trybie Roleplay, więc zmieniaj te ustawienia tylko po to, żeby rozwiązać konkretny problem.

## Gdzie ich szukać

| Co | Gdzie |
| --- | --- |
| Wartości początkowe presetu | **Presets** (presety), otwórz preset, zakładka **Parameters** (parametry) |
| Wartości zapisane w modelu | **Biblioteka → Połączenia**, otwórz model, **Domyślne parametry czatu** w sekcji **Parametry**, a potem włącz **Używaj własnych ustawień domyślnych dla tego połączenia** |
| Nadpisania dla jednego czatu | **Ustawienia czatu**, sekcja **Parametry zaawansowane** |

Presety nie ustawiają limitów tokenów kontekstu ani odpowiedzi. Okno kontekstu ustaw w **Connections**, a limity odpowiedzi w **Connections** albo w **Parametry zaawansowane**. Starsze pliki presetów nadal się wczytują, ale ich zapisane limity tokenów są ignorowane. Wbudowany **Marinara's Universal Preset** nie wnosi żadnych parametrów generowania.

Aby nadpisać parametry dla jednego czatu:

1. Otwórz czat.
2. Otwórz **Ustawienia czatu**.
3. Znajdź **Parametry zaawansowane** i kliknij, żeby rozwinąć tę sekcję. Na telefonie lub tablecie dotknij **Wszystkie ustawienia**, a potem **Parametry zaawansowane**, które otworzą się jako osobna strona.
4. Znajdź parametr, na przykład **Temperature**, i wpisz nową wartość.
5. Sprawdź mały przełącznik obok jego nazwy. Jeśli jest wyłączony, włącz go. Parametr z wyłączonym przełącznikiem nie jest wysyłany, więc twoja zmiana nic nie da (zobacz [Przełącznik Send](#the-send-switch)).

Znak **?** obok tytułu sekcji wyjaśnia, że zmiany dotyczą tylko tego czatu, a wiersz **Obowiązuje** pod każdym parametrem pokazuje wartość, która ostatecznie obowiązuje (zobacz [Jak wartości domyślne nakładają się i nadpisują](#how-defaults-layer-and-override)). Dodatkowe parametry liczbowe, takie jak Top A, dodasz w **Ustawienia**, potem **Zaawansowane**, potem **Własne parametry żądań** (zobacz [Własne parametry żądań](#custom-request-parameters)). Ustawienia, których model czatu nie używa, są ukryte (zobacz [Część modeli ignoruje część parametrów](#some-models-ignore-some-parameters)). Sekcja **Parametry zaawansowane** jest dostępna w czatach w trybach Conversation, Roleplay i Game.

## Każdy parametr prostym językiem

Każdy parametr liczbowy ma pole do wpisania wartości i, z wyjątkiem **Min P**, przełącznik Send (zobacz niżej).

| Parametr | Co robi | Zakres |
| --- | --- | --- |
| **Temperature** | Losowość. Niższa wartość daje odpowiedzi bardziej skupione i przewidywalne. Wyższa daje odpowiedzi bardziej kreatywne. Wartość w okolicach 1 to popularny złoty środek. | Od 0 do 2 |
| **Maksymalna liczba tokenów wyjściowych** | Najdłuższa odpowiedź, o jaką można poprosić model w jednej turze. Tokeny to małe kawałki tekstu. Podnieś tę wartość, jeśli odpowiedzi się urywają. Ogranicza ją własne ustawienie modelu **Maks. liczba tokenów odpowiedzi (górny limit)** w sekcji Model na jego stronie. | Bez sztywnego górnego limitu |
| **Top P** | Model wybiera tylko spośród najbardziej prawdopodobnych słów, których łączna szansa sięga tej wartości. Przy 1 bierze pod uwagę wszystko. | Od 0 do 1 |
| **Top K** | Ogranicza model do kilku najbardziej prawdopodobnych słów na każdym kroku. 0 wyłącza ten limit. Wiele usług go ignoruje. | Od 0 do 500 |
| **Min P** | Pomija słowa o prawdopodobieństwie mniejszym niż taki ułamek prawdopodobieństwa najpewniejszego słowa. 0 wyłącza to ustawienie. Wysyłane tylko do wbudowanego modelu i własnych endpointów, takich jak llama.cpp lub KoboldCpp. | Od 0 do 1 |
| **Kara za częstotliwość** | Karze słowa tym mocniej, im częściej już wystąpiły. Wartości dodatnie ograniczają powtarzanie słów. | Od -2 do 2 |
| **Kara za obecność** | Karze słowa, które w ogóle się pojawiły. Wartości dodatnie popychają model w stronę nowych tematów. | Od -2 do 2 |

**Kara za częstotliwość** i **Kara za obecność** to kary za powtórzenia.

**Wysiłek rozumowania** mówi modelowi zdolnemu do myślenia, czyli takiemu, który najpierw rozpisuje problem w ukrytych krokach, ile ma rozumować przed odpowiedzią. Do wyboru są **Wył.**, **Niski**, **Średni**, **Wysoki**, **Bardzo wysoki** i **Maksymalny**. Gemini Helium ma też poziom **Minimalny**. Jeśli model nie obsługuje wybranego poziomu, Marinara wysyła najbliższy obsługiwany. Po wybraniu modelu przyciski noszą nazwy poziomów, które dostaje ten model, więc **Maksymalny** może się wyświetlać jako **Maks.**, **Bardzo wysoki** albo **Wysoki**. OpenRouter, NanoGPT i Mistral podają poziomy każdego modelu na liście modeli, a przyciski dostosowują się do tej listy.

- Przy włączonym przełączniku Send wartość **Off** prosi usługę o wyłączenie myślenia, o ile wiadomo, że model to obsługuje. Część modeli nie potrafi wyłączyć myślenia i nadal może zwracać rozumowanie. Gdy myślenia ma nie być, wybierz model, który nie rozumuje.
- Przy wyłączonym przełączniku Send nie jest wysyłana żadna preferencja co do rozumowania, a usługa używa własnego ustawienia domyślnego.

Niektóre modele zawsze myślą, na przykład Mistral 5, Kimi K3 i MiniMax M4. Nie mają przycisku **Wył.**, a dla wcześniej zapisanej opcji **Wył.** Marinara wysyła **Niski**. Ich **Temperatura** i **Top P** są stałe, więc panel pomija oba ustawienia. MiniMax M4 myśli na poziomie **Maks.**, gdy nie otrzyma poziomu.

**Verbosity** ustala, jak długie i szczegółowe mają być odpowiedzi: **None**, **Low**, **Medium** albo **High**. Korzystają z tego tylko niektóre modele.

## Wskazówki dotyczące dostrajania

Zmieniaj po jednym ustawieniu naraz, żeby widzieć, co pomogło. To zasady z doświadczenia, a modele się różnią.

| Problem | Co wypróbować |
| --- | --- |
| Odpowiedzi są sztywne albo powtarzalne | Podnieś nieco **Temperature**, do wartości między 1,1 a 1,3. |
| Odpowiedzi są chaotyczne albo odbiegają od tematu | Obniż **Temperature**, do wartości między 0,7 a 0,9. |
| Odpowiedzi się urywają | Podnieś **Maksymalna liczba tokenów wyjściowych**. |
| Postać powtarza te same sformułowania | Podnieś nieco **Kara za częstotliwość** albo **Kara za obecność**, do wartości między 0,3 a 0,6. |

Aby zobaczyć, jakie parametry wysłano z daną wiadomością, użyj funkcji **Peek prompt**. Dla odpowiedzi z usługi chat completions (serwery zgodne z OpenAI, OpenAI, OpenRouter i podobne) nagłówek wymienia każde ustawienie wysłane w żądaniu pod jego kluczem żądania, a **Kopiuj JSON żądania** kopiuje całe ciało żądania dokładnie tak, jak zostało wysłane. Dla pozostałych usług pokazuje model, temperaturę, maksymalną liczbę tokenów, poziom rozumowania i więcej.

<a id="the-send-switch"></a>

## Przełącznik Send

Każdy parametr liczbowy poza **Min P**, a także **Reasoning effort** i **Verbosity**, ma obok nazwy mały przełącznik. Nie ma on podpisu. Najedź na niego kursorem, żeby zobaczyć "This parameter is sent to the model" albo "This parameter is not sent to the model."

- Włączony: Marinara dołącza parametr do żądania.
- Wyłączony: Marinara pomija parametr, a usługa używa własnej wartości domyślnej. To co innego niż wartość taka jak 0 czy 1, która nadal mówi usłudze, czego ma użyć. **Min P** nie ma przełącznika: 0 niczego nie wysyła, a każda wyższa wartość jest wysyłana do usług, które ją obsługują (zobacz tabelę powyżej).

Korzystaj z niego, gdy usługa zgłasza, że dwóch ustawień nie można używać razem (wyłącz jedno z nich), albo gdy komunikat błędu mówi, że parametr nie jest akceptowany (wyłącz go) lub jest wymagany (włącz go).

Dopóki nie zmienisz przełącznika, czat korzysta z przełączników połączenia i presetu. Liczba ustawiona we własnej sekcji **Parametry zaawansowane** czatu (Temperatura, Maksymalna liczba tokenów wyjściowych, Top P, Top K, Min P, Kara za częstotliwość, Kara za obecność) jest wysyłana nawet wtedy, gdy własny przełącznik modelu dla tego parametru jest wyłączony, i pozostaje wysyłana po przełączeniu czatu na inny model. Aby przestać ją wysyłać, wyłącz jej przełącznik w czacie. Konto bez zapisanych wartości domyślnych wysyła każde ustawienie, które jego model przyjmuje: **Temperatura**, **Top P**, **Maksymalna liczba tokenów wyjściowych** i **Wysiłek rozumowania**, a także **Top K**, **Min P**, **Częstotliwość** i **Obecność**, gdy nie są równe 0. Włączenie **Używaj własnych ustawień domyślnych dla tego połączenia** w modelu bez zapisanych wartości domyślnych ustawia początkowo każde ustawienie zgodnie z tym, jak jest teraz wysyłane: z włączonym przełącznikiem wysyłania i obowiązującą wartością albo z wyłączonym przełącznikiem. Samo włączenie tej opcji nic więc nie zmienia w wysyłanym żądaniu, dopóki nie zmienisz ustawienia.

Wiersz **Obowiązuje** ("Obowiązuje: 0,95 · z presetu") odzwierciedla to, co rzeczywiście jest wysyłane, i podaje źródło wartości: preset, połączenie, ten czat albo wartość wbudowaną. Jest widoczny na każdym urządzeniu, także na stronach ustawień czatu na telefonie lub tablecie. Na przykład własny endpoint na twoim serwerze dostaje poziom wysiłku rozumowania tylko dla kilku rodzin modeli, więc dla innych modeli wiersz pokazuje **nie jest wysyłane** (**Wył.** nadal jest wysyłane, zobacz [Łączenie z modelem lokalnym lub na własnym serwerze](../connections/local-self-hosted.md#thinking-models)).

## Wartości domyślne

To wartości, które pokazuje edytor, a nie zawsze te, które są wysyłane. Bez presetu generowanie zaczyna się od 4096 tokenów odpowiedzi, przed nadpisaniami modelu i czatu. Wiersz **Obowiązuje** pokazuje wynikową wartość. Kolumna "Wysyłane" poniżej dotyczy konta bez zapisanych wartości domyślnych (zobacz [Przełącznik Send](#the-send-switch)).

| Parametr | Wartość początkowa | Wysyłane |
| --- | --- | --- |
| Temperatura | 1 | Tak |
| Maksymalna liczba tokenów wyjściowych | 4096, także na stronie konfiguracji trybu Roleplay i w sekcji **Domyślne parametry czatu** modelu | Tak: 4096, chyba że model lub czat ma zapisaną inną wartość |
| Top P | 1 | Tak |
| Top K | 0 (wyłączone) | Tylko gdy nie wynosi 0 |
| Min P | 0 (wyłączone) | Tylko gdy nie wynosi 0 i tylko do wbudowanego modelu i własnych endpointów |
| Min P | 0 (wyłączone) | Nie; wartość powyżej 0 jest wysyłana tam, gdzie Min P jest obsługiwane |
| Częstotliwość | 0 | Tylko gdy nie wynosi 0 |
| Obecność | 0 | Tylko gdy nie wynosi 0 |
| Wysiłek rozumowania | Maksymalny, wyświetlany jako najwyższy poziom przyjmowany przez model (często **Wysoki**) | Gdy model przyjmuje to ustawienie |
| Szczegółowość | Wysoka | Gdy model przyjmuje to ustawienie. Własny endpoint lub endpoint na własnym serwerze otrzymuje je tylko dla identyfikatora modelu GPT-5 lub GPT-6 |

Wartość nadal widnieje w polu, gdy przełącznik Send jest wyłączony. Nie jest wysyłana, dopóki go nie włączysz.

## Prefille i znaczniki myślenia

**Assistant prefill** (wstępny tekst odpowiedzi asystenta) to opcjonalny tekst dodawany na początku odpowiedzi AI. Zostaw to pole puste, chyba że model obsługuje tę funkcję.

- Jest wysyłany jako ostatni, po twojej wiadomości i po każdej instrukcji, która po niej następuje.
- Jeśli czat kończy się odpowiedzią AI, a **Przetwarzanie końcowe wiadomości** ma wartość **Łącz wiadomości o tej samej roli**, prefill zostaje dodany na końcu tej odpowiedzi.
- Niektóre modele odrzucają prompt, który kończy się słowami samego AI, w tym **Claude (Subscription)** z dowolnym modelem. W ich przypadku Marinara dodaje prefill na początku ostatniej odpowiedzi AI, więc nowa odpowiedź nie zaczyna się od niego.
- W czacie, w którym nie ma jeszcze odpowiedzi AI, prefill jest wysyłany na końcu jako twoja wiadomość.

**Wypełnienie rozumowania asystenta** (wstępne rozumowanie asystenta) to opcjonalny ukryty tekst dodawany na początku rozumowania AI, przed widoczną odpowiedzią. Używaj go tylko z modelami, które obsługują osobny prefill rozumowania, takimi jak Kimi K3. Można go używać razem z **Wypełnienie asystenta**.

Pole **Tagi myślenia** mówi aplikacji Marinara Engine, jak model oznacza ukryte rozumowanie w zwykłym tekście, dzięki czemu Marinara może schować to rozumowanie pod **View model thoughts** (podgląd myśli modelu). Wpisz jedno opakowanie w każdej linii, z miejscem na ukryty tekst pośrodku. Popularne opakowania, takie jak think, thinking, thought, pipe, channel i pary nawiasów, są już rozpoznawane. To pole jest potrzebne tylko przy nietypowym opakowaniu.

## Własne parametry

Pole **Custom parameters** (parametry własne) pozwala dodać surowe ustawienia, dla których Marinara nie ma osobnego pola. Wpisz obiekt JSON, a Marinara scali go z żądaniem.

- Zapisane jako wartości domyślne połączenia są wysyłane przy każdym generowaniu tekstu, które korzysta z tego połączenia: w trybach Conversation, Roleplay i Game, w zakładce Noodle, przy podsumowaniach, agentach i zainstalowanych pakietach agentów. Dotyczy to również własnych endpointów na twoim komputerze.
- Custom Parameters ustawione dla czatu są dodawane w tym czacie i mają pierwszeństwo przed pasującymi kluczami połączenia.
- Zły klucz może sprawić, że usługa odrzuci żądanie. Pisz `true`, `false` i `null` małymi literami. Zostaw to pole puste, chyba że przewodnik usługi każe dodać klucz.

<a id="custom-request-parameters"></a>

## Własne parametry żądań

**Ustawienia → Zaawansowane → Własne parametry żądań** dodaje ustawienia liczbowe, dla których Marinara nie ma pola, takie jak Top A lub ziarno losowości. Każde ma pola **Nazwa**, **Klucz żądania** (dokładny klucz oczekiwany przez usługę, na przykład `top_a`), **Wartość minimalna** i **Wartość maksymalna** oraz opcjonalną podpowiedź. Po dodaniu pojawia się w sekcji **Parametry zaawansowane** każdego czatu i w sekcji **Domyślne parametry czatu** każdego modelu, z początkowo wyłączonym przełącznikiem wysyłania. Nie można dodawać kluczy, które Marinara już wysyła samodzielnie, takich jak `temperature` lub `stop`.

Własny endpoint i serwer na twoim komputerze lub w sieci pokazuje też **Samplery dla własnego serwera**: karę za powtórzenia i jej zakres, DRY, XTC, Typical P, Mirostat i współczynnik wygładzania. Każde ustawienie jest wyłączone, dopóki go nie włączysz. Klucze żądań opisuje sekcja [Które samplery trafiają do którego serwera](../connections/local-self-hosted.md#which-samplers-reach-which-server).

## Sekwencje zatrzymania

**Sekwencje zatrzymania** w sekcji **Parametry zaawansowane** kończą odpowiedź, gdy tylko model napisze jedną z nich. Wpisz po jednej w wierszu, a znak nowej linii zapisz jako `\n`: `\nUser:` zatrzymuje przed nową linią zaczynającą się od "User:". Sekwencje zatrzymania presetu obowiązują, dopóki czat lub połączenie nie ustawi własnych. Agenci ich nie używają.

## Poziom usługi

Ustawienie **Poziom usługi** pojawia się tylko wtedy, gdy połączenie czatu korzysta z usługi OpenRouter lub NanoGPT. Decyduje o tym, jak usługa kieruje twoje żądanie. **Default** nie wysyła żadnego poziomu. **Flex** bywa tańsze i wolniejsze. **Priority** bywa szybsze i droższe.

## Zapisz jako domyślne dla połączenia

Na dole sekcji **Parametry zaawansowane** przycisk **Zapisz jako domyślne dla połączenia** zapisuje bieżące wartości w połączeniu. Nowe czaty korzystające z tego połączenia zaczynają wtedy od tych wartości. Przycisk pojawia się tylko wtedy, gdy czat ma własny model w zapisanym, zwykłym połączeniu. Jest ukryty, gdy czat używa **Tak samo jak Main** (ustaw wtedy wartość domyślną w modelu Main w **Połączenia**), przy losowej puli i przy wbudowanym modelu.

**Przywróć domyślne** kasuje wszystkie zmiany wprowadzone w tym czacie i przywraca czatowi odziedziczone ustawienia. Odziedziczone przełączniki Send podążają za wybranym połączeniem. Przełącznik Send zmieniony samodzielnie pozostaje nadpisaniem czatu, dopóki go nie zresetujesz.

<a id="how-defaults-layer-and-override"></a>

## Jak nakładają się i nadpisują wartości domyślne

Marinara ustala każdy parametr według tej listy. Późniejsze pozycje nadpisują wcześniejsze.

1. Sekcja **Parameters** presetu albo wbudowane wartości domyślne, gdy nie używasz presetu. Limit odpowiedzi zaczyna się od 4096 tokenów, bo presety nie mogą ustawiać limitów odpowiedzi. W trybie Roleplay nadpisanie presetu ustawione w połączeniu ma pierwszeństwo przed presetem wybranym w czacie.
2. Sekcja **Domyślne parametry czatu** modelu.
3. Sekcja **Parametry zaawansowane** tego czatu.
4. Limity odpowiedzi. Tryb Game stosuje znany limit odpowiedzi modelu, a ustawienie **Maks. liczba tokenów odpowiedzi (górny limit)** połączenia ogranicza żądania w każdym trybie. Dostępny kontekst może dodatkowo zmniejszyć budżet.

Wiersz **W użyciu** obok parametru pokazuje używaną wartość i warstwę, z której pochodzi, na przykład **W użyciu: 16384 · ten czat** albo **Obowiązuje: 4096 · limit tokenów wyjściowych**, gdy obowiązuje limit modelu. Wyłączony przełącznik Send pokazuje **nie jest wysyłane**. Gdy połączenie ustawia niższą maksymalną liczbę tokenów odpowiedzi niż pole, wiersz pokazuje **Capped by connection (400)** (ograniczone przez połączenie) z wartością połączenia. Top K, Min P i obie kary ustawione na 0 są pomijane w żądaniu, więc ich wiersz pokazuje **Sent: off (0)** (wysyłanie wyłączone). Usługi nadal mogą wymagać parametrów lub dostosowywać nieobsługiwane wartości. Custom Parameters i dopasowanie do kontekstu mogą zmienić ostateczne żądanie. Zresetowanie parametrów czatu usuwa tylko nadpisanie tego czatu (pozycja 3). Wartość pochodzi wtedy z sekcji **Domyślne parametry czatu** modelu, jeśli są ustawione, a w przeciwnym razie z presetu. Limity odpowiedzi (pozycja 4) nadal obowiązują potem.

Żaden tryb nie dodaje własnych wartości na końcu. [Scena](../roleplay/scenes.md) podlega tym warstwom jak każdy czat Roleplay. Tryb Game używa zapisanych parametrów połączenia i czatu bez wymuszania próbkowania, rozumowania ani minimalnej długości odpowiedzi.

<a id="some-models-ignore-some-parameters"></a>

## Część modeli ignoruje część parametrów

Nie każdy model przyjmuje każdy parametr. Gdy Marinara wie, że model ignoruje lub odrzuca dane ustawienie, pomija je w żądaniu i ukrywa jego kontrolkę. Dzięki temu **Parametry zaawansowane** i sekcja **Domyślne parametry czatu** modelu pokazują tylko to, co model rzeczywiście otrzymuje. Zdarza się to często przy modelach rozumujących, które odrzucają ustawienia próbkowania, takie jak temperatura. Na przykład modele Gemini 3 i Gemini 4 nie przyjmują **Temperatura**, **Top P**, **Top K**, **Kara za częstotliwość** ani **Kara za obecność**. Model nieznany Marinara u dostawcy z wbudowaną listą modeli otrzymuje tylko **Maksymalna liczba tokenów wyjściowych** i Custom Parameters.

Niektóre usługi blokują też ustawienie, nawet jeśli sam model je przyjmuje. OpenRouter podaje, co przyjmuje każdy model, a Marinara ukrywa resztę. Inne usługi informują o tym dopiero przez odrzucenie żądania. Jeśli odmowa wskazuje jedno z tych ustawień, Marinara wysyła wiadomość ponownie bez niego, żeby odpowiedź mimo wszystko dotarła, i od tej pory pomija to ustawienie dla tej usługi i tego modelu. Jego kontrolka jest ukryta tak jak pozostałe. Marinara pamięta o tym przez 30 dni. Ustawienie dodane samodzielnie w Custom Parameters jest zawsze wysyłane dokładnie w zapisanej postaci.

Kliknij **Pokaż nieobsługiwane parametry**, żeby mimo to zobaczyć ukryte kontrolki. Każda ma opis **Nie jest wysyłany do tego modelu**, a jej zmiana nic nie daje, dopóki odpowiada ten model.

Lista zależy od modelu, który odpowie w czacie:

- Czat z własnym modelem używa tego modelu, również wtedy, gdy wybierzesz go z listy modeli połączenia tylko dla tego czatu.
- Czat bez własnego modelu odpowiada za pomocą twojego modelu Main, więc pokazuje ustawienia Main. Sekcja Parametry zaawansowane informuje o tym („Ten czat nie ma własnego modelu, więc korzysta z twojego modelu Main…”).
- Czat ustawiony na **Shuffle** pokazuje wszystkie ustawienia, bo każda odpowiedź może pochodzić od innego modelu. Każdy model ignoruje ustawienia, których nie używa.

Przy modelu z automatycznym routingiem, który za każdym razem zmienia model udzielający odpowiedzi, parametry mogą zachowywać się inaczej z tury na turę. Wybierz jeden stały model, żeby zachowanie było stabilne.

<a id="parameters-for-agents"></a>

## Parametry agentów

Wywołania agentów korzystają z ustawień **Domyślne parametry czatu** zapisanych w modelu, na którym działają: na własnym modelu agenta, następnie na modelu z zadaniem **Agenci**, a na końcu na modelu czatu. Przełączniki Send i limity modeli działają tak samo jak przy odpowiedzi na czacie. Poniższe reguły wyjaśniają, kiedy agenci korzystają z ustawień **Parametry zaawansowane** czatu.

W trybie Roleplay ustawienie **Wysiłek rozumowania** czatu i jego przełącznik Send dotyczą też opcji **Model promptów** agenta Illustrator. Automatyczne ilustracje, komendy narratora i ręcznie tworzone ilustracje korzystają z tego ustawienia czatu, jeśli je ustawisz. Model zapasowy używa własnego zapisanego poziomu wysiłku, jeśli go ma.

- **Wysyłane do agentów:** Temperature, Top P, Top K, Frequency, Presence, Reasoning Effort, Verbosity, Service Tier, Custom Parameters, własne nagłówki oraz dodatkowe parametry, takie jak Top A albo ziarno losowości, dodane w **Ustawienia** (Ustawienia), potem **Zaawansowane** (zaawansowane), a następnie **Własne parametry żądań**. Parametr z wyłączonym przełącznikiem Send nie jest wysyłany.
- **Niewysyłane do agentów:** Max Output Tokens, sekwencje zatrzymania, prefille, Thinking Tags i inne ustawienia formatu promptu. Każdy agent zachowuje własne **Maksymalna liczba tokenów wyjściowych**.
- **Temperature:** agent korzysta z temperatury połączenia albo z 0,7, gdy nie zapisano żadnej. Beholder zawsze używa 0, a moduł piszący prompty dla agenta Illustrator używa własnej wartości. Podczas odpowiedzi na czacie agenci na połączeniu czatu przyjmują temperaturę i przełączniki Send ustalone przez czat. Ponowienia korzystają z wartości zapisanych w połączeniu.
- **Wysiłek rozumowania:** wybrany poziom albo **Wył.** dotyczy każdego agenta na tym połączeniu, którego model przyjmuje to ustawienie, gdy jego przełącznik wysyłania jest włączony. **Używaj własnych ustawień domyślnych dla tego połączenia** ustawia ten przełącznik zgodnie z tym, jak parametr jest teraz wysyłany. Wysoki poziom spowalnia agentów i podnosi koszt, więc wybierz niższy poziom albo zostaw przełącznik wyłączony, żeby agenci myśleli mniej. Bez zapisanego poziomu agenci odpowiadający w JSON proszą o wyłączenie myślenia, a pozostali zostawiają ustawienie domyślne modelu. Gemini 4 Argon i Carbon nie potrafią wyłączyć myślenia, więc w Google AI Studio i Vertex ich agenci wysyłają zamiast tego **Średni**, a agenci modeli Gemini 4 Hydrogen, Gemini 4 Neon i Gemini Helium wysyłają **Wysoki**.
- **Dodatkowe miejsce na myślenie:** gdy połączenie ma zapisany Reasoning Effort albo model to Gemini 4 Argon, Carbon, Hydrogen lub Neon albo Gemini Helium, Marinara dodaje miejsce na myślenie ponad **Maksymalna liczba tokenów wyjściowych** agenta, w granicach limitu odpowiedzi połączenia, limitu modelu i wolnego kontekstu. Własny endpoint dostaje je nawet wtedy, gdy nie wysyła poziomu.

Zainstalowane pakiety agentów korzystają z tych samych wartości połączenia. Wartość, którą połączenie zapisuje i wysyła, zastępuje tę, o którą prosi pakiet, a wszystko, co nie jest ustawione, zachowuje ustawienie pakietu. **Wysiłek rozumowania** albo **Maksymalna liczba tokenów wyjściowych** wyłączone w połączeniu nie są wysyłane, nawet jeśli pakiet o nie prosi. Temperature i Verbosity są początkowo wyłączone, więc zostaje własna wartość pakietu.

Planowanie sceny i podsumowanie tworzone przez **Zakończ scenę** tak samo stosują wartości zapisane w modelu. Planowanie zachowuje własny limit 16384 tokenów odpowiedzi, chyba że w modelu zapisano większy, więc mała zapisana **Maksymalna liczba tokenów wyjściowych** nie skraca planu.

## Limity historii czatu

Te ustawienia w sekcji **Advanced parameters** określają, ile historii czatu zawiera każdy prompt. Nie są wysyłane do modelu jako parametry.

### Limit wiadomości w kontekście

Ustawienie **Ogranicz wiadomości w kontekście** (limit wiadomości w kontekście; podpisane też jako **Limit wiadomości w kontekście**) wysyła tylko ostatnie N wiadomości zamiast całego czatu. Domyślnie jest wyłączone. Po włączeniu licznik startuje od 50, a ustawić można wartość od 1 do 9999. Mniejsza liczba obniża koszt i przyspiesza działanie, a AI pamięta mniej. Włączenie uruchamia też **Usuwaj stare wiadomości partiami** z wartością 10, chyba że krok już ustawiono: usuwanie jednej wiadomości na odpowiedź uniemożliwia ponowne użycie historii w pamięci podręcznej.

W czacie w trybie Roleplay z włączoną funkcją **Zaawansowane przywoływanie pamięci** (zaawansowane przywoływanie pamięci) ten limit nie jest używany. Advanced Memory Recall ustala, ile historii jest wysyłane, za pomocą ustawienia **Maximum allowed context before compression (tokens)** (maksymalny kontekst przed kompresją). Aby wysyłać mniej, zmniejsz to ustawienie w **Ustawienia czatu → Przywoływanie pamięci**. Zobacz [Zaawansowane przywoływanie wspomnień](../agents/advanced-memory.md).

<a id="drop-old-messages-in-steps"></a>

### Usuwanie starych wiadomości partiami

**Usuwaj stare wiadomości partiami** jest domyślnie wyłączone. Po jej włączeniu Marinara usuwa stare wiadomości z promptu w grupach o tej wielkości zamiast po jednej przy każdej odpowiedzi. Początkowa wartość to 10, a ustawić można od 2 do 100.

Bez tej opcji długi czat usuwa najstarszą wiadomość przy każdej odpowiedzi po osiągnięciu limitu. Początek historii zmienia się wtedy co turę, więc pamięć podręczna promptów nie może go ponownie wykorzystać. Przy partii 10 wiadomości historia zachowuje ten sam początek przez około dziesięć nowych wiadomości, a potem usuwa dziesięć naraz. Większość odpowiedzi korzysta z historii zapisanej w pamięci podręcznej, a mniej więcej co dziesiąta zapisuje nową pamięć podręczną. Informacje o pozostałej części promptu znajdziesz w sekcji [Kolejność sekcji a pamięć podręczna promptów](presets.md#order-sections-for-prompt-caching).

Dotyczy wszystkich miejsc przycinania:

- **Ogranicz wiadomości w kontekście**.
- Rozmiaru kontekstu połączenia przy zbyt długim prompcie.
- **Maks. wiadomości** w Chat History presetu.
- Podsumowanych wiadomości, gdy włączona jest opcja **Ukrywaj podsumowane wiadomości**. Tutaj partią jest samo podsumowanie: podsumowane wiadomości są usuwane z Chat History dopiero w turze, w której zapisuje się nowe podsumowanie, czyli wtedy, gdy i tak zmienia się Past Events. Między podsumowaniami początek historii pozostaje bez zmian.

Koszt: tuż po kroku AI widzi do tylu mniej starych wiadomości, niż zmieściłoby się. Krok większy niż połowa wartości **Ogranicz wiadomości w kontekście** liczy się jako połowa limitu, więc nigdy nie pozostawia tylko kilku wiadomości. Advanced Memory Recall dobiera historię scenami i ukrywa to ustawienie.

Gdy automatyczne podsumowania ukrywają podsumowane wiadomości, ustaw **Ogranicz wiadomości w kontekście** co najmniej na sumę: **Końcówka ostatnich wiadomości**, wartość **Co** podsumowania, dwie wiadomości na każdą odpowiedź w **Czytaj wstecz**, jedna na wiadomość, na którą pada odpowiedź, oraz krok. Dla końcówki 10, Co 5, Czytaj wstecz 1 i kroku 10 daje to 28. Niższy limit usuwa wiadomości między podsumowaniami, a każde usunięcie wymaga ponownego zapisania historii w pamięci podręcznej. Sekcja **Parametry zaawansowane** pokazuje wymaganą liczbę, gdy limit jest od niej niższy.

Gdy **Przywoływanie pamięci** jest włączone, wiadomości są zapisywane do przywołania po wyjściu poza limit. Przy włączonych krokach zaczyna się to o jeden krok wcześniej, więc wiadomość usuniętą wcześniej przez krok nadal można przywołać.

### Pomijaj wcześniejsze rozumowanie

Ustawienie **Pomijaj wcześniejsze rozumowanie** jest domyślnie włączone. Trzyma zapisane rozumowanie z wcześniejszych tur z dala od nowych promptów. Zostaw je włączone, chyba że masz wyraźny powód, żeby podawać modelowi stare rozumowanie z powrotem.

Po jego wyłączeniu pojawia się **Past reasoning blocks** (bloki wcześniejszego rozumowania). Domyślna wartość to 1, która zachowuje najnowszy dostępny blok rozumowania. Wartość 0 dołącza wszystkie dostępne bloki. Nie usuwa to zapisanych myśli, a ponownie wysłać można tylko rozumowanie obsługiwane przez bieżące połączenie.

## Image captioning

Ustawienie **Image captioning** (opisywanie obrazów) sprawia, że Marinara opisuje słowami każdy załączony obraz, korzystając z innego modelu, zamiast wysyłać sam obraz. Używaj go przy modelach, które nie widzą obrazów. Domyślnie jest wyłączone.

1. W sekcji **Parametry zaawansowane** włącz **Image captioning**.
2. Wybierz model z listy rozwijanej **Captioning model** (model do opisywania obrazów).
3. Opcjonalnie edytuj **Prompt opisywania obrazów**, czyli instrukcje wysyłane razem z każdym obrazem. Przycisk resetowania albo wyczyszczenie pola przywraca prompt odczytywania obrazów wspólny dla całej aplikacji. Prompt jest zapisywany tylko dla tego czatu, a **Zapisz jako domyślne dla połączenia** go nie kopiuje.

Pole pojawia się także wtedy, gdy przełącznik jest wyłączony, ale w sekcji **Biblioteka › Połączenia** ustawiono model **Odczytywanie obrazów**: ten model opisuje wtedy obrazy z tego czatu zawsze, gdy własny model czatu ich nie widzi.

### O co pytany jest model odczytujący obrazy

W sekcji **Biblioteka › Połączenia** otwórz **Odczytywanie obrazów** w **Domyślne** i wybierz **Ustawienia odczytywania obrazów** pod listą modeli. Dotyczą one każdego czatu:

- **Instrukcje**: prompt systemowy wysyłany z każdym obrazem. Własny **Prompt opisywania obrazów** czatu go zastępuje.
- **Żądanie**: wiadomość wysyłana z każdym obrazem. `{{filename}}` zostaje zastąpione nazwą pliku obrazu.
- **Długość odpowiedzi (tokeny)**: domyślnie 700. Model myślący zużywa część tego limitu na myślenie, więc daj mu więcej miejsca (albo wyłącz myślenie), jeśli opisy wracają puste lub ucięte. Limit **Maks. liczba tokenów odpowiedzi** ustawiony w modelu nadal obowiązuje.
- **Temperatura**: domyślnie 0,2.

Pola **Instrukcje** i **Żądanie** mają przycisk resetowania, który przywraca wbudowany tekst. Wyczyść **Długość odpowiedzi** lub **Temperatura**, żeby ponownie używać wbudowanej wartości. Jeśli lokalny model dobrze opisuje obraz przy bezpośrednim pytaniu, ale nie przez aplikację Marinara, skopiuj używany bezpośrednio prompt systemowy i pytanie do pól **Instrukcje** i **Żądanie**. Myśli modelu wplecione w tekst (`<think>…</think>`) są usuwane z opisu.

Jeśli to nie zadziałało: gdy opisywanie się nie uda, bo połączenie używane do opisów jest uszkodzone, zostało usunięte albo nic nie zwraca, odpowiedź zatrzymuje się z błędem **Image captioning failed**. Marinara nie wysyła wtedy zamiast tego samego obrazu. Napraw lub zmień model do opisywania obrazów albo wyłącz **Image captioning**.

## Powiązane przewodniki

- [Edytor presetów i menedżer promptów](presets.md)
- [Peek Prompt: zobacz, co dostał model AI](../chats/peek-prompt.md)
- [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md)
