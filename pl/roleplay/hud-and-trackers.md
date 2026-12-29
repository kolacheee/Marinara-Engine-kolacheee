# Pasek HUD i trackery w trybie Roleplay

Pasek HUD (heads-up display) pokazuje na żywo szczegóły opowieści w czacie Roleplay: godzinę, pogodę, obecne postacie, twoje statystyki, przedmioty i zadania. Każdą wartość możesz poprawić ręcznie, zablokować, żeby AI przestała ją zmieniać, i na żądanie ponownie uruchomić tracker.

Wartości pochodzą od agentów śledzących, czyli trackerów. Agent to pomocnik, który działa obok odpowiedzi. Agent śledzący obserwuje opowieść i po każdej wiadomości aktualizuje jedną część paska HUD. Widget pojawia się tylko wtedy, gdy w danym czacie jest włączony jego agent albo [własny agent](../agents/custom-agents.md), który aktualizuje ten sam tracker.

## Włącz pasek HUD

Agenci śledzący są dostępni do pobrania, więc nowa instalacja jeszcze ich nie ma.

Najszybszy sposób to **Dodaj podstawowy pasek HUD**. Opcja znajduje się w pustym panelu trackerów i w **Ustawienia czatu → Agenci**, pod **Włącz agentów**. Włącza **World State** i **Character Tracker** dla czatu: miejsce, czas, pogodę i obecne postacie. Jeśli nie są jeszcze zainstalowani, Marinara pyta przed ich pobraniem. Pasek HUD uzupełni się po następnej odpowiedzi.

Aby samodzielnie wybrać agentów:

1. Pobierz agentów jeden raz: otwórz **Biblioteka → Agenci**, znajdź **World State** (oraz dowolnych potrzebnych agentów **Persona Stats**, **Character Tracker** lub **Quest Tracker**) i zainstaluj. W ustawieniach czatu przycisk **Przeglądaj agentów** w sekcji **Agenci** otwiera to samo miejsce.
2. Otwórz **Ustawienia czatu** (w prawym górnym rogu).
3. Przejdź do **Agenci** i włącz **Włącz agentów**. W widoku **Szybki dostęp** przełącznik **Agenci** robi to samo.
4. Dodaj agentów z list pod przełącznikiem. Do podstawowego paska HUD dodaj najpierw **World State**.
5. Wyślij wiadomość.

Po odpowiedzi pojawia się tracker: w panelu **Panel trackerów** albo w oknie **Trackery** (opis niżej). Tabela widgetów pokazuje, który agent zasila który widget.

Aby później znaleźć przełączniki, wpisz "tracker" w polu **Znajdź ustawienie** u góry ustawień czatu albo naciśnij **Ctrl+K** (**⌘K** na komputerze Mac) w dowolnym miejscu.

Jeśli to nie zadziałało: gdy żaden agent śledzący nie jest włączony, panel trackerów pokazuje "W tym czacie nie ma jeszcze trackerów." Przycisk **Skonfiguruj trackery** otwiera **Ustawienia czatu** w sekcji **Agenci**. Sprawdź, czy **Włącz agentów** jest włączone i czy dodano co najmniej jednego agenta śledzącego.

## Gdzie pojawia się pasek HUD

Przełącznik **Panel trackerów** decyduje, gdzie pojawiają się trackery. Znajduje się w trzech miejscach w **Ustawienia czatu** i wszystkie trzy to ten sam przełącznik:

- przycisk z kostką na pasku tytułu ustawień czatu (zadokowanych lub w ruchomym oknie),
- przełącznik **Panel trackerów** w widoku **Szybki dostęp**, obok **Agenci** i **Tłumacz**,
- wiersz **Panel trackerów** u góry sekcji **Agenci → Sterowanie trackerami**.

Na telefonie lub tablecie trzymanym pionowo wąski pasek sceny pod górnym paskiem pokazuje, gdzie i kiedy rozgrywa się scena oraz kto jest obecny, niezależnie od tego, czy panel trackerów jest włączony. Dotknij go, żeby otworzyć wysuwany panel trackerów. Zasłania on czat jak okno dialogowe: przeciągnij jego uchwyt w górę, żeby wypełnił ekran, a żeby go zamknąć, dotknij obszaru poza nim, naciśnij **Esc** albo dotknij **X**.

Na komputerze (i na iPadzie trzymanym poziomo):

