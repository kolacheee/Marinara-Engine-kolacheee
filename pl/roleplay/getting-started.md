# Tryb Roleplay: pierwsze kroki

Tryb Roleplay to tryb czatu przeznaczony do opowieści. Za wiadomościami dodaje obszar sceny (tło i sprite'y postaci) oraz pasek HUD (heads-up display) ze szczegółami opowieści. Agent to pomocnik, który działa obok odpowiedzi, na przykład taki, który śledzi pogodę albo wybiera sprite'a.

Wybierz tryb Roleplay do sceny z opowieści. Do zwykłego pisania wiadomości wybierz [tryb Conversation](../conversation/getting-started.md), a do uporządkowanej gry z drużyną, walką i rzutami kością – [Game Mode](../game/getting-started.md). Bez generowania obrazów tryb Roleplay działa jako czat czysto tekstowy: miejsca na sprite'y zostają puste, tło ma jednolity kolor, a pasek HUD nadal śledzi opowieść.

## Rozpocznij roleplay

Zanim zaczniesz: dodaj połączenie w **Połączenia**. Zobacz [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md).

1. Kliknij **Roleplay** na ekranie głównym. Możesz też otworzyć czaty (**Biblioteka** w prawym górnym rogu, a potem **Czaty** u góry paska bocznego), wybrać zakładkę **Roleplay** i kliknąć **Nowy**.
2. Strona **Nowy roleplay** otwiera się we własnej karcie. Kliknij tytuł u góry, aby nadać nazwę historii (opcjonalnie).
3. W sekcji **Kto** wybierz **Postacie** i **Twoja persona**. **Dodaj losową postać** dodaje postać wybraną rzutem kością spośród tych, których jeszcze nie ma w tej historii. Postacie są opcjonalne: gdy żadna nie jest wybrana, strona pokazuje `No characters: the AI narrates.` i nadal możesz zacząć.
4. W sekcji **Sposób narracji** sprawdź **Model** i **Preset**. Domyślny preset sprawdza się w większości czatów.
5. Odpowiedz na pytania presetu dotyczące historii poniżej pola **Preset**. Za pierwszym razem **Klasyfikacja treści** nie ma wartości domyślnej, więc przed rozpoczęciem musisz wybrać **NSFW** lub **SFW**. Potem nowa historia na tym urządzeniu zaczyna się z klasyfikacją wybraną ostatnio dla tego presetu; nadal możesz ją zmienić.
6. Kliknij **Start** u dołu.

Dolny pasek mówi, czego jeszcze brakuje: **Wybierz model, aby rozpocząć** albo **Pozostał 1 wybór dotyczący historii** (kliknij, aby do niego przejść). Wszystko na tej stronie możesz później zmienić w **Ustawienia czatu**.

### Wybory dotyczące historii

Pochodzą z presetu. W domyślnym presecie **Marinara's Universal Preset** są to:

| Wybór | Co ustawia |
| --- | --- |
| **Rola AI** | Kim AI jest w historii. Zobacz niżej. |
| **Klasyfikacja treści** | **NSFW**: treści bez cenzury, tylko dla dorosłych. **SFW**: romans jest dozwolony, seks pozostaje poza kadrem, a przemoc nie ma drastycznych opisów. Wymagany wybór. |
| **Narracja** | **Trzecia osoba**, **Druga osoba** lub **Pierwsza osoba**. |
| **Perspektywa** | **Twoja**: tylko to, co widzisz i wiesz. **Character's**: tylko to, co wie postać. **Wszechwiedzący**: myśli dowolnej postaci. |
| **Czas** | **Past** (przeszły), **Present** (teraźniejszy) lub **Future** (przyszły). |
| **Długość odpowiedzi** | Od **One Sentence** (jedno zdanie) do **Rozdział**. **Flexible** (elastyczna) pozwala wybrać AI. |
| **Język odpowiedzi** | Język, w którym pisze AI. |

**Rola AI** ma trzy opcje:

Nowa historia zaczyna się z opcją **Roleplayer**, a po dodaniu drugiej postaci z opcją **Mistrz gry**, chyba że inna rola jest zapisana jako domyślna dla presetu.

- **Mistrz gry**: prowadzi świat i wszystkie pozostałe postacie. Sprawdza się w przygodach z wieloma osobami i miejscami.
- **Roleplayer**: odgrywa postać, współtworząc historię. Sprawdza się w scenach sam na sam z jedną postacią.
- **Writer**: pisze historię jako jej autor, jak powieściopisarz. Sprawdza się, gdy zależy ci bardziej na prozie niż na wymianie wiadomości.

Zaznacz **Zapamiętaj te wybory dla tego presetu**, aby następnym razem zacząć z tymi samymi odpowiedziami. **Zapisz jako domyślne** zachowuje całą stronę jako punkt wyjścia dla nowych historii. **Użyj konfiguracji czatu** otwiera stronę, na której wybierasz zapisaną konfigurację czatu i klikasz **Zastosuj i rozpocznij** (zobacz [Konfiguracje czatu](../chats/settings-profiles.md)).

**Tło** ustawia obraz tła czatu. Kliknij **Więcej opcji**, aby zobaczyć resztę: **Lorebooki** (zbiory faktów o świecie, które AI czyta, gdy pojawią się ich słowa kluczowe), **Agenci**, **Parametry** i **Styl wyświetlania** (**Klasyczny** lub **Visual Novel**). Agenci pojawiają się tutaj dopiero po pobraniu ich z **Biblioteka → Agenci**.

Po rozpoczęciu historii **Ustawienia czatu → ⋯ → Co jest na tym ekranie?** otwiera krótką nakładkę pomocy z ponumerowanymi częściami czatu (na telefonie lub tablecie jest na końcu **Ustawienia czatu → Wszystkie ustawienia**); kliknij w dowolnym miejscu, aby ją zamknąć. Wpisz pierwszą wiadomość w polu wiadomości i naciśnij <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> na komputerze Mac) lub przycisk wysyłania. W trybie Roleplay <kbd>Enter</kbd> zaczyna nowy wiersz.

