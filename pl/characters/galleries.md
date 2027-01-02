# Galerie postaci i person

**Galeria**, część zakładki **Obrazy** w edytorach postaci i persony, przechowuje obrazy i wideo razem z postacią albo personą, więc zostają one nawet po usunięciu czatów. Używaj jej do arkuszy referencyjnych, wariantów strojów i zaimportowanych paczek obrazów. Możesz też tworzyć nowe obrazy przy użyciu AI i oznaczyć obraz z galerii jako własne emoji, naklejkę albo tło, które towarzyszy postaci w każdym czacie.

## Gdzie znaleźć galerię

Każda postać i persona ma własną galerię. Otwórz postać w edytorze postaci albo personę w edytorze person, kliknij zakładkę **Obrazy**, a potem **Galeria** u jej góry. Galeria postaci nosi tytuł **Galeria postaci**, a galeria persony – **Galeria persony**. Obie działają tak samo.

Galeria ma dwie podzakładki:

- **Obrazy** zawiera obrazy wgrane lub utworzone przy użyciu AI.
- **Videos** (wideo) zawiera wgrane pliki wideo, a także wideo ze scen i nagrania z rozmów wideo powiązane z tą postacią.

Galeria samego czatu działa inaczej. Zawiera ilustracje scen i wygenerowane załączniki z tego jednego czatu. Tymczasowe grafiki scen trzymaj tam, a te, które chcesz zachować na dłużej – tutaj.

### Dodawanie obrazów

1. Otwórz **Obrazy → Galeria** i wybierz **Obrazy**.
2. Przeciągnij pliki obrazów na pole **Prześlij obrazy postaci** albo kliknij je, żeby wybrać pliki. W personie to pole nosi nazwę **Prześlij obrazy persony**.
3. Poczekaj na koniec wgrywania. Nowe obrazy pojawiają się w siatce.

Kliknij obraz, żeby zobaczyć go w powiększeniu. Każdy kafelek ma przycisk pobierania i przycisk usuwania.

### Dodawanie wideo

1. Otwórz **Obrazy → Galeria** i wybierz **Filmy**.
2. Przeciągnij pliki wideo na pole **Prześlij wideo postaci** albo kliknij je, żeby wybrać pliki. W personie to pole nosi nazwę **Prześlij wideo persony**.
3. Poczekaj na koniec wgrywania.

