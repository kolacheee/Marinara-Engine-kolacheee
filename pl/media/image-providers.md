# Dostawcy generowania obrazów i konfiguracja

Na generowaniu obrazów opierają się ilustracje scen, selfie, tła scen oraz generowane awatary, portrety i sprite'y. Ten przewodnik pokazuje, jak dodać usługę do generowania obrazów i czego wymaga każda z usług. Kiedy działa jeden model obrazów, może z niego korzystać każda funkcja graficzna w aplikacji.

## Dodawanie usługi do generowania obrazów

Klucz API to tajny kod od usługi, dzięki któremu Marinara może korzystać z twojego konta. Marinara sama wpisuje adres internetowy każdej usługi, więc rzadko trzeba go wpisywać.

1. Otwórz **Biblioteka → Połączenia** i kliknij **Nowe połączenie**. Otwiera się lista usług.
2. Otwórz zakładkę **Obraz** i znajdź usługę. Pomoże ci w tym pole **Szukaj usług**.
3. Wklej klucz w pole **API key** (klucz API). Usługi darmowe i lokalne go nie potrzebują. Przy serwerze, który uruchamiasz u siebie, wypełnij pole adresu.
4. Kliknij **Połącz**. Marinara testuje połączenie.
5. Wybierz model obrazów z listy albo wpisz identyfikator modelu. To jest twój model obrazów. Pojawia się pod kontem w panelu **Connections**.
6. Otwórz model obrazów i kliknij **Testuj obraz**. Marinara tworzy jeden obrazek testowy o wymiarach 1024 na 1024, który zużywa środki tak jak każdy inny obraz.
7. Zaznaczenie **Obrazy** w kroku 5 ustawia też zadanie **Obrazy**. Aby zmienić je później, kliknij **Zadania ›** pod **Model Main** na stronie **Połączenia**, a potem kliknij **Obrazy**.

Aby dodać kolejny model obrazów do połączenia, kliknij **⋯** w wierszu połączenia i wybierz **Dodaj model**. Pełny opis tego okna znajdziesz w przewodniku [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md).

Jeśli się nie udało: **Test image** kończy się błędem, gdy klucz lub adres jest nieprawidłowy. Najpierw sprawdź oba. **Test provider** (test dostawcy) sprawdza tylko, czy Marinara może połączyć się z usługą. **Test image** tworzy prawdziwy obraz i może zużywać kredyty.

## Zamawianie obrazu w czacie

Gdy model obrazów jest już ustawiony w zadaniu **Images**, poproś o obraz w czacie.

1. Zainstaluj agenta Illustrator: otwórz **Biblioteka → Agenci**, znajdź **Illustrator** na zakładce **Wszystkie** i kliknij **Pobierz**. Zobacz [Agent Illustrator](illustrator-agent.md).
2. Otwórz czat w trybie Roleplay, otwórz **Ustawienia czatu**, rozwiń sekcję **Galeria** i kliknij **Ilustruj**. Nie musisz w tym celu dodawać agenta Illustrator do czatu.
3. Poczekaj, aż skończy się etap **Generating...** (generowanie). Obraz pojawi się w galerii.

Dopóki agent Illustrator nie jest zainstalowany, przyciski **Ilustruj** i **Tło** w galerii są wyszarzone z komunikatem "Funkcje Ilustruj i Tło wymagają agenta Illustrator." Kliknij tam **Pobierz agenta Illustrator**, żeby otworzyć go w sekcji **Agenci**.

W czacie w trybie Roleplay możesz też użyć komendy `/illustrate`. Opisuje ją przewodnik [Lista komend slash](../chats/slash-commands.md).

## Wybór usługi

Marinara sama wpisuje adres każdej usługi. Usługi w chmurze wymagają konta, a większość z nich także klucza API. Usługi darmowe nie potrzebują klucza. Usługi lokalne uruchamiają program do obrazów na twoim własnym komputerze.

**Najłatwiejszy start:** wybierz **Pollinations**. To usługa darmowa, bez konta i bez klucza. Jeśli chcesz lepszych obrazów, wybierz później mocniejszą usługę.

