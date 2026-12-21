# Wysyłanie wiadomości i streaming

Wpisz wiadomość, wyślij ją i patrz, jak pojawia się odpowiedź. Ten przewodnik opisuje wysyłanie, załączniki, streaming, zatrzymywanie odpowiedzi, ponawianie i odczytywanie błędów.

## Wysyłanie wiadomości

Zanim zaczniesz: czat potrzebuje modelu. Zobacz [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md).

1. Wpisz wiadomość na pasku wpisywania na dole czatu.
2. Kliknij **Send** (wysłanie). W trybie Roleplay naciśnij <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (na komputerze Mac <kbd>⌘</kbd>+<kbd>Enter</kbd>). W trybach Conversation i Game naciśnij <kbd>Enter</kbd>. Informują o tym też tekst zastępczy pola wiadomości i jednorazowa wskazówka.

Pojawia się twoja wiadomość, a potem odpowiedź pojawia się w trakcie pisania, w tempie ustawionym w opcji **Szybkość strumieniowania**. W jednym czacie naraz generuje się tylko jedna odpowiedź. Podczas streamingu odpowiedzi przycisk **Send** zmienia się w przycisk zatrzymania.

Jeśli to nie zadziałało: gdy czat nie ma ustawionego modelu, odpowiedź od razu kończy się błędem z informacją, że nie skonfigurowano żadnego połączenia. Wybierz je w panelu **Ustawienia czatu** – zobacz [Panel **Ustawienia czatu** – przegląd](chat-settings.md).

### Ustawienie Send on Enter

Znajdziesz je w **Ustawienia → Czatowanie → Pole wiadomości**. Każdy tryb czatu ma własny przełącznik, zapisywany na urządzeniu, na którym go ustawisz, więc telefon i komputer mogą mieć inne ustawienia.

| Tryb czatu | Domyślnie | Gdy wyłączone |
| --- | --- | --- |
| Roleplay | Wyłączone | <kbd>Enter</kbd> dodaje nową linię; <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (na komputerze Mac <kbd>Cmd</kbd>+<kbd>Enter</kbd>) wysyła wiadomość, tak samo jak **Send**. |
| Conversations | Włączone | Wiadomość wysyła <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (na komputerze Mac <kbd>Cmd</kbd>+<kbd>Enter</kbd>). |
| Game | Włączone | Wiadomość wysyła <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (na komputerze Mac <kbd>Cmd</kbd>+<kbd>Enter</kbd>). |

W trybie Roleplay opcja jest domyślnie wyłączona, bo wiadomości w tym trybie bywają długie i potrzebują podziału na linie. Asystentka Professor Mari ma własny przełącznik, **Enter sends to Professor Mari** (wysyłanie do Professor Mari klawiszem Enter), w **Ustawienia → Ogólne → Professor Mari**.

## Załączanie obrazów i plików

1. Dotknij przycisku plusa w pasku wpisywania. Otwiera się jego menu: na komputerze nad przyciskiem, a na telefonie jako panel wysuwany od dołu ekranu. Na telefonie podczas pisania przycisk plusa i przycisk **Model i persona** chowają się pod jednym przyciskiem strzałki, żeby zostawić miejsce na tekst; dotknij strzałki, żeby je przywrócić.
2. Wybierz **Dołącz pliki lub zdjęcia** i wskaż plik. Pojawi się jako mała plakietka nad polem wpisywania.
3. Wyślij wiadomość jak zwykle.

Możesz też wkleić obraz lub plik do pola wiadomości albo upuścić go na nim, bez otwierania menu.

Marinara przyjmuje obrazy, pliki PDF i zwykłe pliki tekstowe (`.txt`, `.md`, `.markdown`, `.json`, `.jsonl`, `.csv`, `.log`, `.xml`, `.yaml`, `.yml`). Każdy plik może mieć najwyżej 20 MB. Większy plik albo nieobsługiwany typ pliku Marinara odrzuca z krótką informacją.

