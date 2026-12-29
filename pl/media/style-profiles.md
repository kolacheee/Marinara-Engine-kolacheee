# Profile stylu obrazów

Profil stylu to wielokrotnego użytku "styl firmowy", który kształtuje każdy prompt obrazu, zanim Marinara wyśle go do usługi generowania obrazów. Dzięki niemu awatary, portrety, selfie, tła, ilustracje i sprite'y wyglądają spójnie. Z tego przewodnika dowiesz się, jak wybrać, edytować i przetestować profil.

## Czym jest profil stylu

Każdy wygenerowany obraz zaczyna się od promptu tekstowego: awatary, portrety, selfie w trybie Conversation, tła scen, ilustracje i sprite'y. Profil stylu to zapisany zestaw reguł, które Marinara dokłada do tego promptu. Może dodać słowa pozytywne (czego oczekujesz), słowa negatywne (czego chcesz uniknąć) oraz preferowany styl zapisu promptu. Jeden profil wybierasz jako domyślny dla całej aplikacji. Da się go nadpisać dla jednego czatu albo jednego modelu obrazów.

Żeby znaleźć edytor, otwórz **Biblioteka → Konfiguracje czatu → Ustawienia obrazów** i wybierz zakładkę **Style**. (W **Ustawienia → Media → Generowanie obrazów** przycisk **Otwórz ustawienia obrazów** również prowadzi do tego miejsca.)

## Profile wbudowane

Marinara ma 10 wbudowanych profili stylu. Domyślny jest profil **Auto**. Każdy z nich można edytować, a profil wbudowany da się w każdej chwili przywrócić do pierwotnych wartości.

Pojęcia używane poniżej:

- SDXL to Stable Diffusion XL, popularny otwarty model obrazów, który można uruchomić na własnym komputerze albo przez usługę w chmurze.
- Checkpoint to jeden plik wytrenowanego modelu obrazów. Wymienione tu przykłady to Illustrious, Pony i NovelAI.
- Danbooru to duży serwis z obrazami anime. Jego krótkie tagi rozdzielone przecinkami, na przykład "1girl, long hair, smile", stały się popularnym sposobem promptowania modeli obrazów anime.

Oto profile wbudowane:

- **Wyłączone**: nie dodaje stylu i domyślnie używa gramatyki **Wyłączone**, która zachowuje złożony tekst promptu bez czyszczenia. Jeśli masz zapisaną wersję tego profilu, wybierz **Wyłączone** w polu **Gramatyka promptu** albo użyj **Resetuj**, żeby przywrócić nową wartość domyślną.
- **Auto**: wnioskuje spójny wygląd z postaci, gry, sceny i wybranego modelu obrazów. To profil domyślny.
- **Anime**: ogólne tagi w stylu anime do czystej grafiki postaci.
- **Danbooru / Illustrious**: tagi w stylu Danbooru pod checkpointy anime SDXL, takie jak Illustrious, Pony i NovelAI.
- **Realistic SDXL**: realizm opisany zwykłym językiem, pod modele SDXL.
- **Photorealistic**: prompty jak do zdjęć, z wiarygodną skórą, światłem i materiałami.
- **Cinematic**: dramatyczne światło i mocna kompozycja, jak w grafice promocyjnej.
- **Digital Painting**: pociągnięcia pędzla rodem z concept artu i zaprojektowane światło.
- **Painterly Fantasy**: miękka, malarska ilustracja fantasy.
- **Z-Image Turbo Narrative**: zwięzła proza pod modele Z-Image Turbo, które dobrze czytają zwykłe zdania.

**Tekst stylu** każdego wbudowanego profilu opisuje wygląd, na przykład "Dopracowana ilustracja anime z czystą kreską, żywymi kolorami, szczegółowymi oczami i miękkim cieniowaniem cel shading." Może trafić do promptu obrazu, więc nigdy nie opisuje samego profilu. Starsze wersje zawierały kilka tekstów, które to robiły, na przykład "Generowanie anime z tagami Danbooru dla SDXL, Illustrious, Pony, NovelAI i podobnych modeli." Profil lub jego kopia, który nadal zawiera jeden z tych starych tekstów słowo w słowo, używa teraz nowego. Tekst stylu zmieniony przez ciebie pozostaje bez zmian.

