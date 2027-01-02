# Obsługiwani dostawcy AI

Ta strona to materiał źródłowy o głównych usługach, z którymi Marinara Engine potrafi się połączyć: skąd wziąć klucz API, jaki jest domyślny adres i jakie są haczyki. Żeby dodać połączenie krok po kroku, przeczytaj najpierw przewodnik [Łączenie z dostawcą AI](connecting-to-a-provider.md).

Usługę wybiera się po kliknięciu **Nowe połączenie**, w zakładce odpowiadającej temu, co tworzy: **Tekst**, **Obraz**, **Wideo**, **Głos** albo **Decyzje**. Wpisywanie w polu wyszukiwania przeszukuje wszystkie zakładki. Lista używa nazwy podanej niżej. Adres to adres internetowy, pod który Marinara wysyła żądania. Należy do połączenia: kliknij **Klucz, adres, saldo** na karcie połączenia, żeby otworzyć **Edytuj połączenie**, gdzie pole nazywa się **Adres**. Dla znanych usług Marinara wypełnia go sama. Zmieniaj go tylko przy serwerze proxy albo serwerze, który uruchamiasz. Model używa adresu swojego połączenia; przy proxy z osobną ścieżką dla każdego dostawcy kliknij **+ Własny adres** w edytorze modelu, żeby nadać jednemu modelowi inną ścieżkę na tym samym serwerze.

Modele często się zmieniają, więc ta strona ich nie wymienia. Po połączeniu lista modeli wczytuje się w selektorze. Kliknij **Refresh model list** (odświeżenie listy modeli) w selektorze, żeby wczytać ją ponownie.

## Usługi czatu

Te usługi korzystają z klucza API, z wyjątkiem trzech usług subskrypcyjnych, które korzystają z logowania na twoim komputerze.

