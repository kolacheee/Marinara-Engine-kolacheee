# Podłączanie modelu lokalnego lub samodzielnie hostowanego

Ten przewodnik pokazuje, jak połączyć aplikację Marinara Engine z modelem AI, który działa na twoim komputerze albo serwerze, przez program taki jak Ollama, LM Studio, KoboldCpp, llama.cpp, TabbyAPI, vLLM czy text-generation-webui (oobabooga). Sidecar, mały model wbudowany, który Marinara uruchamia sama, bez osobnego serwera, opisuje przewodnik [Konfiguracja Sidecar](local-model.md).

## Konfiguracja połączenia zgodnego z OpenAI

W aplikacji ten rodzaj połączenia nazywa się **OpenAI-compatible** (zgodny z OpenAI). Oznacza to, że serwer przyjmuje ten sam format żądań co API czatu OpenAI. Ollama, LM Studio, KoboldCpp, llama.cpp, TabbyAPI, vLLM i text-generation-webui go obsługują.

Zanim zaczniesz, zainstaluj serwer modeli, uruchom go i wczytaj w nim model. Na przykład pobierz program Ollama ze strony `ollama.com` i wykonaj jego instrukcje, żeby pobrać model. Marinara łączy się z serwerem, ale go za ciebie nie uruchamia. Serwer odpowiada na żądania pod adresem internetowym na twoim komputerze, nazywanym endpointem.