## Zmiana stylu globalnego

Profil domyślny obowiązuje dla każdego obrazu, chyba że nadpisze go czat albo model obrazów.

1. Otwórz **Biblioteka → Konfiguracje czatu → Ustawienia obrazów → Style**.
2. Wybierz profil na liście **Profile**. Na telefonie wybierz go z listy rozwijanej **Profile**.
3. Kliknij **Ustaw jako domyślny**. Profil ma na liście oznaczenie **Domyślny**, a przycisk ma nazwę **Styl domyślny**.

Wybór zapisuje się od razu, a nowe obrazy już z niego korzystają.

## Kopiowanie i dostosowywanie profilu

Profil wbudowany da się edytować na miejscu albo użyć przycisku **Clone**, żeby zachować oryginał i zbudować własny.

1. Na liście **Profile** wybierz profil najbliższy temu, o co ci chodzi. Wybranie profilu tylko otwiera go do edycji; profil domyślny pozostaje bez zmian.
2. Kliknij **Sklonuj**. Marinara tworzy kopię z nazwą oryginału i dopiskiem "Własny", wybiera ją do edycji. Styl domyślny pozostaje bez zmian.
3. W polu **Name** wpisz nazwę, którą łatwo rozpoznasz.
4. Wybierz opcję w polu **Prompt grammar** (opisujemy je w następnej sekcji).
5. Wypełnij pole **Style text** zwykłym opisem wyglądu, o który ci chodzi. Gdy AI pisze prompt obrazu, jak w przypadku agenta Illustrator, selfie i Noodle, kieruje się treścią pola Style text, zamiast ją kopiować. W przypadku innych obrazów, na przykład awatarów, Marinara może dodać do promptu treść pola Style text dokładnie w podanej postaci.
6. Dodaj **Positive tags** (tagi do uwzględnienia) i **Negative tags** (tagi do uniknięcia).
7. Otwórz zakładkę **Tagi dla poszczególnych obrazów**, żeby dodać osobne tagi dla każdego rodzaju obrazu (awatar, portret, selfie, tło, ilustracja, sprite).
8. Żeby ustawić kopię jako domyślny profil całej aplikacji, kliknij **Ustaw jako domyślny**. Czat lub model obrazów z własnym profilem stylu nadal używa swojego.

W zarządzaniu profilami pomagają dwa przyciski:

- Przycisk **Reset** działa wyłącznie na profilach wbudowanych. Przywraca danemu profilowi wbudowanemu pierwotne wartości.
- Przycisk **Delete** działa wyłącznie na profilach utworzonych przez ciebie i tylko wtedy, gdy istnieje więcej niż jeden profil.

<a id="prompt-grammar-modes"></a>

## Tryby zapisu promptu

**Prompt grammar** mówi aplikacji Marinara Engine, w jakiej formie model obrazów najlepiej czyta prompt. Wybierz tryb pasujący do twojego modelu.

- **Hybrid**: mieszanka zdań i tagów. Bezpieczny wybór ogólny.
- **Danbooru tags**: krótkie tagi w stylu Danbooru, rozdzielone przecinkami. Najlepsze do checkpointów anime SDXL, takich jak Illustrious, Pony i NovelAI.
- **Tags**: krótkie słowa kluczowe rozdzielone przecinkami, bez konwencji Danbooru.
- **Natural language**: zwykłe zdania. Najlepsze do modeli, które czytają prozę, na przykład DALL-E i modeli Z-Image Turbo.
- **Wyłączone**: zachowuje złożony tekst promptu w pierwotnej kolejności, także powtórzone tagi. Wybierz tę opcję, gdy model obrazów wymaga dokładnej kolejności tagów.

### Gramatyka promptu: Wyłączone

Wybierz **Wyłączone**, żeby wyłączyć przetwarzanie gramatyki i czyszczenie promptu w dowolnym profilu stylu. Marinara nie dzieli ani nie przepisuje podanego tekstu, nie usuwa duplikatów, nie uzgadnia tagów płci ani nie przenosi zwrotów takich jak `no watermark` do promptu negatywnego. Spacje, podziały wierszy i interpunkcja wewnątrz każdego fragmentu tekstu źródłowego pozostają bez zmian.