| Usługa | Klucz API | Gdzie działa |
| --- | --- | --- |
| OpenAI (DALL-E) | Tak | Chmura |
| OpenAI (ChatGPT) | Nie, korzysta z `codex login` | Chmura |
| Google Gemini | Tak | Chmura |
| Stability AI | Tak | Chmura |
| Together AI | Tak | Chmura |
| Arli AI | Tak | Chmura |
| NovelAI | Tak | Chmura |
| OpenRouter Images | Tak | Chmura |
| xAI / Grok Imagine | Tak | Chmura |
| Venice.ai | Tak | Chmura |
| Z.AI | Tak | Chmura |
| Atlas Cloud | Tak | Chmura |
| fal.ai | Tak | Chmura |
| SpicyAPI | Tak | Chmura |
| NanoGPT | Tak | Chmura |
| LinkAPI | Tak | Chmura |
| Block Entropy | Tak | Chmura |
| RunPod Serverless (ComfyUI) | Tak | Chmura |
| Pollinations | Nie | Darmowa chmura |
| Stable Horde | Opcjonalnie | Darmowa chmura |
| SD Web UI (AUTOMATIC1111 / Forge) | Nie | Lokalnie |
| ComfyUI | Nie | Lokalnie |
| SwarmUI | Opcjonalnie | Lokalnie |
| Draw Things | Nie | Lokalnie |

Uwagi o prostych usługach:

