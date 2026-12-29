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
   Nowa instalacja nie zawiera agentów. Najpierw zainstaluj wybranych agentów, na przykład **Background**, **Expression Engine**, **World State** lub **Combat**, z **Biblioteka → Agenci**. Zobacz [Agenci: pomocnicy AI w czatach](../agents/agents-overview.md).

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
- **Sprite'y**: obrazki postaci na obszarze sceny. Pojawić się może każda postać z włączonymi sprite'ami. Postać musi mieć sprite'y wgrane na swoją kartę. Bez nich jej miejsce zostaje puste. Zobacz [Sprite'y postaci](../characters/sprites.md).
- **HUD**: twoje trackery (data, godzina, pogoda, lokalizacja, obecne postacie, ekwipunek, zadania, statystyki). Włączasz je w **Ustawienia czatu → Agents**. Zobacz [Pasek HUD i trackery w trybie Roleplay](hud-and-trackers.md).

### Sterowanie wyświetlaniem sprite'ów

Otwórz **Ustawienia czatu** (w prawym górnym rogu), przejdź do **Agents** i znajdź kartę **Expression Engine**. To agent, który dobiera wyrazy twarzy sprite'ów. Te kontrolki pojawiają się, gdy co najmniej jedna postać ma włączone sprite'y.

| Kontrolka | Do czego służy |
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

Narzędzia czatu (wyszukiwanie, gałęzie, podsumowanie, aktywny kontekst, aktywność agentów, notatki autora, galeria) to sekcje panelu **Ustawienia czatu**. Otwórz go przyciskiem **Ustawienia czatu** w prawym górnym rogu (na telefonie ikoną suwaków). Co robi każda z nich, opisuje przewodnik [Panel **Chat Settings** – przegląd](../chats/chat-settings.md). Zobacz też [Wydzielanie sekcji do osobnego okna](../chats/windows-and-layouts.md#pop-a-section-out-into-its-own-window).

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

- Tryb Roleplay ma lekką warstwę walki. Zainstaluj i dodaj agenta Combat, a potem kliknij **Encounter** (starcie) nad polem czatu. Zobacz [Starcia bojowe (Roleplay)](combat-encounters.md).
- Scena to boczna gałąź na retrospekcję albo poboczną lokalizację. Zobacz [Sceny: odgałęzienie roleplayu](scenes.md).
- Jak sterować fabułą, opisuje przewodnik [Narrative Director i Secret Plot](narrative-director.md).
- Aby grać według zasad stołowych, z rzutami kośćmi i testami umiejętności oraz arkuszami postaci, zobacz [Roleplay: gra z zestawem zasad](rulesets.md).

## Wybór modeli

Połączenie czatu pisze prozę postaci. Mocniejszy model lepiej zachowuje spójny sposób wypowiedzi postaci w długich scenach. Połączenia agentów wykonują małe, uporządkowane zadania, na przykład odczyt stanu albo wybór wyrazu twarzy, a małe modele potrafią się w nich mylić. Wielu użytkowników prowadzi czat na mocnym modelu, a agentów na szybkim i tanim. Jeśli wartości na pasku HUD albo sprite'y są często błędne, przenieś agentów na mocniejszy model. Ustawienia samplera opisuje przewodnik [Parametry generowania](../prompts/generation-parameters.md).

## Komendy

<a id="turn-on-a-command"></a>
<a id="illustrations"></a>
<a id="sound-cues"></a>
<a id="artifacts-on-demand"></a>
<a id="whispers-and-secrets"></a>
<a id="notes-in-a-merged-group"></a>
<a id="your-private-notes"></a>
<a id="video-clips"></a>
<a id="character-interruptions"></a>

Komendy to opcjonalne działania, które postać może podejmować samodzielnie. Zapisuje je w swojej odpowiedzi jako krótki tekst w nawiasach kwadratowych, na przykład `[illustrate: ...]`. Postacie mogą pokazywać [ilustracje](commands.md#illustrations) i [klipy wideo](commands.md#video-clips), odtwarzać [krótkie dźwięki](commands.md#sound-cues), tworzyć [artefakty ze świata opowieści](commands.md#artifacts-on-demand), [szeptać sekrety](commands.md#whispers-and-secrets), prowadzić [prywatne notatki](commands.md#your-private-notes), rzucać kośćmi, rozpoczynać walkę i [ci przerywać](commands.md#character-interruptions). [Włącz je](commands.md#turn-on-a-command) w **Chat settings → Agents → Commands** (Ustawienia czatu → Agenci → Komendy). Opis każdej komendy i jej wymagań znajdziesz w przewodniku [Komendy w trybie Roleplay](commands.md).

## Echo Chamber

**Echo Chamber** to opcjonalny agent, który dodaje symulowaną publiczność reagującą na scenę na żywo. Działa jak czat transmisji na żywo i publikuje nową reakcję w ustalonych odstępach czasu. Włącz go w **Ustawienia czatu → Agents**, na karcie **Echo Chamber**.

- Na komputerze przeciągnij pasek tytułu, żeby przesunąć okno, a krawędź, żeby zmienić jego rozmiar. Przypnij je, żeby pozostało otwarte. **X** zwija je do przycisku, który możesz przesuwać.
- Na telefonie zaczyna jako niewielkie okno nad wiadomościami. Przeciągnij pasek tytułu, aby je przesunąć, albo krawędź lub narożnik, aby zmienić rozmiar. **Przypnij okno** utrzymuje okno otwarte po dotknięciu innego miejsca, a **Zablokuj okno** zapobiega przypadkowemu przesunięciu.
- Jego wygląd zależy od ustawienia **Chat widget style** (styl widgetów czatu) w **Ustawienia → Wygląd → Przyciski i okna czatu**. Każdy czat zapamiętuje jego układ.

## Wybory CYOA

CYOA to skrót od Choose Your Own Adventure, czyli "wybierz własną przygodę". Agent CYOA Choices jest domyślnie wyłączony i działa tylko w trybie Roleplay. Po włączeniu dodaje pod odpowiedzią klikalne przyciski wyboru, a kliknięcie jednego z nich wysyła go jako twoją kolejną wiadomość. Kliknij **Losuj ponownie**, żeby otrzymać nowy zestaw wyborów, albo **Z kierowaniem**, żeby wpisać, co nowy zestaw ma robić. Żeby połączyć kilka wyborów albo najpierw poprawić wybór, włącz **Add CYOA choices to the message box instead of sending them** (dodawanie wyborów CYOA do pola wiadomości zamiast ich wysyłania) w **Ustawienia → Czatowanie → Pole wiadomości**. Kliknięcie wyboru dodaje wtedy jego tekst do pola wiadomości.

## Rozwiązywanie problemów

| Objaw | Rozwiązanie |
| --- | --- |
| Wartość na pasku HUD jest błędna. | Popraw ją ręcznie i zablokuj, żeby kolejne uruchomienie jej nie zmieniło. Zobacz [Pasek HUD i trackery w trybie Roleplay](hud-and-trackers.md). Jeśli wartości są często błędne, użyj mocniejszego modelu dla agentów. |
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
