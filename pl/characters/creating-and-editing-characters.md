# Tworzenie i edycja postaci

Karta postaci to plik, który definiuje postać AI: kim jest, jak mówi, jak wygląda i od czego zaczyna się czat z nią. Pisze się ją w edytorze postaci. AI czyta pola karty przy każdej odpowiedzi, więc im jaśniej i konkretniej piszesz, tym spójniejsza jest postać.

<a id="create-a-character"></a>

## Tworzenie postaci

1. Otwórz **Biblioteka**, a potem **Postacie**.
2. Kliknij **Nowa postać** u góry. Nowa, niezapisana postać otwiera się jako strona, z napisem **New · not saved yet** (nowa, jeszcze niezapisana) pod imieniem. (Kafelek **Nowa postać** w siatce oferuje też szablon.)
3. Wpisz nazwę w polu **Nazwa**. Nazwa jest wymagana.
4. Kliknij **Wybierz awatar**, żeby dodać obraz. Ten krok jest opcjonalny.
5. Napisz **Opis** (kim jest postać) i **Pierwsza wiadomość** (jak zaczyna się czat Roleplay). Oba pola są tu opcjonalne.
6. Kliknij **Zapisz** u góry. Wcześniej nic się nie zapisuje.

Postać zostaje zapisana, a w tym samym miejscu otwiera się pełny edytor postaci z pozostałymi elementami: powitaniami, lorebookiem, obrazami i resztą. Po zmianach kliknij ponownie **Zapisz**.

Jeśli opuścisz nową postać przed kliknięciem **Zapisz**, aplikacja zapyta, czy ją zapisać. W klasycznym układzie **Nowa postać** otwiera zamiast tego okno **Utwórz postać**.

Jeśli masz już plik karty, kliknij zamiast tego **Import / Eksport**. Zobacz [Importowanie i eksportowanie kart postaci](import-export.md). Żeby znaleźć postacie stworzone przez inne osoby, kliknij **Przeglądaj online**. Zobacz [Przeglądarka kart](bot-browser.md).

<a id="start-a-chat-with-your-character"></a>

### Rozpoczynanie czatu z postacią

Kliknij **Czat** u góry edytora. Jeśli postać nie ma jeszcze czatów, pojawia się pytanie o tryb nowego czatu: **Conversation**, **Roleplay** albo **Game**. Gdy postać ma już czaty, przycisk **Czat** pokazuje ostatnie z nich, a pod nimi opcję nowego czatu.

Jeśli u góry widnieje napis **Niezapisane zmiany**, przycisk **Czat** najpierw zapisuje kartę, żeby czat używał twoich zmian. Jeśli zapis się nie powiedzie, pozostajesz na karcie z komunikatem o błędzie i żaden czat się nie otwiera.

Możesz też wybrać postać przy rozpoczynaniu czatu. Zobacz [Tryb Roleplay: pierwsze kroki](../roleplay/getting-started.md) albo [Tryb Conversation: pierwsze kroki](../conversation/getting-started.md).

## Edytor postaci w skrócie

Edytor postaci otwiera się jako strona w osobnej zakładce. Ścieżka u góry to **Biblioteka › Postacie ›** i imię postaci; kliknij **Postacie**, żeby wrócić do biblioteki.

Na górze strony są elementy, których używasz najczęściej:

- **Czat**. Zobacz [Rozpoczynanie czatu z postacią](#start-a-chat-with-your-character).
- **Zapisz**. Gdy nie ma nic do zapisania, widnieje napis **Zapisano**, a po zmianie – **Niezapisane zmiany** z przyciskiem **Zapisz**. W trakcie pracy pokazuje napis **Przesyłanie…** (wgrywa się awatar), **Tworzenie embeddingów…** (lorebook jest dołączany do karty) albo **Zapisywanie…**. Skrót <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>Cmd</kbd>+<kbd>S</kbd> na komputerze Mac) też zapisuje. **Zapisz** zachowuje numer wersji karty.
- **Zapisz wersję**. Strzałka obok **Zapisz** otwiera krótkie menu z opcjami **Zapisz** i **Zapisz wersję**. **Zapisz wersję** pokazuje następny numer, na przykład `Save version (v1.0 → v1.1)`. Zapisuje zmiany i podnosi numer wersji o jeden krok, nawet gdy nic innego się nie zmieniło. Skrót <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (<kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd> na komputerze Mac) robi to samo. Strzałka jest widoczna, gdy przełącznik **Historia wersji** jest włączony.
- Menu **⋯** (**Więcej działań**), które zawiera:
  - **Dodaj do ulubionych** (albo **Usuń z ulubionych**). Działa jak gwiazdka na karcie w bibliotece: zapisuje się od razu, nie liczy się jako niezapisana zmiana i nie zmienia wersji karty.
  - **Zapytaj Professor Mari**, czyli pytanie do Professor Mari o tę kartę.
  - **Eksportuj**. Zobacz [Importowanie i eksportowanie kart postaci](import-export.md).
  - **Zaktualizuj z pliku karty...**. Zobacz [Aktualizowanie posiadanej postaci](import-export.md#update-a-character-you-already-have).
  - **Przenieś do person** przenosi tę kartę do twoich person. Zobacz [Przenoszenie karty między Characters a Personas](personas.md#move-a-card-between-characters-and-personas).
  - **Importuj postać jako personę**, czyli skopiowanie tej karty do nowej persony. Zobacz [Persony](personas.md).
  - **Duplikuj**, czyli utworzenie i otwarcie kopii wraz ze sprite'ami postaci.
  - **Usuń postać**.

Po lewej są awatar (**Dodaj obraz** i **Prześlij**), pole tytułu lub komentarza na krótką etykietę w rodzaju `Modern AU version`, wiersz z twórcą i wersją, tagi i **Zapytaj Professor Mari**. Obok jest sugestia dotycząca edytowanego pola, która zmienia się wraz z nim: na przykład **Pomóż mi to wypełnić**, gdy jest puste, albo **Skróć to**, gdy jest długie.

Pod nimi sekcja **Na tej karcie** wymienia używane części karty: zawsze **Karta** (z polami **Opis** oraz **Dialogi i powitania**), **Lorebook postaci** i **Szczegóły**, a także inne części zawierające treść, takie jak **Obrazy**. Kliknij jedną z nich, żeby do niej przejść. Puste części karty mają **+**, w tej kolejności: **Konfiguracja gracza**, **Obrazy**, **Kolory**, **Głos**, **Profil Conversation**, **Statystyki Roleplay**, **Tryb Game** i **Zaawansowane**. Kliknij jedną, żeby dodać ją do strony.

Gdy wpisujesz tag w polu **+ tag**, pod nim pojawiają się pasujące tagi używane już w bibliotece: kliknij jeden (albo naciśnij <kbd>↓</kbd> i <kbd>Enter</kbd>), żeby dodać go w istniejącej pisowni. Tag wpisany inną wielkością liter niż istniejący przyjmuje jego pisownię.

Na tablecie albo w wąskim oknie obrazek jest mały i znajduje się obok komentarza, wiersza twórcy i tagów, a pod nim są przyciski **Przytnij**, **Generuj** i **Zastąp**. Na telefonie **Przytnij**, **Generuj** i **Zastąp** to małe przyciski z ikonami pod obrazkiem (najedź na przycisk lub przytrzymaj go, żeby zobaczyć jego nazwę); są też w menu **⋯** w prawym górnym rogu jako **Przytnij obraz**, **Wygeneruj obraz** i **Zastąp obraz**. Części karty tworzą jeden rząd przycisków przewijany w poziomie, a części z **+** drugi, więc pierwsze pole jest blisko góry ekranu.

<a id="the-inspector-on-a-very-wide-window"></a>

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

<a id="images"></a>

## Obrazy

Sekcja **Obrazy** zbiera wszystko, co dotyczy wyglądu postaci na obrazach. Przyciski u góry przenoszą do poszczególnych części:

- **Arkusz postaci**: obraz referencyjny postaci. Kliknij **Zarządzaj**, żeby go utworzyć, wgrać lub wybrać, i włącz **Używaj arkusza postaci jako referencji**, żeby miał pierwszeństwo przed awatarem podczas generowania obrazów. Zobacz [Arkusz postaci](sprites.md#character-sheet).
- **Instrukcje selfie**: opcjonalne wskazówki dla selfie tej postaci w trybie Conversation, takie jak styl zdjęć lub miny. Noodle i Slurp też mogą ich używać, jeśli włączysz to w ich ustawieniach. Zobacz [Selfie](../conversation/selfies.md).
- **Sprite'y**: wyrazy twarzy, sprite'y całej sylwetki i klipy do rozmów. Zobacz [Sprite'y postaci](sprites.md).
- **Galeria**: obrazy i filmy przechowywane z postacią. Zobacz [Galerie postaci i person](galleries.md).

Sekcja **Obrazy** persony ma te same części z wyjątkiem pola **Instrukcje selfie**.

<a id="metadata-tab"></a>
<a id="basics"></a>

<a id="details"></a>

## Szczegóły

**Szczegóły** zbierają dane o tożsamości karty i jej porządkowaniu. Pomagają sortować, udostępniać i śledzić kartę. Większość z nich nie trafia do AI.

- **Character ID**. Wartość tylko do odczytu. Pojawia się po zapisaniu karty. Kliknij **Copy** (kopiowanie), żeby ją skopiować.
- **Name**. Wyświetlana nazwa. W promptach to `{{char}}`, symbol zastępczy, który Marinara zamienia na nazwę postaci.
- **Other names** (inne nazwy). Przezwiska, pełne imiona i nazwiska lub tytuły, których używa postać, np. `Clark Kent, Kal-El, Mr. Kent`. Wpisz je po przecinku i naciśnij <kbd>Enter</kbd> albo kliknij **Add** (dodaj). W czatach Roleplay mogą przybierać kolor imienia. Character Tracker powiąże też z kartą postać śledzoną pod jedną z tych nazw. Zobacz [Kolory postaci](colors-and-stats.md#the-three-colors).
- **Creator**. Osoba, która stworzyła kartę, podawana jako autor przy udostępnianiu.
- **Wersja**. Numer wersji karty, na przykład `1.0`, który trafia do eksportowanych kart (Chub go pokazuje). Nowa karta zaczyna od `1.0`. W dowolnej chwili możesz samodzielnie wpisać numer. Przy włączonym przełączniku **Historia wersji** numer rośnie o jeden krok (1.0 → 1.1) tylko wtedy, gdy użyjesz **Zapisz wersję** u góry edytora. **Zapisz** zachowuje numer. Nic innego go nie zmienia: ani utworzenie karty czy ustawienie pierwszego obrazka, ani zmiany zapisane w edytorze karty w czacie, ani agenci, Professor Mari, importy czy eksporty. Historia wersji zachowuje wcześniejsze wersje tylko przy włączonym przełączniku. Przy wyłączonym przełączniku numer pozostaje bez zmian, a **Zapisz wersję** jest ukryte.
- **Talkativeness**. Suwak od 0 do 100 procent. Decyduje o tym, jak często ta postać odzywa się na czatach grupowych. Domyślnie 50 procent.
- **Tags**. Wpisz tagi w polu dodawania tagu i naciśnij <kbd>Enter</kbd> albo kliknij **Add** (dodaj). Kilka tagów rozdziel przecinkami. Pole proponuje tagi używane już w bibliotece, od najczęściej używanych. Pojedynczy tag usuwa jego X, a wszystkie naraz przycisk **Usuń wszystkie**.
- **Notatki twórcy**. Prywatne notatki, które nigdy nie trafiają do AI.

**Podziel opis na pola** to przycisk pod polem **Wersja**. Przenosi oznaczone etykietami fragmenty tekstu (osobowość, wygląd, historia postaci, scenariusz, zasady, przykładowy dialog) z pola **Opis** do ich własnych pól. Najpierw widzisz krótkie podsumowanie, a jego zastosowanie zapisuje kartę, zachowując niepodzieloną kartę w historii wersji. Przycisk jest nieaktywny, gdy pole **Opis** jest puste.

Tutaj znajduje się też panel **Historia wersji**. Zobacz [Historia wersji](#version-history).

<a id="card-tab"></a>
<a id="personality--story"></a>
<a id="appearance"></a>

<a id="card"></a>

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

Sekcja **Wygląd** ma dwie zakładki: **Proza** i **Tagi obrazów**. **Proza** to sam tekst opisu wyglądu. **Tagi obrazów** zawierają krótkie tagi do promptów obrazów, na przykład słowo wyzwalające LoRA (słowo kluczowe, które włącza własny styl obrazu). Wpisanie tagów zaznacza **Używaj do promptów obrazów**, a kropka na zakładce pokazuje, że są używane. Gdy to pole jest zaznaczone, a pole zawiera tagi, prompty obrazów używają ich dokładnie w zapisanej formie, a proza jest dołączana tylko jako dodatkowy kontekst. Odznacz je, żeby zachować tagi bez używania ich: prompty obrazów wracają wtedy do zakładki **Proza**. Tagi służą też do wypełnienia promptu awatara AI. Narrator zawsze widzi tekst z zakładki **Proza**. Sekcja **Obrazy** odsyła tutaj przyciskiem **Przejdź do wyglądu**. Zakładka ma własną różdżkę. Zobacz [Tagi obrazów z różdżki](#image-tags-from-the-wand).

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

<a id="write-a-card-field-with-the-wand"></a>

### Generowanie pola karty różdżką

Pola **Podsumowanie**, **Opis**, **Osobowość**, **Historia postaci**, **Wygląd** (obie zakładki), **Scenariusz**, **Publiczne podsumowanie**, **Przykładowy dialog**, **Pierwsza wiadomość** i każde **Alternatywne powitanie** mają nad polem przycisk z samą ikoną różdżki. Jego podpowiedź wskazuje pole, które wypełnia.

Zanim zaczniesz: skonfiguruj działające połączenie tekstowe. Zobacz [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md).

1. Wpisz w polu pomysły, które chcesz zachować, na przykład `smart, scientist, handsome`, albo zostaw je puste.
2. Uzupełnij inne pola karty, które AI ma wykorzystać jako punkt odniesienia. Nie musisz najpierw zapisywać.
3. Kliknij różdżkę pola. Marinara wypełnia to pole, używając twojego tekstu jako punktu wyjścia. Długość zależy od ilości informacji w tekście i na karcie. Jeśli pole ma określony format, na przykład listę punktowaną lub wiersze z etykietami, albo jego tekst prosi o taki format, różdżka się go trzyma.
4. Popraw wynik, a potem kliknij **Zapisz**. Aby odzyskać wcześniejszy tekst, kliknij **Cofnij** w komunikacie, który pojawia się po zakończeniu pracy różdżki.

Niektóre różdżki piszą coś innego:

| Pole | Co pisze różdżka |
| --- | --- |
| **Podsumowanie** | Jedno lub dwa zdania na podstawie imienia z karty oraz pól **Opis**, **Osobowość**, **Historia postaci** i **Scenariusz**. Zastępują tekst w polu. |
| **Przykładowy dialog** | Dwie lub trzy krótkie przykładowe wymiany zdań. |
| **Pierwsza wiadomość** i **Alternatywne powitanie** | Jedną wiadomość otwierającą o długości od jednego do trzech akapitów, która pozostawia ci swobodę odpowiedzi. W pustym polu **Alternatywne powitanie** zaczyna od innej sytuacji niż pozostałe powitania. |
| **Publiczne podsumowanie** | Resztę karty bez prywatnych części. |
| **Tagi obrazów** w sekcji **Wygląd** | Jeden wiersz tagów obrazów. Zobacz [Tagi obrazów z różdżki](#image-tags-from-the-wand). |

Różdżka używa modelu z zadaniem **Agenci** w **Połączenia**, a jeśli go nie ma, modelu **Main**. Jeśli ten model zawiedzie, zastępuje go model ustawiony w **Jeśli zawiedzie**.

Różdżka zastępuje tylko wybrane pole w niezapisanej wersji roboczej. Jeśli generowanie się nie powiedzie, twój tekst zostaje. Jeśli podczas oczekiwania edytujesz to pole albo przełączysz się na inną kartę, spóźniony wynik nie nadpisze twojej pracy. **Cofnij** też pozostawia pole bez zmian, jeśli zmienisz je po użyciu różdżki. Do używania różdżki nie potrzebujesz asystentki Professor Mari.

<a id="image-tags-from-the-wand"></a>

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

1. Najedź na kafelek awatara i kliknij przycisk różdżki. Otwiera się okno **Wygeneruj awatar postaci** (generowanie awatara postaci).
2. Wybierz połączenie w polu **Połączenie do generowania obrazów**.
3. Przejrzyj lub popraw pole **Prompt awatara**. Prompt zaczyna się od tagów z zakładki **Tagi obrazów** w sekcji **Wygląd**, gdy zaznaczono **Używaj do promptów obrazów** i wpisano tagi. W przeciwnym razie korzysta z pola **Wygląd**, potem **Opis**, a potem **Osobowość**, zależnie od tego, które pierwsze zawiera tekst.
4. Jeśli karta ma już awatar, można zaznaczyć pole wyboru **Użyj bieżącego awatara jako referencji** (użycie bieżącego awatara jako referencji). Jeśli karta ma [arkusz postaci](sprites.md#character-sheet), możesz zaznaczyć **Użyj arkusza postaci jako referencji** i zostawić prompt pusty.
5. Kliknij **Generate** (generuj). Żeby spróbować ponownie, kliknij **Regenerate**.
6. Kiedy wynik ci się podoba, kliknij **Użyj awatara** (użycie awatara).

Rozmiar obrazka pochodzi z kanwy **Portrety** w **Biblioteka → Konfiguracje czatu → Ustawienia obrazów → Kanwy**. Domyślnie wynosi 1024 na 1024. Jeśli opcja **Przeglądaj prompty przed wysłaniem** jest włączona, przed każdym żądaniem pojawia się krok przeglądu promptu.

## Głos

**Głos** określa, jak brzmi postać, gdy zamiana tekstu na mowę czyta jej wiadomości na głos.

- **Voice**. Głos tej postaci. Zmiana zapisuje się od razu, bez klikania **Save**. To samo ustawienie co wiersz tej postaci w ustawieniach zadania **Voice** w panelu **Connections**. Puste pole oznacza głos domyślny. Jeśli inna karta o pasującej nazwie ma głos (na przykład ta karta jest jej kopią z alternatywnego uniwersum, czyli AU), puste pole pokazuje nazwę tego głosu, bo ta karta również z niego korzysta.
- **Preview** (Odsłuchaj). Odtwarza krótką kwestię tym głosem. Pada w niej nazwa postaci albo, jeśli jest ustawiona, nazwa z pola **Phonetic name** (nazwa fonetyczna).
- **Phonetic name**. Opcjonalny zapis, który służy wyłącznie do poprawienia wymowy. Należy do karty, więc kliknij **Save**, żeby go zachować.

Kiedy zamiana tekstu na mowę jest wyłączona albo wszystkie postacie mają jeden wspólny głos, w miejscu pola **Głos:** pojawia się krótka uwaga. Przy jednym wspólnym głosie uwaga proponuje przycisk **Używaj osobnego głosu dla każdej postaci** (osobny głos dla każdej postaci). Przycisk **Otwórz ustawienia zamiany tekstu na mowę** (otwarcie ustawień syntezy mowy) otwiera ustawienia zadania **Głos** w panelu **Połączenia**. Zobacz [Konfiguracja syntezy mowy (TTS)](../media/tts-setup.md).

## Zaawansowane

Sekcja **Zaawansowane** zawiera ustawienia promptu. Dla zwykłej postaci zostaw je puste. Działają w trybach Conversation, Roleplay i Game. W trybach Conversation i Game preset dostarcza tylko prompt trybu (swój prompt Conversation albo Game). Nie wyłącza instrukcji po historii ani promptu na głębokości danej postaci.

- **Prompt systemowy**. Instrukcje konkretnej postaci dodawane przez blok postaci aktywnego presetu, kontekst postaci w trybie Conversation albo kartę postaci w trybie Game. Nie zastępuje głównego promptu systemowego czatu, z wyjątkiem działania znanego z SillyTavern: w czacie Roleplay z jedną postacią prompt systemowy zawierający `{{original}}` zastępuje **Główny prompt** presetu, a `{{original}}` oznacza tekst Main Prompt.
- **Instrukcje po historii**. Tekst umieszczany po historii czatu, tuż przed tym, jak AI zacznie pisać, na przykład "Stay in character".
- **Prompt na głębokości**. Tekst wstawiany do historii czatu. **Głębokość** określa, ile wiadomości wstecz: 0 oznacza miejsce tuż po najnowszej wiadomości. Domyślna wartość to 4. **Rola** to **System**, **Użytkownik** albo **Asystent**. Domyślnie System. Gdy opcja **Przetwarzanie końcowe wiadomości** ma wartość **Łącz wiadomości o tej samej roli** (domyślną), prompt na głębokości z rolą System jest wysyłany wewnątrz wiadomości, za którą wypada – twojej albo AI; zobacz [Podgląd promptu](../chats/peek-prompt.md).

Sekcja **Regex scripts** zbiera skrypty typu znajdź i zamień, działające tylko dla tej jednej postaci. Zobacz [Skrypty regex](../extending/regex-scripts.md).

<a id="use-an-alternate-field-in-selected-chats"></a>

## Alternatywne pola w wybranych czatach

Wariant pola daje tej samej postaci inny opis, wygląd, historię lub inny szczegół w wybranych czatach, podczas gdy pozostałe zachowują oryginał. Pola **Opis**, **Osobowość**, **Historia postaci**, **Scenariusz**, **Publiczne podsumowanie**, **Wygląd** i **Przykładowy dialog** mają pod sobą przycisk **Dodaj alternatywne pole**. Pole, którego jeszcze nie dodano, nie ma tego przycisku: najpierw kliknij jego przycisk **+** na końcu sekcji **Karta** (na przykład **+ Historia postaci**).

1. Kliknij **Dodaj alternatywne pole** pod polem, dla którego chcesz utworzyć wariant. Marinara kopiuje tekst pola do nowego wariantu.
2. Opcjonalnie: kliknij jego tytuł, na przykład **Historia postaci – alternatywa 1**, i wpisz nazwę, na przykład `Young`. Nazwa może mieć najwyżej 60 znaków. Zostaw nazwę pustą, żeby zachować numerowany tytuł.
3. Edytuj wariant. Ma własną różdżkę, która traktuje tekst i nazwę wariantu jako punkt wyjścia i nie zmienia oryginalnego pola. Bez tekstu i nazwy pisze wersję, która różni się od oryginału i pozostałych wariantów.
4. Otwórz **Active in 0 chats** (aktywne w 0 czatach) i zaznacz czaty, które mają go używać. Lista zawiera tylko czaty z tą postacią.
5. Kliknij **Save**.

Możesz też wybrać wariant z poziomu czatu. Otwórz **Ustawienia czatu** i rozwiń **Warianty pól karty**. Sekcja wymienia personę czatu i każdą postać w czacie, która ma warianty, z jednym menu na pole. Wybierz **Oryginał** albo wariant po nazwie. Karta zapisuje się od razu, a wybór obowiązuje od następnej odpowiedzi. Sekcja jest ukryta, gdy nikt w czacie nie ma wariantów.

Zasady:

- Czat może używać tylko jednego wariantu danego pola. Zaznaczenie czatu w innym wariancie albo wybranie innego wariantu w Ustawieniach czatu przenosi go tam.
- Bez zaznaczonych czatów wariant pozostaje nieaktywny na później.
- Pusty wariant czyści to pole w swoich czatach.
- Wariant pola **Wygląd** ma własne zakładki **Proza** i **Tagi obrazów**, z własnym polem **Tagi negatywne**. W jego czatach jego tagi i tagi negatywne zastępują tagi karty. Gdy tagi są puste lub odznaczone, prompty obrazów używają prozy wariantu, nigdy tagów karty. Nowy wariant kopiuje też tagi karty. Jego zakładka **Tagi obrazów** ma własną różdżkę, która czyta prozę i tagi wariantu.
- Nadpisania scenariusza i wyglądu do obrazów ustawione dla konkretnego czatu nadal mają pierwszeństwo.
- **Podsumowanie** nie ma wariantów. Warianty utworzone we wcześniejszej wersji pozostają na karcie i w jej eksportach, ale nic z nich nie korzysta.
- Jeśli postać opuści czat, jej przypisanie zostaje wstrzymane i wznawia się po ponownym dodaniu postaci.
- Eksport, import i duplikowanie karty oraz konwersja między postaciami a personami zachowują tekst wariantów, ale czyszczą zaznaczenia czatów. Kopie zapasowe całego profilu zachowują zaznaczenia.

Aby usunąć wariant, kliknij jego przycisk kosza, potwierdź **Delete** (usunięcie), a potem kliknij **Save**. Jego czaty wracają do oryginalnego pola. Usunięcie wariantu nigdy nie usuwa oryginalnego pola.

<a id="dress-a-character-with-the-wardrobe"></a>

## Ubieranie postaci za pomocą garderoby

**Garderoba** znajduje się tuż pod **Wygląd** w części **Karta**. Przechowuje stroje, które uzupełniają wygląd, i przemiany, które go zastępują, dzięki czemu czat może zmieniać wygląd postaci bez kopiowania całej karty. Wybierz, co postać nosi, w **Chat settings → Wardrobe** (Ustawienia czatu → Garderoba). Zobacz [Garderoba: stroje i przemiany](wardrobe.md).

<a id="version-history"></a>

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

Na czacie w trybie Roleplay opcjonalny agent może zaproponować drobne poprawki w polach karty na podstawie sceny. Otwiera się wtedy okno **Przejrzyj aktualizacje karty postaci** (przegląd zmian w karcie postaci), w którym decydujesz, co zostaje. Przy każdej proponowanej zmianie:

- **Zatwierdź** stosuje zmianę i dodaje wpis w historii wersji. Numer wersji pozostaje bez zmian.
- **Regenerate** prosi agenta o kolejną próbę.
- **Reject** (odrzucenie) odrzuca ją.

Jeśli tekst zmienił się od czasu zgłoszenia propozycji, aplikacja ostrzega, zanim pozwoli wymusić edycję. Jak włączyć i wyłączyć takich agentów, opisuje [Agenci: pomocnicy AI w czatach](../agents/agents-overview.md).

## Jeśli coś nie działa

- **Różdżka nic nie robi albo zgłasza błąd.** Sprawdź, czy masz działające połączenie tekstowe. Przy błędzie wersja robocza nigdy nie zostaje nadpisana.
- **Brak przycisku awatara AI.** Najpierw dodaj połączenie do generowania obrazów.
- **Nie da się usunąć asystentki Professor Mari.** To wbudowana postać, którą Marinara resetuje przy każdym uruchomieniu. Zobacz [Professor Mari, twoja asystentka w aplikacji](../home/professor-mari.md).

## Powiązane przewodniki

- [Garderoba: stroje i przemiany](wardrobe.md)
- [Persony](personas.md)
- [Importowanie i eksportowanie kart postaci](import-export.md)
- [Porządkowanie biblioteki postaci](library-organization.md)