## Obszar sceny: tło, sprite'y i HUD

- **Tło**: obraz obejmujący całą scenę za wiadomościami, który przy zmianie płynnie się przenika. Agent **Background** (tło) może wybierać je co turę, albo możesz ustawić stałe tło dla czatu. Zobacz [Tła podążające za opowieścią](backgrounds.md).
- **Sprite'y**: obrazki postaci na obszarze sceny. Pojawić się może każda postać z włączonymi sprite'ami. Postać potrzebuje biblioteki sprite'ów na swojej karcie, inaczej jej miejsce zostaje puste. Zobacz [Sprite'y postaci](../characters/sprites.md).
- **HUD**: twoje trackery (data, godzina, pogoda, lokalizacja, obecne postacie, ekwipunek, zadania, statystyki). Włączasz je w **Ustawienia czatu → Agents**. Zobacz [Pasek HUD i trackery w trybie Roleplay](hud-and-trackers.md).

### Sterowanie wyświetlaniem sprite'ów

Otwórz **Ustawienia czatu** (w prawym górnym rogu), przejdź do **Agents** i znajdź kartę **Expression Engine**. To agent, który dobiera wyrazy twarzy sprite'ów. Te kontrolki pojawiają się, gdy co najmniej jedna postać ma włączone sprite'y.

| Kontrolka | Co robi |
| --- | --- |
| **Źródło sprite'ów** | Wybierz **Expressions** (wyrazy twarzy), **Full-body** (całe sylwetki) albo oba. Jedno z nich musi pozostać włączone. |
| **Rozmiar ekspresji**, **Rozmiar całej postaci** | Ustawiają, jak duży jest każdy rodzaj sprite'ów. |
| **Krycie ekspresji**, **Krycie całej postaci** | Ustawiają, na ile przezroczysty jest każdy rodzaj. |
| **Domyślna strona** (domyślna strona) | **Left** (lewa) lub **Right** (prawa): strona, po której pojawiają się nowe sprite'y. |
| **Awatary ekspresji** | Gdy jest włączone, awatary przy wiadomościach pokazują aktualny sprite z wyrazem twarzy postaci. |

