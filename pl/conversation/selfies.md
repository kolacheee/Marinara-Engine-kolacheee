# Selfie

Selfie to obraz, który postać generuje z samej siebie i wysyła w czacie Conversation, jak zdjęcie udostępnione w komunikatorze. Możesz też ręcznie poprosić o selfie postaci albo swojej persony. Ten przewodnik opisuje włączanie selfie, wybór ich wyglądu, ręczne proszenie o selfie i wiadomości wideo.

Selfie pochodzą z opcjonalnego pakietu **Illustrator** i korzystają z generowania obrazów. Każde selfie to jedno żądanie obrazu do wybranej usługi, więc pozostają wyłączone, dopóki ich nie skonfigurujesz. Różnią się od obrazów scen w trybach Roleplay i Game Mode.

## Włącz selfie

Zanim zaczniesz: zainstaluj pakiet **Illustrator** z **Biblioteka → Agenci** i dodaj połączenie obrazów, czyli zapisany klucz lub adres usługi, która tworzy obrazy (zobacz [Dostawcy generowania obrazów i konfiguracja](../media/image-providers.md)).

1. Otwórz czat Conversation, a potem otwórz **Ustawienia czatu**.
2. Znajdź sekcję **Agenci** i otwórz **Ustawienia agenta Illustrator**.
3. Włącz **Wygenerowane selfie**. Poniżej pojawią się ustawienia selfie.
4. W polu **Selfie model** (model selfie) wybierz połączenie obrazów albo zostaw pole puste, żeby używać domyślnego modelu zadania Obrazy (**Połączenia → Zadania**).

Włączenie **Wygenerowane selfie** włącza też główny przełącznik **Komendy** dla tego czatu.

Postacie wysyłają selfie dopiero po ustawieniu modelu obrazów: **Selfie model** albo domyślnego modelu zadania Obrazy. Bez obu ustawienia pokazują komunikat "Choose a Selfie Provider to let characters generate selfie images."

