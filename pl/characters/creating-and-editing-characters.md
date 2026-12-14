# Tworzenie i edycja postaci

Karta postaci to plik, który definiuje postać AI: kim jest, jak mówi, jak wygląda i od czego zaczyna się czat z nią. Pisze się ją w edytorze **Character Editor** (edytor postaci). AI czyta pola karty przy każdej odpowiedzi, więc im jaśniej i konkretniej piszesz, tym spójniejsza jest postać.

## Tworzenie postaci

1. Otwórz **Biblioteka**, a potem **Postacie**.
2. Kliknij **Nowa postać** u góry. Nowa, niezapisana postać otwiera się jako strona, z napisem **New · not saved yet** (nowa, jeszcze niezapisana) pod imieniem. (Kafelek **Nowa postać** w siatce oferuje też szablon.)
3. Wpisz nazwę w polu **Nazwa**. Nazwa jest wymagana.
4. Kliknij **Wybierz awatar**, żeby dodać obraz. Ten krok jest opcjonalny.
5. Napisz **Opis** (kim jest postać) i **Pierwsza wiadomość** (jak zaczyna się czat Roleplay). Oba pola są tu opcjonalne.
6. Kliknij **Zapisz** u góry. Wcześniej nic się nie zapisuje.

Postać zostaje zapisana, a w tym samym miejscu otwiera się pełny edytor postaci z pozostałymi elementami: powitaniami, lorebookiem, obrazami i resztą. Po zmianach kliknij ponownie **Zapisz**.

Jeśli opuścisz nową postać przed kliknięciem **Zapisz**, aplikacja zapyta, czy ją zapisać. W klasycznym układzie **Nowa postać** otwiera zamiast tego okno **Utwórz postać**.

Jeśli masz już plik karty, kliknij zamiast tego **Importuj**. Zobacz [Importowanie i eksportowanie kart postaci](import-export.md). Żeby znaleźć postacie stworzone przez inne osoby, kliknij **Przeglądaj online**. Zobacz [Przeglądarka kart](bot-browser.md).

### Rozpoczynanie czatu z postacią

Kliknij **Czat** u góry edytora. Jeśli postać nie ma jeszcze czatów, pojawia się pytanie o tryb nowego czatu: **Conversation**, **Roleplay** albo **Game**. Gdy postać ma już czaty, przycisk **Czat** pokazuje ostatnie z nich, a pod nimi opcję nowego czatu.

Jeśli u góry widnieje napis **Niezapisane zmiany**, przycisk **Czat** najpierw zapisuje kartę, żeby czat używał twoich zmian. Jeśli zapis się nie powiedzie, pozostajesz na karcie z komunikatem o błędzie i żaden czat się nie otwiera.

Możesz też wybrać postać przy rozpoczynaniu czatu. Zobacz [Tryb Roleplay: pierwsze kroki](../roleplay/getting-started.md) albo [Tryb Conversation: pierwsze kroki](../conversation/getting-started.md).

## Edytor postaci w skrócie

Edytor postaci otwiera się jako strona w osobnej zakładce. Ścieżka u góry to **Biblioteka › Postacie ›** i imię postaci; kliknij **Postacie**, żeby wrócić do biblioteki.

U góry strony są elementy używane najczęściej:

- **Czat**. Zobacz [Rozpoczynanie czatu z postacią](#start-a-chat-with-your-character).
- **Zapisz**. Gdy nie ma nic do zapisania, widnieje napis **Zapisano**, a po zmianie – **Niezapisane zmiany** z przyciskiem **Zapisz**. W trakcie pracy pokazuje napis **Przesyłanie…** (wgrywa się awatar), **Tworzenie embeddingów…** (lorebook jest dołączany do karty) albo **Zapisywanie…**. Skrót <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>Cmd</kbd>+<kbd>S</kbd> na komputerze Mac) też zapisuje. **Zapisz** zachowuje numer wersji karty.
- **Zapisz wersję**. Strzałka obok **Zapisz** otwiera krótkie menu z opcjami **Zapisz** i **Zapisz wersję**. **Zapisz wersję** pokazuje następny numer, na przykład `Save version (v1.0 → v1.1)`. Zapisuje zmiany i podnosi numer wersji o jeden krok, nawet gdy nic innego się nie zmieniło. Skrót <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (<kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd> na komputerze Mac) robi to samo. Strzałka jest widoczna, gdy przełącznik **Historia wersji** jest włączony.
- Menu **⋯** (**Więcej działań**), które zawiera:
  - **Dodaj do ulubionych** (albo **Usuń z ulubionych**). Działa jak gwiazdka na karcie w bibliotece: zapisuje się od razu, nie liczy się jako niezapisana zmiana i nie zmienia wersji karty.
  - **Zapytaj Professor Mari**, czyli pytanie do Professor Mari o tę kartę.
  - **Eksportuj**. Zobacz [Importowanie i eksportowanie kart postaci](import-export.md).
  - **Zaktualizuj z pliku karty...**. Zobacz [Aktualizowanie posiadanej postaci](import-export.md#update-a-character-you-already-have).
  - **Przenieś do person**, czyli przeniesienie tej samej karty do person. Zobacz [Przenoszenie karty między postaciami a personami](personas.md#move-a-card-between-characters-and-personas).
  - **Importuj postać jako personę**, czyli skopiowanie tej karty do nowej persony. Zobacz [Persony](personas.md).
  - **Duplikuj**, czyli utworzenie i otwarcie kopii wraz ze sprite'ami postaci.
  - **Usuń postać**.

Po lewej są awatar (**Dodaj obraz** i **Prześlij**), pole tytułu lub komentarza na krótką etykietę w rodzaju `Modern AU version`, wiersz z twórcą i wersją, tagi i **Zapytaj Professor Mari**. Obok jest sugestia dotycząca edytowanego pola, która zmienia się wraz z nim: na przykład **Pomóż mi to wypełnić**, gdy jest puste, albo **Skróć to**, gdy jest długie.

Pod nimi sekcja **Na tej karcie** wymienia używane części karty: zawsze **Karta** (z polami **Opis** oraz **Dialogi i powitania**), **Lorebook postaci** i **Szczegóły**, a także inne części zawierające treść, takie jak **Obrazy**. Kliknij jedną z nich, żeby do niej przejść. Puste części karty mają **+**, w tej kolejności: **Konfiguracja gracza**, **Obrazy**, **Kolory**, **Głos**, **Profil Conversation**, **Statystyki Roleplay**, **Tryb Game** i **Zaawansowane**. Kliknij jedną, żeby dodać ją do strony.

Gdy wpisujesz tag w polu **+ tag**, pod nim pojawiają się pasujące tagi używane już w bibliotece: kliknij jeden (albo naciśnij <kbd>↓</kbd> i <kbd>Enter</kbd>), żeby dodać go w istniejącej pisowni. Tag wpisany inną wielkością liter niż istniejący przyjmuje jego pisownię.

Na tablecie albo w wąskim oknie obrazek jest mały i znajduje się obok komentarza, wiersza twórcy i tagów, a pod nim są przyciski **Przytnij**, **Generuj** i **Zastąp**. Na telefonie **Przytnij**, **Generuj** i **Zastąp** to małe przyciski z ikonami pod obrazkiem (najedź na przycisk lub przytrzymaj go, żeby zobaczyć jego nazwę); są też w menu **⋯** w prawym górnym rogu jako **Przytnij obraz**, **Wygeneruj obraz** i **Zastąp obraz**. Części karty tworzą jeden rząd przycisków przewijany w poziomie, a części z **+** drugi, więc pierwsze pole jest blisko góry ekranu.

### Inspektor w bardzo szerokim oknie

W bardzo szerokim oknie (od około 2560 pikseli, przy otwartym prawym pasku bocznym) pola karty zachowują szerokość wygodną do czytania, a obok nich pojawia się **Inspektor**. Ma cztery zakładki:

- **Podgląd** pokazuje, jak czyta się kartę: pierwszą wiadomość jako wiadomość czatu, z `{{char}}` i `{{user}}` uzupełnionymi dla aktywnej persony (strzałki przełączają alternatywne powitania), a potem **Opis**, **Osobowość**, **Scenariusz** i **Wygląd**. Sekcja **Czaty z tą postacią** wymienia ostatnie czaty z nią; **Otwórz obok** otwiera wybrany czat w [widoku podzielonym](../home/tabs-and-drafts.md#split-view-two-pages-at-once) obok edytora.
- **Tokeny** wymienia każde pole promptu z szacowaną liczbą tokenów, taką samą jak pod tym polem, oraz sumę. Czat zaczyna się od jednego powitania, więc suma uwzględnia tylko najdłuższe.
- **Wersje** to historia wersji karty, ta sama lista co w sekcji **Szczegóły**.
- **Lorebooki** wymienia lorebooki powiązane z kartą, z przyciskami **Otwórz** i **Otwórz obok**, oraz liczbę wpisów wbudowanego lorebooka. **Zarządzaj lorebookami** przenosi do sekcji **Lorebook** karty.

Inspektor pokazuje wpisany tekst, niezależnie od tego, czy jest zapisany. **Ukryj panel** zamyka go, a edytor jest wyśrodkowany i ma taką samą szerokość jak pozostałe edytory; **Pokaż panel** przywraca go. Marinara pamięta ten wybór dla edytora postaci i persony. W mniejszych oknach oraz po obu stronach widoku podzielonego Inspektora nie ma, a edytor wygląda tak jak wcześniej.

Nic nie zapisuje się samo. Jeśli opuszczasz edytor z niezapisanymi zmianami, Marinara najpierw pyta: **Zapisz**, **Nie zapisuj** albo **Edytuj dalej**. Jeśli strona przeładuje się przed zapisem, edytor oferuje odzyskanie niezapisanych zmian przez **Przywróć** albo **Odrzuć**.

Części, które mają własne przewodniki:

| Część | Przewodnik |
| --- | --- |
| **Konfiguracja gracza** | [Konfiguracja gracza](interactive-onboarding.md) |
| **Profil Conversation** | [Profile w trybie Conversation Mode](../conversation/profiles.md) |
| **Lorebook postaci** | [Podpinanie lorebooków do postaci](../lorebooks/linking-to-characters.md) |
| **Obrazy** | [Sprite'y postaci](sprites.md) i [Galerie postaci i person](galleries.md). Zobacz niżej [Obrazy](#images). |
| **Kolory** i **Statystyki Roleplay** | [Kolory postaci i Statystyki Roleplay](colors-and-stats.md) |

Poniższe sekcje omawiają **Szczegóły**, **Karta**, **Obrazy**, **Głos** i **Zaawansowane**, a do tego awatary i historię wersji.

## Obrazy

Sekcja **Obrazy** zbiera wszystko, co dotyczy wyglądu postaci na obrazach. Przyciski u góry przenoszą do poszczególnych części:

- **Arkusz postaci**: obraz referencyjny postaci. Kliknij **Zarządzaj**, żeby go utworzyć, wgrać lub wybrać, i włącz **Użyj jako obrazu referencyjnego**, żeby miał pierwszeństwo przed awatarem podczas generowania obrazów. Zobacz [Arkusz postaci](sprites.md#character-sheet).
- **Instrukcje selfie**: opcjonalne wskazówki dla selfie tej postaci w trybie Conversation, takie jak styl zdjęć lub miny. Noodle i Slurp też mogą ich używać, jeśli włączysz to w ich ustawieniach. Zobacz [Selfie](../conversation/selfies.md).
- **Sprite'y**: wyrazy twarzy, sprite'y całej sylwetki i klipy do rozmów. Zobacz [Sprite'y postaci](sprites.md).
- **Galeria**: obrazy i filmy przechowywane z postacią. Zobacz [Galerie postaci i person](galleries.md).

Sekcja **Obrazy** persony ma te same części z wyjątkiem pola **Instrukcje selfie**.

## Szczegóły

**Szczegóły** zbierają dane o tożsamości karty i jej porządkowaniu. Pomagają sortować, udostępniać i śledzić kartę. Większość z nich nie trafia do AI.

- **Character ID**. Wartość tylko do odczytu. Pojawia się po zapisaniu karty. Kliknij **Copy** (kopiowanie), żeby ją skopiować.
- **Name**. Wyświetlana nazwa. W promptach to `{{char}}`, symbol zastępczy, który Marinara zamienia na nazwę postaci.
- **Other names** (inne nazwy). Przezwiska, pełne imiona i nazwiska lub tytuły, których używa postać, np. `Clark Kent, Kal-El, Mr. Kent`. Wpisz je po przecinku i naciśnij <kbd>Enter</kbd> albo kliknij **Add** (dodaj). W czatach Roleplay mogą przybierać kolor imienia, a Character Tracker łączy postać śledzoną pod jednym z tych imion z jej kartą. Zobacz [Kolory postaci](colors-and-stats.md#the-three-colors).
- **Creator**. Osoba, która stworzyła kartę, podawana jako autor przy udostępnianiu.
- **Wersja**. Numer wersji karty, na przykład `1.0`, który trafia do eksportowanych kart (Chub go pokazuje). Nowa karta zaczyna od `1.0`. W dowolnej chwili możesz samodzielnie wpisać numer. Przy włączonym przełączniku **Historia wersji** numer rośnie o jeden krok (1.0 → 1.1) tylko wtedy, gdy użyjesz **Zapisz wersję** u góry edytora. **Zapisz** zachowuje numer. Nic innego go nie zmienia: ani utworzenie karty czy ustawienie pierwszego obrazka, ani zmiany zapisane w edytorze karty w czacie, ani agenci, Professor Mari, importy czy eksporty. Historia wersji zachowuje wcześniejsze wersje tylko przy włączonym przełączniku. Przy wyłączonym przełączniku numer pozostaje bez zmian, a **Zapisz wersję** jest ukryte.
- **Talkativeness**. Suwak od 0 do 100 procent. Decyduje o tym, jak często ta postać odzywa się na czatach grupowych. Domyślnie 50 procent.
- **Tags**. Wpisz tagi w polu dodawania tagu i naciśnij <kbd>Enter</kbd> albo kliknij **Add** (dodaj). Kilka tagów rozdziel przecinkami. Pole proponuje tagi używane już w bibliotece, od najczęściej używanych. Pojedynczy tag usuwa jego X, a wszystkie naraz przycisk **Usuń wszystkie**.
- **Notatki twórcy**. Prywatne notatki, które nigdy nie trafiają do AI.

**Podziel opis na pola** to przycisk pod polem **Wersja**. Przenosi oznaczone etykietami fragmenty tekstu (osobowość, wygląd, historia postaci, scenariusz, zasady, przykładowy dialog) z pola **Opis** do ich własnych pól. Najpierw widzisz krótkie podsumowanie, a jego zastosowanie zapisuje kartę, zachowując niepodzieloną kartę w historii wersji. Przycisk jest nieaktywny, gdy pole **Opis** jest puste.

Tutaj znajduje się też panel **Historia wersji**. Zobacz [Historia wersji](#version-history).

## Karta

**Karta** to główne miejsce pisania. **Opis** oraz **Dialogi i powitania** są zawsze widoczne. Pozostałe pola początkowo mają postać przycisków **+** w jednym rzędzie na końcu sekcji **Karta**, pod ostatnim polem: **+ Podsumowanie**, **+ Osobowość**, **+ Historia postaci**, **+ Wygląd**, **+ Garderoba**, **+ Scenariusz**, **+ Publiczne podsumowanie** i **+ Przykładowy dialog**. Pole, które zawiera już tekst, jest od razu widoczne jako pole. Kliknij jeden z przycisków, żeby dodać pole. Każde pole pokazuje szacowaną liczbę tokenów.

| Pole | Co wpisać | Trafia do AI |
| --- | --- | --- |
| **Summary** (podsumowanie) | Krótki opis do biblioteki i podglądu karty. | Nie |
| **Description** | Ogólna tożsamość i rola postaci. | W każdym prompcie |
| **Personality** | Temperament, sposób mówienia, typowe zachowania. | Tak |
| **Backstory** | Historia, pochodzenie, ważne relacje. | Tak |
| **Appearance** | Wygląd, ubiór, szczegóły wizualne. Służy też jako zalążek promptu do awatara AI. | Tak |
| **Scenario** | Domyślna sytuacja wyjściowa nowych czatów z tą postacią. | Tak |
| **Publiczne podsumowanie** | Karta bez prywatnych informacji. | Tylko tam, gdzie wymaga tego makro albo ustawienie |

**Publiczne podsumowanie** to to, co pozostałe postacie mogłyby zobaczyć lub wiedzieć o postaci: wygląd, sposób bycia, rola, reputacja i relacje, które nie są tajemnicą. Pomiń sekrety, wewnętrzne myśli, prywatną historię i instrukcje odgrywania postaci. Nigdy nie jest wysyłane jako część karty tej postaci. Prompt czyta je tylko tam, gdzie umieścisz makro `{{publicFace}}` albo `{{personaPublicFace}}` dla swojej persony. Zobacz [Makra promptów](../prompts/macros.md#identity-character-and-persona-macros). W grupowym czacie Roleplay z odpowiedziami Individual opcja **Podsumowania publiczne innych** wysyła je do tur pozostałych postaci. Zobacz [Więcej ustawień Individual](../chats/group-chats.md#more-individual-settings). Agent, którego źródło **Postacie** lub **Persona** jest ustawione na **Publiczne podsumowanie**, czyta je zamiast karty. Zobacz [Inne ustawienia](../agents/custom-agents.md#other-settings). Przy włączonym **Wysyłaj podsumowania publiczne** funkcja Impersonate w trybie Roleplay czyta je zamiast karty. Zobacz [Ustawienia Impersonate](../chats/guided-and-impersonate.md#the-impersonate-settings).

Sekcja **Wygląd** ma dwie zakładki: **Proza** i **Tagi obrazów**. **Proza** to sam tekst opisu wyglądu. **Tagi obrazów** zawierają krótkie tagi do promptów obrazów, na przykład słowo wyzwalające LoRA (słowo kluczowe, które włącza własny styl obrazu). Wpisanie tagów zaznacza **Używaj do promptów obrazów**, a kropka na zakładce pokazuje, że są używane. Gdy to pole jest zaznaczone, a tagi wpisane, prompty obrazów używają ich dokładnie w zapisanej formie, a proza zostaje jako kontekst w tle. Odznacz je, żeby zachować tagi bez używania ich: prompty obrazów wracają wtedy do zakładki **Proza**. Z tagów wypełnia się też wstępnie prompt awatara AI. Narrator zawsze widzi tekst z zakładki **Proza**. Sekcja **Obrazy** odsyła tutaj przyciskiem **Przejdź do wyglądu**. Zakładka ma własną różdżkę. Zobacz [Tagi obrazów z różdżki](#image-tags-from-the-wand).

Pod tagami pole **Tagi negatywne** wymienia cechy, z którymi postać nigdy nie powinna być rysowana, na przykład `bangs` dla postaci, której długie włosy ciągle dostają grzywkę. Korzysta z tego samego pola **Używaj do promptów obrazów**: wpisanie tagów negatywnych też je zaznacza. Jeśli tagi powyżej pozostaną puste, prompty obrazów nadal używają pola **Proza**, razem z tagami negatywnymi. To, gdzie trafiają, zależy od obrazu:

- **NovelAI z promptami dla poszczególnych postaci**: do promptu negatywnego tej postaci, więc pozostałe postacie zachowują grzywki.
- **Tylko ta postać na obrazie** (ilustracja, selfie, awatar, portret trackera): do promptu negatywnego obrazu.
- **Kilka postaci przy innym modelu obrazów**: są pomijane we wspólnym prompcie negatywnym, który dotyczyłby wszystkich. Illustrator nadal pilnuje, żeby tych cech nie było na obrazie.

W przypadku agenta Illustrator zależą od opcji **Dołączaj wygląd z karty**. Zobacz [Illustrator](../media/illustrator-agent.md).

Sekcja **Dialogi i powitania** ustala, jak zaczyna się czat i jak brzmi postać:

- **Pierwsza wiadomość**. Wiadomość otwierająca nowy czat w trybie Roleplay. Czaty w trybach Conversation i Game nie zaczynają się od powitania.
- **Alternatywne powitania**. Dodatkowe wiadomości otwierające. W nowym czacie w trybie Roleplay stają się innymi wersjami (swipe'ami) pierwszej wiadomości, więc możesz przełączyć się na wybraną. Kontrolki w górę i w dół zmieniają ich kolejność, a X usuwa wybrane powitanie. Pierwsza wiadomość to powitanie nr 1, więc pierwsze alternatywne to powitanie nr 2. Puste alternatywne powitanie jest usuwane przy zapisie.
- **Powitania tylko dla grup**. Widoczne tylko wtedy, gdy karta je ma (karty V3 mogą je zawierać). Autor karty napisał je z myślą o czatach grupowych. Możesz je edytować lub usuwać; pozostają w karcie i jej eksportach, ale nowe czaty w aplikacji Marinara Engine zaczynają się od pierwszej wiadomości albo alternatywnego powitania.
- **Przykładowy dialog**. Przykładowe wymiany zdań, które uczą głosu postaci. Wymiany rozdzielaj znacznikiem `<START>`, a jako symboli zastępczych używaj `{{user}}` i `{{char}}`.

```text
<START>
{{user}}: Hello!
{{char}}: *waves excitedly* Hey there!
```

Powitania i przykładowe wiadomości mogą pokazywać obrazy z galerii postaci. Zobacz [Ponowne używanie obrazu z galerii w wiadomościach i powitaniach](galleries.md#reuse-a-gallery-image-in-messages-and-greetings). Gdy powitania pokazują obrazy z innych stron internetowych, przycisk **Save images locally** (zapisanie obrazów lokalnie) zachowuje ich kopię w galerii. Zobacz [Zapisywanie obrazów z sieci w powitaniach](galleries.md#save-web-images-from-greetings).

### Generowanie pola karty różdżką

Pola **Podsumowanie**, **Opis**, **Osobowość**, **Historia postaci**, **Wygląd** (obie zakładki), **Scenariusz**, **Publiczne podsumowanie**, **Przykładowy dialog**, **Pierwsza wiadomość** i każde **Alternatywne powitanie** mają nad polem przycisk z samą ikoną różdżki. Jego podpowiedź wskazuje pole, które wypełnia.

Zanim zaczniesz: skonfiguruj działające połączenie tekstowe. Zobacz [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md).

1. Wpisz w polu pomysły, które chcesz zachować, na przykład `smart, scientist, handsome`, albo zostaw je puste.
2. Uzupełnij inne pola karty, które AI ma wykorzystać jako punkt odniesienia. Nie musisz najpierw zapisywać.
3. Kliknij różdżkę pola. Marinara prosi o 100-300 słów dla tego pola (40-150 dla pola **Osobowość**, które jest zwięzłym podsumowaniem), używając twojego tekstu jako punktu wyjścia. Podpowiedź różdżki pokazuje zakres. Przykładowy dialog prosi o przykładowe wymiany zdań. **Pierwsza wiadomość** i każde **Alternatywne powitanie** proszą o jedną wiadomość otwierającą, która pozostawia ci swobodę odpowiedzi. **Publiczne podsumowanie** nie ma zakresu liczby słów: jego różdżka przepisuje resztę karty bez prywatnych części, więc długość zależy od karty. W zakładce **Tagi obrazów** pola **Wygląd** różdżka zamiast tego zamienia opis wyglądu z karty w jeden wiersz tagów obrazów. Zobacz [Tagi obrazów z różdżki](#image-tags-from-the-wand).
4. Popraw wynik, a potem kliknij **Save**.

Różdżka używa domyślnego połączenia tekstowego agentów, a jeśli go nie ma, domyślnego połączenia tekstowego. Skonfigurowane zapasowe połączenie agentów nadal obowiązuje.

Różdżka zastępuje tylko wybrane pole w niezapisanej wersji roboczej. Jeśli generowanie się nie powiedzie, twój tekst zostaje. Jeśli podczas oczekiwania edytujesz to pole albo przełączysz się na inną kartę, spóźniony wynik nie nadpisze twojej pracy. Do używania różdżki nie potrzebujesz asystentki Professor Mari.

#### Tagi obrazów z różdżki

Różdżka w **Tagi obrazów** pola **Wygląd** tworzy tagi z opisu wyglądu karty, głównie **Wygląd**, i zaznacza **Używaj do promptów obrazów**.

- Istniejące tagi niewyjaśnione w opisie, np. wyzwalacz LoRA, pozostają bez zmian na początku.
- Dalej są nowe: `1girl`, `1boy` lub `1other`, potem stałe cechy ciała, włosów, oczu, skóry, twarzy i znaków szczególnych. Bez zachowanych tagów wiersz zaczyna `1girl`, `1boy` lub `1other`.
- Nowe tagi są angielskie, małymi literami i po przecinkach, w stylu Danbooru (serwisu obrazów anime, którego tagów uczyło się wiele modeli).
- Obejmują tylko cechy z karty, bez ubrań, mimiki, póz i miejsc, bo zmieniają się między scenami.

Tagi tworzy model, nie lista prawdziwych tagów Danbooru, więc model obrazów może nie znać sformułowania. Sprawdź i popraw przed zapisem.

## Dodawanie awatara

Awatar to obrazek pokazywany przy postaci na czacie i w bibliotece.

### Wgranie obrazka

1. Kliknij **Prześlij** na kafelku obrazka w lewym górnym rogu edytora.
2. Wybierz plik obrazu. Nowy obrazek pojawia się od razu.

Gdy postać ma awatar, w sekcji **Szczegóły** pojawia się narzędzie kadrowania awatara. Pozwala przesuwać lub powiększać obraz w jego okręgu albo usunąć awatar.

### Generowanie awatara przez AI

Zanim zaczniesz: dodaj połączenie do generowania obrazów. Przycisk awatara AI pojawia się dopiero wtedy, gdy takie połączenie istnieje. Zobacz [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md).

1. Najedź na kafelek awatara i kliknij przycisk różdżki. Otwiera się okno **Generate Character Avatar** (generowanie awatara postaci).
2. Wybierz połączenie w polu **Image Generation Connection** (połączenie do generowania obrazów).
3. Przejrzyj lub popraw pole **Prompt awatara**. Prompt zaczyna się od tagów z zakładki **Tagi obrazów** w sekcji **Wygląd**, gdy zaznaczono **Używaj do promptów obrazów** i wpisano tagi. W przeciwnym razie korzysta z pola **Wygląd**, potem **Opis**, a potem **Osobowość**, zależnie od tego, które pierwsze zawiera tekst.
4. Jeśli karta ma już awatar, można zaznaczyć pole wyboru **Use current avatar as a reference** (użycie bieżącego awatara jako referencji).
5. Kliknij **Generate** (generuj). Żeby spróbować ponownie, kliknij **Regenerate**.
6. Kiedy wynik ci się podoba, kliknij **Use Avatar** (użycie awatara).

Rozmiar obrazka pochodzi z kanwy **Portrety** w **Biblioteka → Konfiguracje czatu → Ustawienia obrazów → Kanwy**. Domyślnie wynosi 1024 na 1024. Jeśli opcja **Przeglądaj prompty przed wysłaniem** jest włączona, przed każdym żądaniem pojawia się krok przeglądu promptu.

## Głos

Sekcja **Głos** ustala, jak brzmi postać podczas odczytywania tekstu przez syntezę mowy.

- **Voice**. Głos tej postaci. Zmiana zapisuje się od razu, bez klikania **Save**. To samo ustawienie co wiersz tej postaci w ustawieniach zadania **Głos** w panelu **Połączenia**. Puste pole oznacza głos domyślny. Jeśli karta o pasującej nazwie, na przykład oryginał kopii AU, ma głos, w pustym polu widać nazwę tego głosu, bo ta karta również z niego korzysta.
- **Preview** (Odsłuchaj). Odtwarza krótką kwestię tym głosem. Pada w niej nazwa postaci albo, jeśli jest ustawiona, nazwa z pola **Phonetic name** (nazwa fonetyczna).
- **Phonetic name**. Opcjonalny zapis, który służy wyłącznie do poprawienia wymowy. Należy do karty, więc kliknij **Save**, żeby go zachować.

Kiedy funkcja Text to Speech jest wyłączona albo wszystkie postacie mają jeden wspólny głos, w miejscu pola **Voice** pojawia się krótka uwaga. Przy jednym wspólnym głosie uwaga proponuje przycisk **Use a voice per character** (osobny głos dla każdej postaci). Przycisk **Open Text to Speech settings** (otwarcie ustawień syntezy mowy) otwiera ustawienia zadania **Głos** w panelu **Połączenia**. Zobacz [Konfiguracja syntezy mowy (TTS)](../media/tts-setup.md).

## Zaawansowane

Sekcja **Zaawansowane** zawiera ustawienia promptu. Dla zwykłej postaci zostaw je puste. Działają w trybach Conversation, Roleplay i Game. W trybach Conversation i Game preset dostarcza tylko prompt trybu (swój prompt Conversation albo Game). Nie wyłącza instrukcji po historii ani promptu na głębokości danej postaci.

- **Prompt systemowy**. Instrukcje konkretnej postaci dodawane przez blok postaci aktywnego presetu, kontekst postaci w trybie Conversation albo kartę postaci w trybie Game. Nie zastępuje głównego promptu systemowego czatu, z wyjątkiem działania znanego z SillyTavern: w czacie Roleplay z jedną postacią prompt systemowy zawierający `{{original}}` zastępuje **Main Prompt** presetu, a `{{original}}` oznacza tekst Main Prompt.
- **Post-History Instructions**. Tekst umieszczany po historii czatu, tuż przed tym, jak AI zacznie pisać, na przykład "Stay in character".
- **Prompt na głębokości**. Tekst wstawiany do historii czatu. **Głębokość** określa, ile wiadomości wstecz: 0 oznacza miejsce tuż po najnowszej wiadomości. Domyślna wartość to 4. **Rola** to **System**, **Użytkownik** albo **Asystent**. Domyślnie System. Gdy opcja **Przetwarzanie końcowe wiadomości** ma wartość **Łącz wiadomości o tej samej roli** (domyślną), prompt na głębokości z rolą System jest wysyłany wewnątrz wiadomości, za którą wypada – twojej albo AI; zobacz [Podgląd promptu](../chats/peek-prompt.md).

Sekcja **Skrypty regex** zbiera skrypty typu znajdź i zamień, działające tylko dla tej jednej postaci. Zobacz [Skrypty regex](../extending/regex-scripts.md).

## Alternatywne pola w wybranych czatach

Wariant pola daje tej samej postaci inny opis, wygląd, historię lub inny szczegół w wybranych czatach, podczas gdy pozostałe zachowują oryginał. Każde z ośmiu pól karty ma pod sobą przycisk **Dodaj alternatywne pole**. Pole, którego jeszcze nie dodano, nie ma tego przycisku: najpierw kliknij jego przycisk **+** na końcu sekcji **Karta** (na przykład **+ Historia postaci**).

1. Kliknij **Dodaj alternatywne pole** pod polem, dla którego chcesz utworzyć wariant. Marinara kopiuje tekst pola do nowego wariantu.
2. Opcjonalnie: kliknij jego tytuł, na przykład **Historia postaci – alternatywa 1**, i wpisz nazwę, na przykład `Young`. Nazwa może mieć najwyżej 60 znaków. Zostaw nazwę pustą, żeby zachować numerowany tytuł.
3. Edytuj wariant. Ma własną różdżkę, która traktuje tekst wariantu jako punkt wyjścia i nie zmienia oryginalnego pola.
4. Otwórz **Active in 0 chats** (aktywne w 0 czatach) i zaznacz czaty, które mają go używać. Lista zawiera tylko czaty z tą postacią.
5. Kliknij **Save**.

Możesz też wybrać wariant z poziomu czatu. Otwórz **Ustawienia czatu** i rozwiń **Warianty pól karty**. Sekcja wymienia personę czatu i każdą postać w czacie, która ma warianty, z jednym menu na pole. Wybierz **Oryginał** albo wariant po nazwie. Karta zapisuje się od razu, a wybór obowiązuje od następnej odpowiedzi. Sekcja jest ukryta, gdy nikt w czacie nie ma wariantów.

Zasady:

- Czat może używać tylko jednego wariantu danego pola. Zaznaczenie czatu w innym wariancie albo wybranie innego wariantu w Ustawieniach czatu przenosi go tam.
- Bez zaznaczonych czatów wariant pozostaje nieaktywny na później.
- Pusty wariant czyści to pole w swoich czatach.
- Wariant pola **Wygląd** ma własne zakładki **Proza** i **Tagi obrazów**, z własnym polem **Tagi negatywne**. W jego czatach jego tagi i tagi negatywne zastępują tagi karty. Gdy tagi są puste lub odznaczone, prompty obrazów używają prozy wariantu, nigdy tagów karty. Nowy wariant kopiuje też tagi karty. Jego zakładka **Tagi obrazów** ma własną różdżkę, która czyta prozę i tagi wariantu.
- Nadpisania scenariusza i wyglądu do obrazów ustawione dla konkretnego czatu nadal mają pierwszeństwo.
- Warianty pola **Summary** pozostają metadanymi i nie trafiają do AI.
- Jeśli postać opuści czat, jej przypisanie zostaje wstrzymane i wznawia się po ponownym dodaniu postaci.
- Eksport, import i duplikowanie karty oraz konwersja między postaciami a personami zachowują tekst wariantów, ale czyszczą zaznaczenia czatów. Kopie zapasowe całego profilu zachowują zaznaczenia.

Aby usunąć wariant, kliknij jego przycisk kosza, potwierdź **Delete** (usunięcie), a potem kliknij **Save**. Jego czaty wracają do oryginalnego pola. Usunięcie wariantu nigdy nie usuwa oryginalnego pola.

## Ubieranie postaci za pomocą garderoby

Sekcja **Garderoba** znajduje się tuż pod polem **Wygląd** w zakładce **Karta**. Przechowuje wyglądy, które można wybrać w czacie bez kopiowania całego pola Wygląd:

- **Strój** uzupełnia pole Wygląd. W czatach, w których postać go nosi, AI czyta Wygląd, a po nim `Outfit (name): …`.
- **Przemiana** zastępuje pole Wygląd, na przykład formą wilkołaka, wzmocnioną formą albo przebraniem. AI czyta `Form (name): …` zamiast pola Wygląd, a domyślny strój również zostaje zdjęty. Nadal można nałożyć na to strój wybrany w czacie.

Element bez prozy też się liczy. AI czyta zamiast niej jego opis, a jeśli go nie ma – zaznaczone tagi obrazów, na przykład `Outfit (Pyjamas): striped flannel pyjamas`, albo `Current outfit: name`, jeśli nie ma żadnego z tych tekstów. Przemiana bez prozy nie zastępuje pola Wygląd: Wygląd karty i domyślny strój pozostają, a za nimi pojawia się wiersz przemiany. Wygląd, który składa się tylko z nazwy i folderu sprite'ów, nie przepada.

Nic się nie zmienia, dopóki czat nie wybierze któregoś elementu, więc zwykła gra działa tak jak wcześniej. Jedynym wyjątkiem jest opisany niżej **domyślny strój**.

1. Kliknij **Dodaj strój** albo **Dodaj przemianę**.
2. Opcjonalnie: kliknij tytuł, na przykład **Strój 1**, i wpisz nazwę, taką jak `Pyjamas`. Nazwy mogą mieć najwyżej 60 znaków.
3. Opcjonalnie: wpisz jednowierszowy **Opis**, na przykład `white terry bathrobe`, o długości do 120 znaków. Pojawia się pod menu elementu w **Ustawienia czatu › Garderoba**, a Character Tracker czyta go, żeby wybrać element. Historia widzi go w krótkim przypomnieniu `<current_wardrobe>`, gdy element jest używany albo gdy przywoła go tag będący słowem kluczowym (zobacz niżej **Tagi jako słowa kluczowe**).
4. Opisz jego wygląd w zakładce **Proza** albo zapisz kilka słów i pozwól różdżce dokończyć opis (zobacz niżej **Uzupełnianie elementu różdżką**). W dowolnej chwili możesz przełączać między **Strój** a **Przemiana**; **?** obok przełącznika wyjaśnia oba rodzaje.
5. Opcjonalnie: otwórz **Tagi obrazów** i dodaj tagi oraz **Tagi negatywne** do promptów obrazów, tak jak w polu Wygląd.
6. Opcjonalnie: wybierz folder sprite'ów w sekcji **Sprite'y**, na przykład folder `Pyjamas`. Menu wymienia foldery wyrazów twarzy i całej sylwetki; folder twarzy i folder całej sylwetki o tej samej nazwie stanowią jedną opcję, a folder zawierający tylko jeden rodzaj ma odpowiednie oznaczenie, na przykład `Beach (full-body only)`. Foldery tworzysz w zakładce **Obrazy**, w sekcji **Sprite'y**.
7. Opcjonalnie: otwórz **Obrazy** i kliknij **Dodaj obraz**, żeby dodać do czterech obrazów wyglądu, każdy z podpisem, albo **Wygeneruj z AI**, żeby narysować obraz (zobacz niżej **Generowanie obrazu elementu**).
8. Opcjonalnie: w sekcji **Tagi** wpisz etykiety, takie jak `date, sportswear`, i naciśnij Enter albo kliknij **Dodaj**. Lista pod polem proponuje tagi z innych elementów karty. Kliknij tag, żeby stał się **słowem kluczowym**: podświetli się i pokaże klucz. Zobacz niżej **Tagi jako słowa kluczowe**.
9. Opcjonalnie, tylko dla strojów: kliknij gwiazdkę obok przycisku usuwania, żeby ustawić **domyślny strój** karty. Tylko jeden strój może być domyślny; oznaczenie innego przenosi to ustawienie.
10. Kliknij **Zapisz**.

Aby skopiować garderobę do innej karty, otwórz menu **⋯** obok nagłówka **Garderoba**. **Eksportuj JSON** zapisuje stroje i przemiany tej karty w pliku JSON (**Eksportuj JSON z obrazami (N)** dołącza też ich obrazy). **Importuj plik JSON...** wczytuje plik garderoby z aplikacji Marinara lub Slurp, a **Wklej JSON...** przyjmuje wklejony JSON. W obu przypadkach lista otwiera się bezpośrednio w sekcji Garderoba, gdzie możesz wybrać elementy do dodania. Następnie kliknij **Zapisz**.

**Uzupełnianie elementu różdżką**: różdżka na końcu wiersza **Proza** i **Tagi obrazów** otwartego elementu przepisuje ten element; nigdy nie tworzy nowego. Utwórz element, naszkicuj kilka szczegółów, na przykład nazwę `outfit a for beach` i wiersz prozy, a potem kliknij różdżkę. W zakładce **Proza** tworzy nazwę, **Opis** i prozę na podstawie dotychczasowej treści elementu, z polami **Opis** i **Wygląd** karty jako odniesieniem. Strój zawiera tylko to, co postać nosi i ma przy sobie; przemiana – cały zmieniony wygląd. Nazwa, która brzmi już jak ostateczna, na przykład `Beach bikini set`, zostaje; robocza jest zastępowana. W zakładce **Tagi obrazów** różdżka tworzy tagi elementu: tagi ubrań dla stroju, bo tagi samej karty opisują już ciało, albo cały wygląd dla przemiany, której tagi zastępują tagi karty. Istniejące tagi, których nie wyjaśnia tekst elementu, takie jak wyzwalacz LoRA, pozostają na początku, a **Tagi negatywne** nie zmieniają się. Różdżka używa tego samego połączenia co różdżka karty (zobacz [Pisanie pola karty różdżką](#write-a-card-field-with-the-wand)) i zmienia tylko niezapisaną kopię roboczą. Jeśli w trakcie pracy zmienisz te pola albo przełączysz kartę, spóźniony wynik nie nadpisze twojej pracy.

**Generowanie obrazu elementu**: w sekcji **Obrazy** elementu kliknij **Wygeneruj z AI**. Otwiera się generator awatara z kadrem od głowy do stóp, żeby pokazać cały strój. Prompt jest wypełniany tak, jak wysłałby go czat używający tylko tego elementu: **Wygląd**, a po nim strój, albo sama przemiana, w postaci tagów obrazów, jeśli karta ich używa, wraz z tagami negatywnymi. Awatar karty jest proponowany jako referencja podobieństwa. Kliknij **Add to Pictures** (dodaj do obrazów), żeby dodać wynik do obrazów elementu, gdzie możesz dodać podpis albo zaznaczyć **Awatar podczas noszenia**.

**Domyślny strój** to ubranie postaci w czacie, w którym nie wybrano stroju, na przykład jej codzienny ubiór. Działa jak wybrany strój: AI czyta go po polu Wygląd, a jego tagi obrazów, folder sprite'ów i obrazy referencyjne są używane. Działa jednak dyskretnie: wybrany strój jest dodatkowo przypominany AI po historii czatu, żeby narrator o nim nie zapomniał, a domyślny nie, więc historia może swobodnie zmieniać ubrania. Wybranie innego stroju w czacie zastępuje go; ponowne wybranie **Domyślny (nazwa)** go przywraca. **Brak** całkowicie zdejmuje strój, także domyślny, więc czat czyta pole Wygląd karty w zapisanej formie. Aktywna przemiana z prozą też zdejmuje domyślny strój, bo wprowadza własny wygląd, z ubraniem lub bez. Menu wymienia też domyślny strój pod jego własną nazwą: wybranie go w tym miejscu nakłada go jako pełny strój, razem z przypomnieniem, i pozostaje on założony pod każdą przemianą.

**Tagi jako słowa kluczowe** przywołują stroje i przemiany, które postać ma, ale których nie używa, gdy pasują do rozwoju historii. Gdy jedna z dwóch ostatnich wiadomości wymienia słowo kluczowe (jako całe słowo, bez względu na wielkość liter), notatka `<current_wardrobe>` wymienia ten element z opisem, na przykład `Saved outfits Miyu owns that fit the scene, to use only if the story calls for a change` albo `Forms Miyu can take that fit the scene, to use only if the story calls for one`. W każdej turze wymienia najwyżej trzy elementy na postać; gdy pasuje więcej, na przykład kilka strojów `casual`, pojawiają się na zmianę. Używane już elementy nigdy nie trafiają na tę listę, a same tagi nigdy nie trafiają do AI.

Żeby wybrać, co postać nosi w czacie, otwórz **Ustawienia czatu** i rozwiń **Garderoba**. Każda postać i persona z elementami garderoby dostaje menu **Strój**, a gdy karta ma przemianę – także menu **Forma**. Wybierz **Brak**, żeby zdjąć strój, albo **Pierwotna**, żeby zakończyć przemianę. Jeśli karta ma domyślny strój, menu zawiera też **Domyślny (nazwa)** – to strój używany przez czat, dopóki nie wybierzesz innego – oraz ten sam strój pod jego nazwą jako pełny wybór. Gdy wybrana jest przemiana z prozą, menu zaczyna zamiast tego od **Brak**, bo przemiana zdejmuje dyskretnie używany domyślny strój. Każde menu czyści tylko swój wybór, więc karta wraca do zapisanej postaci po wyczyszczeniu obu. Wybór zapisuje się w czacie, nie w karcie, i obowiązuje od następnej odpowiedzi.

Character Tracker może zmieniać strój i formę za ciebie. Włącz **Zmieniaj stroje i formy na podstawie fabuły** w jego ustawieniach **Garderoba**. Gdy w odpowiedzi postać zmienia ubranie lub się przemienia, tracker wybiera pasujący strój lub formę z garderoby tej postaci, a krótki komunikat informuje o zmianie. Może też zdjąć strój, gdy ubrania nie opisuje żaden z zapisanych strojów (szlafrok po prysznicu): postać nosi wtedy to, co tracker wpisze w jej polu **Strój**, również bez domyślnego stroju. Wskazanie domyślnego stroju po nazwie przywraca go dyskretnie, a przy przemianie z prozą nakłada go jako jawny wybór. Zakończenie przemiany przywraca pierwotną formę. Tracker nigdy nie zmienia persony: do tego włącz to samo ustawienie w **Persona Stats**, który zmienia strój i formę persony w taki sam sposób. Persona będąca też jedną z postaci czatu pozostaje pod opieką Character Tracker. Nazwa, która nie pasuje do żadnego elementu, pozostawia wybór bez zmian. Zablokuj pole **Strój** postaci w trackerze, żeby zachować jej strój, albo pole **Wygląd**, żeby zachować formę. Narrator widzi nowy strój od następnej odpowiedzi. Swipe ani ponowne wygenerowanie odpowiedzi nie cofają zmiany; wybierz strój ponownie w sekcji **Garderoba**, jeśli chcesz go przywrócić.

Jak korzystają z tego prompty obrazów:

- Gdy karta używa pola **Tagi obrazów**, zaznaczone tagi stroju trafiają po nich. Bez zaznaczonych tagów dodawana jest zamiast nich proza stroju. Jego **Tagi negatywne** są dodawane do tagów karty.
- Zaznaczone tagi przemiany i jej tagi negatywne zastępują tagi karty. Bez nich prompty obrazów używają prozy przemiany, nigdy tagów karty. Przemiana bez prozy i zaznaczonych tagów zachowuje tagi karty.
- Opis sceny, w tym wiersz stroju agenta Character Tracker, nadal ma pierwszeństwo przed garderobą.

Jak korzystają z tego sprite'y: gdy w czacie używany jest element z folderem sprite'ów, czat od razu pokazuje sprite'y z tego folderu oraz folderu drugiego rodzaju (wyrazów twarzy albo całej sylwetki) o tej samej nazwie. **Expression Engine** też wybiera spośród nich. Dla stroju wyraz twarzy, którego brakuje w folderze, pochodzi ze sprite'ów bez folderu, a jeśli go tam nie ma – z innego folderu. Przemiana pokazuje tylko sprite'y ze swojego folderu; dopiero gdy nie ma w nim żadnych twarzy albo sprite'ów całej sylwetki, pobiera je z pozostałych. Gdy używane są przemiana i strój, pierwszeństwo ma folder przemiany. Usunięty folder jest traktowany jak brak folderu. Awatar 2D zbudowany ze sprite'ów korzysta z tego samego folderu, a zapisana konfiguracja PNGTuber pokazuje wersję każdej twarzy z tego folderu, jeśli taka istnieje.

Jak korzysta z tego narrator: w czacie, w którym używany jest jakiś element, prompt kończy się krótką notatką `<current_wardrobe>` po historii czatu. Podaje każdą używaną przemianę i strój w jednym krótkim wierszu – opis albo początek prozy (na przykład `Raven has taken the "Possessed" form: white hair, red glowing eyes, horns, dark aura.`) – dla postaci i persony oraz wyjaśnia, że forma zmienia wygląd postaci, a strój zastępuje zawarte w nim ubranie. Pełny wygląd pozostaje w polu Wygląd. Dalej pojawiają się elementy przywołane przez **Tagi jako słowa kluczowe**. Czaty, w których nie używa się żadnego elementu i nie pasuje żadne słowo kluczowe, nie dostają tej notatki. Żeby umieścić notatkę w innym miejscu w trybie Roleplay, dodaj znacznik **Bieżąca garderoba** do swojego [presetu](../prompts/presets.md) i przeciągnij go tam; ukryj znacznik, żeby pominąć notatkę.

Gdy element nie jest używany, jego folder nie bierze udziału w zwykłym wyborze agenta Expression Engine: zwykłe `neutral` pokazuje sprite `neutral` bez folderu, a nie `neutral_white` stroju. Agent nadal widzi te sprite'y i może wybrać jeden po pełnej nazwie, a wyraz twarzy dostępny tylko w tym folderze nadal jest używany. Foldery niepowiązane z żadnym elementem działają jak wcześniej. W **Obrazy › Sprite'y** powiązany folder pokazuje plakietkę, na przykład **Strój · White Raven**; kliknij ją, żeby otworzyć ten element w garderobie. Z kolei przy elemencie przycisk **Pokaż White Raven w sekcji Sprite'y** pod wyborem folderu otwiera folder.

Jak korzystają z tego obrazy referencyjne: przy włączonym **Wysyłaj referencje awatarów** Illustrator, selfie i klipy (z wyjątkiem klipu rozpoczynającego się od awatara) wysyłają obrazy referencyjne noszonego stroju po awatarze albo arkuszu postaci, a pierwszy obraz referencyjny aktywnej przemiany zamiast nich. Obraz z wyłączoną opcją **Referencja do generowania obrazów** nigdy nie jest wysyłany (zobacz niżej). W przypadku agenta Illustrator zależą od opcji **Obrazy referencyjne trafiają do**, więc autor promptu też może je zobaczyć (zobacz [Illustrator](../media/illustrator-agent.md)); selfie zawsze wysyłają je do modelu obrazów, tak jak awatar. Własny obraz każdej postaci trafia jako pierwszy; obrazy strojów wypełniają pozostałe miejsca. Usługa obrazów, która zaczyna obraz od pierwszej referencji, taka jak Stability AI, dostaje tylko pierwszy obraz referencyjny przemiany. Klip, którego pierwszą klatką jest awatar, nie wysyła obrazów garderoby: zaczyna od awatara, a jeśli go nie ma – od sprite'a. Ponowne generowanie obrazu wysyła te same obrazy, w zakresie obsługiwanym przez połączenie użyte do ponownego generowania: połączenie, które zaczyna od pierwszej referencji, dostaje tylko obrazy przemian. Eksportowane karty przenoszą te obrazy. W NovelAI V5 zaznacz **Tylko strój** pod obrazem stroju, jeśli ubranie nosi na nim ktoś inny: NovelAI wykorzysta wtedy ubranie, a nie twarz tej osoby (zobacz [Dostawcy obrazów](../media/image-providers.md)).

**Obraz jako awatar**: otwórz **Obrazy** stroju lub przemiany. Możesz też kliknąć okrągły obraz w wierszu elementu, żeby je otworzyć. Pod jednym z obrazów zaznacz **Awatar podczas noszenia**. Żeby wykadrować go jak awatar, kliknij **Dostosuj kadr**. W czacie, w którym używany jest ten element, obraz zastępuje awatar postaci lub persony. Pojawia się obok wiadomości (także starszych), w nagłówku czatu i w portretach trackera. Karta zachowuje własny awatar: biblioteka pokazuje zwykły, a każdy inny czat korzysta z własnych wyborów garderoby. Aktywna przemiana ma decydujący głos. Pokazuje własny oznaczony obraz, a jeśli go nie ma – zwykły awatar, nawet gdy strój pod nią ma taki obraz. Niektóre rzeczy nadal mają pierwszeństwo. Sprite'y ekspresji mają je tam, gdzie zastępują awatary (**Awatary ekspresji**, **Używaj sprite’ów ekspresji w portretach trackera**). Tak samo portret sceny ustawiony w trackerze. Lista czatów i powiadomienia zachowują zwykły awatar.

**Awatar czy referencja – osobno dla każdego obrazu**: każdy obraz ma też opcję **Referencja do generowania obrazów**, domyślnie włączoną. Odznacz ją dla obrazu, który ma być tylko awatarem: nigdy nie trafi wtedy do generowania obrazów. Te dwie opcje są niezależne, więc prosty portret może być awatarem, a arkusz postaci z kilkoma ujęciami – referencją. W przypadku przemiany jej pierwszy obraz będący referencją zastępuje awatar lub arkusz postaci przy generowaniu obrazów.

Jak używane są tagi: oznaczają elementy dla ciebie i agentów (nie zmieniają kolejności) i nigdy nie trafiają do AI ani promptów obrazów. Zwinięty element pokazuje tagi pod nazwą. Element przyjmuje do 20 tagów po najwyżej 40 znaków; tag różniący się od istniejącego tylko wielkością liter jest pomijany. Pakiety agentów mogą wyświetlać elementy z tagami i wybierać je po tagu, na przykład strój z tagiem `date`, oraz zmieniać tagi elementu bez ruszania reszty karty. **Professor Mari** też może je czytać i zapisywać.

Presety mogą umieszczać sam strój za pomocą `{{outfit}}` i `{{personaOutfit}}`. Są puste, gdy nic nie jest używane. Pole Wygląd już zawiera strój, więc większość presetów nie potrzebuje żadnego z tych makr.

Żeby usunąć element, kliknij jego przycisk kosza, potwierdź **Usuń**, a potem kliknij **Zapisz**. Czaty, które go wybrały, przestają go używać; ich drugi wybór pozostaje.

## Historia wersji

Gdy przełącznik **Historia wersji** jest włączony, każdy zapis zmieniający kartę dodaje migawkę do panelu **Historia wersji** w sekcji **Szczegóły**, zarówno po użyciu **Zapisz**, jak i **Zapisz wersję**. Do tego czasu widnieje napis `Previous card states will appear here after the next edit.` Licznik pokazuje, ile migawek zapisano. Aktualizacja postaci z nowszej karty zawsze najpierw zapisuje migawkę, nawet przy wyłączonym przełączniku. Zobacz [Aktualizowanie posiadanej postaci](import-export.md#update-a-character-you-already-have).

Porównanie zapisanej wersji z bieżącą kartą:

1. Otwórz **Szczegóły**.
2. W panelu **Version history** kliknij zapisaną wersję. Okno porównania zestawia pola karty obok siebie i oznacza każde, które się zmieniło.

Powrót do starszej wersji:

1. Otwórz okno porównania dla tej wersji albo kliknij jej ikonę przywracania na liście.
2. Kliknij **Restore this version** (przywrócenie tej wersji) i potwierdź.

Marinara najpierw zapisuje bieżącą kartę w historii wersji (chyba że już odpowiada tej wersji), więc później da się do niej wrócić.

Inne kontrolki w panelu:

- Ikona ołówka zmienia numer wersji karty zapisany w migawce bez jej przywracania.
- Ikona kosza usuwa migawkę. Bieżąca karta się nie zmienia.
- **Reset** usuwa wszystkie zapisane migawki i ustawia wersję karty na 1.0. Marinara prosi o potwierdzenie, a tej operacji nie da się cofnąć. Przycisk **Reset** jest nieaktywny, dopóki masz niezapisane zmiany.

## Przeglądanie zmian w karcie proponowanych przez agenta

Na czacie w trybie Roleplay opcjonalny agent może zaproponować drobne poprawki w polach karty na podstawie sceny. Otwiera się wtedy okno **Review Character Card Updates** (przegląd zmian w karcie postaci), w którym decydujesz, co zostaje. Przy każdej proponowanej zmianie:

- **Zatwierdź** stosuje zmianę i dodaje wpis w historii wersji. Numer wersji pozostaje bez zmian.
- **Regenerate** prosi agenta o kolejną próbę.
- **Reject** (odrzucenie) odrzuca ją.

Jeśli tekst zmienił się od czasu zgłoszenia propozycji, aplikacja ostrzega, zanim pozwoli wymusić edycję. Jak włączyć i wyłączyć takich agentów, opisuje [Agenci: pomocnicy AI w czatach](../agents/agents-overview.md).

## Jeśli to nie zadziałało

- **Różdżka nic nie robi albo zgłasza błąd.** Sprawdź, czy masz działające połączenie tekstowe. Przy błędzie wersja robocza nigdy nie zostaje nadpisana.
- **Brak przycisku awatara AI.** Najpierw dodaj połączenie do generowania obrazów.
- **Nie da się usunąć asystentki Professor Mari.** To wbudowana postać, którą Marinara resetuje przy każdym uruchomieniu. Zobacz [Professor Mari, twoja asystentka w aplikacji](../home/professor-mari.md).

## Powiązane przewodniki

- [Persony](personas.md)
- [Importowanie i eksportowanie kart postaci](import-export.md)
- [Porządkowanie biblioteki postaci](library-organization.md)