Na przykład ta sekwencja zachowuje każdy znacznik uczestnika obok jego opisu:

```text
2boys, 3girls, 1boy, black hair, 1boy, brown hair, 1girl, long hair, 1girl, short hair, 1girl, red hair
```

Marinara nadal łączy skonfigurowane źródła, takie jak prefiksy połączenia, tagi profilu, wygenerowany tekst i twoje osobne opisy wyglądu. Między źródłami dodaje przecinek i spację. Opcja **Wyłączone** wyłącza też usuwanie skopiowanych wskazówek stylu z tekstów tworzonych przez modele piszące prompty obrazów. Nie steruje tym, co generuje model piszący prompt.

Przy opcji **Wyłączone** agent Illustrator zachowuje skonfigurowane tagi **Ilustracja**, nawet gdy szablon promptu wspomina o panelach lub układach komiksowych. Pozostawia też złożony prompt negatywny bez zmian, zamiast usuwać powtórzone wykluczenia lub dodawać domyślne zakazy tekstu.

Możesz wybrać gramatykę **Wyłączone** w profilu, który dodaje tagi stylu. Wbudowany profil **Wyłączone** pozostawia też puste pola stylu. Zapisane profile zachowują dotychczasową gramatykę, dopóki jej nie zmienisz.

## Sekcja Test bench

Sekcja **Test bench** (stół testowy) w edytorze Style Profiles pokazuje dokładnie to, co wysłałaby Marinara, bez tworzenia prawdziwego obrazu.

1. Wybierz opcję w polu **Image kind** (na przykład portret albo tło).
2. Wpisz zgrubny prompt w polu **Sample input**.
3. Przeczytaj zawartość pól **Final positive prompt** i **Final negative prompt**.

Sekcja Test bench pokazuje też krótką notatkę o czyszczeniu. Jeśli nic się nie zmieniło, zobaczysz komunikat "No cleanup needed for this sample." Jeśli Marinara poprawiła prompt, poda liczbę powtórzonych lub źle umieszczonych fragmentów, które uporządkowała.

## Jak Marinara czyści prompt

Zanim jakiekolwiek żądanie obrazu opuści aplikację, Marinara składa prompt razem z aktywnym profilem. Przy gramatyce **Wyłączone** łączy źródła bez czyszczenia. W pozostałych trybach gramatyki kompilator:

- usuwa tagi bliskie duplikatom, na przykład powtórzony tag jakości;
- przenosi proste zwroty przeczące, takie jak "avoid text" czy "no watermark", do promptu negatywnego;
- zachowuje twoje własne sformułowania w obrazach typu tło, ilustracja i selfie, ale w portretach, awatarach i sprite'ach skraca twoje słowa do krótkich tagów wizualnych, które rozpoznaje;
- oraz dokłada tagi profilu przypisane do rodzaju tworzonego obrazu.

## Przykład przed i po

Załóżmy, że wybierasz profil **Danbooru / Illustrious**, ustawiasz **Image kind** na portret i wpisujesz w polu **Sample input**:

```
masterpiece, masterpiece, red-haired knight, no watermark
```

Sekcja Test bench pokazuje wtedy takie pole **Final positive prompt**:

```
detailed eyes, solo, upper body, portrait, looking at viewer, anime screencap, masterpiece, best quality, absurdres
```

Stały się trzy rzeczy:

- Fragment "no watermark" wyszedł z promptu pozytywnego i trafił do pola **Final negative prompt**. Notatka o czyszczeniu wlicza tę zmianę.
- Profil dołożył własne tagi stylu, tagi portretowe przypisane do rodzaju obrazu oraz tagi jakości. Słowo "masterpiece" w wyniku pochodzi z tagów samego profilu, a nie z wpisanego tekstu.
- Wpisane słowa zostały skrócone. W portretach kompilator zostawia tylko fragmenty, które rozpoznaje jako czytelne wskazówki wizualne. "red-haired knight" do nich nie należy, więc wypadł.

Jeśli w portretach, awatarach albo sprite'ach znikają słowa opisujące temat obrazu, spróbuj rodzaju obrazu **illustration**. Ten rodzaj zachowuje twoje własne sformułowania.