1. Otwórz **Biblioteka → Połączenia**, kliknij **Nowe połączenie**, a potem **Na tym komputerze** u góry. (Na telefonie lub innym komputerze, który łączy się z aplikacją Marinara Engine przez sieć, oznacza to komputer, na którym działa Marinara.) Lista otworzy się na zakładce **Tekst**.
2. Na początku są serwery, które Marinara wykryła na swoim komputerze, wraz z liczbą modeli każdego z nich. W sekcji **Samodzielnie hostowane** kliknij swój serwer: **Ollama**, **LM Studio**, **KoboldCpp**, **llama.cpp**, **TabbyAPI**, **vLLM** lub **text-generation-webui**. Możesz też wpisać jego nazwę w polu **Szukaj usług**: `tabby`, `vllm`, `ooba` i `oobabooga` też je znajdują. Dla innego serwera kliknij **Proxy** u góry i wpisz jego adres.
3. Sprawdź pole **Adres serwera**. Dla wymienionych serwerów jest już wypełnione typowym adresem. Dla innego serwera wpisz jego adres. Zobacz tabelę poniżej. Działa też pełny adres czatu zakończony `/chat/completions`. Marinara używa części przed tą końcówką. Marinara sprawdza adres podczas wpisywania i pod polem informuje, czy serwer odpowiada.
4. Większość serwerów lokalnych nie potrzebuje klucza, więc zostaw puste pole **Klucz API (opcjonalnie)**. TabbyAPI działa inaczej: tworzy klucz przy pierwszym uruchomieniu i odrzuca żądania bez niego, więc jego pole **Klucz API** znajduje się tuż pod adresem. Wklej `api_key` z pliku `api_tokens.yml` w folderze TabbyAPI (albo wyłącz sprawdzanie klucza za pomocą `disable_auth`). W sekcji **Więcej opcji** znajdziesz **Żądania na minutę** i **Równoległe żądania** (zobacz [Żądania według kolejności zadań](#requests-go-in-task-order)).
5. Kliknij **Połącz**. Jeśli sprawdzenie się nie powiodło, przycisk ma napis **Kontynuuj mimo to** i zapisuje połączenie bez zaliczonego sprawdzenia.
6. Okno pokazuje teraz "_Twoje połączenie_: połączono", a potem "Znalezione modele w _twoim połączeniu_: N. Użyj ich do:" (lub "Znaleziono w _twoim połączeniu_ – użyj do:"). Zaznacz **Main**, żeby ten serwer odpowiadał w twoich czatach. Gdy serwer podaje więcej niż jeden model, wybierz model z listy rozwijanej pod **Main**; w przeciwnym razie wiersz pod spodem podaje model, którego użyje. Kliknij **Gotowe**. **Na razie pomiń** (albo zamknięcie panelu) dodaje połączenie bez przypisywania mu zadania; przydziel je później w sekcji **Model Main** u góry strony **Połączenia**.

Połączenie jest teraz widoczne na stronie **Połączenia** wraz ze swoimi modelami. Serwer z nazwą (Ollama, LM Studio...) zachowuje ją; serwer dodany przez adres w sekcji **Proxy** dostaje nazwę od tego adresu, na przykład `192.168.1.20:5001`. Żeby zmienić jego nazwę, kliknij tytuł.

Jeśli to nie zadziałało:

- Komunikat **Marinara could not reach** oznacza, że nie udało się połączyć z adresem. Sprawdź, czy serwer działa i czy adres oraz port się zgadzają.
- Adres jest na innym komputerze. Zobacz [Dostęp do serwera na innym komputerze](#reach-a-server-on-another-computer).

Jeśli uruchamiasz serwer mowy, taki jak Kokoro lub AllTalk, zobacz [Własny serwer mowy](../media/tts-setup.md#your-own-speech-server).

<a id="use-whatever-model-the-server-has-loaded"></a>

## Używanie modelu aktualnie załadowanego na serwerze

Serwer lokalny lub samodzielnie hostowany może odpowiadać modelem, który ma załadowany, więc jego połączenie może zawierać model **Domyślny**. W tabeli Połączenia ma opis "Model aktualnie załadowany na serwerze" i nie ma gwiazdki.

- llama.cpp i KoboldCpp uruchamiają jeden model i odpowiadają nim niezależnie od nazwy w żądaniu, więc model Domyślny nie wysyła nazwy modelu.
- Ollama i LM Studio potrzebują nazwy. Dla nich model Domyślny pyta serwer, który model działa (`/api/ps` w Ollama, załadowany model w LM Studio), i wysyła jego nazwę. Jeśli w Ollama nie działa żaden model, odpowiedź zatrzymuje się z komunikatem "Ollama nie ma uruchomionego modelu": uruchom go przez `ollama run <model>` albo dodaj model z nazwą. Jeśli Ollama pod swoim zwykłym adresem (port 11434) nie odpowiada na to pytanie, odpowiedź zatrzymuje się z komunikatem "Ollama nie podała, który model działa", zamiast wysyłać żądanie bez nazwy.
- Nowe połączenie serwera na twoim komputerze lub w twojej sieci może zaczynać z modelem **Domyślny**, zależnie od serwera. Jeśli twoje go nie ma albo chcesz dodać go później, kliknij **⋯** na połączeniu i wybierz **Dodaj model**. **Domyślny** jest pierwszym wierszem.
- Używaj modelu **Domyślny** tak jak każdego innego: ustaw go jako **Main** w sekcji **Model Main** albo wybierz go w **Model dla tego czatu**.
- Kliknij **Domyślny**, żeby nadać mu własne ustawienia, takie jak parametry i preset promptu, tak samo jak modelowi z nazwą.

**Domyślny** jest dostępny dla serwera na twoim komputerze lub w twojej sieci, a także dla Grok CLI, które ma własny model domyślny (zobacz [Narzędzia CLI w ramach subskrypcji](subscription-clis.md)). Hostowana usługa API wymaga nazwy modelu.

<a id="addresses-of-common-local-servers"></a>

## Adresy popularnych serwerów lokalnych

Port to numerowany kanał, z którego serwer korzysta na twoim komputerze. `localhost` oznacza ten sam komputer, więc te adresy działają w podanej postaci, gdy Marinara i serwer działają na jednym komputerze (poza kontenerem Docker, zobacz [Marinara w kontenerze Docker](#marinara-in-docker)).

| Serwer | Adres | Uwagi |
| --- | --- | --- |
| Ollama | `http://localhost:11434/v1` | |
| LM Studio | `http://localhost:1234/v1` | |
| KoboldCpp | `http://localhost:5001/v1` | |
| llama.cpp | `http://localhost:8080/v1` | |
| TabbyAPI | `http://localhost:5000/v1` | Wymaga klucza z `api_tokens.yml`, chyba że wyłączysz jego sprawdzanie. |
| vLLM | `http://localhost:8000/v1` | Klucz jest potrzebny tylko przy uruchomieniu z `--api-key`. |
| text-generation-webui | `http://localhost:5000/v1` | Znany też jako oobabooga. Uruchom go z `--api`. |

Każdy z wymienionych serwerów ma własny kafelek w sekcji **Samodzielnie hostowane**, który wpisuje ten adres. TabbyAPI i text-generation-webui używają tego samego portu 5000, więc uruchamiaj na nim tylko jeden z nich albo zmień port w jednym z nich i w polu **Adres serwera**.

Nazwy zakończone `.local` (na przykład `http://gpu-box.local:11434/v1`) działają bez żadnego ustawienia, tak jak `localhost`.

Wpisuj wyłącznie adres skonfigurowany samodzielnie albo taki, któremu w pełni ufasz. Złośliwy serwer może przechwycić twoje wiadomości i klucze API.

W systemie Windows działający serwer nadal może być blokowany. Jeśli Marinara go nie wykrywa, może go blokować Zapora Windows Defender. Otwórz **Windows Security → Firewall & network protection → Allow an app through firewall** (Zabezpieczenia Windows, Zapora i ochrona sieci, Zezwalaj aplikacji na dostęp przez zaporę) i dodaj Node.js albo program swojego serwera.

<a id="test-the-connection"></a>

## Testowanie połączenia

Przycisk **Połącz** już sprawdził adres. Żeby sprawdzić, czy model odpowiada:

1. W panelu **Połączenia** kliknij **⋯** przy koncie i wybierz **Testuj**. Sprawdza to dostępność adresu i pokazuje, ile czasu zajęło sprawdzenie.
2. W sekcji **Testy połączenia** kliknij **Wyślij wiadomość testową**. Test wysyła krótką wiadomość i pokazuje odpowiedź wraz z liczbą zużytych tokenów i przyczyną zakończenia. **Ucięto po osiągnięciu limitu odpowiedzi** oznacza, że zatrzymał ją limit **Maksymalna liczba tokenów wyjściowych**.

Gdy test się powiedzie, otwórz czat i wybierz model w oknie **Model dla tego czatu**. Zobacz [Wybór modelu dla jednego czatu](connecting-to-a-provider.md#choosing-a-model-for-one-chat).

Jeśli test się nie powiedzie, sprawdź, czy serwer działa z wczytanym modelem i czy adres oraz port dokładnie się zgadzają. Przy serwerze na innym komputerze sprawdź kroki poniżej.

<a id="reach-a-server-on-another-computer"></a>

## Dostęp do serwera na innym komputerze

Adresy takie jak `localhost`, `127.0.0.1` i nazwy `.local` zawsze działają. Jeśli serwer modeli jest na innym komputerze w twojej sieci, Marinara domyślnie blokuje ten prywatny adres, a sprawdzenie adresu o tym informuje. Osoba prowadząca serwer Marinara może na niego zezwolić zmienną środowiskową, czyli ustawieniem, które serwer odczytuje przy starcie.

1. Otwórz plik `.env` serwera. W zwykłej instalacji leży w folderze projektu aplikacji Marinara Engine. Instrukcje dla kontenerów Docker i Podman znajdziesz w przewodniku [Konfiguracja serwera](../CONFIGURATION.md#edit-the-env-file).
2. Dodaj tę linię:

```
PROVIDER_LOCAL_URLS_ENABLED=true
```

3. Zapisz plik i uruchom ponownie serwer Marinara.
4. Użyj adresu drugiego komputera, na przykład `http://192.168.1.50:11434/v1`.

W systemie Android to ustawienie jest domyślnie włączone, gdy go nie ustawisz.

## Używanie modelu do decyzji

Ten sam model może odpowiadać na pytania decyzyjne, na przykład sprawdzać aktywację agentów, bez ładowania drugiej kopii. Otwórz **Biblioteka → Połączenia**, kliknij **Nowe połączenie**, otwórz zakładkę **Decyzja**, wybierz **Własny serwer decyzyjny** i wpisz ten sam adres. (W klasycznym układzie menu **⋯** modelu ma skrót **Używaj tego modelu do decyzji**, który wypełnia adres za ciebie.) Zobacz [Modele decyzyjne](decision-models.md#on-a-server-you-already-run).

<a id="requests-go-in-task-order"></a>

## Żądania według kolejności zadań

Przy połączeniu zgodnym z OpenAI z serwerem na twoim komputerze lub w sieci domowej Marinara wysyła dwa żądania naraz, według kolejności zadań: najpierw agenci działający przed odpowiedzią, potem odpowiedź, następnie agenci działający równolegle z nią lub po niej, a na końcu wszystko inne. Jedno z dwóch miejsc pozostaje wolne na odpowiedź, więc tracker ani pomocnik pamięci nigdy nie opóźniają jej swoim żądaniem.

Jeśli twój serwer obsługuje jednocześnie inną liczbę żądań (na przykład przez `OLLAMA_NUM_PARALLEL` w Ollama albo ustawienie równoległości w LM Studio lub KoboldCpp), kliknij **Klucz, adres, saldo** na karcie połączenia, żeby otworzyć **Edytuj połączenie**, otwórz **Więcej opcji** i ustaw **Równoległe żądania** na tę samą liczbę (puste pole pokazuje 2). Przy limicie co najmniej dwóch żądań trackery i zadania w tle zostawiają jedno wolne miejsce na odpowiedź. Przy limicie 1 Marinara wysyła jedno żądanie naraz, więc odpowiedź może czekać, aż działający tracker skończy pracę. Konto nazwanej usługi, takiej jak OpenAI, korzystające z serwera proxy na twoim komputerze nie ma limitu, dopóki go tutaj nie ustawisz.

## Przełącznik Treat as local/custom endpoint

W oknie **Edit model** przełącznik **Treat as local/custom endpoint** (traktuj jako endpoint lokalny lub własny) znajduje się w sekcji **Local / custom endpoint**. Domyślnie jest wyłączone. Przełącznik pojawia się tylko przy starszych modelach, które nie są powiązane z połączeniem. Modele dodawane teraz nigdy go nie pokazują.

Włącz go dla serwera proxy albo serwera samodzielnie hostowanego, który nie jest znaną usługą. Sprawia, że Marinara zawsze próbuje wywołań narzędzi, i pozwala asystentce Professor Mari korzystać z zapasowej metody narzędziowej (protokołu narzędzi w formacie JSON) zamiast wyłącznie z natywnych wywołań narzędzi. Włącz go, jeśli Professor Mari zatrzymuje się po użyciu narzędzia albo jeśli twój serwer deklaruje zgodność z OpenAI, ale słabo obsługuje wywołania narzędzi. Jeśli model działa bez tego przełącznika, zostaw go wyłączony.

## Dla zaawansowanych użytkowników modeli lokalnych

### Tylko uzupełnianie czatu

Marinara wysyła każde żądanie do endpointu uzupełniania czatu na serwerze (`/v1/chat/completions`) jako listę wiadomości. Nie ma trybu uzupełniania tekstu ani własnych szablonów instrukcji: serwer zamienia wiadomości na format promptu modelu za pomocą swojego szablonu czatu. Jeśli odpowiedzi mają zły format, popraw szablon na serwerze, na przykład przez `--jinja` lub `--chat-template <name>` w llama.cpp albo ustawienie szablonu czatu w LM Studio, KoboldCpp lub TabbyAPI.

<a id="which-samplers-reach-which-server"></a>

### Które samplery trafiają do którego serwera

| Ustawienie w aplikacji Marinara | Klucz żądania | Uwagi |
| --- | --- | --- |
| **Temperatura**, **Top P**, **Maksymalna liczba tokenów wyjściowych** | `temperature`, `top_p`, `max_tokens` | Każdy serwer. |
| **Kara za częstotliwość**, **Kara za obecność** | `frequency_penalty`, `presence_penalty` | Wysyłane, gdy wartość jest różna od 0. |
| **Top K**, **Min P** | `top_k`, `min_p` | Wysyłane do własnych endpointów, gdy wartość jest różna od 0. |
| **Rozwlekłość** | `verbosity` | Tylko gdy identyfikator modelu wskazuje model GPT-5 lub GPT-6. Inne modele nigdy nie dostają tego parametru. |
| **Sekwencje zatrzymania** | `stop` | Jedna na wiersz w sekcji **Parametry zaawansowane**; wpisz `\n`, żeby oznaczyć nowy wiersz. |
| **Samplery dla własnego serwera** | zobacz poniżej | Każdy jest wyłączony, dopóki nie włączysz jego przełącznika. |
| **Własne parametry** | dowolny | Surowy JSON do wszystkiego innego. |

**Samplery dla własnego serwera** znajdują się w sekcji **Parametry zaawansowane** (czatu lub sekcji **Domyślne parametry czatu** modelu) dla własnego serwera na twoim komputerze, w twojej sieci lub w internecie (wynajęta karta GPU albo tunel). Znane usługi internetowe, takie jak OpenRouter, DeepSeek czy Chutes, nie pokazują tej sekcji. Znajdziesz tam **Kara za powtórzenia** (`repetition_penalty`), **Zakres kary za powtórzenia** (`repetition_penalty_range`), **Mnożnik DRY**, **Podstawa DRY**, **Dozwolona długość DRY** (`dry_multiplier`, `dry_base`, `dry_allowed_length`), **Próg XTC** i **Prawdopodobieństwo XTC** (`xtc_threshold`, `xtc_probability`), **Typical P** (`typical_p`), **Tryb Mirostat**, **Tau Mirostat** i **Eta Mirostat** (`mirostat`, `mirostat_tau`, `mirostat_eta`) oraz **Współczynnik wygładzania** (`smoothing_factor`). Serwer ignoruje klucze, których nie zna, a niektóre samplery mają różne nazwy na różnych serwerach: llama.cpp przyjmuje `repeat_penalty` i `repeat_last_n`, KoboldCpp `rep_pen` i `rep_pen_range`, a TabbyAPI i text-generation-webui `mirostat_mode`. Wpisz te nazwy w polu **Własne parametry**:

```json
{ "repeat_penalty": 1.1, "repeat_last_n": 256 }
```

Sekwencje przerywające DRY są listą, więc też trafiają do pola **Własne parametry**:

```json
{ "dry_multiplier": 0.8, "dry_base": 1.75, "dry_allowed_length": 2, "dry_sequence_breakers": ["\n", ":", "\"", "*"] }
```

```json
{ "xtc_threshold": 0.1, "xtc_probability": 0.5 }
```

Endpoint OpenAI serwera Ollama przyjmuje tylko ustawienia OpenAI (temperaturę, top P, kary, stop, seed). Pozostałe samplery i rozmiar kontekstu ustaw w pliku Modelfile (`PARAMETER num_ctx 16384`) albo przez `OLLAMA_CONTEXT_LENGTH`.

Żeby zobaczyć, co wysłano, otwórz **Podejrzyj prompt** przy odpowiedzi: nagłówek wymienia każde ustawienie z żądania pod jego kluczem, a **Kopiuj JSON żądania** kopiuje treść żądania dokładnie w wysłanej postaci.

### Co zawiera prompt

Podgląd promptu pokazuje wiadomości w wysłanej postaci. Dwie rzeczy w nich pochodzą z trybu czatu, a nie z presetu:

- W czacie w trybie **Conversation** każda wiadomość zaczyna się od czasu i imienia rozmówcy, na przykład `[14:05] Mari: hi`, z wierszem daty dla wcześniejszych dni, a blok `<context>` podaje modelowi bieżącą godzinę, datę, kto jest online i harmonogramy tych osób. Model potrzebuje tych danych do orientacji w czasie, więc nie ma ustawienia, które je wyłącza. Czat w trybie Roleplay nie dodaje żadnej z tych rzeczy.
- W trybach Roleplay i Game wartości trackerów od agentów trafiają do bloku `<context>`, gdy preset otacza sekcje znacznikami XML.

### Rozmiar kontekstu

Marinara dopasowuje rozmiar promptu do ustawienia **Maksymalne okno kontekstu** modelu i usuwa najstarsze wiadomości, żeby się zmieścił. Przy każdym otwarciu aplikacja pyta serwer na twoim komputerze lub w twojej sieci o kontekst, z którym działa, i wpisuje tę wartość:

| Serwer | Skąd Marinara odczytuje wartość |
| --- | --- |
| llama.cpp | `/props` (wartość `-c`, z którą został uruchomiony) |
| KoboldCpp | `/api/extra/true_max_context_length` |
| TabbyAPI | `/v1/model` (`max_seq_len`) |
| text-generation-webui | `/v1/internal/model/info` (`truncation_length`) |
| Ollama | `/api/ps` dla działającego modelu, a w przeciwnym razie `num_ctx` ustawione w pliku Modelfile modelu |
| LM Studio | `/api/v0/models`, dla załadowanego modelu |
| vLLM lub inny serwer | `/v1/models` (`max_model_len` lub `context_length`), gdy żaden z powyższych nie odpowiedział |

Jeśli wpiszesz wartość w **Maksymalne okno kontekstu**, aplikacja nigdy jej nie zmieni, a wiersz pod polem informuje "Wartość ustawiona przez ciebie". Przy wartości podanej przez serwer widnieje "Wartość podana przez twój serwer przy otwarciu aplikacji", a wartość z listy modeli też ma odpowiedni opis.

Gdy serwer nic nie zgłasza, dla modelu przyjmowane jest 32K (32 768 tokenów). Strona Połączenia pokazuje "Kontekst: 32K (przyjęta wartość)", a edytor modelu informuje o tym pod **Maksymalne okno kontekstu**. Modele zapisane przed tą zmianą zachowują dotychczasowe 128K (też pokazywane jako przyjęta wartość, bo Marinara nie potrafi odróżnić jej od wpisanej przez ciebie). Ustaw ją zgodnie z rzeczywistym kontekstem serwera. Serwer z mniejszym kontekstem sam przycina prompt, często od początku, więc karta postaci i instrukcje mogą zniknąć bez żadnego błędu.

Professor Mari wysyła około 15 000 tokenów (swoje instrukcje i narzędzia) przed twoim pytaniem, więc potrzebuje modelu z kontekstem co najmniej 16K, a 32K zostawia miejsce na jej odpowiedzi.

<a id="thinking-models"></a>

### Modele rozumujące

Marinara ukrywa rozumowanie modelu pod **Zobacz myśli modelu**, gdy przychodzi ono jako `reasoning_content`, wewnątrz znaczników `<think>`, `<thinking>` lub `<thought>` albo znaczników kanałów Gemma. Inne znaczniki otaczające rozumowanie dodaj w **Tagi myślenia** w sekcji **Parametry zaawansowane**. **Wysiłek rozumowania: Wył.** wysyła `reasoning_effort: "none"` i `chat_template_kwargs: {"enable_thinking": false}`, co wyłącza myślenie w Qwen 3 i podobnych szablonach czatu. Inne poziomy nie są wysyłane do modelu na twoim serwerze, poza kilkoma rodzinami, które przyjmują je niezależnie od miejsca działania (takimi jak Kimi K3 i GPT-5 oraz nowsze modele OpenAI), więc sekcja **Parametry zaawansowane** pokazuje wysiłek rozumowania jako niewysyłany.

<a id="marinara-in-docker"></a>

### Marinara w kontenerze Docker

W kontenerze Docker `localhost` oznacza sam kontener, a nie twój komputer. Żeby połączyć się z serwerem modeli na komputerze, na którym działa Docker:

1. Użyj `http://host.docker.internal:11434/v1` (z portem swojego serwera). W systemie Linux najpierw dodaj `extra_hosts: ["host.docker.internal:host-gateway"]` do usługi w `docker-compose.yml`.
2. `host.docker.internal` to adres prywatny, więc ustaw `PROVIDER_LOCAL_URLS_ENABLED=true` jak w sekcji [Dostęp do serwera na innym komputerze](#reach-a-server-on-another-computer).
3. Ustaw serwer modeli tak, żeby nasłuchiwał poza pętlą zwrotną (na przykład `OLLAMA_HOST=0.0.0.0`, llama.cpp `--host 0.0.0.0`).

## Powiązane przewodniki

- [Łączenie z dostawcą AI](connecting-to-a-provider.md)
- [Konfiguracja Sidecar](local-model.md)
- [Modele decyzyjne](decision-models.md)
- [Konfiguracja serwera](../CONFIGURATION.md)