| Usługa | Skąd wziąć klucz |
| --- | --- |
| LinkAPI | `linkapi.ai` |
| OpenAI | `platform.openai.com/api-keys` |
| Anthropic | `console.anthropic.com/settings/keys` |
| Google Gemini | `aistudio.google.com/apikey` |
| Google Vertex AI | `cloud.google.com/vertex-ai/docs/authentication` (przewodnik po poświadczeniach) |
| Mistral | `console.mistral.ai/api-keys` |
| Cohere | `dashboard.cohere.com/api-keys` |
| OpenRouter | `openrouter.ai/keys` |
| NanoGPT | `nano-gpt.com/api` |
| xAI / Grok | `console.x.ai` |
| Arli AI | `www.arliai.com/connection` |
| Z.AI | `z.ai/manage-apikey/apikey-list` |
| DeepSeek | `platform.deepseek.com/api_keys` |
| AI Horde | `aihorde.net/register` (opcjonalnie, zobacz [AI Horde](#ai-horde)) |
| BeaverNet | `net.beaverai.org/connection` |
| OpenAI-compatible, Claude (Subscription), OpenAI (ChatGPT), Grok CLI (Subscription) | Brak strony z kluczami. Zobacz uwagi niżej. |

Domyślne adresy, które Marinara wpisuje za ciebie:

- LinkAPI: `https://linkapi.ai/v1` (bramka zgodna z OpenAI, z własnym kluczem)
- OpenAI: `https://api.openai.com/v1`
- Anthropic: `https://api.anthropic.com/v1`
- Google Gemini: `https://generativelanguage.googleapis.com/v1beta`
- Google Vertex AI: `https://us-central1-aiplatform.googleapis.com/v1/projects/YOUR_PROJECT_ID/locations/us-central1`
- Mistral: `https://api.mistral.ai/v1`
- Cohere: `https://api.cohere.ai/compatibility/v1`
- OpenRouter: `https://openrouter.ai/api/v1`
- NanoGPT: `https://nano-gpt.com/api/v1`
- xAI / Grok: `https://api.x.ai/v1`
- Arli AI: `https://api.arliai.com/v1`
- Z.AI: `https://api.z.ai/api/paas/v4`
- DeepSeek: `https://api.deepseek.com/v1`
- AI Horde: `https://oai.aihorde.net/v1`
- BeaverNet: `https://net.beaverai.org/v1`
- OpenAI-compatible i usługi subskrypcyjne: brak. Adres wpisujesz samodzielnie albo nie jest potrzebny.

Wszystkie strony z kluczami zaczynają się od `https://`.

Trzy usługi subskrypcyjne ukrywają pola **API key** (klucz API) i adresu. Nie oferują embeddingów. Kroki instalacji i logowania opisuje przewodnik [Połączenia abonamentowe z Claude, ChatGPT i Grok](subscription-clis.md), który omawia też zużycie planu.

Agregator to usługa, w której jeden klucz daje dostęp do modeli wielu firm. Agregatorami są OpenRouter i NanoGPT. Bramka to serwer proxy, który uruchamiasz samodzielnie albo wynajmujesz i który działa w ten sam sposób.

## Uwagi o usługach

### OpenAI

**OpenAI** udostępnia modele GPT. Do obrazów z GPT Image dodaj **OpenAI** i wybierz modele **Obraz** na tym samym połączeniu. Dotyczy to także innych usług, które tworzą obrazy tym samym kluczem.

### Anthropic

**Anthropic** udostępnia modele Claude. Zapisywanie promptu w pamięci podręcznej (prompt caching) pozwala usłudze ponownie wykorzystać początek twojego promptu, co może obniżyć koszt długich czatów. Włącz je przełącznikiem **Enable prompt caching** (włączenie zapisywania promptu w pamięci podręcznej) w edytorze modelu. **Anthropic** nie oferuje embeddingów (zobacz [Embeddingi](#embeddings)).

### Google Gemini i Google Vertex AI

**Google Gemini** udostępnia modele Gemini przez Google AI Studio. To prostsza z opcji od Google. Na obu opcjach od Google Marinara wyłącza regulowane filtry bezpieczeństwa Google, z wyjątkiem kategorii, które ustawisz samodzielnie w polu **Własne parametry** (parametry własne). Podstawowe zabezpieczenia Google, takie jak ochrona dzieci, nadal obowiązują.

**Google Vertex AI** udostępnia modele Gemini przez projekt w Google Cloud i wymaga więcej konfiguracji. Zmień adres i zastąp `YOUR_PROJECT_ID` identyfikatorem swojego projektu. Zmień też region, jeśli nie jest to `us-central1`. Pole **API key** przyjmuje dowolne z poniższych poświadczeń, a Marinara sama rozpoznaje, które zostało wklejone:

1. Klucz konta usługi w formacie JSON (plik od Google Cloud, który wskazuje konto usługi).
2. Token dostępu OAuth, na przykład z `gcloud auth print-access-token`.
3. Klucz API Vertex. Google nie podaje listy swoich modeli dla takich kluczy, więc selektor modeli pokazuje własną listę aplikacji Marinara.

**Gemini 4 Argon**, **Gemini 4 Carbon** i **Gemini 4 Neon** działają tylko w lokalizacjach `global`, `us` i `eu`, a nie w pojedynczym regionie, takim jak `us-central1`, według uwagi w kodzie aplikacji Marinara, która opiera się na dokumentacji Google. Żeby skorzystać z któregokolwiek z nich, ustaw adres `https://aiplatform.googleapis.com/v1/projects/YOUR_PROJECT_ID/locations/global`. Przy innej lokalizacji Google zwraca błąd, a Marinara go pokazuje.

### Cohere

**Cohere** korzysta ze swojego punktu końcowego zgodnego z OpenAI. Jeśli wkleisz starszy adres Cohere v2, Marinara sama przestawi go na punkt końcowy zgodności.

### OpenRouter

**OpenRouter** to agregator z dwiema dodatkowymi opcjami w edytorze modelu:

- **Preferred provider** (preferowany dostawca) wymusza kierowanie żądań do jednego wskazanego zaplecza. Nazwa musi zgadzać się z nazwą na stronie modeli OpenRouter. Zostaw pole puste, żeby dobór był automatyczny.
- **Włącz zapis promptu w pamięci podręcznej** oznacza części promptu, które model może ponownie wykorzystać przy twojej następnej wiadomości, dzięki czemu długie czaty kosztują mniej. Opcja jest początkowo włączona dla każdego modelu dodanego do połączenia OpenRouter. To, co oznacza, zależy od modelu:

| Model | Co trafia do pamięci podręcznej | Na jak długo |
| --- | --- | --- |
| Claude | Prompt systemowy (w dwóch częściach przy podsumowaniu, aby nowe zachowało w pamięci część przed **Past Events**), historia do **Głębokość pamięci podręcznej** i najnowsza wiadomość | 5 minut lub 1 godzina z **Rozszerzony zapis tokenów w pamięci podręcznej (1 godzina)** |
| Qwen | Prompt systemowy i historia czatu do wartości **Głębokość pamięci podręcznej** | 5 minut |
| Gemini | Prompt systemowy | 5 minut |
| GPT-5.6 i nowsze | Prompt systemowy, historia czatu do stałych punktów co 10 wiadomości oddalonych od końca co najmniej o wartość **Głębokość pamięci podręcznej** oraz najnowsza wiadomość | 30 minut |
| Starsze modele GPT, DeepSeek, Grok, Kimi i inne | Usługa samodzielnie korzysta z pamięci podręcznej, niezależnie od przełącznika | Ustala usługa |

Marinara prosi też usługę OpenRouter o kierowanie każdego czatu do tego samego backendu, żeby pamięć podręczna z ostatniej wiadomości nadal była dostępna. Działa to także przy wyłączonym przełączniku. Opcja **Preferowany dostawca** przypina backend zamiast tego mechanizmu.

Gdy GPT-5.6 lub nowszy uruchamia sama firma OpenAI, historia czatu pozostaje w pamięci podręcznej. Gdy model uruchamia usługa Google Vertex, nowa wiadomość odczytuje z pamięci podręcznej tylko prompt systemowy. Cały prompt jest odczytywany z pamięci podręcznej tylko wtedy, gdy wyślesz go ponownie bez zmian. Inne usługi, do których OpenRouter kieruje GPT, takie jak Azure i Amazon Bedrock, nie zostały przetestowane. Żeby OpenRouter najpierw próbował usługi OpenAI, ustaw opcję **Preferowany dostawca** modelu na `openai`. Gdy OpenAI nie może przyjąć żądania, OpenRouter może mimo to wysłać je do innej usługi, a ta wiadomość ponownie odczyta historię czatu bez pamięci podręcznej.

Pamięć podręczna daje największe oszczędności, gdy początek promptu pozostaje taki sam między wiadomościami. Zobacz [Pamięć podręczna promptów](../prompts/conditional-prompts.md#prompt-caching).

> **Uwaga:** Zapis do pamięci podręcznej kosztuje więcej niż zwykłe dane wejściowe, na przykład 1,25 raza dla 5-minutowej pamięci podręcznej Claude i 2 razy dla godzinnej. Odczyt z niej kosztuje znacznie mniej. Zobacz [przewodnik po pamięci podręcznej promptów](https://openrouter.ai/docs/guides/best-practices/prompt-caching) usługi OpenRouter.

### NanoGPT

**NanoGPT** to agregator bez wbudowanej listy modeli. Po połączeniu selektor wczytuje modele dostępne dla twojego konta. Odczytuje szczegółowy katalog NanoGPT i oznacza, które modele obejmuje twoja subskrypcja:

| Plakietka | Znaczenie |
| --- | --- |
| **Plan** | Objęty subskrypcją, przy zwykłym zużyciu limitu. |
| Wyższa stawka, na przykład **Plan ×2** | Objęty subskrypcją, ale każdy token zużywa odpowiednio więcej limitu. |
| **Płatne** lub cena | Nieobjęty subskrypcją. Użycie obciąża twoje płatne saldo. |
| Brak plakietki | Usługa NanoGPT nie miała dla niego danych o subskrypcji. |

#### Zużycie subskrypcji

Przy subskrypcji NanoGPT połączenie może pokazywać twój bieżący limit.

1. Kliknij **⋯** w wierszu połączenia, wybierz **Edytuj połączenie** i otwórz **Zużycie i saldo**.
2. Jeśli odczyty zewnętrzne są wyłączone, kliknij **Turn on** (włączenie). Żeby dodać klucz zarządzania, kliknij **Add a usage-only key** (dodanie klucza tylko do odczytu zużycia), wklej go i kliknij **Show usage** (pokazanie zużycia).
3. Włącz **Show the usage meter on the card** (pokazywanie wskaźnika zużycia na karcie) i zapisz.

Wskaźnik pokazuje tygodniowy i dzienny limit tokenów wejściowych, z informacją, ile zostało i kiedy każdy z nich się resetuje, na przykład `42M remaining · resets in 4d`. Limit, którego usługa NanoGPT nie potrafi podać, jest pokazywany jako nieznany, a nie jako niewykorzystany. Nieaktywna subskrypcja jest wyraźnie oznaczona, zamiast wyglądać na pełny limit. Przycisk odświeżania odczytuje dane ponownie.

Zużycie można odczytać za pomocą dwóch rodzajów danych uwierzytelniających:

- **Management key** (klucz zarządzania, zalecany). Utwórz go pod adresem `https://nano-gpt.com/settings#management-api-tokens` tylko do odczytu zużycia. Odczytuje limity, ale nie może uruchamiać modeli ani wydawać twojego salda. Marinara przechowuje go w postaci zaszyfrowanej i wysyła tylko do punktu końcowego zarządzania NanoGPT.
- **Twój klucz API**, używany, gdy nie zapisano klucza zarządzania. To działa, ale odczyt limitu korzysta wtedy z klucza, który może wydawać twoje saldo.

Ten sam wskaźnik pojawia się pod paskiem kontekstu w selektorze połączenia czatu i w ustawieniach **Connection** (połączenie) czatu. Pokazuje się tylko wtedy, gdy model czatu pochodzi z NanoGPT i ma włączony wskaźnik, i nie pojawia się przy **Shuffle** (losowanie).

### xAI / Grok

**xAI / Grok** udostępnia modele Grok. Grok 4.6 i 4.7 mają okno kontekstu wynoszące 500 000 tokenów i rozumowanie do poziomu **Extra high** (bardzo wysoki). Obsługują narzędzia czatu, w tym **Web Search** (wyszukiwanie w internecie), więc wyniki wyszukiwania mogą trafić do końcowej odpowiedzi.

### Arli AI

**Arli AI** to hostowana usługa czatu bez wbudowanej listy modeli. Po połączeniu selektor wczytuje jej modele. Do obrazów z Arli AI dodaj **Arli AI** i wybierz modele **Image** na tym samym połączeniu.

### Z.AI

**Z.AI** udostępnia GLM (GLM 5.4, GLM 5.3, GLM 5.3 Flash i starsze) przez własne API. GLM 5.2, 5.3 i 5.4 akceptują **Maks.**. Domyślny adres rozlicza użycie. Coding Plan ma inny punkt końcowy, więc jego klucz może tu nie działać.

Aby użyć klucza GLM Coding Plan, ustaw **Adres** połączenia na `https://api.z.ai/api/coding/paas/v4`. GLM 5.4 zawsze rozumuje, więc **Wysiłek rozumowania** oferuje **Niski**, **Wysoki**, **Maks.**, bez **Wył.**.

### DeepSeek

**DeepSeek** udostępnia modele `deepseek-flash` i `deepseek-v4-pro`. Usługa DeepSeek domyślnie korzysta z myślenia. Jej ustawienie **Wysiłek rozumowania** używa własnych poziomów usługi DeepSeek, a **Wył.** wyłącza myślenie w danym żądaniu. Usługa DeepSeek traktuje żądanie z poziomem **Średni** jak żądanie z poziomem **Wysoki**. Myślenie widać w odpowiedzi, w zwykłym podglądzie myśli.

Część parametrów nie ma zastosowania, więc panel je pomija: ustawienia **Rozwlekłość**, **Top K** i kary za powtórzenia zostały wycofane i są ignorowane. **Temperatura** jest widoczna tylko przy wyłączonym myśleniu. **Top P** widzisz dla `deepseek-v4-pro` przy wyłączonym myśleniu, a dla `deepseek-flash` przy włączonym.

Połącz się z usługą DeepSeek przez jej własny kafelek, a nie przez skierowanie **OpenAI** na adres usługi DeepSeek. Usługa OpenAI oczekuje modeli OpenAI, więc przy modelu DeepSeek ukrywa opcje generowania i nie wysyła prawie żadnego z twoich ustawień.

DeepSeek nalicza połowę ceny poza godzinami szczytu. Żeby zobaczyć, która cena obowiązuje teraz i kiedy się zmieni, kliknij **⋯** w wierszu konta, wybierz **Edytuj połączenie** i sprawdź sekcję **Zużycie i saldo**. Gdy Marinara pokazuje cenę obok modelu DeepSeek, jest to cena obowiązująca w danej chwili.

### AI Horde

**AI Horde** to darmowa sieć modeli uruchamianych przez ochotników na ich komputerach. Kafelek tworzy połączenie **OpenAI-compatible** z adresem AI Horde.

**Klucz API** zaczyna od anonimowego `0000000000`, bez konta. Anonimowe żądania czekają najdłużej. Darmowy klucz z `aihorde.net/register` skraca kolejkę, a udostępnienie komputera daje kudos (punkty Horde podnoszące priorytet).

Bez kudos AI Horde ogranicza też długość odpowiedzi i promptu (wszystkiego, co Marinara wysyła razem z twoją wiadomością). Gdy sieć jest obciążona, limity są niższe. Marinara sama ponawia wtedy żądanie: prosi o krótszą odpowiedź, a jeśli prompt jest za długi, pomija najstarsze wiadomości.

Lista aktualnie działających modeli często się zmienia. Odpowiedź trwa sekundy lub minuty zależnie od kolejki. Przy przekroczeniu czasu spróbuj innego modelu lub zwiększ limity serwera (zobacz [Limity czasu](#timeouts)).

### BeaverNet

**BeaverNet** to darmowa sieć społecznościowa: osoby z wolnymi kartami graficznymi uruchamiają modele dla innych. Kafelek tworzy połączenie **OpenAI-compatible** z jej adresem. Utwórz darmowy klucz na `net.beaverai.org/connection`.

### OpenAI-compatible

**OpenAI-compatible** łączy serwer lub serwer proxy, który przyjmuje format żądań OpenAI, taki jak Ollama, LM Studio czy KoboldCpp. Na liście **Nowe połączenie** ta opcja nazywa się **OpenAI-compatible address** (adres zgodny z OpenAI). Przy większości serwerów lokalnych klucz może zostać pusty. Adres wpisujesz samodzielnie: adres serwera z `/v1` albo jego pełny adres czatu kończący się na `/chat/completions`. Obsługiwane są tylko uzupełnienia czatu; serwer stosuje własny szablon czatu. Zobacz [Podłączanie modelu lokalnego lub samodzielnie hostowanego](local-self-hosted.md). Mały model, który Marinara uruchamia samodzielnie, opisuje przewodnik [Konfiguracja Sidecar](local-model.md).

## Obrazy i wideo

NovelAI na razie służy tylko do obrazów: nie ma kafelka czatu.

W sekcji **Obrazy i wideo** każdy kafelek ma własny adres i własną zasadę co do tego, czy potrzebny jest klucz. Kafelki to NovelAI, Venice.ai, Atlas Cloud, fal.ai, SpicyAPI, Pollinations, Stable Horde, Seedance 2.0, Kling oraz serwery lokalne: ComfyUI, SD Web UI (AUTOMATIC1111 / Forge), SwarmUI, RunPod Serverless (ComfyUI), Draw Things i Block Entropy. Draw Things, ComfyUI, SwarmUI, SD Web UI i RunPod mają oznaczenie **Samodzielnie hostowane**.

Modele obrazów i wideo od OpenAI, OpenRouter, xAI, NanoGPT, Arli AI, Z.AI i Google pochodzą z twojego połączenia czatu w danej usłudze. Dodaj połączenie czatu, a potem wybierz na nim modele **Image** albo **Video** (wideo).

**Kling** wymaga klucza API ze strony [kling.ai/dev/api-key](https://kling.ai/dev/api-key) oraz jednostek opłaconych z góry. Subskrypcja aplikacji Kling ich nie obejmuje. Zobacz [Modele Kling](../media/scene-video.md#kling-models).

Zobacz [Dostawcy generowania obrazów i konfiguracja](../media/image-providers.md) oraz [Generowanie wideo sceny](../media/scene-video.md).

## Decision

W zakładce **Decyzje** są kafelki **TypeSafe** (domyślny adres `https://api.typesafe.ai`), **Own decision server** (własny serwer decyzyjny) i **Built-in model (decisions)** (model wbudowany, decyzje). Zakładka zawiera też **NanoGPT**, **OpenRouter** i **Google Gemini**, które mają własne modele decyzyjne (zobacz [Przez NanoGPT](decision-models.md#through-nanogpt) i [Przez OpenRouter lub Google Gemini](decision-models.md#through-openrouter-or-google-gemini)). Inne usługi czatu korzystające z formatu czatu OpenAI też mogą obsługiwać decyzje, ale tylko z modelem, który zwraca logarytmy prawdopodobieństw (oceny każdej możliwej odpowiedzi). Model decyzyjny odpowiada na pytania typu tak lub nie dotyczące twojego czatu. Zobacz [Modele decyzyjne](decision-models.md).

## Audio

W sekcji **Voice** usługa audio odpowiada za głosy postaci i narrację. Wybierz **Audio source** (źródło dźwięku):

| Źródło | Co to jest |
| --- | --- |
| ElevenLabs | Głosy postaci i narracja. |
| OpenAI-compatible | Dowolny serwer naśladujący format mowy OpenAI oraz OpenRouter, Mistral i NanoGPT. Jego adres może być pełnym adresem URL mowy kończącym się na `/audio/speech`. |
| PocketTTS | Darmowy serwer głosowy uruchamiany na własnym komputerze. |
| xAI Voice | Usługa głosowa xAI. |

Kafelek typu **Głos** w oknie **Dodaj** wymienia **ElevenLabs**, **PocketTTS**, **Własny serwer mowy**, **Model wbudowany (TTS)**, jeśli twój komputer może go uruchomić, oraz usługi czatu, których klucz pozwala też korzystać z mowy: OpenRouter, Mistral, xAI i NanoGPT. Nie ma wśród nich OpenAI, ponieważ 6 stycznia 2027 [wyłącza swoje modele głosowe](../media/tts-setup.md#set-the-address-key-and-model). **Własny serwer mowy** to uruchamiany przez ciebie serwer mowy zgodny z OpenAI, na przykład Kokoro lub AllTalk, z polem **Adres serwera** i opcjonalnym kluczem. Zobacz [Własny serwer mowy](../media/tts-setup.md#your-own-speech-server).

Każde źródło wpisuje domyślny adres i model. **Default voice** (domyślny głos) to głos używany wtedy, gdy nie ustawiono nic bardziej szczegółowego, na przykład głosu dla konkretnej postaci. **Request timeout (seconds)** (limit czasu żądania w sekundach) to czas, przez jaki Marinara czeka na jedną wypowiadaną kwestię. Przy wolnym serwerze głosu zwiększ tę wartość.

Żeby wybrać połączenie mowy, którego Marinara używa domyślnie, kliknij **Zadania** pod modelem Main na stronie Połączenia, a potem **Głos (synteza mowy)**. Żeby czytać nim wiadomości na głos, wybierz je jako **Źródło** w sekcji **Zamiana tekstu na mowę**. Zobacz [Konfiguracja syntezy mowy (TTS)](../media/tts-setup.md) i [Korzystanie z połączenia Audio](../media/tts-setup.md#use-a-voice-model-from-a-connection).

<a id="music--sound-effects"></a>

## Muzyka i efekty dźwiękowe

Ten typ połączenia generuje instrumentalną muzykę i efekty dźwiękowe, niezależnie od mowy. Aby dodać takie połączenie, kliknij **Muzyka** w **Biblioteka → Połączenia → Nowe połączenie**, a potem **ElevenLabs**, **SunoAPI** albo **Własny serwer muzyki**. Zobacz [Dodawanie połączenia muzyki i efektów dźwiękowych](connecting-to-a-provider.md#adding-a-music--sound-effects-connection). Takie połączenie może też powstać przy aktualizacji (zobacz niżej) albo przez import. Edytujesz je przez **Edytuj model**, gdzie wybierasz usługę i włączasz **Generowanie muzyki**, **Generowanie efektów dźwiękowych** albo oba przełączniki. Konfiguracja gry w trybie Game Mode prosi o takie połączenie w polu **Połączenie muzyki i efektów dźwiękowych**, a jego domyślny wybór to **Użyj domyślnego połączenia muzyki i efektów dźwiękowych**.

Usługi:

- **ElevenLabs**: domyślny adres `https://api.elevenlabs.io`. Wymaga klucza ElevenLabs. Muzyka i efekty dźwiękowe mają osobne pola modeli. ElevenLabs wycofuje `music_v1` 31 stycznia 2027, a `eleven_text_to_sound_v2` 1 marca 2027. Jeśli twoje konto nadal wskazuje jeden z nich, Marinara wysyła żądania do `music_v2_5` albo `eleven_text_to_sound_v3` i zachowuje dotychczasowe utwory.
- **SunoAPI**: domyślny adres `https://apibox.erweima.ai`. Wymaga klucza z serwisu [sunoapi.org](https://sunoapi.org/), a przy włączonej muzyce także publicznego adresu HTTPS w polu **SunoAPI music callback URL** (adres zwrotny muzyki SunoAPI). To własna usługa SunoAPI, a nie logowanie do subskrypcji Suno.
- **Custom compatible server** (**Własny serwer muzyki** w **Nowe połączenie**): adres twojego serwera. Wymaga jawnej ścieżki endpointu muzyki lub efektów dźwiękowych i obsługiwanego formatu żądania. Zobacz [kontrakty zgodnych serwerów audio](../media/tts-setup.md#game-music-and-sound-effects-on-a-compatible-audio-server).

Uwagi:

- SunoAPI wymaga adresu zwrotnego, choć Marinara sama sprawdza, czy utwór jest gotowy. Adres podajesz ty. Marinara go nie tworzy.
- Prompty stylu muzyki mogą mieć do 1 000 znaków. Prompty efektów dźwiękowych mogą mieć do 500.
- Każde żądanie może kosztować u twojego dostawcy. Zobacz dokumentację [API muzyki](https://docs.sunoapi.org/suno-api/generate-music) i [API efektów dźwiękowych](https://docs.sunoapi.org/suno-api/generate-sounds). Efekty dźwiękowe SunoAPI nie zostały zweryfikowane z użyciem płatnego konta.

Podczas aktualizacji każde połączenie Audio z włączonym generowaniem zyskuje osobne połączenie Music & Sound Effects. Dawne samodzielne ustawienia ElevenLabs dla trybu Game Mode mogą utworzyć własne połączenie, więc może być ich więcej niż jedno. Połączenia mowy i przypisania głosów pozostają bez zmian, a zapisane identyfikatory kont Game się nie zmieniają. Generowanie działa tylko wtedy, gdy odpowiednie przeniesione połączenie jest dostępne i ma włączoną opcję muzyki lub efektów dźwiękowych. W przeciwnym razie wybierz inne odpowiednie połączenie. Usunięcie przeniesionego połączenia nie odtwarza go przy ponownym uruchomieniu. Endpointy odtworzone z profilu pozostają niedostępne, dopóki ich nie sprawdzisz i nie zapiszesz lokalnie.

Włącz generowany dźwięk osobno dla każdej gry albo włącz **Sygnały dźwiękowe** w ustawieniach komend trybu Roleplay, żeby używać `[sound: description="..."]`. Gacha Forge ma własne ustawienie generowania dźwięku. Wbudowane dźwięki Game pozostają dostępne przy wyłączonym generowaniu.

<a id="embeddings"></a>

## Embeddingi

Embeddingi zamieniają tekst na listy liczb, dzięki czemu Marinara może znajdować powiązany tekst. Napędzają wyszukiwanie semantyczne w lorebookach i funkcję Memory Recall. Większość usług czatu pozwala ustawić model embeddingów i opcjonalne pole **URL punktu końcowego embeddingów** (adres URL endpointu embeddingów) w sekcji **Więcej** → **Wyszukiwanie semantyczne (embeddingi)** w oknie **Edytuj model**.

**Anthropic**, **Claude (Subscription)**, **OpenAI (ChatGPT)** i **Grok CLI (Subscription)** nie potrafią tworzyć embeddingów. W ich przypadku użyj listy rozwijanej **Embedding provider** (dostawca embeddingów), żeby pożyczyć inne połączenie, na przykład zgodne z OpenAI, **Google Gemini** albo **Built-in model** (model wbudowany).

Żeby używać jednego źródła embeddingów dla każdego połączenia bez własnych ustawień embeddingów, kliknij **Zadania ›** pod modelem Main na stronie Połączenia, a potem **Embeddingi**. **Marinara's own search** (własne wyszukiwanie aplikacji Marinara) zachowuje wbudowany model embeddingów. Własny model embeddingów konta albo jego **Embedding provider** nadal ma pierwszeństwo. Po zmianie ponownie zwektoryzuj lorebooki i wspomnienia. Zobacz [Wyszukiwanie semantyczne w lorebookach](../lorebooks/semantic-search.md).

<a id="built-in-embedding-model"></a>

### Wbudowany model embeddingów

Marinara może uruchomić model embeddingów na twoim komputerze, bez konta. Otwórz **Biblioteka → Połączenia**, a potem **Na tym urządzeniu → Embeddingi**, wybierz model w polu **Model** i pobierz go. Przycisk **Używaj do embeddingów** przypisuje go do zadania **Embeddingi**.

| Model | Pobieranie | Do czego się sprawdza |
| --- | --- | --- |
| Qwen3-Embedding-0.6B (**Zalecane**) | 0,64 GB | Najlepsze wyniki dla tekstu, długie teksty |
| EmbeddingGemma-300M | 0,33 GB | Mniejsze komputery, krótsze teksty |
| Nemotron-3.5-Embed-1B | 2,06 GB | Tekst i obrazy |

Nemotron-3.5-Embed-1B odczytuje też obrazy. Gdy wybierzesz go jako model dla zadania **Embeddingi**, agent [Knowledge Retrieval](../agents/knowledge-sources.md#search-files-by-page) znajduje strony PDF na podstawie tego, co przedstawiają, funkcja [Dopasuj zasoby według znaczenia](../game/game-assets.md#match-assets-by-meaning) analizuje obrazy teł, funkcja [ponownego używania teł](../media/scene-backgrounds.md) analizuje obrazy z twojej biblioteki, [agent Background](../roleplay/backgrounds.md) może wybierać obrazy biblioteki z nieczytelnymi nazwami, strona [Tła](../appearance/chat-backgrounds.md#find-pictures-by-what-they-show) w bibliotece wyszukuje obrazy według ich zawartości, a [emoji i naklejki](../conversation/emoji-stickers-gifs.md) są proponowane na podstawie ich obrazów. Potrzebuje więcej pamięci (około 3,6 GB podczas pracy) i odczytuje obraz w około 10 do 15 sekund przy pracy na procesorze, a szybciej na karcie graficznej. Wraz z modelem pobierany jest też nowszy program llama.cpp używany przez modele decyzyjne, jeśli nie ma go jeszcze na twoim komputerze. Model nie obsługuje języka polskiego.

Zmiana modeli jest bezpieczna: Marinara nigdy nie miesza wektorów z dwóch modeli. Po zmianie ponownie zwektoryzuj lorebooki i wspomnienia. Strony plików, dopasowanie zasobów i obrazy teł są przetwarzane ponownie samoczynnie.

### Wbudowany model embeddingów

Marinara może uruchomić model embeddingów na twoim komputerze, bez konta. Otwórz **Połączenia**, przejdź do zakładki **Wbudowane** i otwórz **Model wbudowany**. Przewiń do **Model wbudowany (embeddingi)**, wybierz model w polu **Model** i pobierz go. Przycisk **Używaj do embeddingów** przypisuje go do zadania **Embeddingi**.

| Model | Pobieranie | Do czego się sprawdza |
| --- | --- | --- |
| Qwen3-Embedding-0.6B (**Zalecane**) | 0,64 GB | Najlepsze wyniki dla tekstu, długie teksty |
| EmbeddingGemma-300M | 0,33 GB | Mniejsze komputery, krótsze teksty |
| Nemotron-3.5-Embed-1B | 2,06 GB | Tekst i obrazy |

Nemotron-3.5-Embed-1B odczytuje też obrazy. Gdy wybierzesz go jako model dla zadania **Embeddingi**, agent [Knowledge Retrieval](../agents/knowledge-sources.md#search-files-by-page) znajduje strony PDF na podstawie tego, co przedstawiają, funkcja [Dopasuj zasoby według znaczenia](../game/game-assets.md#match-assets-by-meaning) analizuje obrazy teł, funkcja [ponownego używania teł](../media/illustrator-agent.md#check-pictures-with-a-decision-model) analizuje obrazy z twojej biblioteki, [agent Background](../roleplay/backgrounds.md) może wybierać obrazy biblioteki z nieczytelnymi nazwami, strona [Tła](../appearance/chat-backgrounds.md#find-pictures-by-what-they-show) w bibliotece wyszukuje obrazy według ich zawartości, a [emoji i naklejki](../conversation/emoji-stickers-gifs.md) są proponowane na podstawie ich obrazów. Potrzebuje więcej pamięci (około 3,6 GB podczas pracy) i odczytuje obraz w około 10 do 15 sekund przy pracy na procesorze, a szybciej na karcie graficznej. Wraz z modelem pobierany jest też nowszy program llama.cpp używany przez modele decyzyjne, jeśli nie ma go jeszcze na twoim komputerze. Model nie obsługuje języka polskiego.

Zmiana modeli jest bezpieczna: Marinara nigdy nie miesza wektorów z dwóch modeli. Po zmianie ponownie zwektoryzuj lorebooki i wspomnienia. Strony plików, dopasowanie zasobów i obrazy teł są przetwarzane ponownie samoczynnie.

<a id="timeouts"></a>

## Limity czasu

Wolne modele mogą przekraczać limity czasu serwera dla odpowiedzi czatu i wywołań agentów. Żeby je zwiększyć, otwórz **Ustawienia → Zaawansowane → Limity czasu żądań**. Zobacz [Konfiguracja serwera](../CONFIGURATION.md#timeouts).

## Powiązane przewodniki

- [Łączenie z dostawcą AI](connecting-to-a-provider.md)
- [Połączenia abonamentowe z Claude, ChatGPT i Grok](subscription-clis.md)
- [Podłączanie modelu lokalnego lub samodzielnie hostowanego](local-self-hosted.md)
- [Dostawcy generowania obrazów i konfiguracja](../media/image-providers.md)
- [Generowanie wideo sceny](../media/scene-video.md)
- [Modele decyzyjne](decision-models.md)
- [Konfiguracja syntezy mowy (TTS)](../media/tts-setup.md)