Aby zamiast tego utworzyć obraz do wysłania, zobacz [Generowanie obrazu](#generate-a-picture).

Model zobaczy obraz tylko wtedy, gdy obsługuje analizę obrazu. Dla modelu, który pracuje wyłącznie na tekście, włącz **Opisywanie obrazów** w **Ustawienia czatu → Parametry zaawansowane**. Domyślnie ta opcja jest wyłączona. Marinara opisuje wtedy słowami każdy obraz, korzystając z wybranego modelu, i wysyła ten opis zamiast obrazu.

## Generowanie obrazu

Opcja **Wygeneruj obraz** w sekcji **Załączniki i więcej** menu plusa tworzy obraz przez twoje połączenie obrazów i dołącza go do następnej wiadomości. Wpisanie `/photo` też ją otwiera, a tekst po komendzie staje się opisem.

1. W polu **What it shows** (co przedstawia) opisz obraz. Opis trafia do modelu obrazów bez zmian, razem z profilem stylu czatu i stylem graficznym.
2. Opcjonalnie: w **Who's in it** (kto jest na obrazie) zaznacz postacie na obrazie i **Ja**, jeśli ma być na nim twoja persona. Ich wygląd zostaje dodany do opisu.
3. Opcjonalnie: włącz **Write the prompt for me** (napisz prompt za mnie). Model Prompt Model czatu zamienia wtedy opis i wygląd wybranych osób w prompt obrazu, zamiast wysyłać twoje słowa bez zmian. Czyta tylko te informacje, bez czatu. Ustawienie przełącznika jest zapamiętywane dla wszystkich czatów. Jeśli czat nie ma modelu Prompt Model lub model zawiedzie, formularz wyjaśnia przyczynę i nic nie powstaje.
4. Wybierz **Kształt**: **Square** (kwadratowy), **Wide** (szeroki) lub **Tall** (wysoki). Korzystają z rozmiarów **Portrety**, **Tła** i **Ilustracje** w sekcji **Biblioteka → Konfiguracje czatów → Ustawienia obrazów → Kanwy**, z zachowaniem danego kształtu.
5. Wybierz **Generuj**. Utworzenie obrazu może potrwać minutę. Jeśli w ustawieniach włączono **Przeglądaj prompty przed wysłaniem**, najpierw zobaczysz prompt i możesz go edytować.
6. W **How it's sent** (sposób wysłania) wybierz, jak model odczytuje obraz: **Sent in the chat** (wysłany na czacie – model dowiaduje się, że go wysyłasz) lub **Reference for the narrator** (referencja dla narratora – model odczytuje go jako obraz referencyjny od ciebie, poza fabułą). Przy każdym otwarciu formularza tryb Conversation zaczyna od **Sent in the chat**, a Roleplay od **Reference for the narrator**. Model czyta twój opis obrazu.
7. Wybierz **Dołącz**. Obraz pojawia się jako plakietka nad polem wpisywania, tak jak załączony plik, i zostanie wysłany z następną wiadomością.

Przed dołączeniem **Edytuj** otwiera obraz w pełnej przeglądarce obrazów, gdzie możesz wygenerować go ponownie ze zmienionym promptem lub, jeśli połączenie to obsługuje, edytować przez zamalowanie obszaru. **Dołącz** używa obrazu, który pozostanie w przeglądarce. **Change description** (zmień opis) wraca do pierwszego kroku.

Każdy obraz, którego nie dołączysz, zostaje usunięty po zamknięciu formularza, także przy zmianie czatu lub odświeżeniu strony, więc próby nie zapełniają galerii czatu. Dołączony obraz pozostaje w galerii.

W modelu obrazów NovelAI każda wybrana osoba z tagami obrazu dostaje własny opis w obrazie. Przy włączonym **Write the prompt for me** model Prompt Model pisze też te opisy. Podgląd je pokazuje i wracają one razem z zatwierdzonym promptem.

O wysyłaniu awatarów osób do modelu obrazów jako obrazów referencyjnych decyduje ustawienie samego czatu: w trybie Conversation ustawienie selfie, w Roleplay ustawienie agenta Illustrator, a w Game własne ustawienie gry. Jeśli zostały wysłane, informuje o tym wiersz pod obrazem.

Dołączony obraz zachowuje powiązanie z galerią. Kliknij go w wysłanej wiadomości, żeby otworzyć przeglądarkę obrazów z opcją **Wygeneruj ponownie** i podglądem promptu. Nowa wersja zastępuje obraz w wiadomości, a usunięcie go z galerii usuwa go też z wiadomości.

Tryb Conversation korzysta z połączenia obrazów czatu, tak jak selfie. Roleplay korzysta z połączenia obrazów agenta Illustrator. Jeśli go nie ma, Marinara używa domyślnego połączenia obrazów.

## Menu plusa

Oprócz **Dołącz pliki lub zdjęcia** i **Wygeneruj obraz** menu plusa oferuje najczęściej używane [komendy slash](slash-commands.md) jako wiersze, żeby nie trzeba było ich pamiętać.

| Sekcja | Conversation | Roleplay |
| --- | --- | --- |
| **Załączniki i więcej** | **Dołącz pliki lub zdjęcia**, **Wygeneruj obraz** | **Dołącz pliki lub zdjęcia**, **Wygeneruj obraz** |
| **Fun** (zabawa) | **Selfie**, **Wiadomość wideo**, **Gry**, **Rzuć kośćmi** | **Ilustruj**, **Klip wideo**, **Rzuć kośćmi**, **Losowe wydarzenie**, **Panel HTML** |
| **Materiały referencyjne** | **Link with @** (powiąż przez @) | brak |
| **Czat** | **Status**, **Przypomnij mi**, **Nowa scena**, **Wiadomości**, **Podejrzyj prompt**, **Pomoc** | **Guide the reply** (pokieruj odpowiedzią), **Impersonate**, **Speak as** (mów jako), **Nowa scena**, **Wiadomości**, **Podejrzyj prompt**, **Pomoc** |

- **Gry**, **Losowe wydarzenie**, **Podejrzyj prompt** i **Pomoc** działają od razu, tak jak wpisanie `/games`, `/random`, `/prompt` lub `/help`. Wpisany tekst zostaje w polu. **Podejrzyj prompt** otwiera [podgląd promptu](peek-prompt.md).
- Pozostałe wiersze komend otwierają formularz: okno na komputerze lub panel od dołu ekranu na telefonie. Formularz pyta o szczegóły i w **Same as typing** (odpowiednik wpisania) pokazuje komendę, którą uruchomi. Główny przycisk wykonuje ją tak, jak po wpisaniu, a wpisany wcześniej tekst pozostaje w polu.
  - **Wiadomość wideo** pyta o osobę. **Selfie** pyta, kto jest na zdjęciu: wybierz dowolną liczbę postaci czatu i **Ja**, czyli swoją personę. Pierwsza wybrana osoba wysyła selfie, a pozostałe są na nim. Formularz pyta też, co ma przedstawiać obraz.
  - **Guide the reply** pyta, kto odpowiada, z opcją **Anyone** (ktokolwiek), i w jakim kierunku ma pójść fabuła.
  - **Status** pyta o status i o postać, jeśli czat ma ich więcej niż jedną.
  - **Rzuć kośćmi** zaczyna od `1d20`, z przyciskami od d4 do d100. Możesz wpisać dowolne kości, na przykład `2d6+3`.
  - **Przypomnij mi** pyta, jak długo czekać, w godzinach i minutach lub przez przycisk taki jak **15 min**, oraz o czym przypomnieć.
  - **Impersonate** (Roleplay) to podmenu, zobacz [Podmenu](#submenus-and-more). **Write it as a draft** (napisz jako szkic) umieszcza odpowiedź w polu wiadomości do edycji. **Post it** (opublikuj) pisze ją i od razu wysyła. Obie opcje przyjmują opcjonalny kierunek. **Impersonate prompt** pokazuje instrukcję podszywania się w tym czacie; możesz ją zmienić lub przywrócić przez **Przywróć domyślne**. Zobacz [Generowanie ze wskazówką i Impersonate](guided-and-impersonate.md).
  - **Speak as** (Roleplay) pyta, kto mówi, i o wiadomość. Pliki dołączone w polu są wysyłane z wiadomością tej postaci, tak jak przy `/as`. Zostaw wiadomość pustą, bez załączników, żeby postać napisała własną odpowiedź.
  - **Text a character** (Roleplay) pyta o odbiorcę, tekst i, przy połączonym czacie Conversation, o wysłanie do połączonego lub prywatnego czatu. Zobacz [Pisanie do postaci z fabuły](connected-chats.md#text-a-character-from-the-story).
  - **Nowa scena** pyta, co się dzieje; zostaw puste, żeby kontynuować dotychczasową rozmowę. Tworzy gałąź czatu ze sceną Roleplay, tak jak `/scene`.
  - **Panel HTML** (Roleplay) pyta, co panel ma pokazywać, z czterema propozycjami: **Mapa**, **List**, **Tablica ogłoszeń** i **Karta postaci**. Panel powstaje bez skryptów, więc jest obrazem, a nie planszą z ruchomymi pionkami.
  - **Wiadomości** to podmenu z opcjami **Ukryj wiadomości**, **Pokaż ukryte wiadomości** i **Przejdź do wiadomości**. Pierwsze dwie pytają o wiadomość lub pierwszą i ostatnią, liczone od początku czatu. W Roleplay **Ukryj wiadomości** może ukryć je tylko przed jedną postacią. **Przejdź do wiadomości** pyta o jeden numer i przewija do niego.
  - **Ilustruj** przyjmuje zakres wiadomości do zilustrowania, na przykład od 4 do 9, osoby na obrazie (dowolną liczbę postaci czatu i **Ja**, albo nikogo, żeby zdecydowała scena) i opis obrazu. Zostaw zakres pusty, żeby użyć najnowszych wiadomości.
  - Formularz wskazuje przy polu, czego brakuje, na przykład treści przypomnienia, zanim cokolwiek uruchomi.
  - Zamknięcie formularza zachowuje wpisane dane dla tego czatu, dopóki go nie uruchomisz.
  - Gdy odpowiedź jeszcze napływa, przycisk formularza czeka na jej zakończenie.
  - Nie da się wybrać dwóch postaci o tym samym imieniu, bo komenda nie potrafi ich rozróżnić. To samo dotyczy postaci, której imię komenda odczyta jako inną osobę, na przykład Me w **Selfie**. **Ilustruj** zapisuje osoby jako listę, więc dotyczy to też imion z przecinkiem lub cudzysłowem i opcji **Ja**, gdy postać ma imię twojej persony. **Selfie** może wysłać selfie jako postać z przecinkiem lub cudzysłowem w imieniu, ale nie może dodać jej do listy pozostałych osób: formularz wyjaśnia to i prosi, żeby wybrać ją jako pierwszą. **Ilustruj** odrzuca też imiona dłuższe niż 100 znaków.
- **Link with @** wpisuje `@` i otwiera listę postaci czatu, tak jak wpisanie `@`.

### Podmenu i Więcej

Wiersz ze strzałką, taki jak **Impersonate** lub **Wiadomości**, otwiera swoje opcje w tym samym miejscu. Menu pozostaje otwarte, a wiersz powrotu u góry wskazuje bieżące miejsce. Naciśnij <kbd>Right arrow</kbd>, żeby otworzyć podmenu, a <kbd>Left arrow</kbd> lub <kbd>Escape</kbd>, żeby wrócić. Na głównym poziomie <kbd>Escape</kbd> zamyka menu.

Ostatni wiersz, **Więcej**, otwiera listę wszystkich wierszy komend z pinezką przy każdym. Na początku każdy wiersz jest przypięty, czyli widoczny na głównym poziomie. Naciśnij jego pinezkę (**Move … to More** – przenieś do Więcej), żeby usunąć go z głównego poziomu. Pozostaje w **Więcej**, a **Keep … in the menu** (zachowaj w menu) przypina go ponownie. Aby zmienić kolejność przypiętych wierszy, przeciągnij wiersz za uchwyt albo ustaw fokus na uchwycie i naciśnij <kbd>Alt</kbd> + <kbd>Up</kbd> lub <kbd>Down</kbd>.

Roleplay i Conversation zachowują osobne przypięcia. Są zapisywane z twoimi ustawieniami, więc każde urządzenie pokazuje to samo menu.

Wiersz pojawia się tylko wtedy, gdy czat może używać jego komendy: **Wygeneruj obraz**, **Selfie**, **Wiadomość wideo**, **Ilustruj** i **Klip wideo** wymagają agenta Illustrator.

Poruszaj się po menu strzałkami, a wybór zatwierdź przez <kbd>Enter</kbd>. <kbd>Escape</kbd> zamyka menu. Na telefonie przeciągnij panel w dół lub dotknij poza nim, żeby go zamknąć.

## Wyświetlanie obrazu z galerii w wiadomości

Załączniki są dla modelu. Łącze do galerii pokazuje obraz tobie, w treści wiadomości. Wiadomości obsługują składnię obrazów Markdown, a Marinara rozwiązuje łącza `card://` do plików galerii:

```text
![a caption](card://characters/<character-id>/gallery/<filename>.png)
```

W trybie Roleplay przeglądarka zasobów czatu może wstawić łącze za ciebie. Możesz też wkleić je w wiadomościach, powitaniach i przykładowych dialogach.

Dla własnej galerii postaci użyj przenośnej formy `card://self/gallery/<filename>`. Działa ona także po eksporcie i imporcie postaci. Tworzy ją przycisk **Copy image reference** (kopiowanie odwołania do obrazu) w galerii. Zobacz [Galerie postaci](../characters/galleries.md#reuse-a-gallery-image-in-messages-and-greetings).

## Streaming odpowiedzi

Streaming pokazuje odpowiedź słowo po słowie, a nie całą naraz. Te ustawienia znajdują się w **Ustawienia → Czatowanie → Odpowiedzi**.

| Ustawienie | Domyślnie | Do czego służy |
| --- | --- | --- |
| **Enable streaming** (włączenie streamingu) | Włączone | Pokazuje odpowiedź w trakcie pisania. Po wyłączeniu cała odpowiedź pojawia się, gdy model skończy. |
| **Streaming speed** (szybkość streamingu) | 50 | Suwak od 1 do 100. Niższa wartość to wolniejszy efekt maszyny do pisania. Nie zmienia tempa, w jakim pisze model. |
| **Trim incomplete sentences from the response** (ucinanie niedokończonych zdań w odpowiedzi) | Wyłączone | Usuwa niedokończone ostatnie zdanie przed zapisaniem odpowiedzi. Kompletne odpowiedzi i zakończenia w stylu komendy zostają bez zmian. |

## Wskaźniki pisania i postępu

Zanim pojawi się pierwsze słowo, widać imię postaci i trzy animowane kropki. W czacie grupowym widać imiona wszystkich odpowiadających postaci. Gdy serwer przygotowuje prompt, linia postępu wyświetla kolejno te etykiety. Niektóre kroki uruchamiają się tylko wtedy, gdy czat korzysta z danej funkcji, więc nie wszystkie muszą się pojawić.

- **Preparing context...**
- **Building prompt...**
- **Scanning lorebooks...**
- **Recalling memories...**
- **Running agents...**
- **Retrieving knowledge...**
- **Generating...**

Jeśli postać ma status zajęty albo nieobecny, zamiast kropek pojawia się wskaźnik oczekiwania. Odpowiedź rusza, gdy postać jest dostępna.

## Podgląd myślenia modelu

Niektóre modele zwracają ukryty zapis rozumowania, nazywany "myśleniem". Gdy odpowiedź go ma, na wiadomości pojawia się ikona mózgu **View model thoughts** (podgląd myśli modelu). Kliknij ją, żeby przeczytać rozumowanie.

Działa to tylko wtedy, gdy model zwraca rozumowanie. Niektóre modele opakowują je w zwykłe znaczniki tekstowe. Dla takich modeli ustaw **Tagi myślenia** w ustawieniach generowania, żeby Marinara umiała oddzielić rozumowanie od odpowiedzi. Zobacz [Parametry generowania](../prompts/generation-parameters.md).

## Zatrzymywanie odpowiedzi

Kliknij przycisk zatrzymania – w czasie streamingu odpowiedzi jest nim przycisk **Send**. Tekst, który zdążył napłynąć, zwykle zostaje. Celowe zatrzymanie nigdy nie wyświetla błędu.

## Ponawianie bez przepisywania

Jeśli ostatnia wiadomość jest twoja, a odpowiedź AI nie nadeszła, zostaw pole wpisywania puste i kliknij **Send** (albo naciśnij <kbd>Enter</kbd>). Marinara uruchamia nową odpowiedź i nie dubluje wiadomości. W trybie Conversation przycisk pokazuje wtedy okrągłą strzałkę. Jeśli w polu jest szkic, **Send** wysyła zamiast tego szkic.

W trybie Roleplay **Send** przy pustym polu uruchamia zupełnie nową odpowiedź także już po odpowiedzi AI. Nie dopisuje niczego do poprzedniej odpowiedzi. Aby przedłużyć poprzednią odpowiedź, użyj **Pisz dalej** w jej menu **⋯** lub `/continue`. Zobacz [Działania na wiadomości](messages.md).

## Kiedy pojawia się błąd generowania

Nieudana odpowiedź wyświetla na kilka sekund toast (krótki wyskakujący komunikat) u dołu ekranu, a przy twojej wiadomości pojawia się wiersz **Niepowodzenie · Ponów**. Kliknij **Niepowodzenie**, żeby ponownie zobaczyć przyczynę, albo **Ponów**, żeby jeszcze raz poprosić o odpowiedź. Tekst toastu można skopiować.

Gdy problem dotyczy połączenia czatu (serwer jest nieosiągalny, odrzucił klucz lub na połączeniu zabrakło środków), toast opisuje go jednym zdaniem i zawiera przycisk **Otwórz połączenie**, który otwiera stronę tego połączenia.

Marinara zamienia część innych błędów we wskazówkę, co zrobić dalej:

| Przyczyna | Co mówi powiadomienie |
| --- | --- |
| Model odrzuca parametr, którego nie obsługuje | Otwórz **Ustawienia czatu → Parametry zaawansowane** i wyłącz **Wyślij** dla tego parametru. |
| Model wymaga parametru, który jest wyłączony | Włącz z powrotem **Send** w tym samym miejscu. |
| Odpowiedź wróciła pusta | Wyślij wiadomość jeszcze raz. |
| Odpowiedź już się generuje | Zaczekaj albo zatrzymaj ją przyciskiem zatrzymania. |
| Nie skonfigurowano połączenia | Skonfiguruj połączenie dla czatu. |

Jeśli błąd się powtarza, zobacz [Rozwiązywanie problemów](../TROUBLESHOOTING.md).

## Wolne łącza i karty na telefonie

Długa odpowiedź może chwilę potrwać. Możesz ją zatrzymać w każdej chwili. Na telefonie przeglądarka może wstrzymać kartę z czatem, gdy przełączysz się gdzie indziej. Jeśli odpowiedź była w trakcie streamingu, Marinara pokazuje **Finishing in background...** (kończenie w tle), a potem sprawdza, czy odpowiedź zakończyła się na serwerze. Jeśli się nie pojawiła, odśwież czat za chwilę.
