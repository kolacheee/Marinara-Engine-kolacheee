# Wpisy lorebooka: słowa kluczowe, pozycja i czas działania

Wpis to jeden fakt w lorebooku plus reguły, które decydują o tym, kiedy Marinara dodaje go do promptu (prompt to tekst, który Marinara wysyła do AI). Ten przewodnik opisuje dodawanie wpisów, wybór słów kluczowych i typów wpisów, ustalanie miejsca wpisu w prompcie oraz czas działania.

Zanim zaczniesz: utwórz lorebook i go otwórz. Zobacz [Lorebooki – przegląd](overview.md).

## Lista wpisów

Otwórz lorebook z **Biblioteka → Księgi wiedzy**. Lorebook otwiera się jako strona: wpisy są po lewej pod **Wpisy**, a wybrany wpis otwiera się po prawej (na telefonie lub tablecie w pionie jako osobna strona). Nie ma zakładek.

Nad listą:

- Pole **Search entries…** filtruje wpisy po nazwie, słowach kluczowych lub treści.
- **Kolejność promptów** otwiera menu sortowania: **Kolejność promptów**, **Entries**, **Name A→Z**, **Name Z→A**, **Tokens ↓**, **Keys ↓**, **Fired ↓**, **Newest** i **Oldest**. Opcje ze strzałką ↓ sortują od najwyższej do najniższej wartości.
- **Nowy folder** (ikona folderu) tworzy folder (zobacz [Foldery wpisów](#entry-folders)).
- **Zaznacz** (ikona zaznaczenia) włącza wielokrotny wybór, dzięki czemu można skopiować, przenieść lub usunąć kilka wpisów.
- **Nowy wpis** dodaje pusty wpis i go otwiera. Jeśli otworzysz inny wpis lub opuścisz lorebook bez wpisania czegokolwiek, pusty wpis zostanie usunięty.

Góra strony pokazuje liczbę wpisów i szacowaną łączną liczbę tokenów w treści wszystkich wpisów (token to mały kawałek tekstu).

## Dodawanie i edycja wpisu

1. Kliknij **Nowy wpis**. Nowy wpis o nazwie **Nowy wpis** otwiera się w edytorze wpisu.
2. Wpisz nazwę w polu **Nazwa**. Każdy wpis musi ją mieć. Nazwa jest dla ciebie i dla wyszukiwania, a nie dla AI.
3. Wpisz słowo kluczowe w polu **Klucze główne**, tuż pod **Nazwa**, i naciśnij <kbd>Enter</kbd>. Potem napisz tekst dla AI w polu **Treść**, pod słowami kluczowymi. Zobacz [Treść i słowa kluczowe](#content-and-keys).
4. Kliknij **Zapisz** u góry. Do tego czasu u góry widać **Niezapisane zmiany**. Jeśli spróbujesz wyjść bez zapisywania, Marinara najpierw zapyta: **Zapisz**, **Nie zapisuj** albo **Edytuj dalej**.

Aby skopiować wpis, kliknij **Duplikuj wpis** na dole edytora wpisu. Aby go usunąć, kliknij tam **Usuń** i potwierdź.

W klasycznym układzie wpisy są wierszami na zakładce **Wpisy**. Kliknij **Dodaj wpis**, wpisz nazwę w wierszu, a potem kliknij wiersz, żeby otworzyć jego pola. Te zmiany zapisują się same: wiersz pokazuje kolejno **Automatyczne zapisywanie…**, **Zapisywanie…** i **Zapisano automatycznie**. Jeśli zapis się nie uda, twój tekst zostaje na miejscu, a Marinara ponawia próbę przy następnej zmianie.

<a id="content-and-keys"></a>

### Treść i słowa kluczowe

| Pole | Znaczenie |
| --- | --- |
| **Klucze główne** | Słowa, które wyzwalają wpis. Wpisz słowo kluczowe i naciśnij <kbd>Enter</kbd>, żeby je dodać. Wpis typu **Normal** aktywuje się po dopasowaniu dowolnego z nich. |
| **Content** | Tekst wysyłany do AI. Zapisz zwykły fakt. Może zawierać [makra](../prompts/macros.md), a pod polem widać szacowaną liczbę tokenów. |
| **Secondary keys** | Dodatkowe słowa kluczowe, używane tylko przez wpisy typu **Selective**. |
| **Opis** | Krótkie streszczenie, które czyta tylko agent **Knowledge Router**. Nigdy nie trafia do głównego modelu. Zobacz [Źródła wiedzy](../agents/knowledge-sources.md). |

Lista z więcej niż 10 słowami kluczowymi pokazuje pierwsze 10. Kliknij **Show N more** (pokaż N więcej), żeby zobaczyć resztę, i **Collapse** (zwiń), żeby ją ukryć. Ukryte słowa kluczowe nadal są dopasowywane.

Na przykład wpis o nazwie `Silverhaven` ze słowami kluczowymi `Silverhaven` i `the capital` oraz treścią `Silverhaven is the mountain capital. Its people mine blue crystal and distrust outsiders.` trafia do AI zawsze, gdy w niedawnej części czatu pojawi się którekolwiek z tych słów kluczowych.

### Pisanie treści różdżką

Przycisk różdżki nad polem **Treść** pisze tekst za ciebie. Najpierw nadaj wpisowi nazwę i dodaj notatki, z których AI ma korzystać, na przykład kilka słów w polu **Treść** lub **Opis**. Marinara prosi o 50-200 słów albo mniej więcej tyle, ile jest teraz w polu **Treść**, jeśli jest ich więcej. Jeśli wpis nie ma głównych słów kluczowych i nie jest typu **Stały** (zobacz [Wybór typu wpisu](#choose-an-entry-type)), różdżka proponuje też słowa kluczowe.

AI czyta też nazwę i opis lorebooka oraz jego pozostałe wpisy. Wpisy, które aktywowałby tekst twojego szkicu, oraz wpisy typu **Stały** są wysyłane z treścią, o ile się mieszczą i pozwalają na to ich własne filtry. Pozostałe są wysyłane tylko z nazwą, a wyłączone wpisy nie są wysyłane.

Wynik zapisuje się sam, tak jak tekst wpisywany ręcznie. Jeśli edytujesz pole **Treść**, gdy różdżka pracuje, twój tekst zostaje. Różdżka korzysta z tego samego modelu co różdżka na karcie. Zobacz [Pisanie pola karty różdżką](../characters/creating-and-editing-characters.md#write-a-card-field-with-the-wand).

### Reguły dopasowania

Domyślnie słowo kluczowe pasuje, gdy pojawia się gdziekolwiek w niedawnej części czatu, niezależnie od wielkości liter. Zmieniają to trzy przełączniki pod słowami kluczowymi w panelu wpisu. Wszystkie trzy są domyślnie wyłączone. Na telefonie lub tablecie trzymanym pionowo są zwinięte: dotknij **Opcje dopasowania** w sekcji **Dopasowanie**, żeby je zobaczyć.

- **Słowa kluczowe regex**: traktuje każde słowo kluczowe jak wyrażenie regularne, czyli wzorzec dopasowania tekstu.
- **Całe słowa**: słowo kluczowe musi być pełnym wyrazem. `Ash` pasuje do "Ash", ale nie do "cash".
- **Rozróżniaj wielkość liter**: wielkość liter musi się zgadzać. `IT` pasuje do "IT", ale nie do "it".

W klasycznym układzie **Całe słowa** i **Rozróżniaj wielkość liter** znajdują się w rozwiniętym wpisie, a regex to ikona w wierszu (z podpowiedzią **Włącz dopasowywanie kluczy regex**), która po włączeniu robi się pomarańczowa.

Używaj opcji **Słowa kluczowe regex** tylko wtedy, gdy znasz wyrażenia regularne. Każdy wzorzec działa z krótkim limitem czasu, a wzorzec, który działa zbyt długo, nie pasuje, więc buduj proste wzorce. Na przykład `\bVlad(?:'s)?\b` pasuje do "Vlad" i "Vlad's".

<a id="choose-an-entry-type"></a>

## Wybór typu wpisu

Otwórz wpis i wybierz **Zwykły**, **Stały** lub **Selektywny** w polu **Typ wpisu**, obok pola **Nazwa**. Na liście wpisów kropka przed każdą nazwą pokazuje typ wpisu. W klasycznym układzie kliknij tę kropkę w wierszu, żeby otworzyć menu typów.

- **Normal** (zielona kropka, ustawienie domyślne): aktywuje się, gdy pasuje główne słowo kluczowe. Używaj go do większości wpisów: osób, miejsc, przedmiotów. Daj każdemu od trzech do ośmiu konkretnych słów kluczowych.
- **Constant** (żółta kropka): aktywuje się za każdym razem, gdy lorebook jest aktywny, bez słowa kluczowego. Używaj go do nielicznych faktów, które muszą być obecne zawsze, takich jak rok albo ton. Czas działania, prawdopodobieństwo i filtry nadal obowiązują.
- **Selective** (czerwona kropka): aktywuje się, gdy pasuje główne słowo kluczowe i spełniona jest logika dodatkowych słów kluczowych. Używaj go, gdy pospolite słowo kluczowe uruchamiałoby wpis w niewłaściwej scenie.

Każdy wpis typu **Constant** kosztuje tokeny przy każdej wiadomości, więc rób ich mało.

We wpisie typu **Selektywny** dodaj **Klucze dodatkowe** i wybierz opcję **Logika dodatkowa** pod słowami kluczowymi (na telefonie w sekcji **Opcje dopasowania**; w klasycznym układzie służy do tego przycisk **Logika**).

| Logika | Wpis uruchamia się, gdy |
| --- | --- |
| **AND dowolny** | Pojawia się też co najmniej jedno dodatkowe słowo kluczowe. |
| **AND wszystkie** | Pojawiają się też wszystkie dodatkowe słowa kluczowe. |
| **NOT dowolny** | Nie pojawia się żadne dodatkowe słowo kluczowe. |
| **NOT wszystkie** | Nie pojawiają się razem wszystkie dodatkowe słowa kluczowe. |

Na przykład główne słowo kluczowe `king` z dodatkowym słowem kluczowym `Silverhaven` i logiką **AND dowolny** uruchamia wpis tylko wtedy, gdy czat wspomina o obu.

Jeśli to nie zadziałało: wpis typu **Normal** bez słów kluczowych nie ma czego dopasować. Dodaj słowa kluczowe albo ustaw typ **Constant**. Wpis bez słów kluczowych nadal da się znaleźć po znaczeniu, ale tylko wtedy, gdy [wyszukiwanie semantyczne](semantic-search.md) jest w pełni skonfigurowane.

## Position, Depth i Order

Te kontrolki decydują o tym, w którym miejscu promptu znajdzie się aktywowany wpis. Znajdują się blisko góry panelu wpisu, w jego bocznej kolumnie, gdy okno jest wystarczająco szerokie (na telefonie lub tablecie trzymanym pionowo w sekcji **Położenie**). Na liście wpisów każdy wiersz pokazuje, gdzie trafia wpis, na przykład **Przed**, **Po** lub **Głębokość 4**, a następnie jego **Kolejność**. Przy sortowaniu według **Kolejność promptów**, jeśli lista obejmuje różne miejsca, nad każdym z nich pojawia się nagłówek, na przykład **Przed definicjami postaci** lub **W czacie, najgłębsze najpierw**. W klasycznym układzie kontrolki są w zwartym wierszu (na wąskim ekranie pod przyciskiem **Szybkie ustawienia wpisu**) i mają etykiety **↑Post.**, **↓Post.** oraz **@Głęb.**.

| Kontrolka | Do czego służy |
| --- | --- |
| **Position** | Miejsce, do którego trafia wpis. Domyślnie **Before character definitions**. |
| **Przed definicjami postaci** | Przed kartą postaci w prompcie. Etykieta w wierszu: **Przed**. |
| **Po definicjach postaci** | Za kartą postaci. Etykieta w wierszu: **Po**. |
| **@ Głębokość** | Wewnątrz historii czatu. Etykieta w wierszu: **Głębokość** i jej wartość, na przykład **Głębokość 4**. |
| **Outlet** | Nigdzie automatycznie (zobacz niżej). |
| **Depth** | Widoczne tylko przy **@ Depth**. Ile wiadomości wstecz od najnowszej znajduje się wpis. Domyślnie 4. |
| **Order** | Kolejność, gdy aktywuje się kilka wpisów. Wpis z niższą liczbą trafia wcześniej i zostaje zachowany, gdy limit nie wystarcza na wszystkie wpisy. Domyślnie 100. |

Wpisy z pozycją **Przed definicjami postaci** i **Po definicjach postaci** trafiają tam, gdzie preset umieszcza swoje znaczniki lorebooka. Znacznik **Znacznik lorebooka (wszystkie)** dodaje wpisy z tych pozycji, których nie dodał żaden wcześniejszy znacznik. Jeśli jest jedynym znacznikiem, dodaje obie grupy razem. Wbudowany preset **Marinara's Universal Preset** ma taki znacznik przed historią czatu. Zobacz [Sekcje i znaczniki](../prompts/presets.md#sections-and-markers).

Pole **Rola** znajduje się pod polem **Pozycja**. Oznacza wstawiony tekst jako **System**, **Użytkownik** albo **Asystent**, ma znaczenie tylko przy **@ Głębokość**, a domyślnie ma wartość **System**.

Zostaw te kontrolki na wartościach domyślnych, chyba że wpis potrzebuje czegoś więcej. Po **@ Depth** sięgaj rzadko. Tekst jest wstawiany między niedawne wiadomości i przerywa rozmowę, więc używaj tej pozycji tylko dla reguły, o której model wciąż zapomina, albo faktu, który zmienił się przed chwilą. Na przykład "Karczma właśnie stanęła w ogniu." na **@ Depth** 1.

### Outlet

Wpis z pozycją **Outlet** pojawia się tylko tam, gdzie umieścisz makro.

1. Ustaw **Position** na **Outlet**. Pojawia się pole **Outlet name** (nazwa outletu).
2. Wpisz dokładną nazwę, z uwzględnieniem wielkości liter, na przykład `character_rules`.
3. Umieść `{{outlet::character_rules}}` w sekcji promptu swojego [presetu](../prompts/presets.md) albo w prompcie [czatu Conversation](../prompts/presets.md#conversation-and-game-chats).

Wpisy o tej samej nazwie łączą się w kolejności **Order**, rozdzielone znakami nowej linii. Makra outletu działają w sekcjach promptu czatów w trybach Conversation, Roleplay i Game oraz w prompcie Conversation. W czacie Conversation wpis Outlet, którego nazwy prompt nigdy nie używa, trafia do bloku lorebooka razem z pozostałymi wpisami, więc i tak dociera do modelu. Pojawiają się tylko wpisy aktywowane dla tej odpowiedzi. Nadal podlegają słowom kluczowym, prawdopodobieństwu, filtrom, czasowi działania oraz ustawieniom **Limit wpisów** i **Token budget** (limit tokenów). Bez aktywnych wpisów makro nic nie dodaje. Wpis Outlet nie może wywołać innego makra outletu. Samo makro opisuje przewodnik [Makra promptów](../prompts/macros.md).

## Prawdopodobieństwo i czas działania

**Prawdopodobieństwo** to szansa, że wpis się uruchomi, gdy jego słowa kluczowe pasują. Domyślnie wynosi 100%. Ustaw 25%, żeby za każdym razem była jedna szansa na cztery. Gdy wpis pasował przy ostatniej odpowiedzi, ale przegrał losowanie, **Aktywny kontekst** w **Ustawienia czatu** pokazuje go pod napisem "nie przeszły losowania szansy przy ostatniej odpowiedzi", wraz z jego szansą i dopasowanymi słowami kluczowymi. **Test słów kluczowych** i skaner nie losują, więc pokazują go jako aktywowany.

Pola **Timing** (czas działania) sterują zachowaniem wpisu na przestrzeni kilku wiadomości. Wszystkie cztery są początkowo nieustawione, czyli wyłączone.

| Pole | Co robi | Przykład |
| --- | --- | --- |
| **Sticky** | Po wyzwoleniu wpis pozostaje aktywny przez tyle kolejnych wiadomości, nawet bez dopasowania słowa kluczowego. | Ujawniony sekret z wartością 3 zostaje przez trzy wiadomości. |
| **Cooldown** | Po wyzwoleniu wpis czeka tyle wiadomości, zanim może uruchomić się ponownie. | Omen z wartością 5 uruchamia się najwyżej raz na pięć wiadomości. |
| **Delay** | Wpis nie może się uruchomić, dopóki czat nie dojdzie do tylu wiadomości. | Zwrot akcji z wartością 20 na początku pozostaje ukryty. |
| **Ephemeral** | Wpis wyłącza się sam po tylu aktywacjach. 0 oznacza brak limitu. | Notatka wstępna z wartością 1 uruchamia się raz. |

**Sticky**, **Cooldown** i **Delay** liczą wiadomości. **Ephemeral** liczy aktywacje. Ponowne wygenerowanie odpowiedzi (nowy swipe) nie zwiększa żadnego z tych liczników. Ponowne wygenerowanie najnowszej odpowiedzi zaczyna nowy swipe od czasu działania sprzed tej odpowiedzi, o ile zapisała ona swój czas działania, a czat zachowuje czas działania tego swipe'a, który właśnie oglądasz. Każde inne ponowne wygenerowanie zachowuje bieżący czas działania czatu: dotyczy to wcześniejszej odpowiedzi albo odpowiedzi, która go nie zapisała (zapisanej, zanim zaczęto go rejestrować, lub odpowiedzi po pierwszej w turze zapisującej ich kilka, na przykład późniejszych odpowiedzi postaci w czacie grupowym). Usunięcie odpowiedzi cofa wprowadzone przez nią zmiany czasu działania.

<a id="decision-activation"></a>

## Aktywacja przez decyzję

Pole **Decyzje** pozwala twojemu modelowi decyzyjnemu, czyli małemu modelowi odpowiadającemu na pytania typu tak lub nie, zdecydować, czy wpis pasuje. Napisz stwierdzenie o niedawnej części czatu, na przykład `In the latest message, a dragon is physically present`, i wybierz tryb.

| Tryb | Efekt |
| --- | --- |
| **Off** (wyłączone) | Wpis aktywuje się jak zwykle. To ustawienie domyślne. |
| **Require** (wymagaj) | Wpis aktywuje się jak zwykle i tylko wtedy, gdy stwierdzenie jest także prawdziwe. Odfiltrowuje luźne wzmianki. |
| **Trigger** (wyzwól) | Stwierdzenie to dodatkowy sposób aktywacji wpisu, nawet gdy nie ma słowa kluczowego. Może aktywować wpis przy parafrazach i w sytuacjach, których nie wychwytują słowa kluczowe. |

W stwierdzeniu można używać makr, takich jak `{{user}}` i `{{char}}`.

Zanim zaczniesz: kliknij **Decyzje** w zakładce **Zadania** panelu **Połączenia** i wybierz model. Bez modelu decyzyjnego albo bez odpowiedzi stwierdzenie liczy się jako nie. Edytor ostrzega, gdy żaden model nie jest ustawiony.

- Wpis z opcją **Require** nie aktywuje się wtedy na nowo, choć wpis nadal objęty działaniem **Sticky** pozostaje aktywny.
- Stwierdzenie **Trigger** nie aktywuje wtedy wpisu, ale jego słowa kluczowe nadal mogą go aktywować.

Ważnym wpisom przypisz słowa kluczowe lub inny zwykły sposób aktywacji, a **Require** używaj tylko do filtrowania opcjonalnej wiedzy o świecie.

**Require** sprawdza tylko wpis, który już się kwalifikuje przez słowa kluczowe, dopasowanie semantyczne, **Constant** albo miejsce na mapie, i to tylko wtedy, gdy stwierdzenie jest także prawdziwe. Przy wpisie typu **Constant** ogranicza jego aktywację do określonych sytuacji, na przykład w przypadku zasad walki ze stwierdzeniem `A fight is happening in the latest message`. Nie sprawdza wpisów, które jeszcze się nie zakwalifikowały.

Stwierdzenia decyzyjne dodają żądania do modelu i dzielą limit **Decision statements per turn** (stwierdzenia decyzyjne na turę). Wskazówki dotyczące sformułowań, limity, koszty i ponowne używanie odpowiedzi opisują sekcje [Pisanie stwierdzeń](../prompts/conditional-prompts.md#writing-statements), [Limity i koszty](../prompts/conditional-prompts.md#limits-and-cost) i [Ponowne używanie odpowiedzi](../prompts/conditional-prompts.md#answer-reuse). Konfigurację modelu opisuje przewodnik [Modele decyzyjne](../connections/decision-models.md).

Więcej szczegółów:

- Stwierdzenie nie jest sprawdzane ponownie, dopóki wpis jest objęty działaniem opcji **Przyklejony**. Nie jest też sprawdzane w okresie przerwy między aktywacjami wpisu.
- Lista aktywnych lorebooków pokazuje **decision** (decyzja) przy wpisie, który aktywowało stwierdzenie **Trigger**.
- **Peek prompt** nigdy nie pyta. Pokazuje odpowiedzi, które tura już ma.
- Aktywacja przez decyzję dotyczy tylko tur czatu. Podczas konfiguracji gry i samodzielnego skanowania lorebooków przez agentów każde stwierdzenie decyzyjne jest traktowane jako fałszywe.
- Warunek `{{#if decision:"..."}}` wewnątrz treści wpisu to coś innego. Określa, które części tekstu są uwzględniane we wpisie, który już się aktywował.

### Pokazywanie obrazów modelowi decyzyjnemu

Przy wbudowanym modelu decyzyjnym odczytującym obrazy (Liquid d1, Valen lub Winnow) stwierdzenie może dotyczyć obrazów z czatu, na przykład `The newest picture shows a dragon`. Pod polem **Decyzja** sekcja **Pokaż modelowi decyzyjnemu** zawiera dwie listy:

- **Obrazy**: **Bez obrazów** (domyślnie) albo od 1 do 3 najnowszych obrazów z czatu. Każdy obraz wydłuża ocenę stwierdzenia.
- **Pytaj tylko wtedy, gdy obraz jest w**: **Każda wiadomość (pytaj za każdym razem)** albo od 1 do 20 najnowszych wiadomości. Bez obrazu w tych wiadomościach stwierdzenie oznacza nie i nie jest odpytywane.

Bez modelu odczytującego obrazy te opcje są wyszarzone, a ⓘ wyjaśnia przyczynę; stwierdzenie otrzymuje sam tekst. Gdy kilka wpisów używa tego samego stwierdzenia, jest ono odpytywane raz z największą liczbą obrazów żądaną przez którykolwiek z nich. Zobacz [Na co może odpowiedzieć model decyzyjny](../connections/decision-models.md#pictures-and-clips).

<a id="groups-filters-and-other-options"></a>

## Grupy, filtry i inne opcje

Panel wpisu zawiera więcej pól. **Grupa**, **Waga** i **Tag** znajdują się w sekcji **Grupa i tag**. Przełączniki są w sekcji **Zachowanie**.

| Pole | Do czego służy |
| --- | --- |
| **Grupa** | Wpisy w tej samej grupie wykluczają się nawzajem. Na jedną odpowiedź aktywuje się tylko jeden z nich. Używaj tego do alternatyw, takich jak trzy wpisy "pogoda na dziś". Połącz to z niskim **Probability**, żeby plotki pojawiały się tylko czasem. Domyślnie zwycięzca jest losowany na nowo przy każdej odpowiedzi; żeby zachować tego samego zwycięzcę w czacie, dopóki pasują te same wpisy, włącz **Stabilne wybory lorebooka** w **Ustawienia → Zaawansowane → Księgi wiedzy** (zobacz [Stałe wybory lorebooka](../settings/features.md#stable-lorebook-picks)). |
| **Waga** | Jak często ten wpis wygrywa w swojej grupie w porównaniu z innymi. Puste pole oznacza 100. Wpis o wadze 200 wygrywa około dwa razy częściej niż wpis o wadze 100. |
| **Tag** | Dowolna etykieta tekstowa do własnego sortowania. Nie wpływa na aktywację. |
| **Locked** (zablokowany) | Nie pozwala agentowi **Lorebook Keeper** zmieniać tego wpisu. Zobacz [Agenci do pobrania: przegląd pakietów](../agents/built-in-agents.md). |
| **Zapobiegaj rekursji** | Treść tego wpisu nie może wyzwalać innych wpisów. Włączone dla nowego wpisu. |
| **Wyklucz z rekursji** | Treść innych wpisów nie może aktywować tego wpisu; może to zrobić tylko czat. Domyślnie wyłączone. |
| **Opóźnij do rekursji** | Ten wpis aktywuje się tylko pod wpływem treści innych wpisów, nigdy samego czatu. Domyślnie wyłączone. |
| **Bez wektora** | Wyłącza wpis z wyszukiwania semantycznego. Zobacz [Wyszukiwanie semantyczne w lorebookach](semantic-search.md). |

Te trzy przełączniki rekurencji mają znaczenie tylko przy włączonym ustawieniu **Rekurencyjny** lorebooka. Zobacz [Skanowanie rekurencyjne](token-budgets.md#recursive-scanning). W klasycznym układzie zamiast nich jest jeden przełącznik **Rekurencja**, domyślnie wyłączony, który działa odwrotnie niż **Zapobiegaj rekursji**.

Sekcja **Filtry kontekstu i źródła dopasowania** ogranicza wpis do wybranych postaci, tagów postaci lub typów generowania. Pozwala też przeszukiwać pod kątem słów kluczowych wpisu dodatkowe pola karty, na przykład opis postaci. W czacie grupowym w trybie **Indywidualnie** każda odpowiedź uwzględnia tylko postać, która ją pisze, więc filtr postaci trzyma wpis z dala od odpowiedzi innych postaci. W odpowiedzi **Scalone (narrator)** liczy się każda postać w czacie, więc wpis zostaje, jeśli w czacie jest którakolwiek z filtrowanych postaci. Używaj tego filtra do sekretów, które zna tylko jedna postać.

## Wybór ustawień dla faktu

Zadaj sobie pytanie, kiedy AI ma zobaczyć dany fakt, a potem skorzystaj z tej tabeli.

| Fakt | Ustawienia |
| --- | --- |
| Zawsze prawdziwy | **Constant**. Rób takich wpisów mało. |
| Liczy się tylko wtedy, gdy pada jego nazwa | **Normal** z konkretnymi słowami kluczowymi, takimi jak `Castle Dracul`, `the castle`, `the fortress`. |
| Jego słowo kluczowe jest pospolite, na przykład `king` albo `home` | **Całe słowa** albo **Selective** z dodatkowymi słowami kluczowymi. |
| Ważny, ale rzadko wymieniany | **Normal** z [wyszukiwaniem semantycznym](semantic-search.md) albo szersze słowa kluczowe. |
| Kilka wersji, które nie mogą pojawić się razem | Ta sama grupa **Group**. |
| Reguła, o której model zapomina w środku sceny | **@ Depth** w okolicach od 1 do 4. |

Nawyki, dzięki którym lorebook pozostaje niewielki:

- Używaj konkretnych słów kluczowych. Słowo kluczowe w rodzaju `he` czy `the city` pasuje do niemal każdej wiadomości i marnuje limit.
- Wypełnij pole **Description** w każdym wpisie, którym ma kierować agent **Knowledge Router**. Agent czyta opis, a nie treść.
- Buduj duże światy jak drzewo. Obok wpisu dla każdego członka grupy dodaj wpis zbiorczy dla całej grupy, na przykład wpis o Cesarstwie, który wymienia jego członków.
- We wpisach zbiorczych zostaw **Zapobiegaj rekursji** włączone. Inaczej samo wymienienie grupy wciąga do promptu naraz pełne wpisy wszystkich członków.

Weźmy na przykład regułę mówiącą, jak można zabić złoczyńcę – fakt, o którym AI ma skłonność zapominać. Ustaw typ **Selektywny** z logiką **AND dowolny**, włącz **Całe słowa** i ustaw **Kolejność** na 10. Użyj głównych słów kluczowych `weakness`, `kill`, `destroy`, `stake` i dodatkowych słów kluczowych `Vlad`, `the count`. Dzięki dodatkowym słowom kluczowym wpis milczy, gdy drużyna zabija wilka. **Całe słowa** nie pozwala, żeby `stake` pasowało do "mistake". Niska wartość ustawienia **Kolejność** chroni wpis przed pominięciem, gdy aktywuje się wiele wpisów.

Sposób skonfigurowania lorebooka (globalny, powiązany lub osadzony) decyduje o tym, które czaty go używają. Szczegóły opisują przewodniki [Lorebooki – przegląd](overview.md) i [Podpinanie lorebooków do postaci i person](linking-to-characters.md).

## Makra w treści wpisu

Pole **Content** jest rozwijane przed wysłaniem jak każdy inny tekst promptu. Przydatne makra:

- `{{char}}` i `{{user}}` podają imiona, dzięki czemu wspólny wpis brzmi dobrze w każdym czacie.
- `{{roll:1d6}}` rzuca kością. `{{setvar::mood::angry}}` zapisuje wartość dla tego czatu, a `{{getvar::mood}}` ją odczytuje.
- `{{random::a::b::c}}` wybiera jedną opcję. Dodaj wagi, jak w `{{random::common@3::rare@1}}`. Połącz to z niskim **Probability**, żeby umieścić całą tabelę losowych spotkań w jednym wpisie.
- `{{include::Entry name}}` wstawia tekst innego wpisu z tego samego lorebooka, nawet wyłączonego. Zobacz [Makro dołączania wpisów lorebooka](../prompts/macros.md#lorebook-include-macro).
- `{{// note}}` to komentarz. Znika, zanim zobaczy go AI, i zanim przebiegnie skanowanie rekurencyjne, więc nigdy niczego nie wyzwoli.

Pełną listę znajdziesz w przewodniku [Makra promptów](../prompts/macros.md).

Przy włączonym przełączniku **Rekurencyjny** w sekcji **Ustawienia lorebooka** Marinara ponownie skanuje rozwiniętą treść aktywowanych wpisów, które mają wyłączone **Zapobiegaj rekursji**. Tekst wyprodukowany przez makro może wyzwolić kolejne wpisy.

## Edycja wielu wpisów naraz

1. W zakładce **Entries** kliknij **Select**. Pojawi się informacja o włączeniu trybu edycji zbiorczej.
2. Zaznacz wybrane wpisy albo kliknij **Select all** (Zaznacz wszystko), żeby wybrać wszystkie wpisy pasujące do bieżącego wyszukiwania. Kliknij wpis z wciśniętym <kbd>Shift</kbd>, żeby zaznaczyć zakres.
3. Wprowadź zmianę. Zmiana jednego zaznaczonego wpisu obejmuje wszystkie zaznaczone wpisy. Nazwy, opisy, słowa kluczowe i treść wpisów pozostają odrębne dla każdego z nich.
4. Możesz też użyć panelu **Bulk edit N entries** (Zbiorcza edycja wpisów: N):
   - **Status** (Stan): **Enable** (Włącz), **Disable** (Wyłącz), **Constant on** (Stały włączony) lub **Constant off** (Stały wyłączony).
   - **Folder**: wybierz folder albo **No folder (top level)** (Bez folderu (najwyższy poziom)), a potem kliknij **Move** (Przenieś).
   - **Keys** (Klucze): wybierz **Primary keys** (Klucze główne) lub **Secondary keys** (Klucze dodatkowe), wpisz słowa kluczowe oddzielone przecinkami, a potem kliknij **Add** (Dodaj) lub **Remove** (Usuń).
   - **Order, depth** (Kolejność, głębokość): **Set order** (Ustaw kolejność) i **Set depth** (Ustaw głębokość).
   - **Probability** (Prawdopodobieństwo): nowa wartość albo puste pole oznaczające zawsze.
5. Aby skopiować lub przenieść zaznaczone wpisy do innego lorebooka, kliknij **Copy** (Kopiuj) lub **Move** i wybierz **Destination lorebook** (Docelowy lorebook). **Delete** usuwa je po potwierdzeniu.
6. Kliknij **Done** (Gotowe), żeby zakończyć edycję zbiorczą.

## Dodawanie obrazów referencyjnych do wpisu

Wpis może zawierać do czterech **Reference images** (Obrazy referencyjne), na przykład mapę lub portret. Po aktywacji wpisu Marinara może wysłać je z promptem, jeśli model przyjmuje obrazy i jest na nie miejsce w żądaniu. Pominięcie obrazów nigdy nie powoduje pominięcia tekstu wpisu.

1. Otwórz panel wpisu.
2. W sekcji **Reference images** kliknij **Add image** (Dodaj obraz) i wybierz plik PNG, JPEG lub WebP o rozmiarze do 5 MB.

Jeśli model nie przyjmuje obrazów albo żądanie ma ich już zbyt wiele, Marinara pomija obrazy i pokazuje powiadomienie. Tekst wpisu i podpisy nadal są wysyłane.

## Sprawdzanie problemów w lorebooku

Panel **Check lorebook** (Sprawdź lorebook) u góry zakładki **Entries** pokazuje wpisy, które mogą nie działać tak, jak oczekujesz, na przykład:

- wpis bez słów kluczowych, który nie jest **Constant**, albo z pustą treścią
- słowo kluczowe, które jest bardzo krótkie lub powszechne, więc może zbyt często aktywować wpis
- słowo kluczowe używane też w innym wpisie albo treść powtarzana przez inny wpis
- nieprawidłowe lub bardzo wolne słowo kluczowe **Regex**, które jest dopasowywane jako zwykły tekst
- wpis przekraczający limit tokenów lub wyłączony wpis

Filtruj listę według **Errors** (Błędy), **Warnings** (Ostrzeżenia) lub **Notes** (Uwagi) i kliknij **Go to entry** (Przejdź do wpisu), żeby otworzyć wpis. Gdy nie ma problemów, panel o tym informuje.

## Narzędzie Keyword test

Panel **Test słów kluczowych** sprawdza słowa kluczowe bez czatu. Na komputerze kliknij **Test słów kluczowych** pod **Lorebook** u góry lewej kolumny; panel otworzy się po prawej. Na telefonie lub tablecie trzymanym pionowo otwórz **⋯** u góry lorebooka i wybierz **Test słów kluczowych**; otworzy się jako osobna strona. W klasycznym układzie jest u góry zakładki **Wpisy**.

1. Rozwiń **Keyword test**.
2. Wklej do pola przykładowy akapit albo kilka wiadomości.
3. Żeby przetestować działanie tak jak przy prawdziwej odpowiedzi, wybierz **Wklejony tekst** albo **Bieżący czat** i kliknij **Uruchom skaner**. Pokazuje wpisy, które by się aktywowały, wraz z powodami, oraz te, które pasowały, ale zostały wstrzymane.

Wpisy, które by pasowały, dostają zielone wyróżnienie i kafelek **Would activate** (aktywowałby się). Wpisy typu **Constant** dostają kafelek **Always active** (zawsze aktywny). Linia z licznikiem pokazuje, ile włączonych wpisów by się aktywowało. Przełącznik **Include other lorebooks** (uwzględnianie innych lorebooków) sprawdza też włączone wpisy w twoich pozostałych lorebookach.

Test pomija czas działania, prawdopodobieństwo, filtry postaci i person oraz dopasowanie po znaczeniu, więc w prawdziwym czacie wynik może być inny.

<a id="entry-folders"></a>

## Foldery wpisów

Foldery grupują wpisy wewnątrz jednego lorebooka. To co innego niż foldery biblioteki w panelu **Lorebooks**.

- Kliknij **Nowy folder** (ikona folderu) nad listą wpisów, a potem zmień nazwę folderu na miejscu.
- Przeciągnij wpis na folder albo użyj selektora **Folder** we wpisie (działa też przez dotknięcie).
- Przeciągnij folder na inny, żeby go zagnieździć, albo na górny pasek, żeby wyciągnąć go z zagnieżdżenia.
- Każdy folder ma przełącznik włączenia (podpowiedź "Folder enabled"). Gdy jest wyłączony, żaden wpis w środku się nie aktywuje.
- **Clone folder** (klonowanie folderu) kopiuje folder razem ze wszystkimi wpisami i podfolderami.
- **Delete folder** (usunięcie folderu) usuwa wyłącznie folder. Jego zawartość przechodzi na najwyższy poziom.

Foldery wyświetlają się jako grupy tylko wtedy, gdy lista jest sortowana według **Kolejność promptów** (domyślnie) i bez wyszukiwania. W przeciwnym razie widać płaską listę i notkę **Widok folderów wstrzymany (wyczyść wyszukiwanie i sortuj według kolejności)**.

## Rozwiązywanie problemów

| Objaw | Rozwiązanie |
| --- | --- |
| Wpis nigdy się nie uruchamia. | Daj mu słowa kluczowe albo ustaw typ **Constant**. Sprawdź, czy lorebook jest włączony i aktywny w czacie. |
| Słowo kluczowe działało, a potem przestało. | Marinara skanuje tylko kilka ostatnich wiadomości – tyle, ile wskazuje **Głębokość skanowania**, domyślnie 2. Podnieś **Głębokość skanowania**, dodaj **Przyklejony** albo ustaw typ **Stały**. |
| Wpis uruchamia się w niewłaściwych scenach. | Użyj **Całe słowa**, dodatkowych słów kluczowych typu **Selective** albo filtra postaci. |
| Ważna wiedza wypada. | Ustaw jej niższe **Kolejność** albo podnieś **Budżet tokenów**. Sekcja **Aktywny kontekst** (aktywny kontekst) w **Ustawienia czatu** (ustawienia czatu) pokazuje, co zostało pominięte i dlaczego. Zobacz [Limity tokenów i rekurencja w lorebookach](token-budgets.md). |
| AI ignoruje wpis. | Sprawdź w **Aktywny kontekst**, czy wpis się aktywował. Fakt umieszczony daleko od najnowszej wiadomości ma mniejszy wpływ niż fakt umieszczony blisko niej za pomocą **@ Depth**. |

## Powiązane przewodniki

- [Lorebooki – przegląd](overview.md)
- [Modele decyzyjne](../connections/decision-models.md)
- [Limity tokenów i rekurencja w lorebookach](token-budgets.md)
- [Wyszukiwanie semantyczne w lorebookach](semantic-search.md)
- [Źródła wiedzy: agenci Knowledge Retrieval i Knowledge Router](../agents/knowledge-sources.md)
