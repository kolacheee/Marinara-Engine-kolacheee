# Czaty grupowe w trybach Conversation i Roleplay

Czat grupowy to każdy czat Conversation lub Roleplay z co najmniej dwiema postaciami. Ten przewodnik pokazuje, jak go utworzyć, jak zarządzać uczestnikami i jak wybierać, kto zabiera głos. Tryb Game Mode ma własny system drużyny i ten przewodnik go nie opisuje.

Nie ma osobnego przycisku "czat grupowy". Czat staje się grupowy, gdy dodasz do niego drugą postać. Czat grupowy to nie **Folder** (folder, zapisana lista postaci do wielokrotnego użytku) ani **Chat Branch** (gałąź czatu, alternatywna wersja jednego czatu).

## Tworzenie czatu grupowego

1. Rozpocznij nowy czat w wybranym trybie: **Conversation** lub **Roleplay** na ekranie głównym albo **Nowy** na liście **Czaty**.
2. Otworzy się strona konfiguracji. W sekcji **Kto** otwórz pole postaci (**Rozmówcy** w trybie Conversation, **Postacie** w trybie Roleplay), wyszukaj postać i kliknij ją, żeby ją dodać.
3. Dodaj drugą postać w ten sam sposób, a potem kliknij **Gotowe**.
4. Kliknij **Start**, żeby otworzyć czat.

Etykieta nad listą wyboru się zmienia. W trybie Conversation pokazuje **Group Chat** (czat grupowy) i liczbę uczestników. W trybie Roleplay pokazuje **Characters** (postacie) i tę liczbę. Jeśli nie zmienisz nazwy czatu, Marinara nazwie go imionami postaci, na przykład "Alice, Bob, Carol".

Liczba postaci nie ma sztywnego limitu. Więcej postaci oznacza dłuższy prompt (tekst, który Marinara wysyła do AI) i wyższy koszt jednej odpowiedzi, więc dodawaj tylko te postacie, których scena potrzebuje.

Aby dodać naraz cały folder, w tym samym kroku rozwiń listę **Add from Folder** (dodanie z folderu), wybierz folder i kliknij **Add** (dodaj). Postacie, które już są w czacie, zostają pominięte. Ta kontrolka pojawia się tylko wtedy, gdy masz co najmniej jeden folder. Zobacz [Porządkowanie biblioteki postaci](../characters/library-organization.md). Wiersz **Dodaj losową postać** dodaje jedną losową postać, której jeszcze nie ma w czacie.

## Zarządzanie uczestnikami

Otwórz **Ustawienia czatu** i znajdź sekcję **Characters**. Nie ma jej w trybie Game Mode. Każdy wiersz uczestnika ma awatar, imię, uchwyt przeciągania, ikonę oka i ikonę kosza.

| Cel | Co zrobić |
| --- | --- |
| Dodanie postaci | Kliknij **Dodaj postać** i wyszukaj postać. |
| Dodanie folderu | Kliknij **Dodaj postać**, a potem **Add all** (dodanie wszystkich) w wierszu folderu. |
| Zmiana kilku postaci naraz | Kliknij **Dodaj postać**. Obecni uczestnicy czatu są zaznaczeni. Kliknij imię, żeby dodać lub usunąć postać. |
| Otwarcie pełnej karty uczestnika | Kliknij imię uczestnika (podpowiedź **Open character card**). Panel **Ustawienia czatu** zamyka się i otwiera się karta postaci. |
| Usunięcie postaci | Kliknij ikonę kosza z podpowiedzią **Remove from chat**. |
| Zmiana kolejności | Przeciągnij uchwyt z podpowiedzią **Drag to reorder**. Przy kolejności **Sequential** postacie odpowiadają w tej kolejności. |
| Czasowe wyłączenie | Kliknij oko z podpowiedzią **Disable in chat**. Kliknij ponownie, aby włączyć postać (podpowiedź **Enable in chat**). |