- **OpenAI (DALL-E)**: udostępnia modele DALL-E i GPT Image. Zapętlone GIF-y tworzy tylko GPT Image 2.6. Zobacz [GPT Image 2.6](#gpt-image-26).
- **Google Gemini**: to samo konto Google co do czatów Gemini. Obrazy tworzą jego modele obrazów, takie jak `gemini-3.1-flash-image`.
- **Stability AI**: modele Stable Diffusion i Stable Image.
- **Together AI**: FLUX i inne otwarte modele graficzne.
- **OpenRouter Images**: sięga po modele graficzne przez interfejs czatu OpenRouter, więc dostępne modele zależą od połączenia.
- **xAI / Grok Imagine**: korzysta z Grok Imagine.
- **NanoGPT**: agregator, więc korzystaj z jego listy modeli. Marinara wysyła rozmiary podane dla modelu przez NanoGPT, np. `1.5k` z proporcjami zamiast `1344x768`, i tylko obsługiwaną liczbę referencji. Odrzucony negatywny prompt jest pomijany, z ostrzeżeniem w logu serwera.
- **LinkAPI**: bramka z własnym kluczem, konfigurowana w zakładce **Obraz** tak jak pozostałe. Użyj identyfikatora modelu z listy LinkAPI.
- **Pollinations**: najszybszy sposób, żeby wypróbować generowanie obrazów. Konto nie jest potrzebne.
- **Stable Horde**: sieć zasilana przez społeczność. Darmowy klucz API daje twoim żądaniom wyższy priorytet w kolejce.
- **SD Web UI** i **Draw Things**: uruchom program z włączonym interfejsem programistycznym. Marinara traktuje Draw Things jak serwer AUTOMATIC1111 (ta aplikacja działa w systemie macOS lub iOS).
- **Block Entropy**: Marinara nie ma dla tej usługi dedykowanej obsługi, więc wysyła żądania w formacie zgodnym z OpenAI. Zgodność nie jest potwierdzona. Przetestuj usługę przyciskiem **Test image**, zanim zaczniesz na niej polegać.

Dla połączeń **OpenAI (DALL-E)**, **xAI / Grok Imagine**, **Together AI** i **Zgodne z OpenAI** wpisz adres podany w dokumentacji usługi. Marinara dopisuje na końcu `/images/generations` albo `/images/edits`, gdy wysyła obrazy referencyjne, i zachowuje parametry zapytania, takie jak `?api-version=…`. Adres bez ścieżki, taki jak `https://example.com`, otrzymuje `/v1/images/generations`. Adres zakończony już na `/images/generations` albo `/images/edits` jest używany w tej postaci, a ostatni człon zmienia się między tymi dwiema wartościami w razie potrzeby. Są dwa wyjątki: adres NanoGPT, taki jak `https://nano-gpt.com/api/v1`, prowadzi do `/v1/images/generations` usługi NanoGPT, a model obrazów Gemini na połączeniu **Zgodne z OpenAI** korzysta zamiast tego z `/chat/completions` pod tym adresem.

## Usługi wymagające specjalnej konfiguracji

### GPT Image 2.6

GPT Image 2.6 działa na połączeniu **OpenAI (DALL-E)**. **GPT Image 2.6 Flare** to szybszy model. **GPT Image 2.6 Sunburst** zapewnia wyższą jakość i bardziej spójne wyniki kolejnych edycji. Oba modele przyjmują te same rozmiary i przezroczyste tła co GPT Image 2.5, a najwyższa wartość ustawienia **Jakość obrazu** to **Maks.**.

Model planuje każdy obraz, zanim zacznie go rysować. Żeby planował mniej, dodaj `{"complexity": "low"}` albo `{"complexity": "medium"}` w polu **Custom parameters** (parametry niestandardowe) modelu obrazów. Wartość domyślna to `high`. Przy wyższej złożoności tworzenie obrazu może trwać dłużej, a przy edycji model może zmienić więcej, niż prosisz.

GPT Image 2.6 potrafi też utworzyć krótki zapętlony GIF. Marinara prosi o niego tylko tam, gdzie GIF-y oferuje jakaś funkcja albo pobrany agent:

| Limit | Wartość |
| --- | --- |
| Połączenie | **OpenAI (DALL-E)** z kluczem API |
| Modele | GPT Image 2.6 Flare lub Sunburst |
| Klatki | Od 2 do 12, domyślnie 9 |
| Czas trwania klatki | Od 20 do 2000 ms, domyślnie 200 ms |
| Rozmiar klatki | Około 0,66 MP: kwadrat 816x816, pion 608x1088 |
| Wysyłane obrazy | Brak. GIF powstaje wyłącznie na podstawie promptu |
| Przezroczyste tło | Nie |

OpenAI dopuszcza więcej klatek, ale nie podaje publicznie, ile pikseli może mieć jeden GIF, dlatego Marinara ogranicza się do 12 małych klatek. **OpenAI (ChatGPT)**, **OpenRouter Images**, **NanoGPT** i inne usługi nie potrafią tworzyć GIF-ów. Marinara odrzuca takie żądania, zanim cokolwiek wyśle, więc nic nie płacisz. Marinara wysyła żądania GIF-ów do połączenia **OpenAI-compatible** tak samo jak do OpenAI.

Nieudany GIF nigdy nie jest zastępowany nieruchomym obrazem. Jeśli usługa odpowie nieruchomym obrazem, żądanie kończy się błędem. Marinara sięga po model **If it fails** (jeśli zawiedzie) zadania **Images** tylko wtedy, gdy ten model potrafi tworzyć GIF-y.

> **Ostrzeżenie:** OpenAI nie publikuje ceny GIF-a. Licz się z tym, że jeden GIF kosztuje tyle co kilka obrazów, a za nieruchomy obraz zwrócony zamiast niego też zapłacisz.

### OpenAI (ChatGPT)

Ta usługa zamiast klucza API korzysta z twojego planu ChatGPT, więc obrazy nie wymagają kredytów API OpenAI.

1. Na komputerze, na którym działa Marinara, zainstaluj narzędzie Codex CLI i jeden raz uruchom polecenie `codex login`. Z tego samego logowania korzysta połączenie czatu ChatGPT. Zobacz [Połączenia abonamentowe z Claude, ChatGPT i Grok](../connections/subscription-clis.md#openai-chatgpt).
2. W oknie **Nowe połączenie** otwórz zakładkę **Obraz** i wybierz **OpenAI (ChatGPT)**. Nie trzeba wpisywać klucza ani adresu. W sekcji **Znaleziono u dostawcy … – użyj do:** wiersz **Obrazy** jest wypełniony modelem `gpt-image-2`, czyli tym, którego Codex używa do obrazów.

**Test provider** sprawdza tylko, czy Marinara może odczytać twoje logowanie Codex. **Test image** tworzy prawdziwy obraz i wlicza się do twoich limitów obrazów w ChatGPT. Ta usługa nie potrafi tworzyć GIF-ów, nawet z identyfikatorem modelu GPT Image 2.6. Przy obrazach referencyjnych Marinara wysyła żądanie edycji i dołącza najwyżej 16 z nich. ChatGPT może zwrócić obraz o innym rozmiarze w pikselach, dlatego Marinara podaje też w prompcie oczekiwane proporcje. Ta usługa korzysta z punktu końcowego ChatGPT do obrazów, którego używa Codex, a nie z publicznego API OpenAI, więc OpenAI może go zmienić bez zapowiedzi.

### Arli AI

Udostępnia hostowane modele Stable Diffusion. Model jest wymagany, więc wpisz nazwę wybranego modelu graficznego Arli AI. Korzysta z tych samych pól **Local image defaults** (domyślne ustawienia obrazów lokalnych) co SD Web UI (zobacz [Panel Local Image Defaults](#local-image-defaults-per-connection)). Pierwszy obraz referencyjny służy jako obraz początkowy. Ta usługa służy wyłącznie do obrazów. Modele czatu Arli AI opisuje przewodnik [Obsługiwani dostawcy AI](../connections/providers-reference.md#arli-ai).

### NovelAI

Usługa NovelAI skupia się na grafice w stylu anime. Przy modelach V4, V4.5 i V5 Marinara wysyła natywne prompty poszczególnych postaci dla storyboardów, scen agenta Illustrator i obrazów asystentki Professor Mari, po jednym dla każdej widocznej postaci, nawet gdy widać tylko jedną. Prompt postaci zawiera jej położenie tylko wtedy, gdy scena ma wyraźny układ; w przeciwnym razie NovelAI sam rozmieszcza postacie. Precyzyjne obrazy referencyjne działają na modelach V4.5 i V5.

### Venice.ai

Marinara korzysta z natywnego punktu końcowego Venice do obrazów, wyłącza opcjonalne rozmycie trybu bezpiecznego Venice i dopasowuje żądane wymiary do formatu rozmiaru każdego modelu. Zasady samej usługi Venice lub limity modelu nadal mogą odrzucić żądanie.

### Z.AI

Użyj zwykłego klucza API do usługi Z.AI. Klucze z planu GLM Coding Plan i adres `/api/coding/paas/v4` nie nadają się do obrazów. Wybierz **GLM-Image** albo **CogView 4**. Marinara dopasowuje proporcje do rozmiaru obsługiwanego przez model, pobiera tymczasowy wynik i zapisuje go lokalnie. Usługa obsługuje tylko zamianę tekstu na obraz i nie wysyła obrazów referencyjnych.

### Atlas Cloud

Marinara wczytuje aktualny katalog modeli text-to-image i image-to-image usługi Atlas Cloud. Jeśli się nie uda, pokazuje listę startową (Nano Banana, Gemini Flash Image, FLUX 1.1 Pro). Zawsze możesz też wpisać dokładny identyfikator modelu. Zadania działają asynchronicznie, więc Marinara uruchamia zadanie i odpytuje usługę, aż obraz będzie gotowy. Obrazy referencyjne trafiają do modeli, których identyfikatory wskazują obsługę image-to-image, edycji lub Kontext. Schematy modeli Atlas się różnią, więc przy innych identyfikatorach sprawdź dokumentację danego modelu w Atlas Cloud.

### fal.ai

Utwórz klucz API w serwisie [fal.ai](https://fal.ai/dashboard/keys). Lista startowa zawiera `fal-ai/flux/schnell` i `fal-ai/flux/dev`. Możesz wpisać identyfikator innego punktu końcowego text-to-image ze zgodnym wejściem i wyjściem. **Test provider** sprawdza tylko konfigurację. **Test image** wysyła prawdziwe żądanie i zużywa kredyty fal.ai.

Marinara wysyła prompt i wymiary, a potem pobiera pierwszy zwrócony obraz. Negatywne prompty są dopisywane jako tekst. Do opcji modelu, takich jak `seed`, `num_inference_steps` czy `image_size`, użyj pola **Custom parameters**. Integracja korzysta z synchronicznych żądań text-to-image, nie wysyła obrazów referencyjnych i nie wznawia przerwanych zadań. Zobacz [dokumentację API](https://fal.ai/models/fal-ai/flux/schnell/api) modelu.

### SpicyAPI

Utwórz klucz w [konsoli SpicyAPI](https://spicyapi.ai/console/keys) i wybierz **SpicyAPI**. Marinara sama wpisuje model `alibaba/z-image-spicy-pro/text-to-image`. Możesz wpisać inny identyfikator, na przykład `bytedance/seedream-5.0-pro/text-to-image`. **Test provider** odczytuje listę modeli, więc nic nie kosztuje. **Test image** tworzy prawdziwy obraz i zużywa twoje saldo.

Wybierz usługę **SpicyAPI**. Nie używaj usługi **OpenAI (DALL-E)** ani połączenia zgodnego z OpenAI z adresem SpicyAPI. Adres SpicyAPI w stylu OpenAI obsługuje tylko tekst.

Każdy model przyjmuje własne ustawienia. Marinara pyta usługę SpicyAPI, które z nich przyjmuje dany model, i wysyła tylko te, w najbliższym formacie, jaki model oferuje (proporcje obrazu, szerokość i wysokość albo stały rozmiar). Jeśli model nie ma pola na negatywny prompt, negatywny prompt jest dopisywany na końcu promptu. Do innych opcji, takich jak `seed`, `resolution` czy `loras`, użyj pola **Custom parameters**.

Każdy obraz to osobne zadanie. Marinara czeka, sprawdza je ponownie po mniej więcej minucie, a potem pobiera wynik. Jeśli połączenie zostanie przerwane, wraca do tego samego zadania, zamiast płacić za nowe. Modele do edycji (identyfikatory kończące się na `/edit`) dostają twoje obrazy referencyjne. Usługa SpicyAPI przyjmuje do 1 MB na obraz i do 2 MB na żądanie, więc Marinara zmniejsza większe obrazy i pomija nadmiarowe, które się nie mieszczą.

### SwarmUI

SwarmUI potrafi rozdzielać pracę ComfyUI w ramach własnej kolejki. Lokalny serwer bez kont nie potrzebuje klucza. Jeśli twój serwer wymaga konta, wklej Swarm Auth Token (token uwierzytelniający SwarmUI) do pola **API key**. Lista modeli pokazuje modele z twojego serwera SwarmUI.

Pole **ComfyUI workflow (optional)** (workflow ComfyUI, opcjonalny) może zostać puste. Zostaw je puste, żeby korzystać z ustawień obrazów samego SwarmUI, albo wklej workflow (opis niżej). Włącz **Save images in SwarmUI** (zapisywanie obrazów w SwarmUI) w panelu **Local image defaults**, żeby dodatkowo zachowywać każdy obraz w folderze wyjściowym SwarmUI. Marinara i tak trzyma własną kopię.

### Usługi lokalne w twojej sieci

`localhost` oznacza komputer, na którym działa Marinara. Lokalne serwery obrazów na tym komputerze działają bez dodatkowej konfiguracji. Jeśli serwer działa na innym komputerze w twojej sieci, zezwól na adresy z sieci lokalnej w konfiguracji serwera. Zobacz [Konfiguracja serwera](../CONFIGURATION.md).

Gdy usługa zwraca adres URL zamiast danych obrazu, Marinara pobiera publiczne adresy sieci CDN przez zwykłe kontrole ruchu wychodzącego. Adres wyniku z sieci prywatnej lub z pętli zwrotnej jest przyjmowany tylko wtedy, gdy protokół, nazwa hosta i port zgadzają się dokładnie z ustawioną usługą obrazów. Przekierowania z takiego pochodzenia nie mogą prowadzić do innej usługi lokalnej. Jeśli lokalne proxy trzyma wyniki pod innym prywatnym pochodzeniem, ustaw je tak, żeby udostępniało te pliki spod tego samego pochodzenia co jego API do obrazów.

## Edycja istniejącego obrazu

W galerii wybierz **Wygeneruj obraz ponownie**, dla awatara **Edytuj awatar** w edytorze postaci lub persony. Wybierz model i **Edytuj obraz**. Opcje zależą od usługi:

| Usługa | Cały obraz | Malowana maska |
| --- | --- | --- |
| Native NovelAI | Tak | Tak |
| SD Web UI (AUTOMATIC1111 / Forge) | Tak | Tak |
| Draw Things | Tak | Nie |

Zmień prompt i **Siła**, potem **Zastosuj edycję**. Przy masce zamaluj obszar i wybierz **Wykonaj inpainting obrazu**. **Szum** i **Użyj ponownie oryginalnego ziarna** są tylko w natywnym NovelAI. Inne usługi nadal regenerują ze zmienionym promptem.

Źródłem jest pokazany obraz. Zmiana na usługę bez masek usuwa maskę. Awatar pozostaje podglądem do **Użyj jako awatara**.

## Plik JSON z workflow ComfyUI a RunPod

Przy usługach **ComfyUI**, **SwarmUI** i **RunPod Serverless (ComfyUI)** pojawia się pole **ComfyUI workflow (optional)** albo **(required)**. Wklej do niego plik JSON z workflow wyeksportowany z ComfyUI opcją **Save (API format)**, **Export (API)** albo **Export to API**, zależnie od wersji ComfyUI. Jest opcjonalny dla ComfyUI i SwarmUI, a wymagany dla RunPod, który potrzebuje twojego tokena API RunPod jako klucza API, **ID punktu końcowego RunPod** i workflow.

Wstaw te znaczniki tekstowe w miejscach workflow, w których Marinara ma wpisać wartość:

- `%prompt%` i `%negative_prompt%` dla promptów.
- `%width%`, `%height%` i `%seed%` dla rozmiaru i ziarna losowości.
- `%model%`, `%steps%`, `%cfg%`, `%sampler%`, `%scheduler%` i `%denoise%` dla ustawień generowania.
- `%reference_image%` oraz `%reference_image_01%` do `%reference_image_04%` dla danych obrazów referencyjnych.
- `%reference_image_name%` oraz `%reference_image_name_01%` do `%reference_image_name_04%` do wgrania obrazów referencyjnych i wpisania ich nazw plików dla lokalnego węzła LoadImage w ComfyUI.

Najważniejszy jest znacznik `%prompt%`. Edytor ostrzega, kiedy go brakuje. Przy ComfyUI puste pole oznacza użycie wbudowanego workflow domyślnego. Przy SwarmUI oznacza użycie ustawień samego SwarmUI. RunPod nie ma workflow domyślnego, więc workflow jest wymagany. Wszystkie trzy usługi przyjmują do 4 surowych obrazów referencyjnych w formacie base64. Znaczniki z wgrywaniem plików i ich nazwami działają wyłącznie przy lokalnym ComfyUI.

Pełne kroki eksportu, przykłady, zasady cudzysłowów, obrazy referencyjne, workflow dla konkretnych postaci, dostęp przez sieć i rozwiązywanie problemów opisuje przewodnik [Konfiguracja workflow w ComfyUI](comfyui.md).

<a id="local-image-defaults-per-connection"></a>

## Panel Local Image Defaults w połączeniu

Panel **Local image defaults** (domyślne ustawienia obrazów lokalnych) pojawia się w modelu obrazów przy usługach **SD Web UI (AUTOMATIC1111 / Forge)**, **ComfyUI**, **NovelAI**, **Draw Things**, **Arli AI**, **SwarmUI** i **RunPod Serverless (ComfyUI)**. Draw Things i Arli AI pokazują pola SD Web UI. SwarmUI i RunPod pokazują pola ComfyUI. Te ustawienia działają tylko wtedy, gdy obraz tworzy ten model. Przycisk **Reset** przywraca wartości wbudowane.

Każda usługa ma pole **Seed** (ziarno). Wartość -1 nadaje każdemu obrazowi losowe ziarno. Każda inna liczba oznacza użycie tego samego ziarna za każdym razem. Pozostałe pola zależą od usługi.

| Usługa | Pole | Domyślnie |
| --- | --- | --- |
| AUTOMATIC1111 / Forge | Steps | 20 |
| AUTOMATIC1111 / Forge | CFG scale | 7 |
| AUTOMATIC1111 / Forge | Sampler | Euler a |
| AUTOMATIC1111 / Forge | Img2img denoise | 0.6 |
| ComfyUI | Steps | 20 |
| ComfyUI | CFG scale | 7 |
| ComfyUI | Sampler | euler_ancestral |
| ComfyUI | Scheduler | normal |
| ComfyUI | Denoise | 1 |
| NovelAI | Steps | Automatycznie |
| NovelAI | Prompt guidance | Automatycznie |
| NovelAI | Sampler | k_euler_ancestral |
| NovelAI | Noise schedule | karras |

Każda usługa ma też pola **Prompt prefix** i **Negative prefix**. Wpisany tam tekst trafia na początek każdego promptu w tym modelu. AUTOMATIC1111 / Forge i ComfyUI mają pole **Clip skip**. AUTOMATIC1111 / Forge dokłada przełącznik **Restore faces**. ComfyUI dokłada przełącznik, który wgrywa obrazek zastępczy 1x1, gdy nie podano obrazu referencyjnego. Ma on znaczenie tylko przy własnych workflow ze znacznikami obrazów referencyjnych. NovelAI dokłada pola **Guidance rescale** i **UC preset**.

Pola **Steps** i **Prompt guidance** w usłudze NovelAI są domyślnie puste, co oznacza **Automatic** (automatycznie): Marinara wysyła własną wartość domyślną usługi NovelAI dla danego modelu, widoczną w pustym polu. To 23 kroki, a współczynnik guidance wynosi 7 w modelu V5, 5 w V4.5 i 5,5 w V4. Wpisz liczbę, aby użyć własnej wartości. Wyczyść pole, aby wrócić do wartości automatycznej.

NovelAI ma też ustawienie **Background dataset for backgrounds** (zbiór danych tła do generowania teł), domyślnie wyłączone. Gdy jest włączone, w modelach V4.5 i V5 prompty obrazów tła (teł w galeriach postaci i person, teł scen w czacie i tworzonych przez agenta Illustrator, obrazów lokacji w galerii czatu oraz teł gry) zaczynają się od tagu NovelAI `background dataset`. Zbiór danych tła NovelAI sprzyja stylowi fotograficznemu, więc zostaw to ustawienie wyłączone, jeśli tła mają pasować do czatu w stylu anime.

<a id="transparent-backgrounds"></a>

## Przezroczyste tła

Sprite'y oraz arkusze naklejek lub emoji wyglądają najlepiej z przezroczystym tłem. Każdy model obrazów ma ustawienie **Transparent backgrounds** (Przezroczyste tła), które określa, czy potrafi takie tło narysować:

- **Automatic** (Automatycznie), ustawienie domyślne, korzysta z tego, co Marinara wie o modelu. Pokazuje **Automatic (supported)** (Automatycznie (obsługiwane)) dla GPT Image 1, 1.5, 2.5 i 2.6 w usługach OpenAI, OpenRouter lub OpenAI (ChatGPT), a także dla NovelAI V5 (Full lub Curated) we własnej usłudze NovelAI. Pokazuje **Automatic (not supported)** (Automatycznie (nieobsługiwane)) dla wszystkich pozostałych modeli, w tym GPT Image 2.
- **Supported** (Obsługiwane): model lub workflow zwraca obrazy z prawdziwym przezroczystym tłem, na przykład workflow ComfyUI, który usuwa tło przed zapisem.
- **Not supported** (Nieobsługiwane): zawsze używaj jednolitego koloru, który Marinara usuwa, nawet w przypadku modelu, który potrafi więcej.

Gdy model rysuje obrazy z przezroczystym tłem, żądania sprite'ów i arkuszy proszą o takie tło, a wynik jest zachowywany dokładnie tak, jak go narysowano. W przeciwnym razie model dostaje prośbę o jednolite zielone, magentowe albo cyjanowe tło, które Marinara usuwa. Niezależnie od ustawienia obraz zwrócony z przezroczystym tłem nigdy nie jest czyszczony ponownie. Obraz z jednolitym tłem zwrócony przez model obsługujący przezroczystość zostaje bez zmian i jest oznaczany na etapie przeglądania sprite'ów, gdzie przycisk **Apply Cleanup** (Zastosuj czyszczenie) usuwa tło.

Do NovelAI trafiają jego własne tagi, `transparent background, alpha transparency`, bez zastępczej instrukcji o jednolitym kolorze tła, którą model oparty na tagach odczytałby jako coś do namalowania.

Serwer zgodny z OpenAI, który wymaga własnej opcji przezroczystości, może ją otrzymać przez **Custom parameters** (Własne parametry), na przykład `"background": "transparent"`.

## Obsługa obrazów referencyjnych zależy od usługi

Obraz referencyjny to gotowy obrazek wysyłany razem z promptem, dzięki któremu nowy obraz zachowuje twarz postaci albo styl graficzny.

| Usługa | Obrazy referencyjne |
| --- | --- |
| OpenAI (DALL-E) | Do 16, tylko modele GPT Image. Brak przy GIF-ie |
| OpenAI (ChatGPT) | Do 16 |
| NovelAI | Do 16, tylko V4.5 i V5 |
| xAI / Grok Imagine | Do 3 |
| NanoGPT | Do 3 w limicie modelu; brak dla tekst-na-obraz |
| ComfyUI, RunPod Serverless (ComfyUI), SwarmUI | Do 4, przez znaczniki w workflow |
| Stability AI, Arli AI, SD Web UI, Draw Things | Tylko pierwszy obraz, do zamiany obrazu na obraz |
| Atlas Cloud | Pierwszy obraz, przy zgodnych identyfikatorach modeli image-to-image, edycji lub Kontext |
| SpicyAPI | Tylko modele do edycji, do limitu modelu; obrazy są zmniejszane, żeby się zmieściły |
| OpenRouter Images | Obsługiwane, bez stałego limitu |
| Venice.ai, Z.AI | Nieobsługiwane przy zamianie tekstu na obraz |
| Together AI, Pollinations, Stable Horde, fal.ai | Nieobsługiwane |

Precyzyjne obrazy referencyjne w usłudze NovelAI działają na modelach V4.5 i V5, na przykład `nai-diffusion-4-5-full` lub `nai-diffusion-5-full`. Na starszym modelu Marinara generuje obraz bez obrazów referencyjnych i zapisuje ostrzeżenie w logu serwera. V5 nie ma wierności stylu, więc ignoruje ustawienie **Style fidelity (V4.5 only)**. Usługa NovelAI pobiera 5 Anlas za każdy obraz referencyjny przy każdym generowanym obrazie.

Żeby ograniczyć ten koszt, ustaw **Reference pictures per image** (obrazy referencyjne na obraz) w ustawieniach NovelAI połączenia. Puste pole oznacza brak limitu. Obraz referencyjny stylu też się do niego wlicza. Gdy obraz czatu (Illustrator, selfie, Regenerate) ma więcej obrazów referencyjnych niż limit, Marinara pomija najpierw obrazy lorebooków, potem lokalizację z Maps, następnie obrazy strojów, a najdłużej zachowuje własne obrazy postaci. W przypadku innych funkcji korzystających z tego połączenia, takich jak tryb Game i pakiety agentów, Marinara zachowuje pierwsze obrazy z listy, a pozostałe pomija. Limit 0 nie wysyła żadnych obrazów referencyjnych.

Na V5 obrazy czatu (Illustrator, selfie, Regenerate) informują usługę NovelAI o roli każdego obrazu referencyjnego. Awatar, Character Sheet albo obraz przemiany pokazuje, kim jest postać, więc trafia z wyłączonym **Prefer same outfit** (preferowanie tego samego stroju), a ubrania z promptu mają pierwszeństwo. Obraz używanego stroju trafia z tą opcją włączoną, żeby zachować strój. Obraz oznaczony w garderobie jako **Only the outfit** (tylko strój) trafia jako obraz referencyjny Outfit usługi NovelAI, który bierze ubranie, a nie twarz. Działa to najlepiej, gdy prompt wymienia ubranie, choćby w jednym lub dwóch słowach: bez ubrania w prompcie NovelAI nadal kopiuje strój z obrazów referencyjnych. Obrazy lokalizacji i lorebooków zachowują swoje zwykłe ustawienia.

**Character references without their art style** (obrazy referencyjne postaci bez ich stylu graficznego) wysyła te obrazy jako obraz referencyjny Character usługi NovelAI zamiast Character & Style, więc obrazy przekazują tożsamość postaci i jej ubranie, a tagi stylu w prompcie ustalają wygląd grafiki. Obejmuje to też obrazy awatara wysyłane, gdy generujesz strój w garderobie postaci, oraz postacie rysowane przez pakiety agentów, takie jak Otome Hearth. Opcja jest domyślnie wyłączona i dotyczy tylko V5.

## Kolejkowanie żądań generowania mediów

Przełącznik **Queue media generation requests** (kolejkowanie żądań generowania mediów) znajduje się w **Ustawienia → Media → Domyślne ustawienia generowania**. Domyślnie jest włączony.

Kiedy jest włączony, Marinara wysyła zadania graficzne do każdego połączenia obrazów pojedynczo, a zadania wideo do każdego połączenia wideo również pojedynczo, w osobnych kolejkach. Obraz i wideo dla tego samego połączenia mogą powstawać jednocześnie. Dotyczy to każdej funkcji, która je zleca: agenta Illustrator, trackerów, komend, galerii, zasobów trybu Game Mode i pobranych agentów, takich jak Slurp. Dwa modele z tym samym adresem i kluczem API dzielą kolejkę. Różne połączenia nadal działają jednocześnie. Usługa NovelAI dostaje też krótką przerwę między zadaniami, a gdy odpowiada, że jest zajęta, Marinara czeka i próbuje jeszcze dwa razy.

Zostaw go włączonego przy usługach, które odrzucają dwa żądania naraz. Wyłącz go tylko wtedy, gdy twoja usługa obsługuje wiele żądań jednocześnie, a zależy ci na szybkości.

## Powiązane przewodniki

- [Konfiguracja workflow w ComfyUI](comfyui.md)
- [Agent Illustrator](illustrator-agent.md)
- [Profile stylu obrazów](style-profiles.md)
- [Tła tworzone przez agenta Illustrator](scene-backgrounds.md)
- [Selfie](../conversation/selfies.md)
- [Obsługiwani dostawcy AI](../connections/providers-reference.md)
