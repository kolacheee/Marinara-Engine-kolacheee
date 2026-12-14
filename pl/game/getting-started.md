# Game Mode: pierwsze kroki

Game Mode zmienia aplikację Marinara Engine w jednoosobową grę fabularną prowadzoną przez postać Game Master sterowaną przez AI. Z tego przewodnika dowiesz się, jak rozpocząć grę, rozegrać pierwszą turę i znaleźć kontrolki.

Game Mode to jeden z trzech trybów czatu (Conversation, Roleplay i Game Mode). Game Master (GM), czyli mistrz gry, to AI, które opowiada o świecie, wciela się w każdą spotkaną postać i decyduje, co stanie się dalej, jak Dungeon Master w grze przy stole. Marinara śledzi mapę, twoją drużynę, postacie niezależne (NPC), przedmioty, zadania, czas w świecie gry i pogodę. Długą grę da się podzielić na kilka **sesji**, jak wieczory z grą w ramach jednej kampanii.

Nie trzeba używać każdej mechaniki. Możesz pominąć walkę i kości i grać dla samej historii.

## Zanim zaczniesz

Potrzebna jest jedna rzecz: połączenie AI dla postaci GM. Jeśli nie masz jeszcze żadnego połączenia, zajrzyj do przewodnika [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md).

Cała reszta jest opcjonalna i domyślnie wyłączona. Możesz dodać ją później:

- **Obrazy.** Agent **Illustrator** rysuje portrety postaci NPC, tła miejsc i obrazy scen. Pobierz go z **Biblioteka → Agenci**. Wymaga połączenia do generowania obrazów. Bez niego nadal działa historia, śledzenie stanu i walka, ale obszary wizualne pozostają puste.
- **Efekty sceniczne z modelu Sidecar.** Sidecar, czyli model wbudowany, działa na komputerze, na którym działa Marinara, i bez kosztów wybiera tła i muzykę. Po pobraniu staje się domyślną wartością pola **Połączenie efektów scen**. Do tego czasu wartość domyślna to **Pomiń – używaj tagów w tekście od mistrza gry**. Zobacz [Konfiguracja Sidecar](../connections/local-model.md).
- **Storyboardy.** Pobierz agenta Storyboard, a potem włącz go dla gry. Zobacz [Przewodnik po agencie Storyboard](storyboard.md).
- **Wideo.** Połączenie do generowania wideo jest potrzebne tylko do filmów ze scen albo animowanych storyboardów.
- **Muzyka.** Agent **Music DJ** odtwarza muzykę z usługi Spotify albo z lokalnego folderu z muzyką.

## Rozpoczynanie gry

