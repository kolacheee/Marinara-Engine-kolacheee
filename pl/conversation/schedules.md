# Harmonogramy postaci i wiadomości autonomiczne

Wiadomości autonomiczne to wiadomości, które postać wysyła do ciebie pierwsza, gdy przez jakiś czas milczysz. Harmonogram to tygodniowy plan postaci, dzięki któremu o różnych porach wydaje się ona obudzona, zajęta albo śpiąca. Oba mechanizmy działają tylko w trybie Conversation.

Harmonogramy są opcjonalne. Przy wyłączonych harmonogramach postacie nadal odzywają się same zależnie od swojej gadatliwości (jak często postać zaczyna rozmowę) i twojej obecności.

Ile trwa "chwila":

- **Z harmonogramem:** czas oczekiwania postaci zapisany w jej harmonogramie; 2 godziny, jeśli harmonogram nie podaje inaczej (trzy razy dłużej, gdy postać jest zajęta).
- **Bez harmonogramu:** od około 30 minut dla bardzo rozmownej postaci do 6 godzin dla małomównej (gadatliwość 50 oznacza około 3 godzin oczekiwania). Przy twoim statusie **Bezczynny** czas jest krótszy: od 10 minut do 3 godzin.

Skocz do: [Włącz harmonogramy](#turn-on-schedules), jeśli potrzebujesz tylko harmonogramu.

## Włącz wiadomości autonomiczne

Zanim zaczniesz: otwórz czat Conversation. Nowe czaty zaczynają z tą opcją włączoną (zobacz [Tryb Conversation: pierwsze kroki](getting-started.md)).

1. Otwórz **Ustawienia czatu** w czacie.
2. Znajdź sekcję **Autonomiczne wiadomości** (wiadomości autonomiczne).
3. Włącz **Autonomiczne wiadomości**.

Jeśli to nie zadziałało: postacie milczą, gdy twoja obecność to **Do Not Disturb** (zobacz [Twój status obecności](getting-started.md#your-presence-status)).

### Ustaw limit odezwań

W **Ustawienia czatu → Autonomiczne wiadomości** pole **Chat Check-In Cap** ogranicza, ile odezwań na dobę mogą wysłać postacie w tym czacie.

- **Default chat ceiling (talkativeness-based)** bierze limit z gadatliwości każdej postaci (tabela niżej).
- **Numeric value** pokazuje pole liczby. Wpisz dowolną liczbę całkowitą równą 1 lub większą. Wysokie liczby mogą oznaczać wiele żądań do modelu i powiadomień.

Postać może też mieć własny **Daily safety limit** (ustawiany w jej harmonogramie). Limit dla postaci działa tak:

- Limit czatu ustawiony na **Numeric value** i ustawiony **Daily safety limit**: wygrywa niższa liczba.
- Ustawiony tylko jeden z nich: obowiązuje ta liczba, nawet jeśli jest wyższa niż liczba wynikająca z gadatliwości podana niżej.
- Żaden nie jest ustawiony: liczba wynika z gadatliwości postaci.

| Gadatliwość postaci | Odezwań na dobę |
| --- | --- |
| 80 lub więcej | 8 |
| od 60 do 79 | 6 |
| od 40 do 59 | 5 |
| od 20 do 39 | 3 |
| poniżej 20 | 2 |

<a id="turn-on-schedules"></a>

## Włącz harmonogramy

Zanim zaczniesz: włącz **Autonomiczne wiadomości**.

1. W **Ustawienia czatu → Autonomiczne wiadomości** włącz **Harmonogramy**. Istniejące harmonogramy pojawiają się od razu.
2. Wybierz swoją strefę czasową w polu pod spodem.
3. Kliknij **Generate** (generuj), aby utworzyć harmonogramy dla postaci, które ich nie mają. Gdy harmonogramy już istnieją, przycisk nazywa się **Regenerate**.
4. Poczekaj na koniec. Pojawi się wtedy lista **Edit schedules** z jednym wierszem na postać. Wiersz podaje, ile dni jest wypełnionych (na przykład **3 days scheduled**), albo **Create schedule**. Lista pokazuje się dopiero wtedy, gdy harmonogramy istnieją.
5. Kliknij wiersz postaci, aby otworzyć jej edytor harmonogramu (następna sekcja).

Harmonogram należy do postaci i jest używany w każdym czacie Conversation. Wyłączenie **Schedules** w jednym czacie zostawia je wyłączone tylko tam i zachowuje harmonogram.

Każde żądanie harmonogramu używa modelu zadania **Harmonogramy** w **Połączenia → Zadania**. Gdy zadanie nie ma modelu, używa modelu czatu lub modelu głównego, jeśli żaden czat nie jest otwarty. Model zadania **Jeśli zawiedzie** odpowiada jeden raz, gdy pierwszy model zwróci błąd. **Menedżer harmonogramów postaci** i edytor harmonogramu mają listę **Model generowania**, która zastępuje ustawienie zadania tylko w tym oknie; wybór nie jest zapisywany. Odnowienia i pozostałe miejsca generujące harmonogramy korzystają z zadania.

Automatyczne tygodniowe odnawianie jest wyłączone, chyba że włączysz **Renew weekly** dla tej postaci w oknie **Character Schedule Manager** (menedżer harmonogramów postaci). Otworzysz je przyciskiem kalendarza na dole listy czatów, obok pola statusu.

Aplikacja próbuje odnowić harmonogram raz dla każdego czatu przy każdym wczytaniu strony aplikacji. Jeśli się to nie uda, nie próbuje ponownie, dopóki nie wczytasz strony od nowa. Kliknij **Generate**, aby spróbować jeszcze raz.

Pole **Preferencje generowania harmonogramów** pod strefą czasową w **Ustawienia czatu → Autonomiczne wiadomości** zawiera wskazówki w wolnym tekście o tym, jak pisać harmonogramy. Obowiązuje we wszystkich czatach Conversation przy następnym generowaniu harmonogramów. Przykład:

```text
Make everyone go to sleep before midnight. I work 9-5 on weekdays.
```

## Edytor harmonogramów

Tytuł edytora składa się ze słowa **Edit**, imienia postaci i słowa **Schedule**.

Na górze pole **Routine profile** (profil rutyny) pokazuje zwięzłe podsumowanie tygodnia. Kliknij **Generate summary**, aby je utworzyć, albo **Refresh summary**, aby je odświeżyć. Po zmianie harmonogramu pojawia się napis **Summary may be stale**. Lista **Generation model** wybiera model, który pisze harmonogramy. Początkowo wybrane jest **Schedules job (→ model)**, czyli model zadania **Harmonogramy** w **Połączenia → Zadania**; wybierz tam inny model, żeby używać go tylko w tym edytorze.

### Tuning

Otwórz **Tuning** (dostrajanie), aby zobaczyć główne ustawienia.

- **Chat talkativeness**: suwak z pozycjami **Rare**, **Quiet**, **Balanced**, **Social** i **Very frequent**. Domyślna jest **Balanced**. Ustawia, jak często postać zaczyna wiadomości i włącza się do rozmowy grupowej, oraz jej domyślny dzienny limit.
- **Wait before checking in**: minuty ciszy, po których postać może się odezwać. Domyślnie 120. Możesz ustawić od 15 do 360.
- **Check-in moments**: plakietki **Morning**, **Goodnight**, **Meal breaks**, **After busy** i **Long absence**. Wszystkie są włączone. Kliknij jedną, aby ją wyłączyć.

Otwórz **Advanced timing** wewnątrz sekcji **Tuning**, aby zobaczyć trzy kolejne ustawienia.

- **Daily safety limit**: największa liczba odezwań na dobę dla tej postaci. Zostaw **Default** albo wpisz liczbę całkowitą równą 1 lub większą. Jeśli czat ma też limit liczbowy, wygrywa niższa liczba. W przeciwnym razie ta liczba zastępuje liczbę wynikającą z gadatliwości.
- **Delay while you're away**: dodatkowe minuty, zanim postać odpowie, gdy jej status to **Away**. Zostaw puste, aby losowo czekać od 1 do 3 minut. Możesz ustawić od 0 do 120.
- **Delay while you're busy**: to samo, gdy jej status to **Busy**. Zostaw puste, aby losowo czekać od 2 do 5 minut. Możesz ustawić od 0 do 120.

Odpowiedź na wzmiankę `@mention` również czeka przez te opóźnienia, więc przy 0 postać odpowiada od razu. Gdy pole jest puste, odpowiedź na `@mention` przychodzi szybciej: oczekiwanie trwa od 5 do 15 sekund przy statusie **Away** i od 30 do 90 sekund przy statusie **Busy**.

### Wspólny czas: łączenie harmonogramów postaci

Połącz postacie, które spędzają razem dzień, na przykład współlokatorów, członków drużyny lub parę. **Schedule AI** zaplanuje tydzień tej postaci z uwzględnieniem harmonogramu pozostałych. Samo połączenie nie zmienia harmonogramu drugiej postaci.

1. Otwórz **Shared time** (wspólny czas) w edytorze harmonogramu.
2. Kliknij **Link characters** (połącz postacie) i wybierz jedną lub więcej postaci. Każda dostaje osobny wiersz. Postacie otwartego czatu są na początku, w sekcji **W tym czacie**.
3. Wybierz **Link type** (rodzaj powiązania) dla każdego wiersza (tabela poniżej).
4. Opcjonalnie: opisz wspólne zajęcia w **What they share** (co robią wspólnie), na przykład `roommates; breakfast together at 7`.
5. Kliknij **Zapisz harmonogram**. Powiązania zapisują się z harmonogramem.

| Rodzaj powiązania | Wynik |
| --- | --- |
| **Together** (razem) | Obie postacie planują z uwzględnieniem siebie nawzajem. |
| **Follows** (dopasowuje się) | Ta postać dopasowuje się do harmonogramu drugiej postaci. |
| **Leads** (wyznacza plan) | Druga postać dopasowuje się do harmonogramu tej postaci. |

Każda para postaci ma jedno połączenie. Widać je w edytorze każdej postaci z jej perspektywy (**Follows** po jednej stronie to **Leads** po drugiej). Z obu stron można je zmienić lub usunąć. Jeśli połączenia **Follows** tworzą pętlę trzech lub więcej postaci (A dopasowuje się do B, B do C, a C do A), każda połączona bezpośrednio para uwzględnia siebie nawzajem, tak jak przy **Together**.

Gdy generujesz harmonogramy dla kilku postaci naraz przyciskiem **Generuj** w **Ustawienia czatu** lub w **Menedżer harmonogramów postaci**, powiązane postacie są planowane jako grupa:

1. **Schedule AI** najpierw ustala, co każda połączona grupa robi razem, na przykład trening drużyny lub kolację, o jednej godzinie dla wszystkich. W tym czasie **Character Schedule Manager** pokazuje w wierszach **Planning shared time** (planowanie wspólnego czasu).
2. Następnie układa tydzień każdej postaci wokół tych planów. Najpierw układa harmonogramy postaci, do których dopasowują się inne. Potem układa harmonogramy tych, które się dopasowują, na podstawie nowych planów.

Wspólne plany zapisane w harmonogramie są wymienione w jego edytorze w sekcji **Shared time**, po **Planned with the group** (zaplanowane z grupą). Nie można ich edytować. Aby je zmienić, wygeneruj harmonogramy grupy ponownie.

Karta **Harmonogram tygodniowy** w **Edytor postaci** (sekcja **Conversation**) wymienia powiązane postacie pod podsumowaniem, po **Shared time with** (wspólny czas z). Wymieniają je też wiersze pod **Edytuj harmonogramy** w **Ustawienia czatu** i w **Menedżer harmonogramów postaci**.

#### Nieaktualne harmonogramy

Harmonogram zapamiętuje powiązane harmonogramy, do których się dopasował. Gdy któryś później się zmieni, pojawia się oznaczenie **Out of date** (nieaktualny) z imieniem postaci, której harmonogram się zmienił:

- plakietka w wierszu w **Menedżer harmonogramów postaci**, gdzie **Select out of date** (wybierz nieaktualne) pozwala też wybrać je do wspólnego ponownego wygenerowania,
- wiersz przy tej postaci w sekcji **Shared time** edytora,
- wiersz na karcie **Harmonogram tygodniowy** w **Edytor postaci**.

Dodanie połączenia po ułożeniu harmonogramu lub połączenie z postacią bez harmonogramu nie oznacza niczego jako nieaktualnego.

#### Ponowne układanie powiązanych harmonogramów

Gdy zapisujesz zmieniony harmonogram, do którego dopasowują się inne postacie, edytor przed zamknięciem oferuje **Redraft N linked schedules** (ułóż ponownie N powiązanych harmonogramów). Układa tygodnie tych postaci wokół zapisanego harmonogramu i od razu je zapisuje, tak jak **Generuj**, z postępem dla każdej postaci. Kliknij **Gotowe**, żeby to pominąć. Powiązanej postaci, której harmonogram jest nieaktualny z powodu tego harmonogramu, można też ułożyć tydzień osobno przyciskiem **Redraft** (ułóż ponownie) w jej wierszu w sekcji **Shared time**.

> **Uwaga:** Każde połączenie **Together** lub **Follows** dodaje harmonogram drugiej postaci do żądania Schedule AI, więc więcej połączeń oznacza więcej tokenów. **Leads** niczego nie dodaje do żądania tej postaci, chyba że połączenia tworzą pętlę. Pętla liczy się jako **Together**. Dla połączonej postaci bez harmonogramu Schedule AI korzysta z **What they share** oraz podsumowania jej karty lub początku opisu. Generowanie harmonogramów kilku połączonych postaci naraz dodaje po jednym żądaniu Schedule AI na grupę, aby ustalić wspólne plany.

### Schedule AI: przepisanie tygodnia

Otwórz **Schedule AI**, aby model przepisał harmonogram. Wybierz jedną opcję **Week action**:

| Działanie | Wynik |
| --- | --- |
| **Rewrite** | Nowy szkic całego tygodnia. |
| **Adjust** | Zachowuje większość harmonogramu i stosuje twoje wskazówki. |
| **Vary** | Wyraźnie inny tydzień, który nadal jest wiarygodny. |
| **Repair** | Naprawia luki i oczywiste problemy małymi zmianami. |

1. Wybierz **Week action**.
2. W sekcji **Weekly generation** wybierz **Entire week in one request** albo **One request per day**. Opcja jednego żądania na dzień wysyła siedem mniejszych żądań i może zużyć więcej tokenów (małych kawałków tekstu, które liczą modele).
3. Wpisz opcjonalne wskazówki w polu **Week guidance**, na przykład `make weekdays more nocturnal, keep weekends social`.
4. Kliknij przycisk z nazwą twojego działania, na przykład **Rewrite week**.
5. Kliknij **Save schedule** (zapisz harmonogram), aby zachować wynik. Do tego czasu jest to tylko szkic (**Unsaved draft**).

Jeśli to nie zadziałało: twój szkic zostaje zachowany. Jeśli wywołanie nadal się nie udaje po użyciu modelu **If it fails**, kliknij przycisk jeszcze raz. Odpowiedź, którą model napisał w złym formacie, nie trafia do modelu **If it fails**. Kliknij **Stop** albo zamknij edytor, aby przerwać trwające żądanie. Jeśli edytor pokazuje **Edit generated schedule JSON**, model zwrócił tekst, którego nie dało się odczytać. Popraw tam tekst i kliknij **Apply to draft**.

### Codzienne aktywności

Każdy dzień od poniedziałku do niedzieli ma własny wiersz. Pusty dzień pokazuje **Brak aktywności zaplanowanych na ten dzień.**. Każda aktywność ma status, zakres czasu, taki jak `09:00-11:30`, i krótką aktywność, taką jak `at work`.

1. Wybierz dzień (na telefonie dotknij jego kafelka nad widokiem dnia), a potem kliknij **Dodaj aktywność** nad aktywnościami tego dnia. Strona harmonogramów otwiera się na dzisiejszym dniu, więc jego aktywności można edytować bez wybierania dnia. Nowa aktywność jest dodawana na końcu listy dnia i wyróżniana. Zaczyna jako `09:00-10:00`, **Online**, `free`. Na telefonie **Dodaj aktywność** znajduje się też obok nazwy dnia nad widokiem dnia; możesz też dotknąć pustej godziny w widoku dnia: w ten sam sposób zostanie dodana godzinna aktywność `free`, zaczynająca się o tej godzinie. Wiersz z **Zapisz harmonogram** pozostaje u góry ekranu podczas przewijania.
2. Wybierz status: **Online**, **Away**, **Busy** lub **Offline**.
3. Wpisz zakres czasu i aktywność.
4. Kliknij **Save schedule**. Przycisk **Cancel** zamyka edytor bez zapisu.

Użyj ikony kosza, aby usunąć aktywność. Aby przepisać jeden dzień, wpisz wskazówkę w polu **Guide Monday** (albo innego dnia) i kliknij **Regenerate Monday**.

Podczas aktywności **Offline** postać nigdy nie pisze pierwsza i pozostawia twoje wiadomości bez odpowiedzi. Podczas aktywności **Busy** czeka trzy razy dłużej niż zwykle.

Gdy żadna aktywność nie obejmuje bieżącej godziny, postać ma status **Online** z aktywnością `free`, a **Menedżer harmonogramów postaci** pokazuje **Wolne**.

### Przenieś harmonogram między postaciami

Kliknij **Export schedule**, aby pobrać szkic jako plik JSON (aktywności tygodniowe, podsumowanie, gadatliwość, momenty odezwań i czasy). W edytorze innej postaci kliknij **Import schedule**, aby go wczytać. Aplikacja sprawdza plik i przenosi harmonogram na bieżący tydzień. Nic nie zostaje zapisane, dopóki nie klikniesz **Save schedule**.

## Uzyskanie odpowiedzi od postaci offline

Gdy postać ma status **Offline**, twoja wiadomość zostaje bez odpowiedzi. Karta pod nią mówi, kto jest offline, co robi i kiedy według harmonogramu wróci, na przykład "Mira is offline", a niżej "sleeping · back around 7:00 AM". Zostaje, dopóki nie przyjdzie odpowiedź, także po ponownym wczytaniu czatu.

Kliknij **Odpowiedz teraz**, żeby postać mimo to odpowiedziała. Odpowie tak, jakby zajrzała do telefonu.

Przy włączonych wiadomościach autonomicznych karta dodaje "they'll reply when they're back": postać odpowie wtedy sama, gdy tylko według harmonogramu wróci. Przy wyłączonych wiadomościach autonomicznych nikt nie odpowiada, dopóki nie klikniesz **Get reply now** albo nie wyślesz kolejnej wiadomości, gdy postać już wróci.

Gdy postać jest **Busy** lub **Away**, ta sama karta informuje, że odpowie po powrocie, a **Odpowiedz teraz** kończy oczekiwanie. Wybranie postaci w selektorze **Trigger Response** działa tak samo: odpowiada od razu, nawet gdy jest **Offline**.

Postać uczestnicząca w trwającej scenie nie może odpowiedzieć nawet po kliknięciu **Odpowiedz teraz**.

## Ustaw status poleceniem /status

Polecenie `/status` ustawia lub czyści tymczasowy status postaci bez zmiany jej zapisanego harmonogramu. Działa tylko w trybie Conversation. Status należy do postaci, więc obowiązuje w każdym czacie, w którym ona jest.

Wpisz jedną z tych linii w polu wiadomości:

```text
/status dnd Mira
/status clear Mira
```

Pierwsza sprawia, że Mira jest zajęta. Druga przywraca ją do harmonogramu. Gdy w czacie jest jedna postać, możesz pominąć imię. Samo `/status` wypisuje postacie i sposób użycia.

Pełna postać polecenia jest niżej. `idle` oznacza **Away**, a `dnd` oznacza **Busy**. Nawiasy kwadratowe oznaczają, że imię jest opcjonalne.

```text
/status online|idle|dnd|offline|clear [character name]
```

Ustawiony status trwa, dopóki go nie wyczyścisz, a postać nie może go zastąpić.

## Pozwól postaciom zmieniać własny status

Gdy **Schedule Updates** jest włączone w **Ustawienia czatu → Agents → Commands**, postać może ustawić własny tymczasowy status i aktywność. Na przykład jeśli poprosisz ją o skupienie na godzinę, może przełączyć się na **Busy** z aktywnością "Studying".

- Zmiana trwa tak długo, jak powie postać, albo godzinę, jeśli nie poda czasu. Najdłuższy czas to siedem dni.
- Gdy czas minie, postać wraca do harmonogramu albo do **Online**, jeśli go nie ma.
- Nigdy nie edytuje zapisanego harmonogramu.

## Jak działa tempo odezwań

| Reguła | Szczegóły |
| --- | --- |
| Pierwsze odezwanie | Postać czeka, aż będziesz milczeć przez czas z ustawienia **Wait before checking in** (domyślnie 120 minut). |
| Reakcja | Jeśli dodasz reakcję bez wysyłania nowej wiadomości, czas oczekiwania na odezwanie postaci jest krótszy. |
| Status **Offline** | Brak odezwań. |
| Status **Busy** | Oczekiwanie jest trzy razy dłuższe. |
| Kolejne odezwania | Do dwóch więcej, gdy nadal milczysz, czyli trzy w sumie. Pierwsze kolejne przychodzi po dwukrotności czasu oczekiwania, drugie po czterokrotności. |
| Twoja odpowiedź | Licznik się zeruje. |
| Kilka postaci gotowych | Pierwsza idzie ta z największą gadatliwością i najlepszym momentem. Postać ze statusem **Online** ma wyższą pozycję. |

W czacie grupowym, w którym każda postać odpowiada osobną wiadomością (zobacz [Czaty grupowe w trybach Conversation i Roleplay](../chats/group-chats.md)), postacie dzielą jeden dzienny limit i wspólny czas oczekiwania na odezwanie. Gdy którakolwiek postać się odezwie, następne odezwanie dowolnej z nich czeka tak jak kolejne odezwanie. Wysłać je może każda postać, której własny czas oczekiwania minął, a pierwsza odzywa się ta, która danego dnia odezwała się najmniej razy. Po długiej nieobecności odzywa się tylko jedna postać.

<a id="let-group-characters-talk-to-each-other"></a>

## Pozwól postaciom w grupie rozmawiać ze sobą

Włącz **Wymiany między postaciami** w **Ustawienia czatu → Autonomiczne wiadomości**, aby postacie rozmawiały ze sobą, a nie tylko z tobą. Ta opcja jest domyślnie wyłączona i pojawia się tylko w czacie grupowym. Działa z harmonogramami postaci i bez nich.

- **Po twojej wiadomości.** W czacie **Indywidualnie**, gdy postacie ci odpowiedzą, inna postać po krótkiej przerwie odpowiada ostatniej. Im bardziej gadatliwa postać, tym większa szansa, że to ona odpowie. Mogą nastąpić jeszcze dwie odpowiedzi, każda zależna od rozmowności odpowiadającej postaci. Wysłanie nowej wiadomości lub naciśnięcie **Zatrzymaj** kończy wymianę. Działa to przy włączonej i wyłączonej opcji **Autonomiczne wiadomości**, tylko w otwartym czacie, i nie wlicza się do dziennego limitu wiadomości. W czacie **Wspólnie** postacie już rozmawiają ze sobą w ramach jednej odpowiedzi.
- **Samodzielnie.** Tylko gdy **Autonomiczne wiadomości** też są włączone. Gdy cisza w czacie trwa przez czas oczekiwania postaci na odezwanie się, może ona zacząć rozmowę z pozostałymi. Bardziej rozmowne postacie zaczynają częściej. Postać offline, zajęta, wstrzymana w grupie lub uczestnicząca w scenie nie bierze udziału. Postacie zaczynają rozmawiać dopiero wtedy, gdy przynajmniej raz napiszesz coś w czacie.
- **Jak powstają odpowiedzi.** W czacie **Wspólnie** postać rozpoczynająca i pozostałe rozmawiają w jednej odpowiedzi. W czacie **Indywidualnie** pozostałe odpowiadają pojedynczo, do trzech odpowiedzi na wymianę. Po odezwaniu pozostałe postacie nadal mogą odpowiedzieć w ten sam sposób.
- **Kiedy następuje przerwa.** Po dwóch niewidzianych przez ciebie wymianach postacie czekają, aż otworzysz czat. Po sześciu wymianach od twojej ostatniej wiadomości czekają, aż coś napiszesz, niezależnie od tego, czy je czytasz. Każda wymiana bez twojej odpowiedzi wydłuża też nieco oczekiwanie na następną.
- **Limity.** Wymiany rozpoczynane samodzielnie i odpowiedzi na odezwanie się dzielą dzienny limit z wiadomościami autonomicznymi. W grupie **Indywidualnie** wymiany i odpowiedzi na wzmianki `@mention` nigdy nie wykorzystują ostatniego dziennego odezwania się grupy.
- **Gdzie działa.** Wymiany rozpoczynane samodzielnie działają, gdy aplikacja Marinara Engine jest otwarta, w tym czacie lub w tle, a także na serwerze, gdy nie jest otwarta w żadnej przeglądarce.
- **Z powiązanym czatem Roleplay.** Gdy czat podąża za czasem swojego czatu Roleplay, postacie nie rozpoczynają wymiany, gdy grasz w tym czacie Roleplay.

## Powiązane przewodniki

- [Tryb Conversation: pierwsze kroki](getting-started.md)
- [Profile w trybie Conversation Mode (nazwa wyświetlana, About Me, zachowanie)](profiles.md)
- [Panel **Chat Settings** – przegląd](../chats/chat-settings.md)
- [Czaty grupowe w trybach Conversation i Roleplay](../chats/group-chats.md)