Cztery suwaki rozmiaru i krycia zapisują się tylko w tej przeglądarce. Nie synchronizują się z innymi urządzeniami.

Aby przesunąć sprite'y ręcznie:

1. Kliknij **Arrange** (rozmieszczanie), przycisk na obszarze sceny. Zmienia się on w **Done** (gotowe).
2. Przeciągnij sprite'a, a potem kliknij mały ptaszek nad nim, żeby potwierdzić.
3. Kliknij **Done**, aby zakończyć. **Reset** (przywrócenie) usuwa wszystkie własne ustawienia położenia.

Aby ustawić wyraz twarzy wpisaną komendą, wyślij `/emote happy` dla całej sceny albo `/emote "Aria" angry` dla jednej postaci. Wyślij samo `/emote`, żeby wyświetlić listę wyrazów twarzy każdej postaci.

Jeśli to nie zadziałało: sprite'y wymagają wgranej biblioteki sprite'ów na karcie postaci. Bez niej agent od wyrazów twarzy działa, ale nie ma czego pokazać.

## Narzędzia czatu

Narzędzia czatu (wyszukiwanie, gałęzie, podsumowanie, aktywny kontekst, aktywność agentów, notatki autora, galeria) to sekcje panelu **Ustawienia czatu**. Otwórz go przyciskiem **Ustawienia czatu** w prawym górnym rogu (na telefonie ikoną suwaków). Co robi każda z nich, opisuje przewodnik [Ustawienia czatu](../chats/chat-settings.md). Zobacz też [Wydzielanie sekcji do osobnego okna](../chats/chat-settings.md#popping-a-section-out-into-its-own-window).

### Author's Notes

**Author's Notes** (notatki autora) to notatka, którą AI czyta przy każdej odpowiedzi lub co kilka odpowiedzi. Służy do stałych przypomnień, takich jak zasada tonu albo ukryty fakt.

1. Otwórz **Ustawienia czatu** i **Notatki autora**. Na telefonie lub tablecie trzymanym pionowo znajdziesz je w sekcji **Pisanie** w **Wszystkie ustawienia**. Na komputerze są za sekcją **Galeria**.
2. Wpisz notatkę, na przykład: "Utrzymuj mroczny, pełen napięcia ton."
3. Jeśli nie masz pewności, zostaw **Głębokość wstawienia** bez zmian. To ustawienie decyduje, w którym miejscu czatu trafia notatka: 0 oznacza miejsce po najnowszej wiadomości, a 4 – cztery wiadomości przed końcem.

Obok **Głębokość wstawienia** są jeszcze dwa ustawienia:

| Ustawienie | Do czego służy |
| --- | --- |
| **Co N wiadomości** | Jak często notatka jest wysyłana. 1 (domyślnie) wysyła ją przy każdej odpowiedzi, a 0 ją wyłącza. Przy wartości 3 jest wysyłana, gdy liczba twoich wiadomości w czacie jest wielokrotnością 3, tak jak w aplikacji SillyTavern. |
| **Rola** | W czyim imieniu przemawia notatka. **System** (domyślnie) wysyła ją jako instrukcję na ustawionej głębokości. Gdy **Przetwarzanie końcowe wiadomości** ma wartość **Łącz wiadomości o tej samej roli** (domyślną w ustawieniach generowania modelu i presetu), instrukcja trafia do wnętrza wiadomości, po której się znalazła, twojej lub postaci, więc podgląd promptu pokazuje ją w wiadomości **Ty** lub postaci. To zamierzone działanie; **Zachowaj osobne wiadomości** wysyła ją jako osobną wiadomość. **Użytkownik** lub **Asystent** dodaje ją na końcu twojej wiadomości albo wiadomości postaci na tej głębokości, zamiast wysyłać osobną wiadomość, ponieważ większość modeli oczekuje jednej wiadomości systemowej na początku oraz naprzemiennych tur twoich i AI. Jeśli wiadomość na tej głębokości ma inną rolę, notatka trafia do najbliższej starszej wiadomości z wybraną rolą. |

**Podejrzyj prompt** pokazuje, do której wiadomości trafiła notatka. Zobacz [Podgląd promptu](../chats/peek-prompt.md).

Notatkę możesz też ustawić z pola wiadomości: wpisz `/note` i tekst. Zobacz [Komendy slash](../chats/slash-commands.md).

Przy dłuższej notatce przeciągnij na komputerze dolny róg pola. Author's Notes działa tak samo w trybie Game Mode i w trybie Conversation Mode.

## Agent activity

**Agent activity** (aktywność agentów) pokazuje, co zrobili agenci czatu. Pojawia się, gdy czat korzysta z agentów albo z Advanced Memory. Znajdziesz ją jako osobną sekcję tuż pod **Agents** w **Ustawienia czatu**, na dole panelu trackerów, a na komputerze także na dole okna Trackers.

- Zakładka **Activity** (aktywność): wyniki zapisane przez agentów, zwane dymkami myśli. Możesz odrzucić pojedynczy wynik albo użyć **Clear all** (wyczyszczenie wszystkich). Pojawiają się tu też wyniki własnych agentów.
- Gdy agenci pracują, ikona sekcji zmienia się w kręcący się kołowrotek. Jeśli agent zawiedzie, na ikonie pojawia się kropka, która zostaje, dopóki nie otworzysz sekcji.
- Agenci, którzy zawiedli, są wymienieni z przyciskiem ponowienia. Możesz też zatrzymać działających agentów, ponownie uruchomić trackery i użyć **Clear Trackers** (wyczyszczenie trackerów).
- Zakładka **Injections** (wstawienia do promptu): widoczna tylko wtedy, gdy włączony jest **Debug mode** (tryb diagnostyczny) w **Ustawienia → Zaawansowane → Rozwiązywanie problemów**. Wymienia fragmenty promptu, które agenci piszący zapisali przed ostatnią odpowiedzią. Do tych agentów należą **Prose Guardian**, który przepisuje odpowiedzi zgodnie z twoimi zasadami stylu, oraz **Narrative Director**, który steruje fabułą. Fragment można obejrzeć, edytować i uruchomić ponownie. Edycja zmienia tylko to, co zostaje użyte przy ponownym generowaniu tej samej odpowiedzi, więc ponowne generowanie pozostaje powtarzalne. Nie zmienia odpowiedzi widocznej na ekranie.

Wszystkich agentów opisuje przewodnik [Agenci: pomocnicy AI w czatach](../agents/agents-overview.md). Agenta, który steruje fabułą, opisuje przewodnik [Narrative Director i Secret Plot](narrative-director.md).

## Walka i sceny

- Tryb Roleplay ma lekką warstwę walki. Dodaj agenta Combat, a potem kliknij **Encounter** (starcie) nad polem czatu. Zobacz [Starcia bojowe (Roleplay)](combat-encounters.md).
- Scena to boczna gałąź na retrospekcję albo poboczną lokalizację. Zobacz [Sceny: odgałęzienie roleplayu](scenes.md).
- Jak sterować fabułą, opisuje przewodnik [Narrative Director i Secret Plot](narrative-director.md).
- Aby grać według zasad stołowych, z rzutami kośćmi i testami umiejętności oraz arkuszami postaci, zobacz [Roleplay: gra z zestawem zasad](rulesets.md).

## Wybór modeli

Połączenie czatu pisze prozę postaci. Mocniejszy model utrzymuje spójny głos postaci przez długie sceny. Połączenia agentów wykonują małe, uporządkowane zadania, na przykład odczyt stanu albo wybór wyrazu twarzy, a małe modele potrafią się w nich mylić. Wielu użytkowników prowadzi czat na mocnym modelu, a agentów na szybkim i tanim. Jeśli wartości na pasku HUD albo sprite'y ciągle wychodzą źle, przenieś agentów na mocniejszy model. Ustawienia samplera opisuje przewodnik [Parametry generowania](../prompts/generation-parameters.md).

## Komendy

To opcjonalne funkcje. Komendy to działania, które postać może podjąć sama, zapisane w jej odpowiedzi jako krótki tekst w nawiasach kwadratowych, na przykład `[illustrate: ...]`. Marinara odczytuje nawias, wykonuje działanie i ukrywa nawias w wiadomości.

### Włącz komendę

1. Otwórz **Ustawienia czatu → Agents** i rozwiń **Commands** (komendy).
2. Włącz przełącznik **Commands** na górze. Każda komenda w środku jest na początku wyłączona.
3. Włącz wybrane komendy. Wyszarzona komenda pokazuje, czego jeszcze potrzebuje.

- **Illustrations** (ilustracje), **Video clips** (klipy wideo): dodaj do tego czatu agenta Illustrator.
- **Combat** (walka): dodaj do tego czatu agenta Combat.
- **Soundtrack** (ścieżka dźwiękowa): dodaj agenta Music DJ i włącz agentów.
- **Whisper** (szept): użyj czatu z jedną postacią albo czatu grupowego z generowaniem **Individual** (osobno).
- **Sygnały dźwiękowe**: odtwarzanie dźwięków z Zasobów gry nie wymaga niczego więcej. Aby generować nowe dźwięki, wybierz połączenie muzyki i efektów dźwiękowych z włączonymi efektami dźwiękowymi.
- **Gallery Pictures**: obrazy z opisem w galerii każdej postaci. Dostępnych jest do 20 najnowszych, z pominięciem emoji i naklejek. Zobacz [Opisywanie obrazów](../characters/galleries.md#describe-pictures).
- **Documents** (dokumenty), **HTML Artifacts** (artefakty HTML), **Personal Notes** (osobiste notatki), **Reminders** (przypomnienia), **Rolls** (rzuty), **Direct Messages** (wiadomości prywatne), **Interruptions** (przerywanie): nic więcej.

**Rolls**, **Combat**, **Documents** i **Whisper** pytają też, kto może z nich korzystać: **All** (wszystkie) postacie albo tylko **Narrator** (narrator). Narrator to postać wybrana w polu **Narrator character** (postać narratora). Może używać komend przeznaczonych tylko dla narratora i czytać notatki, przypomnienia i szepty wszystkich.

Jeśli to nie zadziałało: wyszarzonej komendzie brakuje agenta albo właściwego typu czatu. Przeczytaj wiersz pod jej przełącznikiem.

### Ilustracje

Zanim zaczniesz: dodaj do czatu agenta Illustrator i włącz **Illustrations**.

Postać może teraz poprosić o obraz komendą `[illustrate: subject="..." characters="..."]`. Obraz korzysta z ustawień agenta Illustrator w tym czacie i pojawia się pod wiadomością.

Włącz **Render in-line** (wyświetlanie w treści), aby każdy obraz pojawiał się wewnątrz wiadomości, w miejscu, w którym postać napisała komendę. Zaznacz obraz, aby zobaczyć jego prompt, albo usuń go przyciskiem **X**. Ustawienie dotyczy tylko nowych obrazów. Obrazy, które agent Illustrator tworzy sam, oraz układ Visual Novel się nie zmieniają.

Ilustrację możesz też utworzyć samodzielnie komendą `/illustrate`. W trybie Roleplay wymaga ona agenta Illustrator.

### Sygnały dźwiękowe

Włącz **Sygnały dźwiękowe**, aby postać mogła odtworzyć krótki dźwięk za pomocą `[sound: description="..."]`. Marinara najpierw szuka pasującego efektu dźwiękowego w [Zasobach gry](../game/game-assets.md): wśród dźwięków startowych, przesłanych przez ciebie i wcześniej wygenerowanych. Znajduje go tak jak tryb Game Mode: na podstawie słów w nazwach folderów i plików oraz znaczenia, gdy włączone jest [Dopasuj zasoby według znaczenia](../game/game-assets.md#match-assets-by-meaning).

**Źródło dźwięku** określa, co się dzieje, gdy nic nie pasuje:

| Opcja | Gdy żaden efekt dźwiękowy nie pasuje |
| --- | --- |
| **Biblioteka, potem generowanie** (domyślnie) | Marinara generuje nowy dźwięk przez **Połączenie efektów dźwiękowych** i zapisuje go w Zasobach gry, gdzie mogą go znaleźć kolejne sygnały. |
| **Tylko biblioteka** | Nie odtwarza się żaden dźwięk. Marinara niczego nie generuje, więc nie potrzebujesz połączenia. |

Jeśli to nie zadziałało: przy opcji **Tylko biblioteka** prześlij dźwięk z nazwą pliku, która go opisuje, albo włącz **Dopasuj zasoby według znaczenia**.

### Artefakty na żądanie

Włącz **HTML Artifacts**, aby narrator mógł utworzyć jeden przedmiot ze świata opowieści, na przykład stronę księgi zaklęć, szyld, szkic na kartce listu albo odczyt z terminala. Komenda to `[html: prompt="..."]`. Nie wymaga agenta. O artefakt możesz też poprosić samodzielnie komendą `/html <what you want>`.

Artefakt pojawia się w miejscu, w którym narrator umieścił komendę, gdy odpowiedź jest już ukończona. W układzie Visual Novel widać tylko znacznik. Jedna odpowiedź może utworzyć najwyżej 3 artefakty, a każdy z nich to osobne żądanie do modelu. Żądanie korzysta z połączenia agenta **Immersive HTML**, jeśli ten agent je ma, w przeciwnym razie z twojego domyślnego połączenia agentów, a w ostatniej kolejności z połączenia czatu. Ustawienie **Równoległe żądania** tego połączenia (w edytorze połączenia) określa, ile żądań działa naraz. Do zwykłej ostylowanej strony wystarczą wbudowane rodzaje **Documents**, które są darmowe i działają natychmiast.

Narrator nie widzi kodu HTML artefaktu. W kolejnych turach widzi jego krótką wersję w postaci zwykłego tekstu: czytelny tekst artefaktu i jedną linijkę o tym, jak wygląda. Otwórz znacznik "used html command" pod wiadomością, żeby przeczytać lub edytować ten tekst albo usunąć artefakt, co usuwa go też z pamięci narratora. Jeśli przebieg się nie uda, znacznik podaje przyczynę.

### Szepty i sekrety

Włącz **Whisper**, aby w odpowiedzi mogły pojawiać się prywatne uwagi, sekrety i wizje. Komenda to `[whisper: character="name" text="the secret"]`. Wskaż dokładnie jedną postać czatu albo swoją personę. Tekst w promptach dostają tylko ta postać, narrator i nadawca. Nadawca to postać, która szepnęła, albo twoja persona, gdy używasz Impersonate. Nieznane lub niejednoznaczne imię jest ignorowane, więc sekret nie wycieka.

- **Reveal a secret** (ujawnij sekret) pokazuje szept na twoim ekranie. Zmienia tylko to, co widzisz, a nie to, co wiedzą postacie. Szepty do twojej persony widać od razu.
- **Edit whisper** (edytuj szept) pozwala zmienić tekst, a potem wybrać **Save** (zapisz). Aby usunąć szept, wyczyść jego tekst i wybierz **Save**. **Cancel** (anuluj) pozostawia go bez zmian.
- Szept możesz wpisać we własnej wiadomości, aby wyszeptać coś jednej postaci. Ten sam nawias działa, gdy edytujesz wiadomość postaci albo narratora. Tekst może zajmować kilka wierszy, na przykład `text="I love you."`.
- Wiadomość, która zawiera wyłącznie szept, jest ukryta przed postaciami, do których szept nie dociera.
- Jeśli za pomocą **Hide from AI** (ukrycie przed AI) ukryjesz wiadomość przed niektórymi postaciami, odbiorca szeptu nadal dostaje szept, ale nic z reszty wiadomości.

Szepty mogą czytać też agenci:

- Czytają je Echo Chamber, trackery, Lorebook Keeper i Long-Term Memory. W czatach grupowych czyta je też kolejność odpowiedzi **Smart**, więc szept może sprawić, że ta postać odpowie jako następna.
- Każdy szept jest oznaczony jako prywatny i wskazuje swojego odbiorcę. To, co agent na jego podstawie napisze, na przykład wpis lorebooka albo notatka trackera, może mimo to dotrzeć do innych postaci.
- W hostowanym pokoju gry wieloosobowej agenci i kolejność odpowiedzi **Smart** nie dostają szeptów.
- Agenci Relationship Tracker i Memory Nag czytają czat samodzielnie i na razie nie widzą szeptów.

### Notatki w połączonej grupie

Przy generowaniu **Scalone (narrator)** jedna odpowiedź przemawia za wszystkie postacie, więc narrator przechowuje wszystkie notatki i przypomnienia:

- Notatka bez wskazanej postaci należy do narratora i dotyczy wątków fabuły, które chce pamiętać. Jeśli wybierzesz **Postać narratora**, notatka należy do tej postaci.
- Narrator może też przechowywać notatkę dla jednej postaci, na przykład jej sekrety lub plany. Model widzi oznaczenie, że zna ją tylko ta postać.
- Przełącz grupę na generowanie **Indywidualnie**, a każda notatka pozostanie przy właścicielu. Postać znów dostaje tylko własne notatki, a postać narratora nadal czyta wszystkie.

### Twoje prywatne notatki

Włącz **Personal Notes**, a potem wpisz `[notes: content="your private note"]` we własnej wiadomości. Te notatki dostaje tylko narrator, a nie inne postacie ani wspólni agenci. Notatkę edytujesz albo usuwasz w szczegółach komend wiadomości. Jeśli postać zostanie wyłączona albo usunięta z grupy, narrator przestaje dostawać jej notatki. Ponowne włączenie postaci je przywraca.

Notatkę możesz też zapisać przy pojedynczej wiadomości:

1. Kliknij **⋯** (**Więcej działań**) przy wiadomości i wybierz **Zakładka, przypięcie lub notatka**. Na telefonie lub tablecie zamiast tego przytrzymaj wiadomość.
2. Napisz **Private note** (prywatna notatka). Domyślnie pozostaje prywatna i nie trafia do modelu.
3. Aby udostępnić ją modelowi, włącz **Narrator widzi notatkę**. W grupie wybierz postać z listy poniżej. Notatkę dostaje tylko ta postać, obok tej wiadomości. Udostępnianie wymaga czatu z jedną postacią albo grupowego generowania **Individual**.

**Remove note** (usuń notatkę) również kończy jej udostępnianie.

### Klipy wideo

Zanim zaczniesz: dodaj do czatu agenta Illustrator i wybierz połączenie wideo w jego sekcji **Wideo scen**.

Włącz **Video clips**, aby postacie mogły poprosić o krótki klip ważnego momentu komendą `[video: subject="the moment" motion="what moves and how the camera moves" characters="names"]`. Instrukcje nakazują modelowi wybierać ją zamiast `[illustrate]`, gdy w danym momencie liczy się ruch. Klip zaczyna się od obrazu wskazanego w ustawieniu **First frame** (pierwsza klatka) agenta Illustrator: nowego obrazu od agenta Illustrator, awatara lub sprite'a postaci albo żadnego. Gotowy klip odtwarza się w odpowiedzi. Klip jest dostępny tylko wtedy, gdy pozwala na to **Video Run Interval** (odstęp między klipami), i wlicza się w limit **Videos per reply** (liczba klipów na odpowiedź).

### Przerywanie przez postacie

Włącz **Interruptions**, aby postać mogła przerwać ostatnią wiadomość, gdy przerwanie pasuje do sytuacji. Komenda to `[interrupt: part="a verbatim phrase of at least three words"]`. Marinara szuka tej frazy w wiadomości bezpośrednio przed odpowiedzią, zachowuje tekst do końca frazy i kończy go myślnikiem. Dialog zachowuje zamykający cudzysłów. Jeśli frazy nie ma albo pasuje w dwóch miejscach, wiadomość pozostaje bez zmian.

Aby odzyskać oryginał, otwórz informacje o komendach odpowiedzi i wybierz **Restore original message** (przywróć oryginalną wiadomość). Ponowne generowanie najpierw przywraca pełny oryginał, więc nowa odpowiedź może zdecydować od nowa. Wybranie istniejącego swipe'a stosuje jego przerwanie, chyba że przywrócono oryginał. Twoje późniejsze ręczne zmiany są zachowywane.

## Echo Chamber

**Echo Chamber** to opcjonalny agent, który dodaje do sceny publiczność reagującą na żywo, jak czat na streamingu, w którym co jakiś czas pojawia się nowa reakcja. Włącz go w **Ustawienia czatu → Agents**, na karcie **Echo Chamber**.

- Na komputerze przeciągnij pasek tytułu, żeby przesunąć okno, a krawędź, żeby zmienić jego rozmiar. Przypnij je, żeby pozostało otwarte. **X** zwija je do przycisku, który możesz przesuwać.
- Na telefonie zaczyna jako niewielkie okno nad wiadomościami. Przeciągnij pasek tytułu, aby je przesunąć, albo krawędź lub narożnik, aby zmienić rozmiar. Przypięcie utrzymuje je otwarte po dotknięciu innego miejsca, a blokada zapobiega przypadkowemu przesunięciu.
- Jego wygląd zależy od ustawienia **Chat widget style** (styl widgetów czatu) w **Ustawienia → Wygląd → Przyciski i okna czatu**. Każdy czat zapamiętuje jego układ.

## Wybory CYOA

CYOA to skrót od Choose Your Own Adventure, czyli "wybierz własną przygodę". Agent CYOA Choices jest domyślnie wyłączony i działa tylko w trybie Roleplay. Po włączeniu dodaje pod odpowiedzią klikalne przyciski wyboru, a kliknięcie jednego z nich wysyła go jako twoją kolejną wiadomość. Kliknij **Losuj ponownie**, żeby otrzymać nowy zestaw wyborów, albo **Z kierowaniem**, żeby wpisać, co nowy zestaw ma robić. Żeby połączyć kilka wyborów albo najpierw poprawić wybór, włącz **Add CYOA choices to the message box instead of sending them** (dodawanie wyborów CYOA do pola wiadomości zamiast ich wysyłania) w **Ustawienia → Czatowanie → Pole wiadomości**. Kliknięcie wyboru dodaje wtedy jego tekst do pola wiadomości.

## Rozwiązywanie problemów

| Objaw | Rozwiązanie |
| --- | --- |
| Wartość na pasku HUD jest błędna. | Popraw ją ręcznie i zablokuj, żeby kolejne uruchomienie jej nie zmieniło. Zobacz [Pasek HUD i trackery w trybie Roleplay](hud-and-trackers.md). Jeśli wartości ciągle się rozjeżdżają, użyj mocniejszego modelu dla agentów. |
| Sprite'y się nie zmieniają. | Sprawdź, czy postać ma bibliotekę sprite'ów. Możesz też użyć `/emote`. |
| Tło nigdy się nie zmienia. | Agent **Background** wybiera z twojej biblioteki, więc dodaj więcej teł. Zobacz [Tła podążające za opowieścią](backgrounds.md). |
| Ponownie wygenerowana odpowiedź wciąż idzie w złym kierunku. | Włącz **Debug mode**, otwórz **Agent activity → Injections**, a potem edytuj albo uruchom ponownie zapisany fragment, zanim wygenerujesz odpowiedź jeszcze raz. |

Więcej pomocy znajdziesz w przewodniku [Rozwiązywanie problemów w aplikacji Marinara Engine](../TROUBLESHOOTING.md).

## Powiązane przewodniki

- [Tła podążające za opowieścią](backgrounds.md)
- [Pasek HUD i trackery w trybie Roleplay](hud-and-trackers.md)
- [Starcia bojowe (Roleplay)](combat-encounters.md)
- [Narrative Director i Secret Plot](narrative-director.md)
- [Roleplay: gra z zestawem zasad](rulesets.md)
- [Sceny: odgałęzienie roleplayu](scenes.md)
- [Sprite'y postaci](../characters/sprites.md)
- [Łączenie czatu Conversation z czatem Roleplay lub Game](../chats/connected-chats.md)
- [Makra](../prompts/macros.md)