## Kolejność ważności: czat, połączenie, potem ustawienie globalne

Marinara może wziąć profil stylu z trzech miejsc. Wygrywa wybór najbardziej szczegółowy.

1. Profil wybrany dla bieżącego czatu albo bieżącej gry.
2. Profil stylu ustawiony w modelu obrazów, w sekcji **Local image defaults** (domyślne ustawienia obrazów lokalnych) jego edytora.
3. Styl domyślny, oznaczony jako **Domyślny** w **Ustawienia obrazów → Style**.

Sekcja **Lokalne ustawienia domyślne obrazów** pojawia się wyłącznie przy usługach wymienionych w przewodniku [Dostawcy i konfiguracja generowania obrazów](image-providers.md#local-image-defaults-per-connection): **SD Web UI (AUTOMATIC1111 / Forge)**, **ComfyUI**, **NovelAI**, **Draw Things**, **Arli AI**, **SwarmUI** i **RunPod Serverless (ComfyUI)**. Przy każdej innej usłudze wybór przechodzi do stylu domyślnego. Żeby ustawić profil dla konkretnego modelu, otwórz model obrazów, rozwiń sekcję **Lokalne ustawienia domyślne obrazów** i wybierz profil na liście profili stylu. Zostaw na niej **Użyj globalnego ustawienia domyślnego**, żeby trzymać się wyboru globalnego. Kiedy Marinara potrafi zgadnąć dobry profil na podstawie nazwy modelu, pokazuje przycisk "Użyj ...", który stosuje go jednym kliknięciem.

<a id="style-for-one-picture"></a>

## Styl jednego obrazka

Generatory obrazów, które otwierasz samodzielnie, pokazują pod modelem obrazów wiersz **Styl: <name> · Zmień**. Są to generator awatara w edytorach postaci i persony, **Utwórz z AI** (arkusze postaci, tła, naklejki, emoji i okładki lorebooków) oraz generator sprite'ów. Wiersz początkowo pokazuje styl otwartego czatu albo styl wybrany przez jego konfigurację czatu lub gry. Gdy nie ma otwartego czatu albo czat nie ma stylu, pokazuje styl modelu obrazów, a następnie styl domyślny, w opisanej wyżej kolejności.

Wybierz **Zmień**, aby wybrać inny profil z tej samej listy co **Styl obrazów** czatu. Wybór dotyczy obrazów tworzonych, dopóki to okno pozostaje otwarte. Nie zmienia czatu, modelu obrazów ani globalnego ustawienia domyślnego. **Użyj domyślnego** przywraca początkowy styl. Animowane ekspresje są filmami, więc generator sprite'ów ukrywa dla nich ten wiersz.

## Obrazy tworzone przez Professor Mari

Professor Mari sama pisze prompty obrazów, więc jej polecenie `mari images` wysyła je do modelu obrazów dokładnie w tej postaci. Nie dodaje profilu stylu, tagów konkretnego obrazu ani prefiksu promptu połączenia. Jeśli poprosisz ją o użycie twojego stylu, doda `--style`, co stosuje własny profil modelu obrazów albo globalny **Default style**, jeśli model nie ma profilu. Może też użyć `--style <name>`, żeby zastosować konkretny profil. Może wyświetlić listę profili i przeczytać wybrany profil w całości przed podjęciem decyzji.

Każdy obraz, który tworzy, zapisuje jej oryginalny prompt, użyty profil (jeśli był) i dokładny wysłany prompt, dzięki czemu może pokazać, co zmienił styl.

Przy modelu NovelAI V4 lub nowszym nadaje każdej postaci na obrazie osobny prompt według tych samych zasad co agent Illustrator, żeby ich wygląd się nie mieszał. Rozmiar, o który prosi, jest zachowywany nawet wtedy, gdy w modelu włączono ustawienie **Wybieraj rozdzielczość na podstawie liczby postaci**; to ustawienie dobiera rozmiar tylko wtedy, gdy asystentka nie podaje rozmiaru.

## Powiązane przewodniki

- [Dostawcy generowania obrazów i konfiguracja](image-providers.md)
- [Agent Illustrator](illustrator-agent.md)
- [Selfie](../conversation/selfies.md)