Jeśli to nie zadziałało: sekcja **Ustawienia agenta Illustrator** pokazuje się tylko wtedy, gdy zainstalowano Illustrator. Selfie wymagają też komendy **Selfie** (zobacz [Wybierz, których komend może używać postać](getting-started.md#choose-which-commands-a-character-can-use)).

## Ustawienia selfie

Wszystkie znajdują się w sekcji **Ustawienia agenta Illustrator** i dotyczą tylko bieżącego czatu.

- **Selfie model**: połączenie obrazów, które rysuje obraz. Domyślnie **Domyślny model zadania Obrazy**: model z **Połączenia → Zadania**. Bez domyślnego modelu obrazów widnieje **None (no default Images model)**.
- **Model promptów**: model tekstowy, który pisze opis obrazu. Domyślnie **Domyślne dla agenta**: własny model Illustrator, w przeciwnym razie model agentów, a następnie model czatu.
- **Image Style** (styl obrazu): zapisany zestaw słów opisujących styl graficzny, takich jak "anime". Domyślnie jest to styl domyślny z Style Profiles w ustawieniach zaawansowanych. Zobacz [Profile stylu obrazów](../media/style-profiles.md).
- **Images Per Generation** (obrazy na generowanie): ile wariantów zrobić dla każdej ilustracji lub selfie.
- **Resolution** (rozdzielczość): rozmiar obrazu. Pokazuje się, gdy selfie mają model obrazów. Domyślnie 896x1152.
- **Wysyłaj referencje awatarów**: wysyła awatar lub sprite'a każdej osoby na selfie jako obraz referencyjny, także twojej persony. Domyślnie wyłączone. Działa tylko wtedy, gdy usługa obrazów przyjmuje obrazy referencyjne. [Arkusz postaci](../characters/sprites.md#character-sheet) z włączoną opcją **Użyj jako referencji do ilustracji** trafia do selfie zamiast awatara, także wtedy, gdy to ustawienie jest wyłączone.
- **Dołączaj wygląd z karty**: dodaje do promptu tekst **Wygląd** każdej postaci lub persony na selfie. Domyślnie wyłączone.

Opcje **Resolution**: 512x512, 512x768, 768x768, 768x1024, 896x1152 i 1024x1024. Rozdzielczość 896x1152 to wysoki portret, który pasuje do większości selfie.

**Wysyłaj referencje awatarów** i **Dołączaj wygląd z karty** mają po cztery opcje: **Wyłączone**, **Tylko obrazy**, **Tylko wideo** i **Obrazy i wideo**.

Jeśli karta lub persona używa opcji **Tagi obrazów** (zakładka **Tagi obrazów** w sekcji **Wygląd** w edytorze, z zaznaczonym **Używaj do promptów obrazów**), Marinara wysyła je zamiast prozy z pola **Wygląd**. Wariant wyglądu aktywny w czacie używa własnych tagów lub prozy. Skorzystaj z tego, gdy pole **Wygląd** jest napisane na potrzeby fabuły, a nie obrazów. Gdy **Dołączaj wygląd z karty** jest włączone, a na selfie jest jedna postać lub persona, jej **Tagi negatywne** trafiają do promptu negatywnego. Selfie grupowe je pomija.

Przy selfie, które postać wysyła w odpowiedzi, wysyłane są też obrazy z pola **Reference images** (obrazy referencyjne) wpisów lorebooka aktywnych dla tej odpowiedzi, jeśli usługa obrazów przyjmuje obrazy referencyjne. Nie włącza ich żadne ustawienie. Usługi Stability AI, Arli AI, SD Web UI i Draw Things nie dostają żadnych, bo użyłyby obrazu z wpisu jako obrazu początkowego selfie. Selfie, o które prosisz ręcznie, nie wysyła żadnych.

<a id="ask-for-a-selfie-by-hand"></a>

## Poproś o selfie ręcznie

Wpisz `/selfie` w polu wiadomości albo kliknij **Selfie** w sekcji **Galeria** czatu. Każde selfie używa ustawienia **Połączenie selfie** i kosztuje jedno żądanie obrazu.

1. Wpisz `/selfie`, potem kto ma być na obrazie, a następnie co obraz ma pokazywać:
   - `/selfie at the beach`: pierwsza postać w czacie, na plaży.
   - `/selfie Emma at the beach`: postać Emma. Samo imię działa, gdy ma je tylko jedna postać. W przeciwnym razie wpisz pełne imię i nazwisko.
   - `/selfie me in the rain`: twoja persona. Działają też `myself` i imię persony.
   - `/selfie Emma with="James, me" at the beach`: selfie grupowe. Emma robi zdjęcie, a James i ty się na nim pojawiacie. `with=` umieść po imieniu osoby robiącej zdjęcie. Możesz podać do 6 osób, używając pełnego imienia i nazwiska, imienia, które nosi tylko jedna postać lub `me`.
2. Kliknij **Wyślij** albo naciśnij <kbd>Enter</kbd>, jeśli **Wysyłaj klawiszem Enter** jest włączone dla twojego trybu czatu.
3. Jeśli **Przeglądaj prompty przed wysłaniem** jest włączone (**Ustawienia → Multimedia → Domyślne ustawienia generowania**), przejrzyj lub edytuj prompt i kliknij **Generuj**. Jeśli anulujesz, żądanie wygenerowania obrazu nie zostanie wysłane.

Selfie pojawia się w nowej wiadomości osoby, która jest na zdjęciu, i zapisuje się w Gallery. Twoje selfie jest wysyłane jako twoja wiadomość i nie wywołuje odpowiedzi. Wyślij wiadomość, jeśli postacie mają odpowiedzieć. Późniejsze odpowiedzi dostają krótką notatkę o obrazie, tak samo jak przy selfie postaci.

Model piszący prompt obrazu dodaje też jedno proste zdanie o tym, co obraz pokazuje. Kliknij obraz, żeby przeczytać je nad promptem. Późniejsze odpowiedzi czytają to zdanie zamiast promptu. Jeśli **Opisywanie obrazów** jest włączone, czytają zamiast niego opis z modelu opisującego obrazy. Gdy model pominie zdanie, obraz go nie ma, a późniejsze odpowiedzi czytają początek promptu.

Model opisujący obraz czyta tyle ostatnich wiadomości, ile Illustrator czyta dla obrazu (**Agent Budget**). Tekst po imieniu trafia na koniec i określa zawartość obrazu. Aby uwzględnić wszystkie postacie, poproś o grupowe selfie, na przykład `/selfie me group selfie with everyone`. Na swoim selfie znajdziesz się także ty.

Pozycja **Selfie** w menu plusa otwiera formularz dla tej samej komendy. W **Kto jest na zdjęciu** wybierz dowolną liczbę postaci i opcję **Ja**. Pierwsza wybrana osoba wysyła selfie, a pozostałe są na obrazie. Formularz pokazuje uruchamianą komendę jako `/selfie "Emma" with="James, me"`. Postać z przecinkiem lub cudzysłowem w imieniu może wysłać selfie, jeśli wybierzesz ją jako pierwszą, ale nie może być jedną z pozostałych osób, bo lista `with="..."` nie może zawierać takiego imienia. Formularz o tym informuje. Ponowne wpisanie nadawcy w `with=` nie ma żadnego skutku.

Grupowe selfie publikuje osoba, która je zrobiła. Model piszący obraz dostaje informację o pozostałych osobach, a każda z nich jest rysowana na podstawie własnego wyglądu i obrazu referencyjnego, zgodnie z ustawieniami **Wysyłaj referencje awatarów** i **Dołączaj wygląd z karty**. Ich **Tagi negatywne** są pomijane. Późniejsze odpowiedzi widzą notatkę taką jak `[Emma sent a selfie with James and Fel: …]`.

Imię nigdy nie jest dopasowywane jako część słowa. W `/selfie a cozy morning` cały tekst opisuje obraz. Żeby mieć pewność, że imię zostanie odczytane jako imię, ujmij je w cudzysłów: `/selfie "Emma Frost" waving`.

Żeby użyć zamiast tego galerii:

1. Otwórz **Ustawienia czatu** i rozwiń sekcję **Gallery**.
2. Kliknij **Selfie**. Gdy postaci jest więcej niż jedna, wybierz z listy obok przycisku, kto ma zrobić selfie.
3. Poczekaj, gdy przycisk pokazuje **Generowanie...**.

Zobaczysz komunikat "Wygenerowano selfie." i obraz pojawi się w czacie.

Jeśli to nie zadziałało: gdy obraz powstanie, ale nie uda się go opublikować, pozostaje w galerii i pojawia się komunikat "Selfie zapisano w galerii." `/selfie me` wymaga wybrania persony dla czatu.

## Jak postacie wysyłają selfie

Postać sama decyduje, kiedy wysłać selfie. Nie musisz nic wpisywać. Aplikacja generuje obraz i publikuje go, a późniejsze odpowiedzi widzą krótką notatkę o tym, co przedstawiał.

Jeśli czat ma [własnych agentów](../agents/custom-agents.md), którzy działają przed odpowiedzią i dodają do niej tekst, model piszący opis obrazu czyta też to, co napisali na potrzeby tej odpowiedzi. Chodzi o agentów z ustawieniami **Pre-Generation** (przed generowaniem) i **Context Injection**. Agent, który śledzi, gdzie jest postać i co ma na sobie lub w ręku, wpływa więc także na obraz. W razie sprzeczności pierwszeństwo ma opis samego selfie. Selfie, o które prosisz ręcznie, nie korzysta z tych notatek.

W czacie grupowym z włączonym **Wymiany między postaciami** (**Ustawienia czatu → Autonomiczne wiadomości**) postać może też zrobić selfie razem z innymi postaciami czatu. Tag wymienia je z imienia i wszystkie są widoczne na obrazie. Jeśli **Character exchanges** jest wyłączone lub imię nie należy do żadnej postaci w czacie, efekt przedstawia tylko nadawcę. Przy wyłączonej opcji **Character Exchanges** dotyczy to także prośby postaci o "group selfie with everyone" w jej własnej odpowiedzi. Gdy prosisz o nie ręcznie, te słowa nadal obejmują cały czat.

Jeśli to nie zadziałało: gdy w wiadomości widzisz dosłowny tekst `[selfie...]`, sprawdź, czy czat jest w trybie Conversation, czy **Komendy** i **Selfie** są włączone, a **Wygenerowane selfie** jest włączone i ustawiono **Połączenie selfie** albo domyślny model zadania Obrazy. Jeśli generowanie się zaczyna, ale kończy się błędem, przeczytaj błąd o połączeniu obrazów.

## Zrób selfie ponownie

1. Kliknij selfie w czacie, aby je otworzyć.
2. Kliknij **Regenerate image** (okrągła strzałka obok przycisku pinezki).
3. Jeśli chcesz, edytuj prompty, w tym **Character prompts**. Wybierz **Image model** albo zostaw **Chat's image provider**.
4. Kliknij **Generate image**.

Nowy obraz zastępuje stary w wiadomości. Stary zostaje w galerii. Jeśli nie zmienisz promptu, nowy obraz zachowuje zdanie o tym, co pokazuje. Po edycji promptu lub opcji **Prompty postaci** albo użyciu **Wykonaj inpainting obrazu** już go nie ma. Każda próba to jedno żądanie obrazu. Obrazy zrobione, zanim ta opcja istniała, używają połączenia selfie czatu, a ich prompty negatywne i prompty postaci nie były zapisywane.

<a id="video-messages"></a>

## Wiadomości wideo

Postać może wysłać krótką wiadomość wideo. Najpierw zainstaluj Illustrator. Selfie mogą pozostać wyłączone.

Aby samodzielnie poprosić o wideo, wpisz `/video` albo `/video Aster`, aby wybrać postać. Możesz też kliknąć **Video** w sekcji **Gallery** czatu, która używa postaci wybranej tam. Klip przychodzi jako nowa wiadomość i odtwarza się w czacie. Pokazuje najnowszy moment rozmowy: model, który pisze prompt, czyta tyle ostatnich wiadomości, ile czyta Illustrator przy obrazie (jego **Agent Budget**). Możesz też animować obraz z galerii. Klip kontynuuje ten obraz i dołącza do najnowszej odpowiedzi.

Jeśli nie da się dodać klipu do czatu, jest on nadal zapisany na karcie **Videos** w galerii. Galeria własna postaci pokazuje wideo tylko wtedy, gdy klip przedstawia tę postać (zobacz [Galerie postaci i person](../characters/galleries.md)).

### Ustawienia wideo

Otwórz **Ustawienia czatu → Agenci → Ustawienia agenta Illustrator**, **Wiadomości wideo**.

- **Wygenerowane filmy**: pozwala postaciom wysyłać wiadomości wideo samodzielnie. W nowych czatach jest domyślnie wyłączone, bo każdy klip to żądanie wideo. Pojawia się też jako **Filmy** na liście **Komendy**.
- **Interwał generowania filmów**: pokazuje się po włączeniu **Wygenerowane filmy**. Określa, ile wiadomości musi minąć między klipami. Ustaw **0**, żeby wyłączyć automatyczne klipy.
- **Video model**: połączenie wideo. **Default video provider** używa twojego ustawienia domyślnego.
- **First frame**: obraz, od którego zaczyna się klip (patrz niżej).

`/video` i przycisk **Wideo** w galerii działają tak czy inaczej i ignorują ten odstęp. Przesunięcie swipe odpowiedzi, która wysłała klip, pozwala nowemu swipe'owi wysłać własny. W czacie grupowym każda postać może wysłać jeden klip na odpowiedź, do limitu **Filmy na odpowiedź** (domyślnie 3) w **Ustawienia → Multimedia → Generowanie wideo**.

Opcje **First frame**:

- **New selfie, or the avatar if no selfie provider** (domyślnie): nowe selfie, gdy selfie są włączone i mają model obrazów, w przeciwnym razie awatar.
- **New selfie, then animate it**: zawsze nowe selfie, zapisane też w galerii. Wymaga włączonych selfie i modelu obrazów.
- **Avatar or sprite**: awatar albo sprite całej postaci, jeśli nie ma awatara.
- **Tylko prompt (bez obrazu)**: bez obrazu. Niektóre przepływy ComfyUI nie działają bez obrazu. Jeśli **Wysyłaj referencje awatarów** obejmuje wideo, ta opcja ma nazwę **Tylko prompt (awatar z opcji Wysyłaj referencje awatarów)** i zaczyna od awatara.

Gdy **Przeglądaj prompty przed wysłaniem** jest włączone, przeglądasz prompt selfie razem z promptem klipu.

Obrazy w innych formatach, takich jak WebP, są konwertowane dla usługi wideo. Jedna wiadomość wideo to jedno żądanie wideo, plus żądanie obrazu, gdy zaczyna się od nowego selfie. Twój **Model promptów** pisze prompt wideo, a **Ustawienia → Multimedia → Nadpisania promptów → Conversation Video Message** zawiera jego instrukcje.

## Odniesienie: tag selfie

Postacie proszą o selfie za pomocą tagu w swojej odpowiedzi. Nigdy go nie wpisujesz. Wygląda jak `[selfie]`, opcjonalnie z kontekstem:

```text
[selfie: context="standing beside the river at sunset"]
```

Działają też `[selfie: "standing beside the river"]` i `[selfie: standing beside the river]`, w dowolnej wielkości liter. Aplikacja usuwa tag i publikuje obraz.

Gdy **Wymiany między postaciami** jest włączone, znacznik może wymienić pozostałe osoby na obrazie, z `context` przed nimi lub po nich:

```text
[selfie: with="Starfire, Raven" context="the three of us on the rooftop"]
```

## Powiązane przewodniki

- [Tryb Conversation: pierwsze kroki](getting-started.md)
- [Dostawcy generowania obrazów i konfiguracja](../media/image-providers.md)
- [Profile stylu obrazów](../media/style-profiles.md)
