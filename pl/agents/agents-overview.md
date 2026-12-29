# Agenci: pomocnicy AI w czatach

Agenci to niewielcy pomocnicy AI, którzy działają przed wygenerowaniem głównej odpowiedzi w czacie, w trakcie jej generowania lub po nim. Jeden śledzi godzinę i pogodę, inny dobiera wyraz twarzy postaci, a jeszcze inny rysuje obraz do ważnej chwili. Z tego przewodnika dowiesz się, jak instalować agentów, jak włączyć ich w czacie i jak sprawdzić, czy zadziałali.

## Czym są agenci

Agentów włącza się osobno w każdym czacie, a nie przy postaci. Dwa czaty z tą samą postacią mogą korzystać z różnych agentów.

Świeża instalacja nie zawiera opcjonalnych agentów. Instaluje się ich przez **Biblioteka → Agenci**, czyli sklep z oficjalnymi pakietami instalowanymi jednym kliknięciem. W ustawieniach czatu i klasycznym układzie otwiera go przycisk **Przeglądaj agentów**, a strona nosi tytuł **Agenci**. Kod źródłowy i katalog są publicznie dostępne w repozytorium [Pasta-Devs/Marinara-Agents](https://github.com/Pasta-Devs/Marinara-Agents). Instaluj przez tę stronę, żeby Marinara mogła sprawdzić zgodność, uprawnienia i sumy kontrolne plików. Co robi każdy agent, opisuje przewodnik [Agenci do pobrania: przegląd pakietów](built-in-agents.md). Jak zrobić własnego, wyjaśnia [Tworzenie własnych agentów](custom-agents.md).

## Dodawanie agenta do czatu

Zanim zaczniesz: najpierw zainstaluj agenta. Otwórz **Biblioteka → Agenci**, znajdź agenta na zakładce **Wszystkie** i kliknij **Pobierz**. Zobacz [Instalowanie i aktualizowanie agentów](#install-and-update-agents).

1. Otwórz czat.
2. Otwórz **Ustawienia czatu** i znajdź sekcję **Agents**.
3. Włącz **Włącz agentów**. To główny przełącznik: kiedy jest wyłączony, w tym czacie nie działa żaden agent.
4. Kliknij **Dodaj agenta**, otwórz grupę, do której należy agent (na przykład **Pomoc w pisaniu** albo **Obrazy i dźwięk**, te same sekcje co na stronie Agenci), i wybierz go.

Dodani agenci pojawiają się jako aktywni, każdy z małym przyciskiem usuwania. Agentów można dodawać i usuwać w każdej chwili.

> **Uwaga:** Każdy tryb czatu pokazuje tylko agentów, którzy w nim działają. W trybie Conversation zainstalowane gry pojawiają się na liście wyboru gier, a **Calls** (rozmowy głosowe) dodaje kontrolki do paska narzędzi. W trybie Game Mode wybierz agentów podczas tworzenia gry albo dodaj ich później.

Jeśli agent nie zadziałał, sprawdź, czy **Włącz agentów** jest włączone, czy agent jest aktywny w tym czacie i czy jego tryb pasuje do czatu.

### Więcej opcji w sekcji Agents

Te opcje są w tej samej sekcji **Agents**. Karta ustawień agenta, taka jak **Sterowanie trackerami** albo **Illustrator**, początkowo jest zwinięta do jednego wiersza: nazwy i opisu działania. Kliknij ją, żeby ją otworzyć. Otwarta jest jedna karta naraz, więc otwarcie kolejnej zwija poprzednią, a grupy dodawania agentów pozostają widoczne. Każdy czat pamięta, którą kartę pozostawiono otwartą.

- **Menu agentów** (menu agentów; tylko Roleplay): kliknij nazwę agenta, aby otworzyć jego kartę ustawień i do niej przejść.
- **Sterowanie trackerami** (sterowanie trackerami; tylko Roleplay): zwinięta karta z opisanymi niżej opcjami trackerów.
- **Agent Suite**: otwiera podgląd, w którym można przeczytać i zmienić to, co agenci zapisali dla tego czatu.
- **Przeglądaj wyniki agentów**: sprawia, że zmiany w lorebooku, podsumowaniu i karcie postaci czekają na twoje zatwierdzenie. W trybie Roleplay ta opcja jest w karcie **Sterowanie trackerami**. Zobacz [Zatwierdzanie zapisów agentów i Agent Suite](approvals-and-agent-suite.md).

Opcje w karcie **Sterowanie trackerami**:

- **Attach chat summaries** (dołączanie podsumowań czatu): domyślnie wyłączone. Dołącza zapisane podsumowania czatu do zapytań agentów, także przy ponowieniach. Nie usuwa podsumowań z głównej odpowiedzi ani nie zatrzymuje ich generowania. Agenci z dostępem do pełnego głównego promptu nadal mogą odczytać zawarte w nim podsumowania.
- **Dołączaj lorebooki do trackerów**: agenci trackerów dostają też wpisy lorebooków użyte przy głównej odpowiedzi. Opcja pojawia się, gdy czat ma już agenta trackera.
- **Individual tracker schedule** (harmonogram poszczególnych trackerów): sprawia, że tracker nie uruchamia się po każdej odpowiedzi. Uruchamiasz go wtedy ręcznie z paska HUD (nakładki ze stanem na ekranie w trybie Roleplay).

### Lorebook referencyjny dla jednego agenta

1. W **Ustawienia czatu** otwórz **Agents**, a potem ustawienia agenta.
2. Włącz **Attach lorebook for the specific agent** (dołącz lorebook dla tego agenta). Domyślnie ta opcja jest wyłączona.
3. Wybierz książkę w polu **Reference lorebook** (lorebook referencyjny).

Wybór dotyczy tego agenta w tym czacie. Pasujące wpisy podlegają zwykłym regułom wyzwalania lorebooków i trafiają do tego agenta, także przy ręcznych ponowieniach. To ustawienie nie dodaje książki do głównej odpowiedzi ani do niezwiązanych agentów, ale agenci uruchamiani razem mogą też widzieć te same wpisy. Usunięte lub niedostępne książki nie dostarczają niczego.

<a id="when-agents-run"></a>

## Kiedy działają agenci

Każdy agent działa w jednym punkcie wokół odpowiedzi, nazywanym jego **Pipeline Phase** (faza w potoku przetwarzania). Każdy wbudowany agent ma wartość domyślną. Można ją zmienić w edytorze agenta.

| Faza | Kiedy działa | Przykłady |
| --- | --- | --- |
| **Pre-generation** | Przed odpowiedzią. Może dodać kontekst do promptu. | Wyszukiwanie wiedzy |
| **Parallel** | Równocześnie z odpowiedzią. Nie może jej zmienić. | Reakcje publiczności na żywo |
| **Post-Processing** | Po odpowiedzi. Może ją odczytać, a agenci przepisujący mogą ją zmienić. | Większość trackerów, czyszczenie tekstu, obrazy |

Gdy ponawiasz uruchomienie agenta dla wcześniejszej odpowiedzi, silnik odtwarza wcześniejszy stan zapisanych [zmiennych czatu](../prompts/macros.md#chat-variables), korzystając ze zmian zapisanych przy każdej odpowiedzi. Ręczne zmiany w ustawieniach czatu nie są przypisane do żadnej odpowiedzi, więc agent może je nadal widzieć.

<a id="tell-whether-an-agent-ran"></a>

## Jak sprawdzić, czy agent zadziałał

- Agenci trackerów zapisują dane na pasku HUD i w panelach trackerów. Jeśli godzina, miejsce, nastrój albo statystyki się zmieniły, tracker zadziałał.
- Sekcja **Agent activity** (aktywność agentów) w **Ustawienia czatu** wymienia krótkie notatki od agentów. Jej ikona kręci się, gdy agenci pracują, a gdy któryś zawiedzie, pokazuje kropkę. Zobacz [Agent activity](../roleplay/getting-started.md#agent-activity).
- Agenci **Prose Guardian** i **Continuity Checker** zmieniają tekst odpowiedzi. Oczyszczona albo poprawiona odpowiedź oznacza, że zadziałali.
- Pełny ślad daje przełącznik **Debug mode** (tryb diagnostyczny) w **Ustawienia → Zaawansowane → Rozwiązywanie problemów**. Zapisuje on prompt i odpowiedź każdego agenta w konsoli serwera, a wpisy diagnostyczne agentów pojawiają się też w konsoli przeglądarki. Panel Cached prompt injections widać w zakładce **Injections** (wstawienia do promptu) w sekcji **Agent activity**.

### Jak przeczytać, co myślał agent

Niektóre modele myślą, zanim odpowiedzą. Ich myśli pokazują, dlaczego agent podjął taką decyzję. To pomaga, gdy dopracowujesz jego prompt albo wybierasz dla niego model.

1. Włącz **Tryb debugowania** w **Ustawienia → Zaawansowane → Rozwiązywanie problemów**.
2. Wyślij wiadomość albo uruchom agenta ponownie.
3. Otwórz zakładkę **Injections** w sekcji **Agent activity**.
4. W części **Agent thoughts** (myśli agentów) kliknij agenta. Jeśli wykonał kilka wywołań, każde ma własną etykietę.

Jeśli na liście widać, że agent nie wysłał myśli, jego model nie myślał albo ich nie udostępnił. Większość agentów myśli tylko wtedy, gdy konto, z którego korzystają, ma ustawiony poziom **Reasoning Effort** (poziom rozumowania). Zobacz [Parametry agentów](../prompts/generation-parameters.md#parameters-for-agents).

Marinara pokazuje ostatnie 20 000 znaków myśli z każdego wywołania i nie zapisuje ich razem z czatem. Znikają, gdy zaczyna się następna odpowiedź, gdy użyjesz **Clear all** (wyczyszczenie wszystkich), gdy otworzysz inny czat i gdy odświeżysz stronę. Widać je też w konsoli serwera.

## Sprawdzanie, którego modelu używa każdy agent

W nowym układzie otwórz agenta z **Biblioteka → Agenci**. **Zastąpienie połączenia** w jego edytorze pokazuje własny model agenta. Gdy pole jest puste, agent używa modelu przypisanego do zadania **Agenci** (**Biblioteka → Połączenia → Zadania ›**) albo modelu czatu. Sama lista **Agenci** nie pokazuje modeli.

Panel **Agenci** w klasycznym układzie pokazuje model w wierszu każdego agenta, więc możesz sprawdzić wszystkich agentów bez otwierania ich edytorów. Gdy czat jest otwarty, grupa **W tym czacie** pokazuje jego agentów. Każdy wiersz zawiera:

- Etykieta przed modelem wskazuje, skąd pochodzi wybór modelu. **Zastąpienie** oznacza własne ustawienie **Zastąpienie połączenia** agenta. **Dziedziczone** oznacza model przypisany do zadania **Agenci** w panelu **Połączenia** albo model czatu. **Zastąpienie w czacie** oznacza model wybrany dla tego agenta w ustawieniach tego czatu.
- **Jeśli zawiedzie** podaje model, który ma przejąć pracę, gdy model agenta zawiedzie, albo **brak**. Pokazuje konfigurację, która może różnić się od modelu użytego przy ostatniej odpowiedzi.
- **Maks. liczba tokenów odpowiedzi** to największa liczba tokenów (małych kawałków tekstu), jaką agent może napisać w jednej odpowiedzi. Jeśli model dopuszcza mniej, wiersz pokazuje ten niższy limit obok ustawionej wartości. **Wiadomości w kontekście** określa, ile ostatnich wiadomości czatu agent czyta.
- **Model: nie dotyczy** oznacza agenta, którego model wybiera własny workflow lub pakiet, jak **Gacha Forge**, albo agenta, który nie wywołuje modelu, jak **3D Avatars**.
- Ostrzeżenie **Pominięto** oznacza, że agent nie działa, dopóki nie poprawisz jego modelu.

Gdy model agenta zawiedzie i zastąpi go model z ustawienia **Jeśli zawiedzie**, powiadomienie wymienia agentów, model, który zawiódł, wraz z kodem błędu oraz model, który przejął pracę. **Napraw** otwiera panel **Połączenia**. **Ustawienia agenta** otwiera agenta. Gdy kilku agentów współdzieliło żądanie, **Panel agentów** otwiera zamiast tego ich listę.

## Pilnowanie kosztów

Każdy agent dokłada własne instrukcje, a często też własne wywołanie modelu. Marinara łączy agentów korzystających z tego samego połączenia w jedno wywołanie, o ile to możliwe.

Odczyt nad listą agentów szacuje dodatkowe tokeny i wywołania na turę. Stuknij ikonę pomocy obok niego, aby zobaczyć szczegóły. Gdy obciążenie jest duże, odczyt robi się bursztynowy i dostaje ikonę ostrzeżenia. Rzeczywisty koszt jest wyższy od szacowanego, bo każde wywołanie wysyła też historię czatu, a wiele z nich także szczegóły postaci.

Jeśli widzisz ostrzeżenie, usuń niepotrzebnych agentów albo przenieś część na tańsze lub lokalne połączenie. Zapisane w połączeniu ustawienie **Reasoning effort** (poziom rozumowania) dotyczy też korzystających z niego agentów. Zobacz [Parametry agentów](../prompts/generation-parameters.md#parameters-for-agents).

<a id="install-and-update-agents"></a>

## Instalowanie i aktualizowanie agentów

Otwórz **Biblioteka → Agenci**. Działa na komputerze i na telefonie.

- **Zainstalowane** pokazuje wszystko, co masz, **Wszystkie** pokazuje wszystkich agentów w katalogu, zainstalowanych lub nie, a **Aktualizacje** wymienia zainstalowanych agentów, dla których jest nowsza wersja.
- **Wszystkie sekcje** zawęża listę do jednej sekcji, takiej jak **Aplikacje**, **Gry na czacie**, **Pomoc w pisaniu** albo **Trackery**, a **Wszystkie tryby** do jednego trybu czatu. **Szukaj agentów**, menu sortowania oraz **Lista** / **Galeria** działają na każdej liście.
- **Zestawy startowe** instaluje gotowy zestaw agentów naraz. **Nowy agent** rozpoczyna tworzenie [własnego agenta](custom-agents.md).
- Wybierz agenta, żeby zobaczyć jego opis, rozmiar pliku do pobrania, uprawnienia, zgodność i **Version history** (historia wersji). Kliknij **Get**, aby go zainstalować. Menu **⋯** zawiera opcję **Uninstall** (odinstalowanie).
- Agent przeznaczony dla nowszej wersji aplikacji Marinara pokazuje **Needs app update** (wymaga aktualizacji aplikacji) zamiast **Pobierz**. Zaktualizuj aplikację, a potem go pobierz. **Zainstaluj wszystkie** pomija takiego agenta.
- Menu **⋯** obok tytułu zawiera opcje **Update all** (aktualizacja wszystkich, gdy są dostępne aktualizacje), **Install All** (instalacja wszystkich), **Własne źródła** (gdy serwer na nie pozwala, zobacz [Repozytoria agentów i rozszerzenia zewnętrzne](agent-repositories.md)), **Refresh catalog** (odświeżenie katalogu) i **Odinstaluj wszystkie**.

Formularz nowego czatu i **Ustawienia czatu → Agenci** grupują zainstalowanych agentów w tych samych sekcjach, a dodatkowo w sekcji **Własni agenci** na agentów, których tworzysz. **Apps** to pakiety z własną zakładką Home, takie jak Noodle i Slurp. Używa się ich osobno, zamiast dodawać je do czatu.

Pakiet oznaczony **Rules** (zasady) nie jest agentem. Dodaje zestaw zasad trybu Game Mode, na przykład 5e (SRD 5.1), który wybiera się w **Rules** podczas tworzenia gry. Zobacz [Gra z zestawem zasad](../game/rulesets.md). Pakiet 5e jest wersją podglądową, więc katalog pokazuje go tylko w aplikacji Engine na gałęzi `staging`.

Odinstalowanie pakietu usuwa jego kod i ustawienia, ale zachowuje wiadomości i historię czatów. Usunięcie własnego agenta jest nieodwracalne.

### Czytanie poradników agenta

Otwórz stronę agenta w **Biblioteka → Agenci** i kliknij **Przeczytaj, jak działa ten agent**. Przegląd otworzy się w oknie dokumentacji. To samo okno możesz też otworzyć przyciskiem z książką w nagłówku strony pobranego agenta. Wybierz temat z listy, aby przeczytać więcej. Na telefonie wrócisz do listy strzałką wstecz. Zamknij okno, aby wrócić do strony agenta.

**Zobacz źródło** otwiera oryginalny poradnik. Część agentów ma na razie tylko krótkie podsumowanie lub zewnętrzny odnośnik, dopóki autorzy nie dodadzą poradników tematycznych. Jeśli poradnik się nie wczytuje, spróbuj ponownie po połączeniu z siecią. Otwierane wcześniej poradniki mogą być dostępne przez siedem dni; zapisana kopia może być nieaktualna.

**Historia wersji** pokazuje trzy najnowsze wpisy. Kliknij **Pokaż starsze wersje**, aby rozwinąć listę, lub **Pokaż mniej wersji**, aby ją skrócić. Najnowsze wydanie widać też w **Co nowego**.

### Aktualizowanie agentów

Gdy jest dostępna nowsza zgodna wersja zainstalowanego pakietu, otwiera się okno **Agent updates available** (dostępne aktualizacje agentów). Wymienia ono każdą aktualizację z jej wersją i informacją, czy wymaga restartu.

1. Odznacz pole przy każdej aktualizacji, którą chcesz pominąć. Na początku wszystkie są zaznaczone.
2. Przeczytaj **What's new** (co nowego), jeśli pakiet opublikował informacje o zmianach. **More** (więcej) pokazuje długą informację w całości. Kropka oznacza zmianę, którą zauważysz.
3. Kliknij **Update all** (albo **Update 2 of 3** (aktualizacja 2 z 3), gdy część pól odznaczono). Każdy wiersz pokazuje **Updated** (zaktualizowano) albo **Failed** (niepowodzenie). Wiersz nieudanej aktualizacji pokazuje przyczynę i przycisk **Retry** (ponów).
4. Jeśli aktualizacja wymaga restartu, kliknij **Restart now** (uruchom ponownie teraz) albo uruchom ponownie aplikację Marinara Engine później.

Kliknij **Not now** (nie teraz), żeby zachować swoje wersje. Marinara nie pyta ponownie o pominiętą wersję. Aktualizować można w każdej chwili z zakładki **Aktualizacje** w **Biblioteka → Agenci**. Zainstalowane pakiety działają w obecnej wersji, nawet gdy katalog jest nieosiągalny. **Zobacz na stronie Agenci** otwiera stronę agenta.

Aktualizacje dotyczą wyłącznie zainstalowanych pakietów. Pakiety znajdują się na serwerze Marinara, więc klienty w przeglądarce korzystają z tego, co jest zainstalowane na serwerze.

Przy aktualizacji z wersji aplikacji Engine, która miała te funkcje wbudowane, Marinara jeden raz pobiera odpowiednie pakiety i zachowuje wybór agentów w czatach, ustawienia i historię. Jeśli katalog jest nieosiągalny, próba powtarza się przy następnym starcie.

## Powiązane przewodniki

- [Agenci do pobrania: przegląd pakietów](built-in-agents.md)
- [Awatary 2D i 3D](avatars.md)
- [Tworzenie własnych agentów](custom-agents.md)
- [Repozytoria agentów i rozszerzenia zewnętrzne](agent-repositories.md)
- [Zatwierdzanie zapisów agentów i Agent Suite](approvals-and-agent-suite.md)
- [Pasek HUD i trackery w trybie Roleplay](../roleplay/hud-and-trackers.md)