- Gdy panel trackerów jest włączony, jest to panel boczny obok wiadomości. Zobacz [Panel trackerów](#the-tracker-panel).
- Gdy panel trackerów jest wyłączony, trackery znajdują się w ruchomym oknie **Trackery**. Zobacz [Okno Trackers](#the-trackers-window).

W klasycznym układzie na telefonie trackery to zamiast tego ruchome przyciski **Stan świata** i **Gracz i tracker**. Dotknij jednego z nich, żeby otworzyć jego panel, a **X**, żeby go zamknąć. Gdy World State ma już szczegóły, jego przycisk pokazuje mały baner z lokalizacją, dniem, godziną, pogodą i temperaturą. Przeciągnij przyciski w dowolne miejsce. Czat zapamiętuje, gdzie je ustawisz. Ich wygląd zależy od ustawienia **Styl widgetów czatu** w **Ustawienia → Wygląd → Przyciski i okna czatu**.

Wartość, której żaden tracker jeszcze nie uzupełnił, pokazuje **Jeszcze nie ustawiono**. Kliknij ją, żeby wpisać własną.

<a id="the-hud-widgets"></a>

## Widgety paska HUD

| Widget | Wymagany agent | Co pokazuje |
| --- | --- | --- |
| **World State** | World State | Miejsce, datę, godzinę, pogodę, temperaturę i własne pola świata |
| **Persona Stats** | Persona Stats | Paski statusu persony (postaci, w którą się wcielasz) i linię statusu, a po włączeniu także pule RPG, strój i własne pola |
| **Present Characters** | Character Tracker | Kto jest w scenie, wraz z nastrojem, wyglądem i własnymi polami |
| **Inventory** | Persona Stats | Przedmioty, które nosisz, wraz z liczbą sztuk |
| **Inventory Tracker** | Inventory Tracker | Osobne listy walut, założonego wyposażenia i noszonych przedmiotów |
| **Active Quests** | Quest Tracker | Bieżący cel |
| **Custom Tracker** | Custom Tracker | Własne nazwane pola, na przykład liczniki albo walutę |

Widget **Inventory** pochodzi od agenta **Persona Stats**, więc włącz tego agenta, żeby mieć oba. **Inventory Tracker** działa osobno. Sortuje wpisy w trzy grupy – **Currencies** (waluty), **Equipped** (założone) i **Inventory** (ekwipunek) – i nigdy nie pokazuje założonego wyposażenia dwa razy.

Każdy wpis pojawia się jako mała zaokrąglona etykietka. Liczba sztuk, na przykład `×4`, jest widoczna tylko wtedy, gdy przekracza jeden. Aby zmienić liczbę sztuk wpisu, który ma tylko jedną, włącz tryb dodawania albo tryb blokady: oba pokazują pole liczby przy każdym wpisie. Tryb dodawania włącza opcja **Dodaj** w menu **Edytuj trackery** w nagłówku panelu trackerów albo **Edytuj trackery** (ołówek) przy ekwipunku w oknie Trackery. [Tryb blokady](#lock-mode) opisuje sekcja niżej.

[Własny agent](../agents/custom-agents.md#what-a-tracker-agent-may-return) może włączyć widget bez agenta z tabeli. O tym, który to widget, decyduje jego **Result Type** (typ wyniku). **Game State** włącza **World State**. **Persona Stats**, **Character Tracker**, **Inventory Tracker** i **Custom Tracker** włączają widget agenta o tej samej nazwie.

**Present Characters** pokazuje maksymalnie trzy emoji postaci i licznik "+N". **Inventory** i **Custom Tracker** pokazują swoje wpisy pojedynczo.

## Zmień wartość trackera

Każde pole można edytować, więc wartość źle ustawioną przez AI da się poprawić. Zmiana zapisuje się od razu. Kolejna odpowiedź wychodzi od poprawionej wartości, także wtedy, gdy ponownie generujesz poprawioną odpowiedź albo tworzysz jej nowy swipe.

1. Otwórz tracker: na telefonie dotknij jego przycisku, a na komputerze otwórz jego sekcję w panelu trackerów albo w oknie Trackers.
2. Kliknij wartość i wpisz nową. Na telefonie dotknij wartości dwa razy w **Player & Tracker**.
3. Przy długim tekście kliknij **Expand editor** (rozwinięcie edytora, dwie strzałki nad polem), żeby pisać w dużym edytorze. Na telefonie wypełnia on cały ekran. Zamknij go, żeby zapisać tekst.

**Expand editor** pojawia się podczas edycji tekstu, takiego jak **Look**, **Outfit**, **Thinks**, wartość świata, własne pole albo zadanie. Gdy pole ma tylko jeden wiersz, tekst z podziałami wierszy od razu otwiera się w dużym edytorze. Jeśli odpowiedź zmieni pole, gdy edytor jest otwarty, po zamknięciu zostaje tekst wpisany przez ciebie, a jeśli nic nie zostało wpisane, tekst z odpowiedzi. Gdy odpowiedź przeformułuje albo usunie cel zadania, który edytujesz, edytor zamyka się bez zapisywania. Tracker wydzielony do osobnego okna przeglądarki nie ma przycisku **Expand editor**.

- **World State**: pola **Location**, **Date**, **Time**, **Weather**, **Temperature** oraz własne pola świata.
- **Persona Stats**: linia **Status** oraz nazwane paski z wartością bieżącą i maksymalną. Paski da się dodawać i usuwać. Pasek, który ma [zakresy na karcie persony](../characters/colors-and-stats.md#say-what-a-status-bar-means), pokazuje też nazwę bieżącego zakresu. Pasek z własnym minimum pokazuje oba końce, a jego wartość zostaje między nimi. Po włączeniu odpowiednich opcji **Persona fields** (pola persony) w agencie pod paskami pojawią się wiersz **Outfit** (strój), pola niestandardowe oraz pule RPG, takie jak HP i MP. Edytuj i blokuj je tak samo jak paski. Pule pochodzą z karty persony, a nazwy pól niestandardowych z ustawień agenta.
- **Present Characters**: dodawanie i usuwanie postaci. Każdej z nich da się zmienić emoji, imię, pola **Mood**, **Look**, **Outfit**, **Thinks** (prywatne myśli) i własne pola. Do każdej postaci można wgrać awatar. Przycisk **Auto** włącza i wyłącza "Auto-generate avatars".
- **Inventory**: dodawanie i usuwanie przedmiotów oraz zmiana nazw i liczby sztuk.
- **Inventory Tracker**: dodawanie i usuwanie wpisów w grupach **Currencies**, **Equipped** i **Inventory**. Aby przenieść przedmiot do innej grupy, usuń go i dodaj w tamtej grupie.
- **Active Quests**: dodawanie i usuwanie zadań. Każde zadanie ma cele z polami wyboru.
- **Custom Tracker**: dodawanie, usuwanie i zmiana pól z nazwą i wartością.

Aby poprawić wiele wartości naraz, skorzystaj z edytora [State Editor](#the-state-editor).

<a id="lock-mode"></a>

## Tryb blokady

Agenci śledzący nadpisują wartości na pasku HUD po każdej turze. Tryb blokady pozwala chronić wartość. Kolejne automatyczne uruchomienie nie zmienia zablokowanego pola. Korzystaj z trybu blokady, gdy AI wciąż zmienia jakąś wartość na błędną.

1. Otwórz tracker.
2. Kliknij przełącznik kłódki przy górnej krawędzi trackera (podpowiedź **Enter lock mode**). Obok każdej edytowalnej wartości pojawia się mały przycisk kłódki.
3. Kliknij przycisk kłódki przy wartości (podpowiedź **Lock field**). Zablokowane pola są oznaczone.

Aby odblokować, kliknij ten sam przycisk ponownie (podpowiedź **Unlock field**). Aby wyjść z trybu blokady, kliknij ponownie górny przełącznik (podpowiedź **Exit lock mode**). Tryb blokady obejmuje cały pasek HUD, więc włączenie go w jednym trackerze pokazuje przyciski kłódki wszędzie.

Na telefonie lub tablecie trzymanym pionowo tracker nie ma przełącznika blokady. Dotknij paska sceny, żeby otworzyć wysuwany panel trackerów, dotknij **Edytuj trackery** (ołówek), a potem **Zablokuj** na pasku narzędzi (**Ukryj**, **Zablokuj**, **Dodaj**, **Usuń**). Dotknij kłódki wartości, żeby ją zablokować, a gdy skończysz, dotknij **Gotowe**. Panel trackerów na komputerze ma tę samą ścieżkę **Edytuj trackery** → **Zablokuj**.

Blokady dotyczą też [własnych agentów](../agents/custom-agents.md#what-a-tracker-agent-may-return), którzy edytują trackery.

Tracker może już wymieniać kogoś jako postać poboczną. Jeśli potem dodasz do czatu kartę tej postaci, następne uruchomienie trackera powiąże jej wpis z tą kartą i zachowa blokady i ukryte pola wpisu. Karta zachowa własny portret. Krótsza nazwa zostanie powiązana z kartą, jeśli jest w niej wymieniona w polu **Other names**. Tracker nadal pokazuje nazwę używaną w historii.

## Ponownie uruchom tracker

Aby zaktualizować tracker od razu, bez czekania na kolejną wiadomość, kliknij przycisk z okrągłą strzałką w jego wnętrzu. Uruchamia on ponownie tylko ten tracker dla ostatniej tury. Podpowiedź wymienia nazwę trackera, na przykład **Re-run world state tracker only**. Tracker, który aktualizuje tylko własny agent, nie ma tego przycisku.

Aby tracker uruchamiał się tylko na twoje żądanie, otwórz **Ustawienia czatu → Agenci → Sterowanie trackerami** i włącz ten tracker w sekcji **Indywidualny harmonogram trackera**. Ręczny tracker nie uruchamia się po każdej odpowiedzi.

Gdy przynajmniej jeden tracker działa ręcznie, pojawia się przycisk odświeżania: na telefonie w rzędzie HUD, a na komputerze obok tytułu okna Trackers. Kliknij go, żeby uruchomić ręczne trackery dla bieżącej tury.

W **Agent activity** (aktywność agentów) uruchomisz ponownie wszystkie trackery, ponowisz działanie agentów, którym się nie udało, i użyjesz **Clear Trackers** (wyczyszczenie trackerów). Zobacz [Agent activity](getting-started.md#agent-activity).

> **Ostrzeżenie:** **Clear Trackers** kasuje cały śledzony stan świata w czacie i nie da się tego cofnąć.

## Uzupełnij trackery z wcześniejszych wiadomości

Trackery czytają tylko najnowsze wiadomości. Jeśli włączysz tracker w długim czacie albo dodasz pasek lub własne pole, użyj **Backfill Trackers** (uzupełnienie trackerów), żeby tracker przeczytał wiadomości, które go ominęły.

Zanim zaczniesz: włącz trackery w tym czacie. Uzupełnianie wysyła do modelu wiele żądań, więc najpierw sprawdź liczbę podaną w oknie.

1. Otwórz [Agent activity](getting-started.md#agent-activity) i kliknij **Backfill Trackers** pod przyciskiem **Re-run Trackers** (ponowne uruchomienie trackerów).
2. W sekcji **Trackers** odznacz każdy tracker, który nie ma się uruchomić.
3. W sekcji **Messages** (wiadomości) wybierz **Whole chat** (cały czat) albo **Last messages** (ostatnie wiadomości) i podaj liczbę. Cały czat zaczyna się od wiadomości oznaczonej przez **Mark as new start** (oznacz jako nowy początek), jeśli taka jest. Wiadomości ukryte przed AI są pomijane.
4. Ustaw **Messages per step** (wiadomości na krok). Tyle wiadomości trackery czytają naraz, od najstarszych do najnowszych.
5. Sprawdź wiersz na dole, na przykład "12 steps, about 12 requests." (12 kroków, około 12 żądań), i kliknij **Start Backfill** (rozpocznij uzupełnianie).

Okno pokazuje, które wiadomości czytają trackery. Możesz je zamknąć i dalej czytać czat, ale do końca uzupełniania nie wyślesz wiadomości. Żeby znów je zobaczyć, kliknij **Show Backfill Progress** (pokaż postęp) w Agent activity. Na koniec pojawi się komunikat, a trackery pokażą nowe wartości, zapisane przy najnowszej odpowiedzi.

- **Keep values that are already filled in** (zachowaj wartości, które już są wpisane; domyślnie włączone): uzupełnia tylko to, co jest puste albo nadal ma wartość początkową. Wyłącz tę opcję, żeby zastąpić obecne wartości. [Zablokowane pola](#lock-mode) w obu przypadkach zachowują swoją wartość.
- **Messages per step**: od 5 do 100, domyślnie 20. Mniej wiadomości na krok pozwala wychwycić więcej szczegółów i mieści się w modelach z małym oknem kontekstu (ilością tekstu, którą model czyta naraz). Więcej wiadomości na krok oznacza mniej żądań.

Przed końcem nic nie jest zapisywane. Jeśli klikniesz **Stop** (zatrzymaj), zamkniesz aplikację Marinara albo jeden krok nie uda się dwa razy, trackery zostaną takie, jakie były.

Jeśli się nie udało: komunikat o błędzie podaje wiadomości, których trackery nie mogły przeczytać. Zacznij od nowa z mniejszą liczbą **Messages per step** albo użyj dla agentów śledzących modelu z większym oknem kontekstu.

<a id="the-trackers-window"></a>

## Okno Trackers

Na komputerze trackery korzystają z okna **Trackery**, gdy panel trackerów jest wyłączony. Jeśli obok niego na wiadomości zostaje co najmniej 560 pikseli, otwiera się zadokowane w kolumnie po lewej stronie wiadomości, więc niczego nie zasłania (także na iPadzie trzymanym poziomo). Zobacz [Dokowanie okien obok czatu](../chats/chat-settings.md#docking-windows-beside-the-chat). Przy mniejszej ilości miejsca, na przykład gdy na małym ekranie są otwarte pasek boczny i ustawienia czatu, okno jest pływające: po lewej, jeśli mieści się obok wiadomości, a w przeciwnym razie jako mały przycisk **Trackery** w lewym górnym rogu czatu. Kliknij przycisk, żeby otworzyć okno. Gdy ponownie zmienisz je w okno (**Zmień z powrotem w okno** albo przeciągnij jego zakładkę poza panel), odtąd będzie otwierać się jako pływające, dopóki nie zadokujesz go ponownie. Czat z zapisanym układem zachowuje twoje rozmieszczenie.

Okno przesuwasz za pasek tytułu, a jego rozmiar zmieniasz za krawędzie. Na pasku tytułu ma przyciski **⋯** i **Zamknij**. **⋯** otwiera menu z opcjami:

- **Przypnij okno**: utrzymuje okno otwarte po kliknięciu w innym miejscu. Okno jest początkowo przypięte.
- **Zablokuj okno**: blokuje przesuwanie i zmianę rozmiaru okna oraz unieruchamia jego przycisk. Przycisk nadal otwiera okno.
- **Zadokuj po lewej** i **Zadokuj po prawej**: zobacz [Dokowanie okien obok czatu](../chats/chat-settings.md#docking-windows-beside-the-chat).

**Zamknij** zwija okno do ruchomego przycisku **Trackery**.

**Reset view** (przywrócenie widoku) w Chat Settings usuwa zapisane rozmieszczenie. Marinara pokazuje wtedy okno albo przycisk, zależnie od dostępnego miejsca.

Każdy tracker ma własną zwijaną sekcję. Kliknij jej nagłówek, żeby zwinąć ją do małego podglądu, i kliknij ponownie, żeby ją otworzyć. Marinara zapamiętuje, które sekcje są zwinięte. Nagłówek sekcji zawiera nazwę trackera i jego własne przyciski: ponownego uruchomienia, blokady oraz, dla **Obecne postacie** i **Inventory Tracker**, **Edytuj trackery** (ołówek). W osobnym oknie trackera na komputerze lub iPadzie trzymanym poziomo są one wierszami w menu **⋯**, każdy z własną nazwą. **Edytuj trackery** pokazuje przyciski dodawania i usuwania, a w ekwipunku pola **Opis** i **Miejsce** każdego wpisu; kliknij **Gotowe**, żeby je ponownie ukryć.

Aby dać jednemu trackerowi własne okno, kliknij przycisk wydzielania obok jego strzałki albo przeciągnij jego tytuł poza okno Trackery. Nowe okno nie jest początkowo przypięte. Przypnij je, żeby pozostało otwarte. Jego menu **⋯** zawiera przyciski trackera (w tym [tryb blokady](#lock-mode)), **Otwórz w State Editor**, **Przywróć do trackerów**, opcje dokowania, **Przypnij okno** i **Zablokuj okno**. **X** zwija je do małego przycisku z ikoną trackera. **Stan świata** zwija się natomiast do banera z tą samą lokalizacją, datą, godziną, pogodą i temperaturą co na telefonie, więc możesz przeciągnąć go w dowolne miejsce, na przykład na środek górnej krawędzi czatu. Najedź wskaźnikiem na ikonę na banerze, żeby zobaczyć jej wartość. Aby przywrócić tracker, kliknij **⋯**, a potem **Przywróć do trackerów**, albo przeciągnij go na okno Trackery. Własne okno trackera ma taką wysokość jak tracker i rośnie lub maleje razem z nim, dopóki samodzielnie nie zmienisz rozmiaru okna. Im szersze okno trackera lub zadokowana kolumna, tym większy tekst i ikony. Każdy czat zapamiętuje, które trackery wydzielono i gdzie je umieszczono. Gdy wszystkie trackery są wydzielone, okno Trackery o tym informuje.

<a id="the-tracker-panel"></a>

## Panel trackerów

**Panel trackerów** to większy panel boczny z tymi samymi danymi. Pokazuje też portrety i myśli postaci.

1. Otwórz **Ustawienia czatu**.
2. Kliknij przycisk **Panel trackerów** (kostka) na jego pasku tytułu albo włącz przełącznik **Panel trackerów** w widoku **Szybki dostęp**. Kostka pozostaje wyróżniona, dopóki panel jest włączony.
3. Kliknij go ponownie, żeby ukryć panel. Na komputerze trackery pojawią się wtedy w oknie Trackers.

Na komputerze panel dokuje się po lewej lub prawej stronie czatu i mieści się obok wiadomości, maksymalnie do szerokości ustawionej w **Rozmiar na komputerze**. W nagłówku są przyciski **Edytuj trackery** (ołówek), **Opcje wyświetlania** (suwaki) i **Zamknij panel trackerów** (**X**). Zamknięty panel zwija się do zakładki **Panel trackerów** przy tej samej krawędzi; kliknij zakładkę, żeby otworzyć go ponownie. Gdy okno jest za wąskie na jedno i drugie, na przykład przy otwartym pasku bocznym, wiadomości i pole wiadomości nieco się zwężają. W bardzo szerokim oknie (od około 2400 pikseli, na przykład na monitorze ultrapanoramicznym) panel jest kolumną pełnej wysokości tuż obok wiadomości, zamiast przy skrajnej krawędzi ekranu, a wiadomości przesuwają się, robiąc mu miejsce, więc oba elementy są razem pośrodku. Na iPadzie trzymanym poziomo nie ma miejsca obok wiadomości, więc panel otwiera się nad krawędzią czatu, zachowując czytelną szerokość. Pasek sceny pod górnym paskiem otwiera go i zamyka zamiast zakładki przy krawędzi, tak jak na tablecie trzymanym pionowo; **X** też go zamyka. W czacie pokazującym okno Trackery pierwsze dotknięcie paska przełącza ten czat na panel. Na komputerze, gdy panel staje się bardzo wąski, zmienia się w wąską kolumnę kafelków: miejsce, czas i pogodę w scenie, portret każdej postaci z jej nastrojem oraz aktywność agentów. Kliknij kafelek, żeby poszerzyć panel nad czatem i otworzyć go na danym trackerze; kliknij poza panelem albo naciśnij **Esc**, żeby znów go zwęzić. **Edytuj trackery** też poszerza panel, dopóki nie klikniesz **Gotowe**. Podczas edycji przy ruchomej krawędzi panelu pojawia się uchwyt: przeciągnij go, żeby poszerzyć lub zwęzić panel, a po puszczeniu dopasuje się do rozmiaru **Kompaktowy**, **Standardowy** lub **Rozszerzony** (to samo ustawienie **Rozmiar na komputerze** co w opcjach wyświetlania). Gdy uchwyt ma fokus, strzałki w lewo i w prawo przełączają rozmiary. Poza trybem edycji krawędź nie ma uchwytu, więc nie da się przypadkowo zmienić rozmiaru. Na telefonie lub tablecie trzymanym pionowo każdy czat Roleplay z trackerami pokazuje je tak samo, niezależnie od ustawień komputera: jako pasek sceny pod górnym paskiem z miejscem, czasem, pogodą i twarzami obecnych postaci. Dotknij go, żeby otworzyć wysuwany panel trackerów, i dotknij ponownie, żeby go zamknąć. Ustawienie panelu trackerów i wybór panelu lub okna dla czatu zmieniają tylko widok na komputerze. Gdy panel lub inny ekran zasłania czat, ruchome przyciski czatu są ukryte i wracają potem na te same miejsca.

### Opcje wyświetlania

Menu **Opcje wyświetlania** (suwaki w nagłówku panelu) zawiera:

- **Zadokuj**: **po lewej** albo **po prawej** stronie czatu.
- **Rozmiar**: **Kompaktowy**, **Standardowy** albo **Rozszerzony**.
- **Statystyki jako**: **Paski** albo **Wskaźniki**.
- **Otwórz w osobnym oknie** przenosi panel do okna przeglądarki, które możesz umieścić w dowolnym miejscu. W tym oknie ta sama pozycja ma nazwę **Zadokuj ponownie w aplikacji Marinara**.
- **Edytuj surowe dane trackerów** otwiera trackery czatu w edytorze State Editor.
- **Ustawienia panelu trackerów** otwiera ustawienia panelu w sekcji **Ustawienia**.
- **Jak działa panel trackerów** pokazuje krótkie wyjaśnienie.

### Dostosuj pola trackerów

Kliknij **Edytuj trackery** (ołówek) w nagłówku panelu. Nagłówek zmienia się w pasek edycji z czterema narzędziami i wierszem objaśniającym wybrane narzędzie. Gdy skończysz, kliknij **Gotowe**.

- **Dodaj**: w sekcji World pojawia się **Add world field** (dodanie pola świata), a na karcie każdej obecnej postaci – **Add custom field** (dodanie własnego pola). Nazwy pól pozostają widoczne w trybie normalnym.
- **Usuń**: usuń własne pola świata lub postaci. Usunięcie pola usuwa też jego blokady.
- **Zablokuj**: własne pola blokują się tak samo jak wbudowane.
- **Ukryj**: wybierz **Nastrój**, **Wygląd**, **Strój** albo **Myśli** na karcie postaci. Ukryte pole znika z panelu trackerów i z paska HUD, zostaje wyczyszczone i pozostaje zablokowane, więc agenci go nie uzupełniają. Wybierz **Ukryj** ponownie, żeby pokazać je jako puste pole. Żeby tracker przestał wypełniać dane pole dla wszystkich postaci we wszystkich czatach, wyłącz je w sekcji **Pola postaci** w ustawieniach agenta [Character Tracker](../agents/built-in-agents.md#character-tracker).

Agenci aktualizują wartości twoich własnych pól. Agent może też usunąć pole świata albo pole **Custom Tracker**, gdy poda jego nazwę w `removed` w swojej odpowiedzi. Aby zachować pole, [zablokuj je](#lock-mode).

<a id="bring-card-changes-into-a-chat"></a>

### Przenieś zmiany z karty do czatu

Czat ma własne paski i własne pola. Gdy dodasz coś do karty albo zmienisz maksimum lub kolor paska, rozpoczęty już czat zostaje taki, jaki był. **Sync from card** (synchronizuj z kartą) go aktualizuje i niczego nie wysyła do modelu.

1. Otwórz **Opcje wyświetlania** (suwaki) w nagłówku panelu trackerów albo, na telefonie, w arkuszu trackerów.
2. Kliknij **Synchronizuj z karty**. Komunikat wymienia, co dodano lub zaktualizowano.

[State Editor](#the-state-editor) ma ten sam przycisk. Widać go tylko wtedy, gdy w czacie włączony jest agent **Persona Stats** lub **Character Tracker**.

- **Paski persony**: dodaje paski, których czat nie ma, a pozostałym nadaje maksimum i kolor z karty. Wartość powyżej nowego maksimum spada do niego, a wartość poniżej nowego minimum do niego rośnie. Zablokowana wartość lub zablokowane maksimum się nie zmienia.
- **Własne pola persony**: dodaje brakujące pola z karty i z ustawień agenta **Persona Stats**.
- **Postacie w scenie**: dodaje własne pola, które są na ich karcie, a których im brakuje.

Bieżące wartości zostają, podobnie jak paski i pola, które ma tylko czat.

### Utwórz nowy portret

Duża karta postaci może utworzyć nowy portret, gdy Character Tracker ma połączenie obrazów. Na kompaktowej karcie kliknij **Wyróżnij kartę postaci**, żeby otworzyć dużą. Okno Trackers zawsze pokazuje duże karty. Wszystkie przyciski obrazu znajdują się w menu **⋯** w prawym górnym rogu portretu (najedź na portret, żeby je zobaczyć; na ekranach dotykowych jest zawsze widoczne). Wybierz **Utwórz nowy portret na podstawie wyglądu** albo **Utwórz nowy portret na podstawie wyglądu i stroju**, żeby użyć pól **Wygląd** i **Strój**; druga opcja pojawia się tylko, gdy postać ma strój. **Zmień grafikę trackera** pozwala zamiast tego wybrać obraz (zobacz [Samodzielny wybór obrazu](#choose-a-picture-yourself)). W przypadku kart postaci zapisuje to portret tylko dla bieżącej sceny i nie zastępuje awatara samej karty, a **Przywróć portret z karty** w tym samym menu przywraca portret z karty. To menu pozwala też przybliżyć lub oddalić portret i zresetować jego widok; przeciągnij sam obraz, żeby przesunąć kadr. Stary portret zostaje do ukończenia nowego (w tym czasie ⋯ się obraca); jeśli tworzenie zawiedzie, zachowujesz stary. Postacie wyświetlane jako sprite wyrazu twarzy ukrywają te opcje do czasu wyłączenia **Używaj sprite’ów ekspresji w portretach trackera** lub braku pasującego sprite'a.

Włącz **Przepisuj prompty portretów przez AI** w Character Tracker, aby model Illustratora połączył **Wygląd**, **Nastrój** i górną część **Strój** w jeden prompt portretu. Instrukcje można poprawić w polu promptu.

<a id="choose-a-picture-yourself"></a>

### Samodzielny wybór obrazu

Użyj tej opcji, gdy masz już obraz postaci, na przykład w jej wpisie w lorebooku.

1. Kliknij okrągły obraz postaci na kompaktowej karcie albo otwórz menu **⋯** na portrecie dużej karty i wybierz **Zmień grafikę trackera**.
2. Wybierz źródło obrazu:
   - **Lorebook** pokazuje obrazy we wpisach lorebooków używanych przez ten czat. Wpisy nazwane imieniem postaci są pierwsze.
   - **Galeria** pokazuje obrazy czatu oraz galerie i sprite'y jego postaci i persony.
   - **Prześlij z urządzenia** otwiera twoje pliki.
3. Kliknij obraz. Zastąpi obraz postaci w trackerze.

Marinara zapisuje kopię, więc oryginał można później usunąć. W przypadku kart postaci ten obraz dotyczy tylko bieżącej sceny, a **Revert to card portrait** przywraca portret z karty.

Gdy postać jest wyświetlana jako sprite wyrazu twarzy, duża karta nie ma opcji **Zmień grafikę trackera** i nie pokazuje wybranego obrazu. Wyłącz **Używaj sprite’ów ekspresji w portretach trackera**, żeby go tam zobaczyć.

### Ustawienia panelu trackerów

Otwórz **Ustawienia → Roleplay** i znajdź sekcję **Panel trackerów**.

| Ustawienie | Do czego służy |
| --- | --- |
| **Panel trackerów** | Włącza i wyłącza panel, tak jak przycisk z kostką. Domyślnie włączony. Po włączeniu etykieta brzmi "Shown in the Roleplay HUD". |
| **Przypnij panel trackerów do krawędzi** | Umieszcza panel przy krawędzi ekranu i odsuwa od niego pobliskie kontrolki czatu. |
| **Use expression sprites for tracker portraits** (sprite'y wyrazów twarzy jako portrety trackerów) | Używa aktualnego sprite'a wyrazu twarzy postaci zamiast zwykłego awatara, o ile taki istnieje. Zobacz [Sprite'y postaci](../characters/sprites.md). |
| **Panel background** (tło panelu) | Kolor lub gradient panelu. |
| **Desktop size** | Szerokość panelu: **Compact**, **Standard** albo **Expanded**. |
| **Thought display mode** (sposób wyświetlania myśli) | **Docked** otwiera myśli wewnątrz karty postaci. **Floating** otwiera je jako dymek obok portretu. |
| **Always show Docked thoughts** (zawsze widoczne zadokowane myśli) | Przy ustawieniu **Docked** myśl każdej wyróżnionej postaci pozostaje widoczna, zamiast chować się pod przyciskiem. |
| **Stat display mode** (sposób wyświetlania statystyk) | Pokazuje statystyki jako paski albo okrągłe wskaźniki. |
| **Temperature unit** (jednostka temperatury) | **°C** (domyślnie) albo **°F**. Zmienia się tylko sposób wyświetlania, a nie zapisana wartość. |

<a id="the-state-editor"></a>

## State Editor

**State Editor** pokazuje wszystkie wartości trackerów z bieżącej tury w jednym oknie, więc możesz znaleźć wartość i ją poprawić bez otwierania każdego trackera z osobna. Działa także na telefonie.

Możesz go otworzyć z każdego z tych miejsc:

- **Opcje wyświetlania** (suwaki) w nagłówku panelu trackerów, a potem **Edytuj surowe dane trackerów**.
- Przycisk **{ }** na pasku tytułu okna **Trackers** albo wydzielonego trackera.
- Na telefonie **Opcje wyświetlania** w wysuwanym panelu trackerów albo, w klasycznym układzie, przycisk **{ }** w panelach **Stan świata** i **Gracz i tracker**.
- Link **Open in State Editor** pod nagłówkiem **Tracker Data** w **Agent Suite**.

Edytor otwiera się na sekcji trackera, z którego go otwarto. Na przykład World State otwiera go na sekcji **Scene**.

- **Linia tury**: wiersz pod polem wyszukiwania. Podaje wiadomość i swipe, które edytujesz, na przykład "Editing message #12 · swipe 2 of 3". **Latest** (najnowsza) oznacza najnowszą turę. Każdy swipe ma własny stan, więc żeby edytować inny, najpierw przełącz swipe'a.
- **Sekcje**: **Scene**, **Present Characters**, **Persona Stats**, **Inventory Tracker**, **Custom Tracker Fields** i **Active Quests**. Na telefonie są chipami nad edytorem. Kropka oznacza sekcję ze zmianami. **Persona Stats** pokazuje też pola wyłączone w ustawieniach agenta.
- **Sync from card**: przenosi nowe paski i własne pola z kart do tej tury. Zobacz [Przenieś zmiany z karty do czatu](#bring-card-changes-into-a-chat).
- **Wyszukiwanie**: wpisz klucz lub wartość, na przykład `mood`. Kliknij wynik, aby od razu do niego przejść.
- **Fields** (pola): każda sekcja otwiera się jako **Fields**, z polami na tekst, liczby i wartości włącz/wyłącz.
- **No value** (brak wartości): puste pole pokazuje wybór między **Text** (tekst), **Number** (liczba) i **On/off** (włącz/wyłącz).
- **Add item** (dodanie elementu): dodaje wpis, kopiując ten powyżej.
- **Add** (dodaj): dodaje nazwane pole do sekcji, do pustej karty albo do własnych pól postaci.
- **×**: usuwa wpis albo czyści wartość.
- **JSON**: edycja surowych danych. **Format** (formatuj) porządkuje dane. Sekcji z błędnym kodem JSON nie da się zapisać, dopóki go nie naprawisz.
- **Revert** (cofnij): cofa twoje zmiany w jednej sekcji.

Nie możesz tu dodawać nowych kart postaci ani zadań, bo tworzy je opowieść. Możesz natomiast edytować listy w ich wnętrzu, na przykład statystyki postaci.

Aby zapisać:

1. Kliknij **Review changes** (przejrzyj zmiany), żeby zobaczyć każdą zmianę linia po linii.
2. Kliknij **Save changes** (zapisz zmiany). Wszystkie sekcje zapisują się naraz w turze, którą edytujesz.

Dopóki nie zapiszesz, zmiany zostają w oknie. Jeśli zamkniesz okno, Marinara zapyta, zanim je odrzuci.

Jeśli to nie zadziałało: gdy historia posunęła się naprzód podczas edycji, edytor nie nadpisze nowych wartości. Po nowej odpowiedzi lub swipe'ie albo aktualizacji trackera w zmienianej przez ciebie sekcji zapis zostaje odrzucony i pojawia się przycisk **Reload** (wczytaj ponownie). **Reload** pokazuje najnowszy stan i odrzuca twoje szkice.

## Powiązane przewodniki

- [Agenci do pobrania: przegląd pakietów](../agents/built-in-agents.md)
- [Agenci: pomocnicy AI w czatach](../agents/agents-overview.md)
- [Kolory postaci i Statystyki Roleplay](../characters/colors-and-stats.md): zakładka **Stats** (statystyki) ustawia paski i atrybuty, z którymi startuje persona lub postać.
- [Tryb Roleplay: pierwsze kroki](getting-started.md)
- [Game Mode: widgety HUD](../game/hud-widgets.md)