1. Kliknij **Gra** na ekranie głównym. Możesz też otworzyć czaty (**Biblioteka** u góry po prawej, a potem **Czaty** u góry paska bocznego), wybrać zakładkę **Gra** i kliknąć **Nowy**. Strona **Nowa gra** otworzy się we własnej zakładce. Zobacz [Zarządzanie listą czatów](../chats/managing-chats.md).
2. W sekcji **Kto gra** wybierz **Członkowie drużyny**, sprawdź pole **Twoja persona** (początkowo wybrana jest ostatnio używana persona, tak jak w nowym czacie Conversation lub Roleplay) i wypełnij **Twoje cele**.
3. Na końcu tej samej sekcji sprawdź **Model**, czyli model, który obsługuje postać GM. Wybierz jedno z wcześniej dodanych połączeń. Jeśli lista jest pusta, najpierw dodaj połączenie. Do generowania świata wybierz mocny płatny model (zobacz [Wybór modelu](#choosing-a-model)).
4. Pozostałe ustawienia są w sekcji **Więcej opcji** i mają wartości domyślne, więc możesz je zostawić bez zmian. Kliknij tytuł u góry, żeby nazwać przygodę.
5. Kliknij **Start** na dole (**Utwórz świat** w klasycznym układzie). Podczas budowania świata przycisk pokazuje **Generowanie świata…**. To jedno duże zapytanie do twojego modelu, więc poczekaj, aż się zakończy.
6. Gdy świat jest gotowy, gra uruchamia się sama z wybranym modelem: opis świata pojawia się stopniowo, podczas gdy GM pisze pierwszą wiadomość. Kliknij **Kontynuuj**, żeby grać.

Gra, której świat jest gotowy, ale która jeszcze się nie rozpoczęła (na przykład po ponownym wczytaniu strony albo skonfigurowana na innym urządzeniu), pokazuje zamiast tego **Rozpocznij grę**. Kliknij, żeby zacząć. O **Model mistrza gry** pyta tylko wtedy, gdy gra nie ma jeszcze modelu. Gdy własne widgety HUD są włączone (domyślnie tak jest), pod przyciskiem **Rozpocznij grę** znajduje się przycisk **Przejrzyj początkowe widgety**. Możesz go pominąć albo najpierw zmienić w nim widgety startowe. Zobacz [Game Mode: widgety HUD](hud-widgets.md).

Jeśli zamkniesz stronę przed kliknięciem **Start**, gra pozostanie w czatach z oznaczeniem **Konfiguracja nieukończona**. Otwórz ją, żeby dokończyć konfigurację.

> **Wskazówka:** Jeśli dopiero poznajesz Game Mode, zostaw opcję **Mistrz gry** na wartości **Samodzielny mistrz gry**. Marinara zbuduje dla ciebie złośliwego narratora.

Jeśli coś nie zadziałało, zajrzyj do sekcji [Generowanie świata kończy się błędem formatu JSON albo błędem 422](#world-generation-fails-with-a-json-or-422-error).

### Strona konfiguracji

Strona zaczyna się od jednej krótkiej sekcji: **Kto gra**. Reszta jest zwinięta w sekcji **Więcej opcji** na tej samej stronie. Sekcja ta rozwija się sama, gdy przed rozpoczęciem trzeba poprawić jedno z jej pól.

| Sekcja | Co ustawiasz |
| --- | --- |
| **Kto gra** | **Członkowie drużyny**, **Twoja persona** (postać, w którą się wcielasz), **Twoje cele** przygody i **Model**, który obsługuje mistrza gry. Początkowe drzewko MRPG każdego członka wynika z sekcji **Game Mode** na jego karcie (zobacz [Wybieranie drzewek postaci](mrpg-classes.md#choose-a-characters-trees)). |
| **Więcej opcji: Gra** | Opcjonalne **Połączenie efektów scen**, **Własne parametry** i **Game Mode** (na razie tylko **Powieść wizualna**, wyświetlana jako zwykły tekst, a nie opcja wyboru). **Experiences** pozwala grać z wykorzystaniem pobranego Experience. |
| **Więcej opcji: Świat** | **Gatunek**, **Realia**, **Ton**, **Poziom trudności**, **Walka** (**Turn-Based** albo **Taktyczny**), opcje bossów i towarzyszy, **Kategoria treści**, **Styl historii**, **Przemoc**, **Granice treści** i **Język**. Każda nowa gra korzysta z klas **MRPG** (Marinara RPG) (zobacz [Klasy MRPG](mrpg-classes.md)). Gdy jest zainstalowany zestaw zasad, pojawia się wybór **Zasady** (zobacz [Wybór zasad](#choose-rules)). |
| **Więcej opcji: Mistrz gry** | **Mistrz gry** (**Samodzielny mistrz gry** albo karta postaci), **Wiadomość wstępna mistrza gry** (zobacz [Wiadomość otwierająca GM](#the-gm-intro-message)) i opcjonalne **Preferencje**. |
| **Więcej opcji: pozostałe** | **Lorebooki**, które postać GM traktuje jako kanon (lorebook to zbiór faktów o świecie w tle, zobacz [Lorebooki](../lorebooks/overview.md)). **Funkcje**: **Szybkie zdarzenia**, **Włącz agentów** z kartą każdego pobranego agenta (**Illustrator**, **Music DJ**, **Lorebook Keeper**), **Dźwięk gry**, **Własne widgety HUD**, **Zacznij wyciszony** i **Dostosuj zasoby gry dla tej gry**. **Instrukcje dla mistrza gry**: **Prezentacja gry** i **Prompt mistrza gry**. |

Jeśli nie pobrano żadnych agentów, sekcja **Funkcje** pokazuje **Nie pobrano jeszcze agentów.** zamiast **Włącz agentów**, z przyciskiem **Przeglądaj agentów** otwierającym stronę **Agenci**, skąd można ich pobrać.

Pasek na dole działa tak jak na stronach konfiguracji trybów Conversation i Roleplay:

| Przycisk | Co robi |
| --- | --- |
| **Importuj konfigurację** | Wczytuje zapisany plik konfiguracji. Na wąskim ekranie pokazuje tylko ikonę. |
| **Eksportuj konfigurację** | Zapisuje tę konfigurację do pliku. Na wąskim ekranie pokazuje tylko ikonę. |
| **Zapisz jako domyślne** | Każda nowa gra w tej przeglądarce zaczyna z tymi ustawieniami. Nazwa gry nie jest zapisywana. Po zapisaniu przycisk ma etykietę **Przywróć domyślne**: kliknij go, żeby zapomnieć zapisane ustawienia i zacząć tę stronę od nowa z wbudowanymi ustawieniami. |
| **Start** | Tworzy świat i uruchamia grę. |

Przyciski **Pomysły** obok pól **Realia** i **Twoje cele** podsuwają sugestie zmieniające się przy każdym otwarciu strony. W grze Tactical postać GM pisze krótki opis każdej walki, a Marinara buduje na jego podstawie planszę. Zobacz [Game Mode: walka](combat.md#tactical-battles-and-terrain).

Sekcja **Świat** ma też opcje walki z bossami. **GM directs bosses** (GM steruje bossami) jest domyślnie włączone. Pozwala postaci GM decydować o turach bossów przez twoje połączenie GM, co może chwilę potrwać. Zwykli przeciwnicy decydują sami, chyba że **GM directs bosses** jest włączone, a zestaw zasad gry oddaje stronę przeciwników postaci Game Master (zobacz [Tekst Game Master](../extending/ruleset-sheets.md#game-master-text)). Gdy **GM directs bosses** jest włączone, opcja **Game Master also plays named and brilliant opponents** (Game Master prowadzi też nazwanych i błyskotliwych przeciwników; domyślnie włączona) pozwala postaci GM wcielać się także w postacie z imieniem i bardzo sprytnych wrogów. Dwie kolejne opcje są widoczne zawsze: **Companions fight on their own** (towarzysze walczą samodzielnie; domyślnie włączona – wyłącz ją, żeby samodzielnie kierować całą drużyną) oraz **Let cruel opponents strike the fallen** (okrutni przeciwnicy mogą atakować powalonych; domyślnie wyłączona). Nowa gra oferuje też opcję **Permadeath** (trwała śmierć; domyślnie wyłączona): członek drużyny, który padnie w walce i nie zostanie uratowany przed jej końcem, przepada na zawsze. Zobacz [Game Mode: walka](combat.md).

Gdy agent **Hierarchical Maps** jest pobrany (teraz nazywa się World Maps, zobacz [World Maps](../agents/hierarchical-maps.md)), a **Włącz agentów** jest włączone, sekcja **Funkcje** może też przygotować szkic mapy **Hierarchical world map** (hierarchiczna mapa świata), użyć zapisanego szablonu mapy albo podłączyć udostępniony świat.

### Wartości domyślne, które warto znać

| Ustawienie | Domyślnie | Uwagi |
| --- | --- | --- |
| Genre | Fantasy | Można wybrać kilka, a także dopisać własne. |
| Tone | Heroic | Można wybrać kilka. |
| Difficulty | Normal | **Casual**, **Normal**, **Hard** albo **Brutal**. Wyższe ustawienia utrudniają walki: w grze MRPG dodają liczniejszych i silniejszych przeciwników (zobacz [Walki w grze MRPG](combat.md#battles-in-an-mrpg-game)), a w grze Legacy zwiększają obrażenia zadawane przez wrogów (zobacz [Skalowanie trudności](combat.md#difficulty-scaling)). |
| Kategoria treści (tylko treści seksualne) | SFW | **SFW** albo **NSFW**. Dotyczy tylko treści seksualnych. NSFW je dopuszcza, nie wymusza ich. |
| Styl historii | Standardowy | **Łagodny** oznacza mniej stresujące prowadzenie przez GM. Zobacz [Styl historii, przemoc i granice treści](#story-style-violence-and-content-boundaries). |
| Przemoc | Poważna (SFW) albo Drastyczna (NSFW) | **Łagodna**, **Poważna** albo **Drastyczna**. Ustawiana niezależnie od kategorii treści. |
| Granice treści | Brak | Tematy, które GM pomija w historii. |
| Language | English | W tym języku powstaje cały tekst w grze. |
| Mistrz gry | Standalone GM | **Character GM** (GM z karty postaci) używa jednej z twoich kart postaci jako postaci GM. |
| Scene effects model | Built-in model | Dopiero po jego pobraniu. Do tego czasu wartość domyślna to **Skip - use inline tags from GM**. |
| Włącz agentów | Off | Pojawia się po pobraniu agenta. Włącz, żeby zobaczyć karty agentów. |
| Illustrator | Off | Wymaga agenta Illustrator i połączenia do generowania obrazów. |
| Music DJ | Off | Wymaga usługi Spotify albo lokalnego folderu z muzyką. |
| Custom HUD Widgets | On | Model projektuje widgety stanu dla nowego świata. |
| Quick Time Events | On | Wyłącz do gry z czytnikiem ekranu albo bez limitów czasu. |
| Start Muted | Off | Gra zaczyna się z wyciszonym całym dźwiękiem. |
| Prezentacja gry | Standard | Zobacz niżej. |

### Styl historii, przemoc i granice treści

Sekcja **Świat** ma cztery ustawienia określające, co może pojawić się w historii i jak mocne będzie. Są zebrane pod **Kategoria treści**. Po rozpoczęciu gry możesz zmieniać wszystkie poza kategorią treści. Zobacz [Zmiana podczas gry](#change-them-during-a-game).

| Ustawienie | O czym decyduje |
| --- | --- |
| **Kategoria treści** | **SFW**: historia dla ogółu odbiorców. Romans i czułość ograniczają się do trzymania za rękę, uścisków i pocałunków, a sceny seksu pozostają poza kadrem. **NSFW**: sceny seksu można opisywać dosłownie. Nie decyduje o niczym innym. |
| **Styl historii** | **Standardowy**: błędy i pech mają realne konsekwencje. **Łagodny**: prawdziwe wyzwania, ale niepowodzenia nie przeradzają się w karę lub traumę. |
| **Przemoc** | **Łagodna**, **Poważna** albo **Drastyczna**: sposób przedstawiania przemocy. Początkowo jest **Poważna** przy SFW i **Drastyczna** przy NSFW, zgodnie z dotychczasowym znaczeniem tych kategorii. |
| **Granice treści** | Tematy, których nigdy nie chcesz w historii, po jednym w wierszu, np. `harm to animals`. |

#### Łagodny styl historii

Wybierz **Łagodny**, jeśli chcesz cieszyć się historią i jej postaciami bez karania przez GM za każde potknięcie. W tym stylu:

- Niepowodzenia kosztują czas, reputację, zasoby albo wymagają obrania okrężnej drogi. GM nie odpowiada na nie urazem, upokorzeniem, utratą kogoś bliskiego ani traumą, do której nie zmierza twoja gra.
- GM prosi o test umiejętności tylko wtedy, gdy liczy się umiejętność lub wybór twojej postaci. Nigdy nie wykonuje rzutu przeciwko czemuś poza jej kontrolą, takiemu jak niepełnosprawność, dolegliwość, ciało lub pochodzenie. Zobacz [Testy umiejętności w łagodnej grze](dice-and-skill-checks.md#skill-checks-in-a-gentle-game).
- Świat jest planowany z ciepłem: wątki wyrastają z nadziei i relacji równie często jak z ran, a zwroty akcji zaskakują, zamiast zdradzać twoje zaufanie.

Styl **Łagodny** zastępuje tylko wbudowane instrukcje GM. Jeśli napiszesz własny **GM Prompt**, GM zachowa twój tekst. Walka, obrażenia i ustawienie trudności działają tak samo w obu stylach.

#### Granice treści

Wpisz po jednym temacie w wierszu, najwyżej 40 tematów i łącznie 2 000 znaków. Wszystko ponad którykolwiek limit jest pomijane. GM traktuje każdy temat jako nieprzekraczalną granicę, nadrzędną wobec kategorii, tonu, osobowości postaci i fabuły. Nie porusza tych tematów, nie używa ich jako groźby, zwrotu akcji lub historii postaci ani ich nie sugeruje. Jeśli poruszysz taki temat samodzielnie, GM ograniczy go do minimum i przejdzie dalej. Granice działają w obu stylach historii i obu kategoriach, a własne wytyczne kategorii nie mogą ich usunąć.

> **Uwaga:** Historię pisze model AI, więc Marinara nie może zagwarantować, że wymieniony temat nigdy się nie pojawi. Jeśli się pojawi, wybierz inny swipe albo edytuj odpowiedź.

#### Edycja wytycznych kategorii

Pod przyciskami kategorii rozwiń **Edytuj wytyczne kategorii wiekowej**, żeby zobaczyć tekst, który GM otrzymuje dla wybranej kategorii, przemocy i stylu historii. Edytuj go, żeby ustalić własne zasady treści dla tej gry, albo kliknij **Przywróć domyślne**, żeby wrócić do wbudowanego tekstu. Dopóki pozostaje bez zmian, podąża za wybraną kategorią, przemocą i stylem.

#### Zmiana podczas gry

Otwórz **Ustawienia czatu → Preset promptu**. W grze ta sekcja zawiera też **Styl historii**, **Przemoc**, **Granice treści** i **Wytyczne kategorii wiekowej**. Zmiany obowiązują od następnej tury. Sama kategoria treści jest ustalona na stałe po utworzeniu gry.

Preset promptu może też zawierać styl historii, poziom przemocy i granice, żeby można było używać ich w każdej grze. Zobacz [Ustawienia historii gry](../prompts/presets.md#game-story-settings).

### Wybór zasad

Opcja **Rules** pojawia się tylko przy nowej grze i tylko wtedy, gdy zainstalowano co najmniej jeden zestaw zasad. Domyślna opcja to **Marinara's own rules** (własne zasady aplikacji Marinara): wbudowane testy d20 i arkusz postaci z sześcioma atrybutami. Zestaw zasad, na przykład **5e (SRD 5.1)**, zastępuje je testami i arkuszem postaci danego systemu gier fabularnych, a walki też może rozstrzygać według własnych zasad. Strona konfiguracji pokazuje, co obejmuje każdy zestaw zasad. Po utworzeniu gry wyboru nie da się zmienić. Zobacz [Game Mode: gra z zestawem zasad](rulesets.md).

### Wiadomość otwierająca GM

Pole **Wiadomość wstępna mistrza gry** (w sekcji **Drużyna**) decyduje o tym, jak zaczyna się gra:

- **None** (brak, wartość domyślna): postać GM otwiera grę tak, jak uzna za stosowne.
- **Defined** (określona): wpisz pierwszą wiadomość dokładnie tak, jak ma brzmieć. Gra zaczyna się od tego tekstu, a ponowne wygenerowanie daje ten sam tekst.
- **Guided** (z przewodnikiem): opisz, jak ma wyglądać początek, na przykład gdzie się zaczyna i kto tam jest. Postać GM pisze otwarcie na tej podstawie.

Tekst może mieć do 8 000 znaków. Nie może zawierać podwójnych nawiasów klamrowych, a tekst **Guided** nie może też zawierać nawiasów kwadratowych. Pole informuje, gdy tekstu nie da się użyć. Fabuła świata może ustalić własne wprowadzenie. Pole pokazuje je wtedy jako zablokowane i nie da się go zmienić.

### Prezentacja Storyboard Optimized

W sekcji **Więcej opcji → Instrukcje dla mistrza gry** opcja **Prezentacja gry** może mieć wartość **Standard** albo **Storyboard Optimized** (zoptymalizowana pod storyboard). **Storyboard Optimized** korzysta z promptu Storyboard Game Prompt, który kształtuje tury postaci GM w wizualne momenty gotowe do sfilmowania. Nie pobiera ani nie włącza agenta Storyboard, nie włącza generowania obrazów ani wideo i nie zmienia twoich kont. Po utworzeniu gry skonfiguruj to w **Ustawienia czatu → Agenci → Scenorysy**.

Edytor **GM Prompt** pokazuje podgląd promptu dla wybranej prezentacji. Jeśli zostawisz tekst bez zmian, nadal wybrany jest wbudowany preset. Jeśli go edytujesz, twój tekst zastępuje preset.

Alternatywne jednoujęciowe zestawienie w stylu anime pozostaje dostępne po konfiguracji: wybierz **Anime Episode Director** dla planera Animation Planner i **Anime Game Video** dla promptu Prompt filmu Storyboard.

## Rozgrywanie pierwszej tury

Wpisz, co robi albo mówi twoja postać, i wyślij wiadomość. Postać GM odpowiada, aktualizuje świat i może poprosić o rzut kością albo rozpocząć walkę.

Przycisk z dymkiem obok przycisku dołączania plików, z podpowiedzią **Choose who to address** (wybór adresata), ustala, do kogo trafia twoja wiadomość:

| Tryb | Co robi |
| --- | --- |
| Domyślny | Wiadomość trafia do sceny jako działanie albo kwestia dialogowa. Postać GM i drużyna odpowiadają w ramach historii. |
| **Talk to Party** (rozmowa z drużyną) | Dodaje znacznik `[To the party]` i kieruje wypowiedź do towarzyszy. Widoczny tylko wtedy, gdy drużyna nie jest pusta. |
| **Talk to GM** (rozmowa z GM) | Dodaje znacznik `[To the GM]` i zadaje pytanie postaci GM poza rolą, na przykład "Czy moja postać wie o świątyni?". |

Aktywny tryb ma w menu oznaczenie **On** (włączony). Kliknij tę samą pozycję jeszcze raz, żeby go wyłączyć.

## Narzędzia pod narracją

Pod polem narracji znajdują się **Logi** (wszystko, co dotąd opowiedział GM), **Ekwipunek** (z liczbą noszonych przedmiotów), **Walka** (rozpoczęcie walki z kimś obecnym) i przycisk zwijający pole narracji, żeby można było zobaczyć scenę. Na komputerze lub tablecie trzymanym poziomo tworzą rząd przycisków z etykietami.

Na telefonie lub tablecie trzymanym pionowo zastępuje je jeden przycisk **Działania**. Otwiera panel od dołu ekranu z pozycjami **Logi**, **Ekwipunek**, **Walka**, **Mapa**, **Drużyna**, **Dziennik**, **Rzuć kośćmi** i **Zwiń narrację**, każdą z krótkim opisem działania. **Mapa**, **Drużyna** i **Dziennik** otwierają odpowiednią zakładkę panelu gry, a **Rzuć kośćmi** otwiera ten sam selektor kości co przycisk kości w polu wiadomości (jest dostępny, gdy nadejdzie twoja kolej na pisanie). Na notatce lub książce pokazywanej przez GM nie ma opcji **Ekwipunek** ani **Walka**. Dotknij obszaru poza panelem, dotknij **Zamknij** albo przesuń wstecz, żeby go zamknąć.

Przyciski do poprawiania tekstu (**Edytuj**, **Kopiuj**, **Przetłumacz** i **Utwórz gałąź przed tą decyzją**) są na komputerze w rogu pola narracji. Na telefonie zamiast tego przytrzymaj pole narracji: otworzy się panel z opcjami **Edytuj**, **Kopiuj**, **Gałąź** i **Przetłumacz**, tak jak po przytrzymaniu wiadomości czatu.

## Kontrolki gry

Gra ma kontrolki w dwóch miejscach.

**Panel gry** znajduje się po prawej stronie gry. Ma zakładki **Drużyna**, **Ekwipunek**, **Dziennik**, **Mapa** i **Sesje**. Przycisk z kontrolerem do gier na górnym pasku pokazuje lub ukrywa panel (**Pokaż panel gry**, **Ukryj panel gry**). Gdy okno jest zbyt wąskie, żeby panel zmieścił się obok sceny, otwiera się nad nią. **Drużyna** pokazuje kartę każdego uczestnika, z przyciskiem **Otwórz arkusz ›** prowadzącym do pełnego arkusza. **Sesje** zawierają historię sesji i przyciski bieżącej sesji (zobacz [Game Mode: sesje i zapisy](sessions-and-saves.md)).

**Ustawienia czatu** zawierają rzadziej potrzebne narzędzia, w trzech sekcjach u góry. Na telefonie lub tablecie trzymanym pionowo otwórz Ustawienia czatu, a potem **Wszystkie ustawienia**.

| Sekcja | Co zawiera |
| --- | --- |
| **Sesja** | Numer i stan sesji. **Punkty kontrolne** pozwalają wrócić do wcześniejszego momentu (zobacz [Jak zapisuje się gra](sessions-and-saves.md#how-your-game-saves)). **Zakończ sesję** albo **Nowa sesja** po zakończeniu sesji. Dla tła storyboardu także ponowne odtwarzanie, odtwarzanie/pauzę i wyciszenie. Przy otwartej mapie **Pokaż mapę** lub **Pokaż mapę świata** przełącza widok. |
| **Głośność** | Głośność **Główna**, **Muzyka**, **Efekty dźwiękowe**, **TTS** i **Otoczenie**. |
| **Narzędzia gry** | **Zasoby gry** (media scen i przeglądarka zasobów, zobacz [Zasoby gry](game-assets.md)), **Edytuj dane gry** (zobacz [Ręczna edycja danych gry](sessions-and-saves.md#editing-game-data-by-hand)) i **Ustawienia narracji i odtwarzania**, które otwierają **Ustawienia → Gra**. Dalej **Ponów turę**, **Ponów analizę sceny**, **Ponów Music DJ** (gdy muzykę odtwarza Music DJ) i **Ponów generowanie obrazów zasobów**. |

Gdy gra jest połączona z czatem Conversation, kontrolka **Połączony czat** przełącza między nimi. Zobacz [Połączone czaty](../chats/connected-chats.md#switching-between-connected-chats).

### W klasycznym układzie

Na komputerze kontrolki otwierają się przyciskami blisko prawego górnego rogu czatu. Na telefonie znajdziesz je w ruchomym menu **Chat tools** (narzędzia czatu) z trzema kropkami. Układ na tablecie zależy od tego, jak go trzymasz: poziomo używa układu komputerowego i jego przycisków, a pionowo układu telefonu i menu **Narzędzia czatu**.

| Kontrolka | Co zawiera |
| --- | --- |
| **Game controls** (Kontrolki gry, ikona kontrolera do gier) | **Retry turn**, **Retry scene analysis**, **Retry Music DJ** (gdy Music DJ odtwarza muzykę) i **Ponów generowanie obrazów zasobów**. Przy tle ze storyboardu także ponowne odtwarzanie, odtwarzanie/pauza i wyciszenie. **Edit game data** (edycja danych gry) pozwala ręcznie poprawić zapisane dane (zobacz [Ręczna edycja danych gry](sessions-and-saves.md#editing-game-data-by-hand)). **Checkpoints** (punkty kontrolne) cofa grę do wcześniejszego momentu (zobacz [Jak gra zapisuje postępy](sessions-and-saves.md#how-your-game-saves)). |
| **Session** (sesja, ikona pióra) | Historia sesji, dziennik i kontrolki sesji. Zobacz [Game Mode: sesje i zapisy gry](sessions-and-saves.md). |
| **Volume** (głośność, ikona głośnika) | Głośność **Master**, **Music**, **Sound Effects**, **TTS** i **Ambient**. |
| **Game Assets** (zasoby gry, ikona folderu) | Multimedia sceny i Asset Browser. Zobacz [Zasoby gry](game-assets.md). |
| **Connected chat** (połączony czat) | Widoczna, gdy gra jest połączona z czatem Conversation. Zobacz [Łączenie czatu Conversation z czatem Roleplay lub Game](../chats/connected-chats.md#switching-between-connected-chats). |

Wybierz narzędzie, żeby otworzyć je w ruchomym oknie na komputerze albo w panelu na całą szerokość ekranu na telefonie. Na komputerze przeciągnij przycisk narzędzia, żeby go przenieść. Na telefonie przesuń menu z trzema kropkami albo je odblokuj, żeby zmienić kolejność narzędzi w środku. Zobacz [Okna narzędzi i ich przyciski](../chats/chat-settings.md#control-windows-and-their-buttons).

Kontrolkę możesz też trzymać wewnątrz panelu **Ustawienia czatu**. Otwórz okno kontrolki i wybierz **Przenieś z powrotem do ustawień czatu**. Pojawi się tam jako rozwijana sekcja, a jej przycisk wydzielenia znów zmieni ją w okno. Każda gra zapisuje twój wybór. **Resetuj widok** przywraca początkowy układ.

**Character Profiles** (profile postaci) zostaje poza menu Chat tools zarówno na komputerze, jak i na telefonie. Przeciągnij przycisk z portretem w wybrane miejsce, a potem otwórz go, żeby wybrać członka drużyny i obejrzeć albo edytować jego arkusz postaci. Na telefonach **Map** (mapa) też ma własny ruchomy przycisk. Oba przyciski korzystają z twojego stylu widgetów czatu, zapisują swoje położenie dla tej gry i można je zablokować z poziomu otwartego okna.

## Wybór modelu

Generowanie świata to najtrudniejsza część trybu Game Mode. Wymaga od modelu jednego długiego, ścisłego dokumentu JSON (formatu tekstowego, który musi być bezbłędny, inaczej gra go nie odczyta) bez brakujących pól. Model, który dobrze radzi sobie z czatem, i tak może polec na tym kroku.

- Do generowania świata użyj mocnego, aktualnego modelu z najwyższej półki na płatnym koncie. W 2026 roku gracze zgłaszają dobre wyniki z flagowych modeli największych dostawców, takich jak Anthropic Claude, OpenAI GPT i Google Gemini. Nazwy modeli często się zmieniają, więc traktuj je jako przykłady, a nie stałą listę.
- Najtańsze polecane przez nas modele, oba przetestowane w rozgrywce na dzień 31 października 2026 roku, to DeepSeek V4 Flash i Claude Haiku 5.5.
- Do późniejszych tur czasem wystarcza tańszy model, bo tury wymagają narracji, a nie ścisłego formatu JSON. Jeśli postać GM zapomina o postaciach NPC albo przeczy wcześniejszym szczegółom, wróć do mocniejszego modelu.
- Unikaj darmowych modeli i automatycznego doboru modelu przy generowaniu świata. Zapytanie może trafić do małego modelu, który nie utworzy poprawnego formatu JSON. Małe modele z otwartymi wagami zwykle też zawodzą.

Pełny opis parametrów znajdziesz w przewodniku [Parametry generowania](../prompts/generation-parameters.md).

## Ile kosztuje tura

Game Mode wysyła do AI trzy rodzaje zapytań:

1. **Generowanie świata.** Raz, po kliknięciu **Start**. Jedno duże zapytanie, które zwraca opis świata, mapę startową, postacie NPC, arkusze postaci drużyny i widgety.
2. **Tury rozgrywki.** Każda wiadomość buduje świeży prompt z aktualnym stanem gry. Postać GM opowiada dalszy ciąg i aktualizuje świat. Matematykę rund walki liczy silnik, a nie model, więc wyniki są uczciwe.
3. **Podsumowania sesji.** Po zakończeniu sesji postać GM pisze streszczenie i notatki o ciągłości. Na starcie następnej sesji pisze krótką wiadomość pomostową. Starsze sesje są kompresowane do streszczeń, dzięki czemu długie kampanie mieszczą się w tym, co model może przyjąć.

## Opcjonalne planowanie narzędzi i wyszukiwanie w lorebookach

Podczas gry otwórz **Ustawienia czatu → Wywoływanie funkcji**.

- **Let the GM search lore** (pozwól postaci GM przeszukiwać lorebooki) pozwala postaci GM wyszukiwać fakty z lorebooków według znaczenia. Najpierw włącz wektoryzację lorebooków i zwektoryzuj ich wpisy. Wyszukiwanie uwzględnia włączone lorebooki, foldery i przełączniki wpisów dla danego czatu. Korzysta z twojego połączenia do embeddingów i może dodać zapytanie do modelu. W czatach Game wyszukiwanie w lorebookach wymaga tego przełącznika, nawet gdy **Pozwól modelowi używać narzędzi** jest włączone. Przy wyłączonym przełączniku `search_lorebook` jest niedostępne w selektorze narzędzi.
- **Game tool provider** (dostawca narzędzi gry) ma domyślną wartość **Same as narrator** (takie samo jak narrator), która zachowuje zwykłą pętlę narzędzi (do czterech rund narzędzi na turę). Wybór innego połączenia uruchamia jedno osobne zapytanie planujące przed narracją. Ten model wybiera narzędzia, a narrator otrzymuje ich wyniki jako tekst. Kosztuje to jedno dodatkowe zapytanie na turę na tym połączeniu. Tańszy model może obniżyć koszt, ale może wybrać inne narzędzia. Jeden przebieg planowania nie może po pierwszym wyszukiwaniu uruchomić kolejnego.
- **Finish rolled turns in one request** (kończenie tur z rzutami jednym żądaniem) jest domyślnie włączone i oszczędza jedno zapytanie w turach z rzutem kośćmi. Zobacz [Game Mode: rzuty kośćmi i testy umiejętności](dice-and-skill-checks.md#finishing-a-rolled-turn-in-one-request).

Połączenia subskrypcyjne Claude i Grok nie obsługują natywnych wywołań narzędzi. Kontrolki to wyjaśniają i pozostają wyłączone, dopóki nie wybierzesz obsługiwanego dostawcy w polu **Game tool provider**. Polecenia tekstowe i znaczniki kości nadal działają. Jeśli osobnego połączenia brakuje albo jego zapytanie się nie powiedzie, tura zgłasza błąd zamiast prowadzić narrację bez pracy narzędzi.

Jeśli lokalne modele współdzielą ograniczoną pamięć GPU, otwórz **Ustawienia czatu → Agenci** i włącz **Run Game tasks one at a time** (wykonuj zadania Game pojedynczo). Narracja, agenci i multimedia sceny czekają wtedy na siebie w obrębie tego czatu Game. Opcja jest domyślnie wyłączona i nie rezerwuje GPU względem innych czatów ani aplikacji.

## Włączanie agentów

Agenci to opcjonalni pomocnicy AI, którzy działają obok postaci GM. Wysyłają dodatkowe zapytania, więc podnoszą koszty. Aby ich użyć, otwórz podczas gry **Ustawienia czatu → Agenci** i włącz **Włącz agentów**. W trybie Game Mode przydają się dwaj:

- **Game Session Keeper** pomaga utrzymać ciągłość między sesjami.
- **Music DJ** dobiera muzykę w tle.

**Przeglądaj wyniki agentów** pozwala sprawdzić, co wytworzył agent. Zobacz [Agenci: pomocnicy AI w czatach](../agents/agents-overview.md).

## Rozwiązywanie problemów

### Generowanie świata kończy się błędem formatu JSON albo błędem 422

Najpewniej model nie zdołał utworzyć kompletnego dokumentu JSON. Wypróbuj kolejno te kroki.

1. Sprawdź, z jakiego modelu korzysta postać GM. Jeśli to model darmowy albo dobierany automatycznie, przełącz się na mocny model płatny.
2. Spróbuj jeszcze raz. Część błędów zdarza się jednorazowo.
3. Skróć długie pole realiów albo preferencji. Długie dane wejściowe zostawiają mniej miejsca na JSON.

Jeśli zapytanie prawie się udało, Marinara proponuje okno dialogowe **Repair JSON** (naprawa formatu JSON). Przy konfiguracji świata i kończeniu sesji najpierw proponuje **Spróbuj ponownie**; przycisk **Popraw odpowiedź ręcznie** otwiera surowy wynik modelu w edytorze z numerami linii. Linia stanu mówi, czy JSON jest poprawny, albo pokazuje błąd odczytu. Przy konfiguracji świata przed zastosowaniem zmian wyświetla też pola, których gra nadal potrzebuje (takie jak `storyArc` lub `worldOverview`). Kliknij **Formatuj**, żeby uporządkować JSON, który da się odczytać, a potem **Zastosuj naprawiony JSON**, żeby użyć poprawki bez płacenia za ponowienie. Okno **Repair JSON** pojawia się też przy podsumowaniach sesji i innych uporządkowanych zapytaniach. Więcej sposobów naprawy znajdziesz w przewodniku [Rozwiązywanie problemów w aplikacji Marinara Engine](../TROUBLESHOOTING.md).

### Postać GM opowiada pogodnie mimo wybranego mrocznego tonu

Sprawdź, czy **Styl historii** gry to **Standardowy**: **Łagodny** celowo łagodzi niepowodzenia (zobacz [Łagodny styl historii](#the-gentle-story-style)). Część modeli pozostaje radosna. Dopisz wyraźną instrukcję w polu **Preferencje** konfiguracji, na przykład "utrzymuj ponury ton narracji, nie łagodź porażek". Albo przełącz się na model, którego domyślny głos pasuje do tonu.

### Model odmawia napisania tury

Powiadomienie **The model declined this request** (model odmówił wykonania tego żądania) pojawia się, gdy model odmawia napisania tury. Niektóre modele odmawiają ze względu na konkretne sformułowania w wytycznych kategorii gry, presecie albo karcie postaci. Spróbuj kolejno:

1. Ponów turę. Niektóre odmowy są jednorazowe.
2. Jeśli wytyczne kategorii były edytowane, otwórz **Ustawienia czatu → Preset promptu** i przywróć wbudowany tekst w polu **Wytyczne kategorii wiekowej**.
3. Wypróbuj inny model dla tej gry.

## Gdzie szukać poszczególnych tematów

- [Game Mode: walka](combat.md): starcia, menu akcji, obliczanie obrażeń i wydarzenia na czas.
- [Game Mode: klasy MRPG](mrpg-classes.md): wybieranie klas, statystyki, poziomy i awanse klas, arkusz klas, gry współdzielone oraz przenoszenie gry Legacy.
- [Game Mode: drużyna i postacie NPC](party-and-npcs.md): Character Profiles, arkusze postaci i Adventure Journal.
- [Game Mode: sesje i zapisy gry](sessions-and-saves.md): kończenie i rozpoczynanie sesji, historia i punkty kontrolne.
- [Game Mode: mapa, czas i pogoda](map-time-weather.md): widoki mapy, zegar, pogoda i morale.
- [Game Mode: rzuty kośćmi i testy umiejętności](dice-and-skill-checks.md): menu kości i zasady testów umiejętności.
- [Game Mode: widgety HUD](hud-widgets.md): widgety stanu widoczne na ekranie.
- [Zasoby gry](game-assets.md): biblioteka muzyki, dźwięków, sprite'ów i teł.
- [Przewodnik po agencie Storyboard](storyboard.md): storyboardy w trybach Game Mode i Roleplay.
- [Tryb Roleplay: pierwsze kroki](../roleplay/getting-started.md): funkcja Author's Notes (notatki autora) działa tu tak samo.
