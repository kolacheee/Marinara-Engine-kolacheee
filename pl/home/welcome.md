# Pierwsze kroki z aplikacją Marinara Engine

Marinara Engine to aplikacja do czatowania i odgrywania ról z postaciami AI. Działa na twoim własnym komputerze. Ten przewodnik pokazuje ekran główny i kroki prowadzące do pierwszego czatu.

## Rozpoczęcie pierwszego czatu

Zanim zaczniesz: potrzebujesz usługi AI, która będzie pisać odpowiedzi. Większość usług daje ci klucz API (tajny kod, trochę jak hasło), który wklejasz w aplikacji Marinara.

> **Czy to jest darmowe?** Marinara jest darmowa. Usługa AI zwykle nie: większość pobiera opłaty za wykorzystanie. Żeby zacząć za darmo, wybierz **AI Horde** (bez rejestracji, ale odpowiedzi mogą czekać w kolejce) albo darmowy model w **OpenRouter** (darmowe konto, ograniczona liczba żądań dziennie). Zobacz [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md).

1. Zainstaluj aplikację Marinara Engine i otwórz ją w przeglądarce. Wybierz swoją platformę w przewodniku [Instalacja aplikacji Marinara Engine](../INSTALLATION.md).
2. Dodaj połączenie: jeden klucz API do jednej usługi AI. Zobacz [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md).
3. Wybierz modele, których ma używać to połączenie. Ten sam przewodnik pokazuje, jak to zrobić.
4. Utwórz albo zaimportuj postać. Otwórz **Biblioteka → Postacie** (kliknij **Biblioteka** w prawym górnym rogu), a potem kliknij **Nowa postać** albo **Importuj**, żeby wczytać kartę z pliku. Zobacz [Tworzenie i edycja postaci](../characters/creating-and-editing-characters.md).
5. Kliknij **Conversation**, **Roleplay** lub **Game** na ekranie głównym. Możesz też otworzyć swoje czaty: kliknij **Biblioteka** w prawym górnym rogu, wybierz **Czaty** u góry paska bocznego, wybierz zakładkę **Conversation**, **Roleplay** lub **Game** i kliknij **Nowy**.
6. Strona konfiguracji otwiera się w nowej zakładce. Wybierz postać, a potem kliknij **Start**. W trybie Roleplay możesz też wybrać opcję **Kategoria treści**; to opcjonalne.

Co zobaczysz: otworzy się nowy czat i możesz napisać pierwszą wiadomość.

Jeśli nie masz jeszcze połączenia, Marinara najpierw otwiera okno dodawania połączenia.

Marinara nie zawiera AI online. Większość osób łączy się z usługą online. Możesz też pobrać **Sidecar**, wbudowany model, który działa bez klucza API na komputerze z uruchomioną aplikacją Marinara. Nadaje się do drobnych zadań pomocniczych, takich jak trackery, a nie do czatów. Zobacz [Konfiguracja Sidecar](../connections/local-model.md).