Obsługiwane formaty to MP4, WebM i MOV. Najnowsze wideo są na początku listy. To, które wideo ze scen i klipy pojawiają się u której postaci, opisuje sekcja [Które wideo są wymieniane](#which-videos-are-listed).

## Tworzenie obrazów przy użyciu AI

Przycisk **Generuj z AI** w galerii tworzy nowe obrazy dla tej postaci lub persony przy użyciu twojego połączenia do generowania obrazów. W polu **Typ** wybierz, co chcesz utworzyć:

| Typ | Co otrzymujesz |
| --- | --- |
| **Karta postaci** | Arkusz referencyjny, zapisywany tak samo jak z sekcji **Arkusz postaci**. |
| **Tło** | Szeroki obraz miejsca, którego punktem wyjścia jest scenariusz karty. Trafia do galerii i jest oznaczany jako tło czatu. |
| **Arkusz naklejek** | Jeden obraz z kilkoma naklejkami, dzielony na osobny obraz dla każdej naklejki. |
| **Arkusz emoji** | To samo, w postaci małych emoji twarzy. |

Zanim zaczniesz: dodaj połączenie do generowania obrazów.

1. Otwórz **Obrazy → Galeria** i kliknij **Generuj z AI**.
2. Wybierz **Typ** i edytuj prompt, jeśli chcesz innego wyglądu lub miejsca. Wiersz **Styl tego obrazu** pod modelem obrazów pokazuje styl graficzny, jaki otrzyma obraz. Wybierz **Zmień**, żeby użyć innego stylu tylko dla tego obrazu. Zobacz [Styl jednego obrazu](../media/style-profiles.md#style-for-one-picture). Gdy model potrafi pracować na podstawie obrazów, w **Referencje** są obrazy, które dostaje. Zobacz [Wybieranie obrazów referencyjnych](#choose-reference-pictures).
3. Dla arkusza naklejek lub emoji podaj nazwy w polu **Naklejki do narysowania** albo **Emoji do narysowania**, rozdzielając je przecinkami. Na jednym arkuszu mieści się do 16 elementów.
4. Naklejki i emoji można narysować na podstawie awatara albo [arkusza postaci](sprites.md#character-sheet): zaznacz pole wyboru przy tym, którego chcesz użyć.
5. Kliknij **Generuj**.
6. Kliknij **Zapisz jako tło** (zapisanie jako tło), **Zapisz naklejki** (zapisanie naklejek), **Zapisz emoji** (zapisanie emoji) albo **Zapisz jako arkusz postaci**.

<a id="choose-reference-pictures"></a>

### Wybieranie obrazów referencyjnych

Wiersz **Referencje** jest w tym oknie i w generatorze sprite'ów. Zaczyna się od awatara lub arkusza postaci, jeśli dany rodzaj obrazu ich używa.

1. Kliknij przycisk **Add** (dodaj). Wybierz obrazy w **Galeria** albo pliki w **Urządzenie**. Możesz też upuścić obrazy w dowolnym miejscu okna.
2. Określ, do czego służy każdy obraz: **Podobieństwo**, **Strój**, **Poza**, **Miejsce**, **Styl** lub **Inne**. Marinara dodaje to do promptu, na przykład „Picture 2: outfit to wear”.
3. Przeciągnij obrazy, żeby zmienić ich kolejność.

Model przyjmuje tylko określoną liczbę obrazów. Te ponad limit są oznaczone jako **Nie wysłano**. Przeciągnij obraz na początek, żeby go wysłać, albo kliknij **Usuń nadmiarowe**. Model, który rysuje tylko na podstawie promptu, informuje o tym i zachowuje twój wybór na wypadek zmiany modelu.

### Poprawianie podziału arkusza

Po wygenerowaniu arkusza naklejek lub emoji każda naklejka jest rozpoznawana po obrysie, jej zielone tło jest usuwane, a ona pojawia się jako osobny kafelek z nazwą. W przypadku modelu, który rysuje obrazy z przezroczystym tłem (zobacz [Przezroczyste tła](../media/image-providers.md#transparent-backgrounds)), żądanie dotyczy zamiast tego arkusza z przezroczystym tłem, a zielone tło jest tylko rozwiązaniem zastępczym. Jeśli zwrócony arkusz ma przezroczyste tło, jego krawędzie pozostają takie, jak je narysowano. Zapisane naklejki mają najwyżej 512 na 512 pikseli, a emoji najwyżej 256 na 256. Każdy element jest oznaczany swoją nazwą.

- Kliknij kafelek, żeby go zachować lub pominąć. Pominięte kafelki nie są zapisywane.
- Edytuj nazwę pod kafelkiem, żeby ją zmienić.
- Kliknij **Wytnij ponownie ramką** na kafelku, żeby umieścić ramkę na całym arkuszu. Przeciągnij ramkę, pociągnij za jej rogi albo narysuj nową wokół naklejki, a potem kliknij **Użyj tej ramki**.
- Kliknij **Dodaj naklejkę** albo **Dodaj emoji**, żeby wyciąć pominięty element.
- Kliknij **Wytnij ponownie**, żeby rozpocząć wycinanie od nowa i cofnąć swoje ramki.

### Samodzielne napisanie całego promptu

Prompt wysyłany do modelu obrazów powstaje na podstawie pól w oknie. Żeby zmienić go w całości, na przykład poprosić o naklejki z rzeczami lubianymi przez postać, a nie tylko z samą postacią, kliknij **Edytuj pełny prompt**. Jest wysyłany dokładnie w napisanej przez ciebie postaci. Zmiany w pozostałych polach trafiają do niego dopiero po kliknięciu **Zbuduj ponownie**, co zastępuje też twoje zmiany. Kliknij przycisk zamknięcia obok **Zbuduj ponownie**, żeby wrócić do promptu tworzonego z pól.

## Oznaczanie obrazu z galerii jako własne emoji lub naklejka

Własne emoji to mały obrazek w linii tekstu, zapisywany jako `:name:`. Naklejka to większy obrazek w osobnym bloku, zapisywany jako `sticker:name:`. Oba działają wyłącznie w czatach w trybie Conversation Mode, czyli w trybie w stylu komunikatora.

1. Otwórz **Obrazy → Galeria** i wybierz **Obrazy**.
2. Kliknij mały przycisk oznaczania w lewym górnym rogu obrazu (podpowiedź **Tag as emoji or sticker**).
3. Kliknij **Make emoji** albo **Make sticker**.
4. W oknie **Własne emoji** lub **Własna naklejka** wpisz nazwę i zatwierdź.

Nazwa składa się z od 1 do 32 małych liter, cyfr i podkreśleń. Pozostałe znaki są zamieniane automatycznie, więc "Big Grin" zmienia się w `big_grin`.

Jeśli to nie zadziałało: obraz emoji nie może przekraczać 256 na 256 pikseli, a obraz naklejki – 512 na 512. Przy zbyt dużym obrazie pojawia się błąd i nic nie zostaje oznaczone.

### Zarządzanie oznaczonym obrazem

Po oznaczeniu obrazu przycisk na jego miniaturze pokazuje nazwę. Kliknij go, żeby zobaczyć dalsze opcje:

- **Rename** (zmiana nazwy) zmienia nazwę.
- **Switch to sticker** lub **Switch to emoji** zmienia rodzaj. Sprawdzany jest limit rozmiaru nowego rodzaju, więc naklejka większa niż 256 na 256 nie może stać się emoji. Pojawia się wtedy błąd, a rodzaj zostaje bez zmian.
- **Remove emoji** lub **Remove sticker** usuwa oznaczenie. Sam obraz zostaje w sekcji **Gallery**.

Emoji lub naklejka oznaczona w galerii działa tylko dla tej jednej postaci lub persony, w czatach w trybie Conversation Mode z jej udziałem. To co innego niż globalne zbiory emoji i naklejek w polu pisania wiadomości. Jeśli nazwa z galerii pokrywa się z nazwą globalną, w tym czacie wygrywa wersja z galerii. Unikalność nazw nie jest sprawdzana, więc nadaj każdemu obrazowi inną nazwę.

## Używanie obrazu z galerii jako tła

Obraz oznaczony jako tło pojawia się do wyboru w każdym czacie z daną postacią (lub personą) i może przedstawiać miejsce, na przykład jej sypialnię.

1. Otwórz **Obrazy → Galeria** i wybierz **Obrazy**.
2. Kliknij przycisk tagu w lewym górnym rogu obrazu i wybierz **Use as background** (użyj jako tła).
3. Wpisz przedstawione miejsca, rozdzielając je przecinkami, na przykład `{{char}}'s bedroom, {{char}}'s room`, albo zostaw pole puste. W galerii persony użyj `{{user}}`.

Przycisk pokazuje wtedy **Background:** (tło) i miejsca. Kliknij go, żeby wybrać **Edit places** (edytuj miejsca) albo **Remove background tag** (usuń tag tła). Sposób wyświetlania tych obrazów w czatach opisuje sekcja [Tła towarzyszące postaci](../roleplay/backgrounds.md#backgrounds-that-follow-a-character).

Obrazy wygenerowane na czacie możesz przenieść tutaj z galerii czatu przyciskiem z ikoną osoby. Zobacz [Galeria czatu](../chats/chat-gallery.md#per-image-actions).

Eksport w formacie **Natywny Marinara** zachowuje wszystkie oznaczenia (emoji, naklejki i tła) wraz z galerią.

<a id="describe-pictures"></a>

## Opisywanie obrazów

Każdy obraz w galerii może mieć krótki opis tego, co przedstawia. Czaty w trybie Conversation używają opisów oznaczonych emoji i naklejek, aby wybrać, które z nich oferować (zobacz [Opisz emoji i naklejki](../conversation/emoji-stickers-gifs.md#describe-emojis-and-stickers)). Opis zapisuje się razem z obrazem i jest dołączany do eksportu **Natywny Marinara**.

- Żeby go napisać, kliknij przycisk tagu w lewym górnym rogu obrazu i wybierz **Dodaj opis** albo **Edytuj opis**, żeby go zmienić.
- Żeby zlecić pisanie AI, kliknij **Zaznacz obrazy**, wybierz obrazy, a potem kliknij **Opisz z AI**. Model **Odczytywanie obrazów** ogląda każdy z nich i pisze krótki opis. Jeśli część ma już opis, wybierz opisanie tylko tych bez opisu albo wszystkich ponownie.

Zanim zaczniesz: opisy AI wymagają modelu, który potrafi odczytywać obrazy. Marinara używa modelu **Odczytywanie obrazów**, jeśli ustawisz go w sekcji **Za kulisami** w ustawieniach połączenia, a w przeciwnym razie modelu agentów. Jednocześnie wysyłanych jest do 8 obrazów, więc duży wybór zajmuje chwilę.

Galeria samego czatu ma tę samą opcję **Opisz z AI** w trybie zaznaczania.

<a id="reuse-a-gallery-image-in-messages-and-greetings"></a>

## Ponowne używanie obrazu z galerii w wiadomościach i powitaniach

Każdy obraz z galerii postaci może się pojawić w treści czatu: w powitaniu, przykładowej wiadomości albo wiadomości wysyłanej przez postać. Najedź na obraz z galerii i kliknij **Copy image reference** (kopiowanie odwołania do obrazu, ikona łącza). Kopiuje to fragment Markdown, który można wkleić wszędzie tam, gdzie mówi postać:

```text
![sunset selfie](card://self/gallery/k3m2xq7.png)
```

`self` oznacza postać, która wypowiada daną wiadomość. Przy wyświetlaniu wiadomości Marinara zastępuje `self` tą postacią i wczytuje obraz z jej galerii.

Gdzie to działa:

- Pola **Pierwsza wiadomość**, **Alternatywne powitania** i **Przykładowy dialog** na karcie postaci. Podgląd Markdown pola pokazuje obraz już podczas edycji.
- Każda wiadomość wysyłana przez postać, w trybie Roleplay i Conversation.
- Czaty grupowe. W odpowiedzi wielu rozmówców `self` jest rozwiązywane osobno dla każdego z nich. Jeśli galeria rozmówcy nie ma pliku, Marinara sprawdza pozostałe postacie z czatu w kolejności czatu. Jeśli dwie postacie mają plik o tej samej nazwie, wygrywa obraz samego rozmówcy.

Gdzie to nie działa:

- **Twoje własne wiadomości**. Nie mają mówiącej postaci, więc odwołanie `self` wyświetla się jako uszkodzony obraz. Aby samodzielnie wysłać obraz postaci, wpisz tekst w polu wyszukiwania w **Galeria** czatu i kliknij obraz. Zapisuje to pełny format `card://characters/<id>/...`.
- **Wiadomości systemowe**. Nie wyświetlają obrazów Markdown, więc odwołanie pojawia się jako tekst.
- **Galerie person**. Twoje wiadomości nie mają rozmówcy, więc użyj formatu persony `card://personas/<id>/gallery/<file>`.

Pełne łącze zawiera wewnętrzny identyfikator postaci, a identyfikatory powstają od nowa przy imporcie postaci, więc pełne łącza psują się u każdego, komu udostępnisz postać. Format `self` nie zawiera identyfikatora. Przetrwa eksport i import w formacie **Natywny Marinara**, bo obrazy galerii podróżują w eksporcie razem z nazwami plików. Eksporty **Zgodna karta PNG** i **Zgodny JSON** nie zawierają galerii, więc po takim udostępnieniu żadne odwołanie do galerii nie zadziała. Gdy postać używa obrazów z galerii, użyj formatu **Natywny Marinara**.

<a id="save-web-images-from-greetings"></a>

### Zapisywanie obrazów z sieci w powitaniach

Wiele kart pokazuje w powitaniach obrazy z innych stron internetowych, a takie łącza mogą przestać działać. Gdy pola **Pierwsza wiadomość** lub **Alternatywne powitania** pokazują obrazy z sieci, sekcja **Dialogi i powitania** ma przycisk **Zapisz obrazy lokalnie**.

1. Otwórz zakładkę **Karta** i znajdź sekcję **Dialogi i powitania**.
2. Kliknij **Save images locally**. Marinara pobiera obrazy do galerii i zamienia każde łącze na odwołanie `card://self/gallery/...`.
3. Kliknij **Save** (zapis), żeby zachować nowe łącza.

Nic nie jest pobierane, dopóki nie klikniesz przycisku. Zapisywane są tylko obrazy PNG, JPEG, GIF i WebP o rozmiarze do 10 MB i do 40 megapikseli. Łącza do twojego komputera lub sieci domowej są odrzucane. Obraz, którego nie da się zapisać, zachowuje łącze internetowe, a powiadomienie wyjaśnia przyczynę.

**Restore web links** (przywrócenie łączy internetowych) wstawia z powrotem do powitań oryginalne łącza. Zapisane kopie zostają w galerii, dopóki ich nie usuniesz. Obrazy z lorebooków nie są objęte tą funkcją.

<a id="which-videos-are-listed"></a>

## Które wideo są wymieniane

Podzakładka **Videos** wymienia wideo ze scen wygenerowane w czatach z tą postacią oraz nagrania z rozmów wideo. To, w których galeriach pojawia się dane wideo, zależy od jego pochodzenia:

- Wiadomość wideo z trybu Conversation jest wymieniana u postaci, które pokazuje: u postaci, która ją wysłała, i u każdego, kogo wymienia z imienia. Wystarczy samo imię, jeśli zapisano je wielką literą i nikt inny na czacie nie ma takiego samego imienia. Gdy tekst prosi o zdjęcie grupowe albo grupowe selfie, uwzględniany jest każdy uczestnik czatu. Imiona w cudzysłowie się nie liczą.
- Galeria twojej persony wymienia klip tylko wtedy, gdy wymienia on twoją personę.
- Starsze wideo oraz wideo z czatów w trybach Roleplay i Game Mode są wymieniane u każdej postaci i u persony z ich czatu.

## Powiązane przewodniki

- [Tworzenie i edycja postaci](creating-and-editing-characters.md)
- [Persony](personas.md)
- [Własne emoji, naklejki i GIF-y](../conversation/emoji-stickers-gifs.md)
- [Tła podążające za fabułą](../roleplay/backgrounds.md)
- [Galeria czatu](../chats/chat-gallery.md)
