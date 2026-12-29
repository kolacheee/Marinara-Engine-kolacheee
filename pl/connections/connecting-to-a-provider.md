# Łączenie z dostawcą AI

Do czatowania aplikacja Marinara Engine potrzebuje modelu AI. Możesz dodać połączenie w usłudze AI, wkleić jej klucz API i wybrać model. Klucz API to tajny kod od usługi, dzięki któremu Marinara może korzystać z twojego konta w tej usłudze. Traktuj go jak hasło. Marinara oferuje też **Sidecar**, model wbudowany działający na komputerze, na którym działa aplikacja Marinara. Nie wymaga klucza, ale służy do zadań pomocniczych, a nie do czatowania. Zobacz [Konfiguracja Sidecar](local-model.md).

> **Czy to jest darmowe?** Marinara jest darmowa. Usługa AI zwykle nie: większość usług pobiera opłaty za użycie albo wymaga doładowania środków, zanim klucz zacznie działać. Żeby zacząć za darmo:
>
> - **AI Horde** nie wymaga rejestracji. Marinara wypełnia za ciebie anonimowy klucz. Modele uruchamiają wolontariusze, więc odpowiedzi mogą czekać w kolejce. Z darmowym kontem AI Horde czeka się krócej.
> - **OpenRouter** ma darmowe modele (z etykietą **Darmowe modele** na liście). Potrzebujesz darmowego konta i klucza, a OpenRouter ogranicza liczbę żądań do darmowych modeli na minutę i na dzień. Zobacz [Limity OpenRouter](https://openrouter.ai/docs/api-reference/limits).
> - **Sidecar** nic nie kosztuje, ale jest za mały do dobrych rozmów lub roleplayu. Służy do zadań pomocniczych, takich jak trackery i efekty scen.

## Dodawanie połączenia

Zanim zaczniesz, zdobądź klucz API w usłudze, z której chcesz korzystać. Po wybraniu usługi na kroku z kluczem znajdziesz link **Gdzie znaleźć klucz?**. Oto strony, które otwiera dla popularnych usług.

- AI Horde (darmowe, działa bez konta): [aihorde.net/register](https://aihorde.net/register)
- OpenRouter (ma darmowe modele): [openrouter.ai/keys](https://openrouter.ai/keys)
- LinkAPI: [linkapi.ai](https://linkapi.ai/)
- NanoGPT: [nano-gpt.com/api](https://nano-gpt.com/api)
- OpenAI: [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- Anthropic: [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys)
- Google Gemini: [aistudio.google.com/apikey](https://aistudio.google.com/apikey)

Większość usług wymaga rejestracji, a niektóre także doładowania środków, zanim klucz zacznie działać. Inne usługi opisuje przewodnik [Obsługiwani dostawcy AI](providers-reference.md). Żeby użyć modelu na własnym komputerze, zobacz [Podłączanie modelu lokalnego lub samodzielnie hostowanego](local-self-hosted.md).

1. Otwórz **Biblioteka → Połączenia**. (Kliknij **Biblioteka** w prawym górnym rogu, a potem **Połączenia**. Możesz też nacisnąć <kbd>Ctrl</kbd>+<kbd>K</kbd> i wpisać `connections`. Na telefonie lub tablecie dotknij tytułu na górnym pasku, żeby wyszukać.)
2. Kliknij **Nowe połączenie**. U góry wybierz, gdzie działa model:
   - **Usługa online**: hostowana usługa, taka jak OpenAI, Anthropic, Google lub OpenRouter, z jej kluczem. Ten przewodnik opisuje tę opcję.
   - **Proxy**: dowolny adres zgodny z OpenAI (własny URL), na przykład proxy udostępnione przez kogoś albo usługa, której nie ma na liście. Własny adres zgodny z OpenAI wpisz tutaj, nawet jeśli nie jest tak naprawdę serwerem proxy. Zobacz [Dodawanie proxy](#adding-a-proxy).
   - **Na tym komputerze**: serwer uruchamiany przez ciebie, taki jak Ollama lub LM Studio. Zobacz [Podłączanie modelu lokalnego lub samodzielnie hostowanego](local-self-hosted.md).

   Marinara zapamiętuje twój wybór na tym urządzeniu. Za pierwszym razem otwiera się opcja **Proxy**, albo **Usługa online**, jeśli nie masz jeszcze połączenia czatu.
3. W sekcji **Usługa online** lista pokazuje **Zalecane**, potem **Subskrypcje** i **Usługi A–Z**. Zakładki pod polem wyszukiwania (**Tekst**, **Obraz**, **Wideo**, **Głos**, **Decyzje** i **Muzyka**) zawężają listę. Usługi czatu znajdziesz w zakładce **Tekst**. Kliknij wybraną usługę albo wpisz tekst w polu **Szukaj usług lub wklej klucz**. Możesz też wkleić klucz w tym polu: klucz zaczynający się od `sk-ant-` (Anthropic), `sk-or-` (OpenRouter), `sk-proj-` (OpenAI), `AIza` (Google) lub `pst-` (NovelAI) otwiera odpowiednią usługę z wypełnionym kluczem. Marinara odczytuje tylko początek klucza i nigdzie go nie wysyła, żeby rozpoznać usługę. W przypadku innych kluczy, w tym zwykłych kluczy `sk-` używanych przez wiele usług, wybierz usługę samodzielnie. Dopóki nie masz połączenia czatu, zakładka **Tekst** pokazuje tylko usługi **Zalecane**. Kliknij **Pokaż wszystkie usługi**, żeby zobaczyć pozostałe.
4. Wklej klucz w polu **Klucz API**, chyba że już tam jest. Kliknij przycisk z ikoną oka, żeby sprawdzić, czy wkleił się cały. Dla **AI Horde** anonimowy klucz jest już wypełniony.
5. Kliknij **Połącz**. Marinara testuje klucz i odczytuje modele usługi.
6. Karta pokazuje **…: połączono**. W sekcji **Znaleziono u dostawcy … – użyj do:** każdy wiersz to jedno zadanie, na przykład **Main** albo **Obrazy**. Main to zadanie pisania odpowiedzi w twoich czatach. Zaznacz zadania, które mają używać modelu znalezionego przez aplikację Marinara. Jeśli usługa nie udostępnia listy modeli, wpisz identyfikator modelu w wierszu.
7. Kliknij **Gotowe**. Komunikat podaje zadania, które połączenie teraz obsługuje, i zawiera opcję **Cofnij**. Albo kliknij **Na razie pomiń**, żeby zachować połączenie bez przypisywania mu zadania.

Co zobaczysz: strona Połączenia pokazuje kartę połączenia, a **Model Main** u góry wskazuje model, który pisze twoje odpowiedzi. Rozpocznij czat i wyślij wiadomość: odpowiedź oznacza, że wszystko działa.

To samo okno można otworzyć w dwóch innych miejscach, z innym zakończeniem:

- **Z nowego czatu**: po kliknięciu **Połącz** okno pokazuje modele usługi. Modele **Zalecane** są na górze. Kliknij jeden albo wpisz nazwę w polu **Szukaj lub wpisz ID modelu…**, a potem kliknij **Zacznij czat**. Czat używa tego modelu. **Ustaw … jako mój model Main** (albo **Ustaw … jako Main**) ustawia go też jako twój model Main.
- **Z listy modeli zadania**: okno wraca do tego zadania z nowym modelem na liście.

Jeśli to nie zadziałało:

- **The key was not accepted. Check that you copied all of it.** Wklej klucz jeszcze raz i kliknij **Try again** (ponowna próba). Klucz musi pochodzić z wybranej usługi.
- **The service is busy, or your credit is used up.** Doładuj środki na stronie usługi albo poczekaj i spróbuj ponownie.
- Komunikat **Marinara could not reach** oznacza, że nie udało się połączyć z usługą. Sprawdź połączenie z internetem, a potem kliknij **Try again**.

<a id="adding-a-proxy"></a>

### Dodawanie proxy

Proxy to serwer przekazujący twoje żądania do modelu, na przykład reverse proxy prowadzone przez społeczność. Większość serwerów proxy przyjmuje żądania w formacie OpenAI. Zakładki **Proxy** użyj też dla dowolnego adresu zgodnego z OpenAI: pośrednika, usługi hostowanej, której nie ma na liście, albo własnego adresu URL otrzymanego od kogoś.

1. W **Biblioteka → Połączenia** kliknij **Nowe połączenie**, a potem **Proxy**.
2. Wpisz adres proxy w polu **Adres serwera**, na przykład `https://proxy.example.com/v1`.
3. Jeśli proxy udostępnia hasło lub klucz, wklej go w polu **Klucz API (opcjonalnie)**.
4. Kliknij **Połącz**. Marinara odczytuje listę modeli proxy. Następnie wybierz zadania, które ma obsługiwać, tak jak w kroku 6 powyżej.

Proxy obsługujące wyłącznie format Claude lub Gemini skonfiguruj w sekcji **Usługa online**: wybierz **Anthropic** lub **Google Gemini**, a potem wpisz adres proxy w **Więcej opcji → Adres**.

**Edytuj** pokazuje, gdzie działa model połączenia (**Usługa online**, **Proxy** lub **Na tym komputerze**), przed nazwą usługi. Decyduje o tym adres, a nie użyta zakładka: adres na tym komputerze, taki jak `http://127.0.0.1:5001/v1`, pokazuje **Na tym komputerze**, nawet jeśli dodano go w **Proxy**.

<a id="optional-connection-fields"></a>

### Opcjonalne pola połączenia

Zostaw je puste, chyba że ich potrzebujesz. Nazwa jest tytułem okna na kroku z kluczem: kliknij ją, żeby ją zmienić. Pozostałe pola są pod **Więcej opcji** na kroku z kluczem.

- **Nazwa (opcjonalnie)**: nazwa widoczna na stronie Połączenia. To tytuł u góry okna; wpisz w jego miejsce własny. Puste pole oznacza nazwę usługi, a dla adresu zgodnego z OpenAI w **Proxy** – sam adres (na przykład `127.0.0.1:5001`). Drugie połączenie w tej samej usłudze dostaje ostatnie 4 znaki swojego klucza, na przykład `OpenAI · …a1b2`.
- **Adres**: miejsce, do którego Marinara wysyła żądania. Tylko usługa wybrana w **Usługa online** ma je pod **Więcej opcji**; w **Proxy** i **Na tym komputerze** jest to pole **Adres serwera** u góry. Gdy pole jest puste, Marinara używa własnego adresu usługi. Wypełnij je tylko dla serwera proxy, pośrednika (gateway) albo serwera, który uruchamiasz samodzielnie. Usługi, w których logujesz się na swoim komputerze, nie pokazują tego pola. Dla usługi używającej formatu czatu OpenAI działa też pełny adres zakończony `/chat/completions`. Marinara używa części przed tą końcówką do każdego żądania.
- **Requests per minute** (żądania na minutę): ogranicza tempo żądań aplikacji Marinara Engine na tym połączeniu. Puste pole oznacza brak limitu. Dozwolone wartości to od 1 do 600.
- **Równoległe żądania**: ile żądań działa jednocześnie. Puste pole oznacza brak limitu, z wyjątkiem połączenia zgodnego z OpenAI na twoim komputerze lub w sieci domowej (albo oznaczonego jako samodzielnie hostowane) – wtedy oznacza dwa żądania naraz. Dozwolone wartości to od 1 do 16. Gdy żądania czekają na wolne miejsce, są obsługiwane według kolejności zadań: najpierw agenci działający przed odpowiedzią, potem odpowiedź, następnie agenci działający równolegle z nią lub po niej, a na końcu wszystko inne. Przy limicie co najmniej dwóch żądań zawsze jest wolne miejsce na odpowiedź.

Niektóre usługi zamiast klucza używają logowania na twoim komputerze. Mają etykietę **Sign in** (logowanie) i nie mają pola klucza. Zobacz [Połączenia abonamentowe z Claude, ChatGPT i Grok](subscription-clis.md). Serwer na twoim komputerze opisuje przewodnik [Podłączanie modelu lokalnego lub samodzielnie hostowanego](local-self-hosted.md). Po nieudanym teście pojawia się **Continue anyway** (kontynuuj mimo to). Ta opcja zapisuje połączenie bez zaliczonego testu.

<a id="adding-a-music--sound-effects-connection"></a>

### Dodawanie połączenia muzyki i efektów dźwiękowych

Połączenie **Muzyka i efekty dźwiękowe** tworzy muzykę i efekty dźwiękowe dla trybu Game Mode, funkcji **Sygnały dźwiękowe** w trybie Roleplay i agentów takich jak Gacha Forge. Jest oddzielne od połączeń mowy, które czytają wiadomości na głos.

1. W **Biblioteka → Połączenia** kliknij **Nowe połączenie**, a potem zakładkę **Muzyka**. Lista pokazuje **ElevenLabs**, **SunoAPI** i **Własny serwer muzyki**.
2. Kliknij swoją usługę.
3. Wklej jej klucz API. Dla **Własny serwer muzyki** najpierw wpisz **Adres serwera**. Klucz jest opcjonalny.
4. Kliknij **Połącz**. Marinara zapisuje połączenie bez testowania klucza. Efekty dźwiękowe są włączone. Muzyka jest włączona dla **ElevenLabs** i **Własny serwer muzyki**. Muzyka SunoAPI pozostaje wyłączona, dopóki nie dodasz adresu URL wywołania zwrotnego w następnym kroku. W przypadku **ElevenLabs** okno się zamyka i połączenie jest gotowe.
5. W przypadku **SunoAPI** lub **Własny serwer muzyki** otwiera się edytor modelu połączenia. Dla SunoAPI wpisz **Adres URL wywołania zwrotnego muzyki SunoAPI** i włącz **Generowanie muzyki**. Dla własnego serwera wybierz **Format API generowania** i wpisz ścieżki endpointów. Potem zapisz.

Twoje pierwsze połączenie muzyki i efektów dźwiękowych staje się domyślne. Korzysta z niego opcja **Użyj domyślnego połączenia muzyki i efektów dźwiękowych** w konfiguracji gry. Żeby sprawdzić klucz, otwórz model połączenia przez **Edytuj model** i kliknij **Wygeneruj muzykę testową**. Każdy utwór testowy może kosztować w twojej usłudze. Szczegóły poszczególnych usług opisuje przewodnik [Muzyka i efekty dźwiękowe](providers-reference.md#music--sound-effects).

### Rozpoczynanie czatu bez połączenia

Jeśli zaczniesz czat, zanim będziesz mieć jakikolwiek model, Marinara najpierw otwiera okno **Nowe połączenie**. Po kliknięciu **Connect** kliknij model, a potem **Start chatting**.

## Strona Połączenia

Połączeniami zarządzasz na stronie **Połączenia** (**Biblioteka → Połączenia**). Pozycja **Połączenia** na liście Biblioteki pokazuje liczbę połączeń. Od góry do dołu strona pokazuje:

- **Importuj** (wczytanie pliku połączenia), przycisk eksportu i **Nowe połączenie**.
- **Model Main**: model, który pisze twoje odpowiedzi. Kliknij go, żeby wybrać inny. Poniżej zdanie informuje, które zadania używają Main, a które mają własny model, z linkiem **Zadania ›**. **Zadania ›** otwiera stronę **Zadania** (zobacz [Wybór modelu do każdego zadania](#choosing-the-model-for-each-job)). Jeśli zadanie potrzebuje modelu, wiersz podaje, ile zadań **Wymaga uwagi**.
- Jedna karta na połączenie. Karta wymienia modele oznaczone gwiazdką i zadania każdego z nich (takie jak **Main** albo **Agenci**). **Przeglądaj wszystkie modele (…)** na dole karty otwiera pełną listę połączenia. **Klucz, adres, saldo ›** (albo **Popraw klucz**, gdy go brakuje) otwiera stronę połączenia. Karta pokazuje **Wymaga klucza** albo **Wyłączone** tylko wtedy, gdy coś jest nie tak.
- **Na tym urządzeniu**: [Sidecar](local-model.md) i pozostałe elementy, które Marinara może uruchomić na swoim komputerze, na przykład model głosowy. Elementy, które nie są jeszcze skonfigurowane, czekają pod **Jeszcze … na tym urządzeniu**.

W miarę rozrastania się listy pojawiają się kolejne narzędzia. **Szukaj połączeń i modeli** pojawia się, gdy masz około ośmiu modeli lub trzech połączeń. **Wszystkie rodzaje** (**Czat**, **Obrazy**, **Wideo** albo **Głos**) pojawia się, gdy masz więcej niż jeden rodzaj połączenia. **Według połączenia** / **Według folderu** pojawia się po utworzeniu folderu.

Każde połączenie ma przycisk **⋯** z opcjami **Edytuj**, **Zastąp klucz** i **Dodaj model**. W oknie **Edytuj** znajdziesz też **Użyj tego połączenia** (wyłączenie połączenia bez usuwania), [opcjonalne pola](#optional-connection-fields) oraz **Usuń połączenie** w jego menu **⋯**. Grupowanie modeli w folderach opisuje przewodnik [Porządkowanie połączeń](organizing-connections.md).

**Połączenie** to jeden zapisany klucz, jedno logowanie albo jeden adres dla jednej usługi. Jeśli używasz dwóch kluczy w tej samej usłudze, masz dwa połączenia. **Model** to jeden model AI zapisany z połączenia. Każdy zapisany model ma własne ustawienia.

<a id="choosing-the-model-for-each-job"></a>

## Wybór modelu do każdego zadania

Zadanie to coś, co model robi dla ciebie. Żeby zobaczyć wszystkie, kliknij **Zadania ›** pod **Model Main** na stronie Połączenia. Strona **Zadania** wymienia każde zadanie i jego działanie:

| Zadanie | Co robi |
| --- | --- |
| **Main** | Pisze odpowiedzi w twoich czatach |
| **Agenci** | Wykonuje zadania agentów w tle |
| **Impersonate** | Na prośbę pisze wiadomość w twoim imieniu |
| **Professor Mari** | Odpowiada ci na czacie z asystentką Professor Mari |
| **Szybkie odpowiedzi** | Odpowiada na krótkie pytania w wyszukiwarce |
| **Obrazy**, **Wideo**, **Głos** | Rysuje obrazy, tworzy klipy wideo, czyta odpowiedzi na głos |
| **Dyktowanie** | Zamienia twoją mowę na tekst |
| **Decyzje** | Proste pytania tak/nie dla agentów i agenta Illustrator |
| **Embeddingi** | Znajduje stare wiadomości i wiedzę o świecie po znaczeniu |
| **Odczytywanie obrazów** | Opisuje wysyłane przez ciebie obrazy |

Strona dzieli je na **Model Main**, **Osobny model** (zadania z własnym modelem), **Korzysta z innego zadania** (większość zadań używa Main) i **Wyłączone lub nieskonfigurowane**. Zadanie potrzebuje własnego modelu tylko wtedy, gdy ma używać czegoś innego niż Main.

Oprócz Main, agentów i zadań multimedialnych strona zawiera **Odczytywanie obrazów** i **Harmonogramy**. **Harmonogramy** to model piszący harmonogramy postaci (zobacz [Harmonogramy](../conversation/schedules.md)); dopóki nie ma własnego modelu, używa modelu czatu, a następnie Main.

Żeby zmienić model zadania, kliknij je na stronie **Zadania**. Otwiera się okno **Model dla:** tego zadania. Dla **Decyzje** i **Embeddingi** zobacz też [Modele decyzyjne](decision-models.md) i [Obsługiwani dostawcy AI](providers-reference.md#embeddings). **Dyktowanie** otwiera konfigurację mowy.

W oknie **Model for**:

1. Przejrzyj listę.
2. Kliknij model. Lista pokazuje model wykonujący zadanie w grupie **Now** (teraz), potem twoje modele z grupy **Starred** (oznaczone gwiazdką), a potem zapisane modele według połączeń. **All models** (wszystkie modele) pod połączeniem otwiera jego pełną listę. Wpisz tekst w polu **Search all models or paste a model ID** (przeszukiwanie wszystkich modeli lub wklejenie identyfikatora modelu), żeby przeszukać naraz wszystkie konta. Nie trzeba wcześniej zapisywać modelu.

**If it fails** (jeśli zawiedzie) u góry okna wybiera drugi model, który odpowiada, gdy pierwszy zawiedzie. **Nowe połączenie** na dole otwiera okno **Nowe połączenie**.

### Gdy funkcja potrzebuje modelu

Funkcja, która nie może działać bez określonego rodzaju modelu, pokazuje etykietę **Needs an image model** (potrzebny model obrazów) albo analogiczną dla wideo, dźwięku, decyzji lub czatu. Widać ją na karcie agenta na stronie **Agenci**, w **Ustawienia czatu**, w edytorze agenta oraz w oknach obrazów i wideo. Kliknij **Set up** (konfiguracja) obok niej, a potem wybierz model albo kliknij **Nowe połączenie**. Etykieta znika, gdy zadanie ma już model.

## Testowanie połączenia

**Połącz** już testuje klucz. Żeby przetestować go ponownie później, kliknij **⋯** na połączeniu i wybierz **Edytuj**. Klucz i adres są ponownie sprawdzane podczas wpisywania, jeszcze przed zapisem. Połączenia, których nie da się tak sprawdzić, na przykład usługi z logowaniem i usługi mediów, mają zamiast tego przycisk **Testuj połączenie**.

<a id="choosing-a-model-for-one-chat"></a>

## Wybór modelu dla jednego czatu

Nowy czat używa twojego modelu **Main**. Żeby dać jednemu czatowi inny model, kliknij przycisk modelu w polu wiadomości (ikona układu scalonego; najedź na nią, żeby zobaczyć bieżący model) albo użyj pola **Model** (model) w **Ustawienia czatu → Połączenie**. Oba otwierają okno **Model for this chat** (model dla tego czatu):

- **Teraz** pokazuje model, którego używa czat. **Teraz · tylko ten czat** oznacza, że czat ma własny wybór. **Teraz · tak samo jak Main** oznacza, że używa modelu Main.
- **Recent** (ostatnie) i **Starred** wymieniają twoje modele według połączeń.
- **Szukaj we wszystkich połączeniach lub wklej identyfikator modelu...** przeszukuje wszystkie połączenia. **Przeglądaj** otwiera pełną listę jednego połączenia.
- **Tak samo jak Main** usuwa własny wybór czatu. **Shuffle** (losowanie) za każdym razem wybiera inny model.

Wybór zmienia tylko ten czat. Model wybrany z pełnej listy połączenia (**Wszystkie modele**) nie jest dodawany do twoich modeli: czat tylko go testuje. Na urządzeniu, na którym go wybierzesz, nad polem wiadomości pojawi się informacja **Testowanie** z nazwą modelu oraz przyciskami **Oznacz gwiazdką** (dodaje go do twoich modeli), **Dostrój** (dodaje go i otwiera jego ustawienia) i **Cofnij**. Informacja znika po następnej odpowiedzi w czacie albo gdy ją zamkniesz. Po wyborze jednego z twoich własnych modeli komunikat proponuje **Ustaw jako mój model Main** i **Cofnij**. Żeby wyłączyć ten komunikat, wyłącz **Ustawienia → Czatowanie → Informacje o wiadomości → Show model switch notice** (pokazuj powiadomienie o zmianie modelu). W trybie Game Mode pole ma etykietę **Game Master model** (model mistrza gry).

## Częste błędy

Jeśli test albo wiadomość się nie uda, sprawdź najpierw te rzeczy:

- Zły lub wygasły klucz. Kliknij **⋯** na połączeniu, wybierz **Replace key** (zastąpienie klucza) i wklej klucz jeszcze raz. Połączenie bez klucza pokazuje **Wymaga klucza**.
- Wyłączone połączenie. Pokazuje **Wyłączone**. Kliknij **⋯**, wybierz **Edytuj** i włącz **Użyj tego połączenia**.
- Klucz z innej usługi. Każda usługa wymaga własnego klucza.
- Zablokowany adres w polu **Address**. Zostaw pole puste, żeby użyć adresu samej usługi.

Więcej sposobów naprawy znajdziesz w przewodniku [Rozwiązywanie problemów w aplikacji Marinara Engine](../TROUBLESHOOTING.md).

## Powiązane przewodniki

- [Porządkowanie połączeń](organizing-connections.md)
- [Obsługiwani dostawcy AI](providers-reference.md)
- [Połączenia abonamentowe z Claude, ChatGPT i Grok](subscription-clis.md)
- [Podłączanie modelu lokalnego lub samodzielnie hostowanego](local-self-hosted.md)