Przy pierwszym otwarciu aplikacja Marinara Engine pyta o twój wiek i język. Potem uruchamia się krótkie oprowadzenie z przewodnikiem. Zobacz [Samouczek przy pierwszym uruchomieniu](tutorial.md). Jego ostatnia karta proponuje [wprowadzenie do roleplayu z AI](tutorial.md#play-the-introduction-to-ai-roleplay), które pomaga stworzyć pierwszą postać i pierwszy czat. Możesz je też zacząć później z **Poznaj silnik** na stronie głównej. Któryś krok sprawia kłopot? Zapytaj Professor Mari, wbudowaną asystentkę: [Professor Mari, twoja asystentka w aplikacji](professor-mari.md).

<a id="confirm-your-age-and-accept-the-terms"></a>

### Potwierdzenie wieku i akceptacja warunków

Marinara Engine jest tylko dla dorosłych. Zanim pokaże cokolwiek innego, pyta, czy masz ukończone 18 lat, i wyświetla warunki użytkowania. Instalacja sprzed wprowadzenia tego ekranu pyta po swojej aktualizacji.

1. Pod pytaniem **Are you 18 or older?** (Czy masz ukończone 18 lat?) kliknij **Yes** (tak). Marinara pyta o to raz i w tej instalacji już nigdy więcej.
2. Przeczytaj najważniejsze punkty. Linki otwierają pełne warunki użytkowania (**Terms of use**) i politykę prywatności (**Privacy policy**).
3. Kliknij **Accept** (akceptuję). Jeśli warunki się później zmienią, Marinara może pokazać je jeszcze raz.

Serwer zapamiętuje obie odpowiedzi, więc inne twoje przeglądarki nie pytają ponownie na żadnym urządzeniu. Aplikacja na każdym telefonie pyta raz sama. Na serwerze, z którego korzysta kilka osób, jedna odpowiedź obowiązuje wszystkie.

**No** (nie) zamyka aplikację na komputer i aplikację na system Android. Przeglądarka i iPhone pokazują zamiast tego **Marinara Engine is for adults only** (Marinara Engine jest tylko dla dorosłych), a stronę lub aplikację zamykasz samodzielnie. Jeśli kliknięcie **No** było pomyłką, zamknij kartę przeglądarki albo aplikację i otwórz aplikację Marinara ponownie.

<a id="choose-your-language"></a>

### Wybór języka

Potem nowa instalacja pokazuje języki, każdy pod jego własną nazwą. Jeśli język twojego urządzenia jest na liście, jest już zaznaczony.

1. Wybierz język.
2. Kliknij **Continue** (kontynuuj). Każdy język poza angielskim pobiera się raz, więc ten krok wymaga połączenia z internetem.

Jeśli pobieranie się nie uda, kliknij **Try again** (spróbuj ponownie) albo **Continue in English** (kontynuuj po angielsku). Język możesz później zmienić w **Ustawienia → Ogólne → Język**.

<a id="finding-your-way-around"></a>

## Poruszanie się po aplikacji

Marinara ma dwa stałe miejsca, które pozostają na swoich pozycjach niezależnie od motywu:

- **Górny pasek.** Po lewej są logo Marinara, które przenosi na Stronę główną (podświetla się po najechaniu wskaźnikiem), i zakładka dla każdego otwartego czatu, postaci lub strony. Po prawej przycisk **+** (wyszukiwanie albo <kbd>Ctrl</kbd>+<kbd>K</kbd>, <kbd>⌘</kbd>+<kbd>K</kbd> na Macu) pozwala znaleźć lub otworzyć wszystko: czat, postać, skrypt regex, tło, ustawienie, poradnik albo pytanie do Professor Mari (zobacz [Wyszukiwanie](search.md)). Dalej przycisk z naleśnikami 🥞 (**AIO**, skrót od All-in-one) pokazuje prompt wysyłany przez czat (zobacz [AIO](../prompts/prompt-viewer.md)). Następne są **Dokumentacja** z tymi przewodnikami, **Ustawienia czatu**, gdy czat jest otwarty, oraz **Biblioteka**, która otwiera pasek boczny w widoku Biblioteki. Gdy pasek boczny jest widoczny, przycisk jest podświetlony (także w widoku Czaty) i ukrywa go po ponownym naciśnięciu. Żeby umieścić pasek boczny po lewej stronie, zobacz ustawienie **Strona biblioteki** w przewodniku [Ustawienia wyglądu](../appearance/appearance-settings.md); przycisk **Biblioteka** przenosi się wtedy na lewą stronę górnego paska, obok logo.
- **Pasek boczny** po prawej ma u góry przełącznik **Czaty | Biblioteka**. **Czaty** pokazują twoje czaty na zakładkach **Conversation**, **Roleplay** i **Game** (zobacz [Zarządzanie listą czatów](../chats/managing-chats.md)). **Biblioteka** zawiera **Postacie**, **Persony**, **Księgi wiedzy**, **Presety**, **Konfiguracje czatu**, **Skrypty regex**, **Połączenia**, **Agenci**, **Własne narzędzia** i **Zasoby**, a dalej **Ustawienia** i **Rozszerzenia**. Wybierz pozycję, żeby otworzyć jej stronę pośrodku.

Gdy aplikacja Engine pracuje nad czymś, czego akurat nie oglądasz, na górnym pasku po lewej od **+** pojawia się oznaczenie **Working** (praca w toku) (na telefonie okrągły przycisk z liczbą). Kliknij je, żeby zobaczyć, co działa i z jakim modelem:

- tworzone obrazy i filmy, w tym cały zestaw sprite'ów (jeden wiersz z liczbą zadań w toku i oczekujących na swoją kolej)
- dodatki, takie jak Noodle, piszące z użyciem modelu, na przykład zaplanowane odświeżenie osi czasu
- model wbudowany zajęty pracą poza odpowiedzią, z napisem **Your reply is waiting for it** (twoja odpowiedź czeka na zakończenie tego zadania), gdy odpowiedź czeka na zakończenie tego zadania
- postać pisząca do ciebie z własnej inicjatywy i podsumowywanie minionych dni czatu
- odczytywanie obrazów do wyszukiwania, przygotowywanie plików do wyszukiwania według stron, wektoryzacja lorebooków i aktualizacje pamięci po odpowiedzi
- pobieranie modeli, automatyczne kopie zapasowe, instalowanie dodatków i aktualizacje aplikacji Marinara Engine

Obrazy i filmy mają przycisk **Zatrzymaj**, a odczytywanie obrazów – **Wstrzymaj**. Wiersze dotyczące czatu mają **Otwórz**. Zadania kończące się w ciągu dwóch sekund nigdy się nie pojawiają. Oznaczenie znika, gdy nic nie pracuje.

Na komputerze możesz też pokazać dwie strony obok siebie. Zobacz [Widok podzielony](tabs-and-drafts.md#split-view-two-pages-at-once).

Na telefonie lub tablecie logo w lewym górnym rogu przenosi na Stronę główną, a **Biblioteka** (przycisk stosu) w prawym górnym rogu. Biblioteka wysuwa pasek boczny nad stroną w widoku Biblioteki i zamyka go po ponownym dotknięciu, także z widoku **Czaty** (gdy opcja **Strona biblioteki** jest ustawiona na **Po lewej**, przycisk znajduje się obok logo, a pasek boczny wysuwa się z lewej strony), z tym samym przełącznikiem **Czaty | Biblioteka** u góry; w widoku Biblioteki na dole są **Ustawienia**, **Dokumentacja** i **Wszystkie karty**. Dotknij tytułu na górnym pasku, żeby wyszukać, albo przycisku z liczbą, żeby zobaczyć otwarte zakładki. Zobacz [Zakładki, widok podzielony i niezapisane zmiany](tabs-and-drafts.md) i [Gesty dotykowe](../chats/messages.md#touch-gestures).

## Ekran główny w skrócie

Ekran główny widać wtedy, gdy nie jest otwarty żaden czat. U góry są powitanie, numer wersji i przyciski **Conversation**, **Roleplay** i **Game**, z których każdy rozpoczyna nowy czat w danym trybie. Jeśli żaden model nie jest jeszcze skonfigurowany, **Nowe połączenie** otwiera okno **Nowe połączenie**. **Profesor** otwiera asystentkę Professor Mari w osobnej zakładce, zainstalowana aplikacja (na przykład Story Writer) też dodaje tu przycisk, a **Widgety** pozwalają wybrać karty widoczne poniżej.

**Panel kontynuacji (bardzo szerokie ekrany).** Na ekranie o szerokości około 2560 pikseli lub większej (mierzonej na samej stronie, więc każda strona widoku podzielonego liczy się osobno) widgety zachowują zwykłą szerokość ekranu głównego, każdy ma wysokość dopasowaną do treści, a tuż obok znajduje się panel **Kontynuuj**; obie części są razem wyśrodkowane na stronie. Panel zawiera ostatnie tury twojego ostatniego czatu Conversation lub Roleplay, pole odpowiedzi wysyłanej do tego czatu (kliknij **Wyślij** albo naciśnij <kbd>Ctrl</kbd>+<kbd>Enter</kbd>), **Otwórz czat**, **Otwórz obok** (otwiera czat po drugiej stronie [widoku podzielonego](tabs-and-drafts.md#split-view-two-pages-at-once)) oraz **Też czekają na ciebie**, czyli inne niedawne czaty. **Ukryj panel** go chowa; **Pokaż panel**, obok **Widgety**, przywraca go. Przy mniejszej szerokości ekran główny pozostaje bez zmian.

W klasycznym układzie (po wyłączeniu opcji **Ustawienia → Wygląd → Motyw → Nowy układ (podgląd przebudowy interfejsu)**) ekran główny wygląda jak przeglądarka internetowa: ma zakładki, pasek wyszukiwania i skróty do **Discord**, **Wesprzyj**, **Twórcy**, **Dokumentacja**, **Samouczek**, **FAQ**, **Osiągnięcia** i **Widgety**.

<a id="choose-a-chat-mode"></a>

## Wybór trybu czatu

Tryb wybierasz przy rozpoczynaniu czatu.

- **Conversation**: zwykły czat z AI w stylu komunikatora. Zobacz [Tryb Conversation: pierwsze kroki](../conversation/getting-started.md).
- **Roleplay**: opowieść z jedną lub kilkoma postaciami. Aplikacja śledzi scenę, na przykład miejsce i czas. Zobacz [Tryb Roleplay: pierwsze kroki](../roleplay/getting-started.md).
- **Game**: gra jednoosobowa. AI występuje jako Game Master (mistrz gry), który prowadzi narrację. Dostajesz grupę towarzyszy (drużynę), rzuty kośćmi, mapy i zadania. Zobacz [Game Mode: pierwsze kroki](../game/getting-started.md).

<a id="home-widgets"></a>

## Widgety ekranu głównego

Widgety to małe karty, które możesz pokazywać, ukrywać i przesuwać.

1. Kliknij **Widgety** na ekranie głównym. Otworzy się **Ustawienia → Ogólne → Strona główna**. Widgety są tam w grupach **Wbudowane**, **Agenci** i **Osobiste**.
2. Włącz lub wyłącz przełącznik widgetu, żeby go pokazać albo ukryć. Widget pokazany ponownie trafia na pierwsze wolne miejsce na ekranie głównym.
3. Żeby przesunąć widget, przeciągnij uchwyt w jego prawym górnym rogu na ekranie głównym. Na komputerze uchwyt pojawia się po najechaniu kursorem na widget.

Układ zapisuje się w tej przeglądarce. Osobiste widgety mają też przyciski edycji i usuwania. W klasycznym układzie sekcja **Wygląd przeglądarki** na dole okna Widgety ma jeden przełącznik: **Pokaż pasek adresu** pokazuje albo ukrywa pasek wyszukiwania ekranu głównego na komputerze.

Professor Mari może zrobić dla ciebie osobisty widget, jeśli ją o to poprosisz. Zainstalowani agenci też mogą dodawać widgety.

## Informacje: wbudowane widgety

Każdy widget ma jedną nazwę: tytuł karty na ekranie głównym, który jest też nazwą jego przełącznika w **Ustawienia → Ogólne → Strona główna**. Mały wiersz nad tytułem karty tylko buduje nastrój.

| Widget | Co robi | Widoczny od początku |
| --- | --- | --- |
| **Professor Mari** | **Zapytaj Profesor Mari** otwiera jej czat. | Tak |
| **Ostatnie czaty** | Twoje najnowsze czaty. Kliknij czat, żeby otworzyć go ponownie. Gdy nie ma czatów: **Tutaj pojawią się twoje czaty**. | Tak |
| **Wypróbuj teraz** | Kolejne trzy drobne zadania do wypróbowania, każde dotyczące jednej funkcji. Po wypróbowaniu wszystkich albo wyłączeniu wskazówek pokazuje zamiast nich **Dokumentacja**, **Powtórz samouczek** i **Przeczytaj FAQ**. Zobacz [Do wypróbowania](#things-to-try). | Tak |
| **Co nowego** | Używaną wersję, **Zobacz, co nowego** i **Przeczytaj informacje o wydaniu**. | Tak |
| **Wokół stołu** | Linki do **Discord**, **Wsparcie** i **Twórcy**. | Tak |
| **Biblioteka postaci** | Codziennie nowy wybór twoich postaci. | Nie |
| **Agenci do wypróbowania** | Agenci, których nie masz zainstalowanych. **Przeglądaj agentów** otwiera katalog. | Nie |
| **Postać dnia** | Jedna postać z twojej biblioteki, z przyciskami **Rozpocznij czat** i **Zobacz postać**. | Nie |
| **W tej chwili** | Dzisiejsza data i godzina. | Nie |
| **Osiągnięcia** | Twoje ostatnie i najbliższe osiągnięcia. Wymaga włączonego ustawienia Osiągnięcia. | Nie |

<a id="things-to-try"></a>

## Do wypróbowania

Widget **Wypróbuj teraz** podsuwa kolejne trzy funkcje do wypróbowania. Każde zadanie korzysta z poprzedniego: obraz z galerii staje się naklejką, a naklejka trafia do czatu.

Zaczyna się od ścieżki **Podstawy**, czyli pierwszych rzeczy potrzebnych nowej osobie: dodania modelu AI przez **Nowe połączenie**, znalezienia postaci (przeglądanie online albo import pliku karty), utworzenia persony, rozpoczęcia czatów Conversation i Roleplay, przełączenia na inny wariant odpowiedzi, edycji wiadomości i wyszukiwania. Jeśli przechodzisz z aplikacji SillyTavern lub Character.AI, **Przechodzisz z SillyTavern lub Character.AI? Przenieś swoje dane** widać od początku; to opcjonalne zadanie, więc pomiń je, jeśli cię nie dotyczy. Po utworzeniu własnej postaci zadanie **Znajdź postać** nie jest już proponowane, a po rozpoczęciu czatu znika też propozycja importu z aplikacji SillyTavern; oba zadania pozostają w **Zobacz wszystkie**. Rozpoczęcie gry otwiera ścieżkę **Tryb Game**, a dodawanie widgetów ekranu głównego i zapisywanie układu Ustawień czatu są w **Twoja przestrzeń robocza**.

- Kliknij zadanie, żeby otworzyć odpowiednie miejsce w aplikacji. Zadanie wyszukiwania otwiera wyszukiwanie, zadanie rozpoczęcia czatu otwiera jego konfigurację, a zadanie widgetu wyróżnia obwódką przycisk **Widgety**. Jeśli zadanie nie ma takiego miejsca, jego przewodnik otwiera się na sekcji, która je wyjaśnia; na telefonie lub tablecie zadania przełączania odpowiedzi i edycji otwierają gesty dotykowe.
- Kliknij znak zaznaczenia, żeby oznaczyć zadanie jako ukończone, albo krzyżyk, żeby je pominąć. Pominięte zadanie nie pojawi się ponownie.
- Większość zadań zaznacza się sama, gdy Marinara rozpozna ich wykonanie, na przykład czat w danym trybie, przełączenie wariantu odpowiedzi, edycję albo etykietę naklejki. Pozostałe zaznacz samodzielnie.
- **Zobacz wszystkie** na dole karty pokazuje wszystkie zadania według ścieżek, z przyciskiem **Pokaż mi**. Dopóki ścieżka Podstawy nie jest ukończona, przycisk liczy tylko jej zadania, na przykład **Zobacz wszystkie (3/10 na początek)**. Zadania danej ścieżki pojawiają się po ukończeniu tych, na których się opierają. Ścieżki pod **Tylko w tym układzie** obejmują funkcje nowego układu. Zadanie tylko dla telefonu, takie jak przesuwanie górnego paska, pojawia się tylko na telefonie lub tablecie. Do wypróbowania obejmuje główne funkcje; resztę opisuje dokumentacja.
- Ukończenie ścieżki odblokowuje jej osiągnięcie z kategorii **Odkrywca**. Opcjonalne zadania nie są do tego wymagane.

Widget podlega ustawieniu **Wskazówki o funkcjach** w **Ustawienia > Ogólne > Potwierdzenia i pomoc**. Gdy wskazówki są wyłączone, pokazuje linki do przewodników. Postępy zapisują się w tej przeglądarce.

### Podstawy AI i Zajrzyj głębiej

Okno **Zobacz wszystkie** ma dwie dodatkowe zakładki:

- **Podstawy AI**: krótkie oprowadzenie dla osób, które dopiero poznają AI. Wyjaśnia, czym jest model, jakich rodzajów używa Marinara oraz czym są tokeny i kontekst, postacie, persony i lorebooki. Pomaga też skonfigurować model, jeśli chcesz (możesz pominąć ten krok). Kończy się spotkaniem z Professor Mari. Propozycja pojawia się na ostatniej karcie samouczka powitalnego. Jeśli pominiesz samouczek, małe okno zapyta o to raz później, po skonfigurowaniu pierwszego modelu Main. Zobacz [Podstawy AI](ai-basics.md).
- **Zajrzyj głębiej**: ustawienia, w których wybór nie jest oczywisty, i funkcje, które mało kto odkrywa, na przykład CSS w polu **Notatki twórcy** karty. Grupy, z których korzystasz najczęściej, są na początku listy. Tylko **Rozumiem** na karcie szczegółowego omówienia oznacza je jako ukończone; sam wiersz nie ma pola zaznaczenia.

Każdy temat otwiera przewodnik przy ważnym, podświetlonym fragmencie, a pod nim pokazuje kartę z prostym wyjaśnieniem. Kliknij **Rozumiem**, żeby oznaczyć temat jako ukończony; w oprowadzeniu Podstawy AI otwiera to następny przystanek. Po ukończeniu ścieżki Podstawy ostatni wiersz widgetu proponuje temat z sekcji Zajrzyj głębiej. Ukończenie oprowadzenia Podstawy AI lub grupy tematów z sekcji Zajrzyj głębiej odblokowuje osiągnięcie z kategorii **Odkrywca**, a ukończenie wszystkich tych tematów – jeszcze jedno. Okno z propozycją oprowadzenia również podlega ustawieniu **Wskazówki o funkcjach**.

## Gdzie szukać pomocy

- Zapytaj asystentkę Professor Mari na ekranie głównym.
- Otwórz **Zobacz wszystkie** w widgecie **Wypróbuj teraz**, a potem **Przeczytaj FAQ**, żeby znaleźć szybkie odpowiedzi.
- Kliknij **Docs** na górnym pasku, żeby przeczytać przewodniki w aplikacji.
- Kliknij **Discord** w widgecie **Wokół stołu**, żeby trafić do społeczności, albo **Wesprzyj**, żeby wesprzeć projekt.

Jeśli coś nie działa, zajrzyj do przewodnika [Rozwiązywanie problemów w aplikacji Marinara Engine](../TROUBLESHOOTING.md).

## Powiązane przewodniki

- [Instalacja aplikacji Marinara Engine](../INSTALLATION.md)
- [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md)
- [Tworzenie i edycja postaci](../characters/creating-and-editing-characters.md)
- [Samouczek przy pierwszym uruchomieniu](tutorial.md)
- [Zakładki, widok podzielony i niezapisane zmiany](tabs-and-drafts.md)
- [Professor Mari, twoja asystentka w aplikacji](professor-mari.md)