Wyłączona postać zostaje na liście, ale nie bierze udziału w żadnej odpowiedzi. Jej karta nie trafia do modelu i nie da się jej wybrać jako mówiącej. Jeśli wyłączysz wszystkie postacie, Marinara traktuje je wszystkie jako aktywne, więc odpowiedź nigdy nie jest pusta. Ten stan zapisuje się osobno dla każdego czatu i niczego nie zmienia gdzie indziej. W grupie Roleplay w trybie Merged może go ustawiać za ciebie [Automate active characters](#automate-active-characters-merged-only).

## Kto zabiera głos

Otwórz **Ustawienia czatu → Czat grupowy**. Ta sekcja pojawia się tylko wtedy, gdy w czacie są co najmniej dwie postacie. Oba tryby korzystają z tego samego przełącznika **Mode** (tryb).

- Jedna odpowiedź mówi głosem wszystkich postaci. W trybie Roleplay ta opcja to **Merged (Narrator)** (odpowiedź scalona z narracją), a w trybie Conversation **Grouped** (grupowo). Jest domyślna. W trybie Roleplay narrator to głos opisujący scenę i jest częścią tej samej odpowiedzi.
- **Individual** (osobno) daje każdej postaci własną odpowiedź.

Zmiana trybu dotyczy tylko odpowiedzi napisanych po niej. Odpowiedź napisana jako **Narrator** zachowuje tę etykietę i awatary, a odpowiedź napisana przez jedną postać zachowuje jej imię. Dodanie postaci do czatu jeden na jeden działa tak samo: wcześniejsze odpowiedzi zachowują imię swojej postaci, a powitanie dodane przez **Wybierz powitanie** jest pokazywane jako wiadomość tej postaci.

W trybie Conversation przełączenie na **Individual** pokazuje ostrzeżenie **Individual replies can use many tokens**. Każda odpowiadająca postać to osobne zapytanie do modelu, a duże grupy z funkcją Autonomiczne wiadomości szybko zużywają tokeny.

### **Automate active characters** (Roleplay, tylko przy **Merged**)

To ustawienie włącza i wyłącza za ciebie postacie w dużej obsadzie. Zobacz [Automate active characters](#automate-active-characters-merged-only) na końcu tego przewodnika.

### **Koloruj dialogi** (Roleplay, tylko przy **Merged**)

**Koloruj dialogi** jest domyślnie wyłączone. Po włączeniu kwestie każdej postaci mają jej własne kolory z zakładki **Colors** (kolory) w edytorze postaci. W grupie Conversation kwestie same dostają kolory mówiących i nie ma przełącznika.

### **Kolejność odpowiedzi** (tylko przy **Individual**)

Gdy **Mode** ma wartość **Individual**, pojawia się **Kolejność odpowiedzi**. Domyślna jest kolejność **Sequential**.

| Kolejność | Co się dzieje |
| --- | --- |
| **Sequential** | Postacie odpowiadają po kolei, zgodnie z kolejnością listy **Characters**. W trybie Conversation postacie offline są pomijane. |
| **Smart** | Krótkie, ukryte wywołanie modelu wybiera, kto odpowiada następny, zwykle jedną postać. Wzmianka `@Alice` w twojej wiadomości unieważnia ten wybór. W trybie Conversation bierze pod uwagę rozmowę, status z harmonogramu i rozmowność. |
| **Manual** | Nikt nie odpowiada sam z siebie. W trybie Roleplay użyj selektora **Trigger Response** (wywołanie odpowiedzi). W trybie Conversation wywołaj jedną lub więcej postaci wzmianką `@mention` albo użyj selektora. |

Przy kolejności **Smart** model może ustawić w kolejce kilka postaci. Od razu odpowiada tylko pierwsza. Aby wygenerować odpowiedź następnej postaci z kolejki, użyj selektora **Trigger Response** albo wyślij pustą wiadomość.

Jeśli masz wybrany [Decision model](../connections/decision-models.md) (model decyzyjny), możesz włączyć pod nim **Also use it to pick who speaks in Smart response order** (wybieraj nim także mówiącego w kolejności Smart). Kolejność Smart prosi wtedy o wynik tak/nie dla każdego kandydata.

- Pytania współdzielą pięć ostatnich wiadomości i listę kandydatów z imieniem, statusem, aktywnością, rozmownością i krótkim fragmentem osobowości każdego z nich. Zdalna usługa też otrzymuje tę listę. Zobacz [Co widzi model](../connections/decision-models.md#what-the-model-sees).
- Szybkość i koszt zależą od modelu i liczby kandydatów.
- W trybie Roleplay Marinara wybiera najbardziej prawdopodobnego mówiącego. W trybie Conversation odpowiada każdy, kto ma powód, zaczynając od najbardziej prawdopodobnego. Postać, która właśnie mówiła, czeka, jeśli ktoś inny ma powód odpowiedzieć.
- Jeśli model decyzyjny nie odpowie, kolejność Smart wykonuje swoje zwykłe wywołanie modelu.

W trybie Roleplay przy **Individual** z kolejnością **Smart** lub **Manual** pierwszą opcją selektora jest **Smart**, oznaczona ikoną osób. Prosi model o wybranie następnego mówiącego dla tej jednej odpowiedzi. Zapisana kolejność się nie zmienia.

### Ręczne wywołanie odpowiedzi

Użyj listy **Wywołaj odpowiedź**, żeby wybrać mówiącą postać. Na komputerze i telefonie jest to przycisk obok **Wyślij**, z etykietą **Wywołaj odpowiedź postaci**. Aby wskazać mówiącą postać w tekście, wpisz `@` i imię postaci. Pojawi się lista autouzupełniania.

### Więcej ustawień trybu Individual

- **Dodaj turę do promptu** jest domyślnie włączone. Dodaje krótką instrukcję z imieniem postaci, która ma odpowiedzieć.
- **Historia z prefiksem imienia** (tylko Roleplay) jest domyślnie wyłączona. Zmienia sposób oznaczania wcześniejszych wiadomości imionami mówiących. Zostaw ją wyłączoną, chyba że któraś postać ciągle myli, kto co powiedział.
- **Podsumowania publiczne innych** (tylko Roleplay) są domyślnie wyłączone. Każda postać dostaje tylko własną kartę postaci, więc pozostałe zna tylko z czatu. Włącz tę opcję, żeby do tury każdej postaci dodać tekst pola **Publiczne podsumowanie** pozostałych aktywnych postaci: to, co każdy w scenie mógłby o nich wiedzieć, bez ich sekretów. Postacie z pustym podsumowaniem publicznym i nieaktywne postacie są pomijane. Podsumowania trafiają tuż po pierwszej wiadomości systemowej, chyba że preset ma znacznik **Podsumowania publiczne innych**, który umieszcza je w swoim miejscu. Sposób pisania podsumowania opisuje [Zakładka Card](../characters/creating-and-editing-characters.md#card). Opis znacznika znajdziesz w poradniku [Presety promptów](../prompts/presets.md).

W trybie Roleplay z opcją Indywidualnie tura każdej postaci wysyła tylko jej własną kartę, wraz z przykładowym dialogiem, promptem na głębokości i instrukcjami po historii. Wpisy lorebooka dotyczące tej postaci, notatka autora i sekcje presetu pozostają w całości, nawet gdy opisują inną postać, więc używaj ich do informacji, które powinna znać każda postać. Aby przekazać postaciom kartę innego uczestnika, umieść makro identyfikatora jego karty w sekcji presetu. Wymaga to czatu z presetem promptu. Zobacz [Odwołanie do innej karty po jej identyfikatorze](../prompts/macros.md#reference-another-card-by-its-id).

W trybie Conversation z opcją Indywidualnie każda tura pomija też tekst oznaczony jako należący do innej postaci, na przykład wpis lorebooka otoczony tagami `<Bob>`, oraz kopie tekstu karty innej postaci.

### **Zastąpienie scenariusza** (Roleplay)

**Zastąpienie scenariusza** daje całej grupie jeden wspólny scenariusz. Tekst w polu zastępuje w prompcie własny scenariusz każdej postaci. Puste pole zostawia scenariusze bez zmian. Nie ma przełącznika. Aby edytować w większym oknie, kliknij ikonę rozwijania (podpowiedź **Expand editor**, okno z tytułem **Zastąpienie scenariusza grupy**). Ten tekst należy do jednego czatu i konfiguracje czatu go nie obejmują.

### **Wymiany między postaciami** (Conversation)

Włącz **Wymiany między postaciami** w **Ustawienia czatu → Autonomiczne wiadomości**, aby postacie rozmawiały ze sobą, a nie tylko z tobą. Ta opcja jest domyślnie wyłączona i pojawia się tylko w czacie grupowym. Działa z harmonogramami postaci i bez nich.

- **Po twojej wiadomości.** W czacie **Indywidualnie**, gdy postacie ci odpowiedzą, inna postać po krótkiej przerwie odpowiada ostatniej. Im bardziej rozmowna postać, tym większa szansa, że to ona odpowie. Mogą nastąpić jeszcze dwie odpowiedzi, każda zależna od rozmowności odpowiadającej postaci. Wysłanie nowej wiadomości lub naciśnięcie **Zatrzymaj** kończy wymianę. Działa to przy włączonej i wyłączonej opcji **Autonomiczne wiadomości**, tylko w otwartym czacie, i nie wlicza się do dziennego limitu wiadomości. W czacie **Wspólnie** postacie już rozmawiają ze sobą w ramach jednej odpowiedzi.
- **Samodzielnie.** Tylko gdy **Autonomiczne wiadomości** też są włączone. Gdy cisza w czacie trwa przez czas oczekiwania postaci na odezwanie się, może ona zacząć rozmowę z pozostałymi. Bardziej rozmowne postacie zaczynają częściej. Postać offline, zajęta, wstrzymana w grupie lub uczestnicząca w scenie nie bierze udziału. Postacie zaczynają dopiero po twojej pierwszej wiadomości w czacie.
- **Jak to brzmi.** W czacie **Wspólnie** postać rozpoczynająca i pozostałe mówią w jednej odpowiedzi. W czacie **Indywidualnie** pozostałe odpowiadają pojedynczo, do trzech odpowiedzi na wymianę. Po odezwaniu się postaci pozostałe nadal mogą odpowiedzieć w ten sam sposób.
- **Kiedy następuje przerwa.** Po dwóch niewidzianych przez ciebie wymianach postacie czekają, aż otworzysz czat. Po sześciu wymianach od twojej ostatniej wiadomości czekają, aż coś napiszesz, niezależnie od tego, czy je czytasz. Każda wymiana bez twojej odpowiedzi wydłuża też nieco oczekiwanie na następną.
- **Limity.** Wymiany rozpoczynane samodzielnie i odpowiedzi na odezwanie się dzielą dzienny limit z wiadomościami autonomicznymi. W grupie **Indywidualnie** wymiany i odpowiedzi na wzmianki `@mention` nigdy nie wykorzystują ostatniego dziennego odezwania się grupy.
- **Gdzie działa.** Wymiany rozpoczynane samodzielnie działają, gdy aplikacja Marinara Engine jest otwarta, w tym czacie lub w tle, a także na serwerze, gdy nie jest otwarta w żadnej przeglądarce.
- **Z powiązanym czatem Roleplay.** Gdy czat podąża za czasem swojego czatu Roleplay, postacie nie rozpoczynają wymiany, gdy grasz w tym czacie Roleplay.

## Ustawienia i wartości domyślne

| Ustawienie | Gdzie | Domyślnie |
| --- | --- | --- |
| **Mode** | sekcja Czat grupowy | **Merged (Narrator)** w trybie Roleplay, **Grouped** w trybie Conversation |
| **Koloruj dialogi** | Roleplay, Merged | wyłączone |
| **Automate active characters** | Roleplay, Merged | Off |
| **Kolejność odpowiedzi** | Individual | Sequential |
| **Dodaj turę do promptu** | Individual | włączone |
| **Historia z prefiksem imienia** | Roleplay, Individual | wyłączone |
| **Podsumowania publiczne innych** | Roleplay, Individual | Wyłączone |
| **Zastąpienie scenariusza** | Roleplay | puste |
| **Wymiany między postaciami** | Conversation, Autonomiczne wiadomości | wyłączone |

Konfiguracje czatu zapisują te ustawienia z wyjątkiem opcji **Zastąpienie scenariusza** i przypięć automatyzacji. Zobacz [Konfiguracje czatu](settings-profiles.md).

## Szczegóły

### **Automate active characters** (tylko przy **Merged**)

W trybie Merged karta każdej aktywnej postaci trafia do promptu przy każdej odpowiedzi. W trybie Roleplay **Automate active characters** (automatyzowanie aktywnych postaci) może włączać i wyłączać karty za ciebie, żeby duża obsada nie zapełniała kontekstu. Ma trzy opcje i domyślnie jest ustawione na **Off**.

| Opcja | Co robi |
| --- | --- |
| **Off** | Aktywne postacie wybierasz przełącznikami z okiem. |
| **Decision model** | Przed każdą odpowiedzią twój [Decision model](../connections/decision-models.md) odpowiada na jedno pytanie tak/nie o każdą postać: czy ta postać jest w scenie, którą kontynuuje odpowiedź, albo do niej wchodzi? Postać, o której tylko się mówi albo którą ktoś wspomina, pozostaje wyłączona. |
| **Character Tracker** | O tym, kto jest aktywny, decydują obecne postacie z ostatniej odpowiedzi według agenta [Character Tracker](../agents/built-in-agents.md#character-tracker). Nie wymaga to dodatkowego wywołania modelu, ale działa z jedną turą opóźnienia: postać, która wchodzi teraz, zostaje włączona dopiero przy następnej odpowiedzi. |

Wskazówka pod ustawieniem informuje, kiedy czegoś brakuje: nie wybrano modelu decyzyjnego, Character Tracker jest wyłączony w tym czacie albo tracker działa ręcznie i zmienia listę dopiero po uruchomieniu.

- **Przypięcia.** Gdy automatyzacja jest włączona, każdy wiersz postaci pokazuje pinezkę na lewo od oka. Kliknij ją, aby przypiąć postać w obecnym stanie, włączoną lub wyłączoną; automatyzacja zostawia ją wtedy w spokoju. Ręczne przełączenie oka też przypina postać. Kliknij pinezkę ponownie, aby odpiąć postać. Przełączenie automatyzacji na **Off** usuwa wszystkie przypięcia.
- **Narrator pozostaje aktywny.** Wyznaczony Narrator nigdy nie jest wyłączany.
- **Brak odpowiedzi zostawia listę.** W trybie **Decision model**, jeśli model nie odpowie, używana jest ostatnia scena z Character Tracker, o ile istnieje. Dotyczy to też modelu, który najpierw myśli, chyba że włączone jest **Also gate agents that run before the reply** (sprawdzaj także agentów działających przed odpowiedzią), oraz obsady zbyt dużej dla danych wejściowych modelu decyzyjnego. Jeśli żadne z nich nie da odpowiedzi, lista zostaje taka, jaka jest.
- **Wynik bez aktywnych postaci jest ignorowany.** Wynik, który wyłączyłby wszystkich, nie zostaje zastosowany.
- **Agent Character Activity ma pierwszeństwo.** W czacie z własnym agentem używającym typu wyniku **Aktywność postaci** sterowanie zostaje przy tym agencie.

Character Tracker zapisuje własną nazwę każdej postaci. Marinara dopasowuje ją do karty najpierw po identyfikatorze karty, potem po imieniu, a potem po wpisach **Inne nazwy** w sekcji **Szczegóły**. Lista trackera, która nie wymienia żadnej postaci z czatu, zachowuje bieżącą listę. Automatyzacja działa przed każdą odpowiedzią, swipe'em i ponownym generowaniem, a pomija **Continue** i funkcję Impersonate. Ustawienie zapisuje się w konfiguracjach czatu. Przypięcia zostają przy jednym czacie.
