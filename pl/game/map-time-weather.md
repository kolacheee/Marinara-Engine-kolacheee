# Game Mode: mapa, czas i pogoda

Panel mapy pokazuje, gdzie jest twoja drużyna, i pozwala ją przemieszczać. Ten przewodnik opisuje też systemy, które śledzą świat wokół drużyny: dzień i godzinę, pogodę oraz morale drużyny.

## Panel mapy

Game Mode pokazuje na ekranie gry panel mapy. Panel podaje nazwę bieżącej mapy, dzień gry i ikonę nieba oznaczającą porę dnia.

W nowym układzie mapa to zakładka **Mapa** panelu gry na każdym urządzeniu. Dwa poniższe wiersze opisują klasyczny układ.

- **Na komputerze** mapa jest wbudowanym panelem, który widać od razu. Panel da się przeciągać i zablokować w wybranym miejscu. Zasady działania przeciąganych paneli opisuje przewodnik [Game Mode: widgety HUD](hud-widgets.md).
- **Na telefonie** dotknij **Map** (Mapa), żeby otworzyć panel. Jego przycisk zaczyna w pobliżu lewego górnego rogu i można go przeciągać po czacie. Użyj **Lock window** (Zablokuj okno), żeby przycisk pozostał na miejscu, a **Close** (Zamknij), żeby do niego wrócić. Położenie zapisuje się razem z czatem. Mapa na telefonie korzysta ze stylu widgetów czatu z **Ustawienia → Wygląd → Przyciski i okna czatu**, a jej przycisk pozostaje osobno, poza menu **Chat tools** (narzędzia czatu) z trzema kropkami.

### Widok siatki i widok węzłów

Marinara sama dobiera widok do rodzaju miejsca, które pokazuje mapa. Widoków nie przełącza się ręcznie.

- Widok **grid** (siatka) służy do otwartych przestrzeni, takich jak region albo miasto. Pokazuje kwadraty pokolorowane według terenu: trawa, las, woda, góry, pustynia, śnieg, miasteczko, droga i jaskinia.
- Widok **node** (węzły) służy do zamkniętych przestrzeni, takich jak lochy i wnętrza. Pokazuje lokalizacje jako kółka połączone liniami, z nazwą każdego odkrytego miejsca pod jego kółkiem. Nieodkryta lokalizacja ma znak zapytania. Przy otwieraniu cała mapa dopasowuje się do swojego pola. Linia przerywana to ścieżka jeszcze nieprzebyta, a linia ciągła to ścieżka już przebyta.

## Poruszanie drużyną

Wybrać można tylko niektóre miejsca. Na mapie siatki kwadrat musi sąsiadować z drużyną i być już odkryty. Na mapie węzłów węzeł musi łączyć się z bieżącą lokalizacją albo być już odkryty. Pozostałe kwadraty i węzły nie reagują na kliknięcie.

1. Kliknij kwadrat siatki albo węzeł na mapie węzłów.
2. Nad polem wiadomości pojawia się kafelek **Map position:** (pozycja na mapie) z nazwą miejsca.
3. Wpisz wiadomość i wyślij ją. Marinara dopisuje na jej początku krótką linijkę w rodzaju `*moves to <place>*`.

Żeby zrezygnować, kliknij przycisk czyszczenia (X) na kafelku **Map position:**. Jego podpowiedź brzmi **Clear destination** (wyczyszczenie celu).

Na telefonie dotknij węzła raz, żeby go zaznaczyć, a potem dotknij **Set destination** (ustawienie celu) na dole. Węzeł oznaczony jako **You are here** to twoja bieżąca lokalizacja.

Jeśli to nie zadziałało, sprawdź, czy kwadrat sąsiaduje z drużyną i jest odkryty albo czy węzeł łączy się z miejscem, w którym jesteś.

### Przybliżanie, przełączanie i generowanie map

- **Przybliżanie.** Użyj przycisków **Zoom in** (plus) i **Zoom out** (minus) w prawym górnym rogu. Powiększenie mieści się w zakresie od 50% do 180%, ze skokiem co 25%.
- **Przełączanie map.** Gdy gra ma więcej niż jedną mapę albo region, lista rozwijana u góry panelu pozwala obejrzeć inną. Mapa, na której jesteś, ma dopisek **(Bieżąca)**.
- **Generowanie mapy.** Kliknij przycisk z różdżką **Generate another map** (wygenerowanie kolejnej mapy) w lewym górnym rogu, żeby zastąpić bieżącą mapę nową. Gra bez mapy pokazuje napis **No map yet** i przycisk **Generate**, który robi to samo.

## Ręczne ustawianie dnia i godziny

Sterowanie dniem i godziną znajduje się u góry panelu mapy. Widać tam napis **Day** z liczbą oraz ikonę nieba.

1. Kliknij pole **Day** (dzień).
2. Wpisz numer dnia od 1 do 9999.
3. Wybierz porę dnia: **Dawn**, **Morning**, **Afternoon**, **Evening**, **Night** albo **Midnight**.
4. Kliknij poza polem albo naciśnij <kbd>Enter</kbd>, żeby zapisać.

To ustawienie ręczne, niezależne od automatycznego zegara. Zegar potrafi też sam pokazać **Noon**, ale tej pory nie da się wybrać ręcznie.

<a id="how-time-passes"></a>

## Jak płynie czas

Każda nowa gra zaczyna się w dniu 1 o 08:00. Po każdej turze analiza sceny sprawdza narrację i przesuwa zegar, gdy historia dociera do innej pory dnia, na przykład zmroku lub poranka po przespanej nocy. Sama rozmowa lub eksploracja nie przesuwa czasu. Gdy czas przesuwa się na wcześniejszą porę dnia, na przykład z nocy na rano, numer dnia rośnie o jeden.

Analiza sceny wymaga włączonej opcji **Włącz agentów** w grze oraz ustawienia **Połączenie efektów scen** (zobacz [Ustawienia domyślne, które warto znać](getting-started.md#defaults-worth-knowing)). Gra utworzona z Experience nie wymaga opcji **Włącz agentów**. Bez analizy sceny ustawiaj dzień i czas ręcznie.

## Pogoda

Gra prowadzi pogodę na sztywnych obliczeniach, a nie przez AI. Przy włączonej analizie sceny (zobacz [Jak płynie czas](#how-time-passes)) pogoda opisana w narracji ją zastępuje. Przykłady to bezchmurne niebo, zachmurzenie, deszcz, burza, śnieg, zamieć, mgła, fala upałów i burza piaskowa. Pogoda nadaje koloryt opisom scen tworzonym przez GM.

Gdy historia lub GM wymaga pogody niemożliwej w danym miejscu i czasie, na przykład śniegu na gorącej pustyni latem, gra używa najbliższej pasującej pogody (w tym przypadku zimnego, silnego wiatru). GM otrzymuje informacje o klimacie i o tym, co nie może się tam wydarzyć.

Gra bez wygenerowanego świata zgaduje klimat na podstawie nazwy miejsca, np. "pustynia", "port" lub "góra".

### Miejsca poza prawami natury

Klątwa, bóg lub inna wielka moc może narzucić miejscu jeden stały stan: miasto pogrążone w wiecznej nocy, las zatrzymany w jesieni, dolinę pod śniegiem, który nigdy nie topnieje. GM ustanawia taką blokadę w historii i ma ona pierwszeństwo przed klimatem i zegarem, dopóki GM jej nie zniesie:

- **Pogoda.** Miejsce zachowuje narzuconą pogodę, nawet taką, na którą jego klimat nigdy by nie pozwolił, np. śnieg na pustyni.
- **Pora roku.** Miejsce pozostaje w jednej porze roku, podczas gdy reszta świata idzie dalej.
- **Światło.** W miejscu zawsze panuje noc, zmierzch albo dzień. Oświetlenie sceny i efekty pogodowe podążają za tym.

Blokada obejmuje miejsce i wszystko w jego obrębie, więc blokada regionu obejmuje też jego miasta. Gdy blokady się nakładają, wygrywa najbliższe miejsce, więc miasto w przeklętym regionie może mieć własną narzuconą pogodę. Blokada może też obejmować cały świat. Scena nie może jej znieść, żądając innej pogody; może to zrobić tylko GM.

Żeby zobaczyć pogodę na ekranie, włącz **Settings → Appearance → Weather effects** (Ustawienia → Wygląd → Dynamiczne efekty pogody (deszcz, śnieg, mgła itd.)). Domyślnie jest włączony. Nad grą pojawiają się wtedy cząsteczki deszczu, śniegu i mgły, dopasowane do pogody i pory dnia. Zobacz [Ustawienia wyglądu](../appearance/appearance-settings.md).

## Morale drużyny

Gra prowadzi ukryty wskaźnik morale drużyny w skali od 0 do 100. Ma on pięć poziomów, od najniższego do najwyższego: Broken, Low, Steady, High i Inspired.

Zaczyna się od 50, czyli stabilnego morale. Gdy kończysz sesję, AI piszące podsumowanie ustawia je ponownie na podstawie wydarzeń. Liczba jest widoczna w danych gry w sekcji **Czas, pogoda i morale** (zobacz [Ręczna edycja danych gry](sessions-and-saves.md#editing-game-data-by-hand)). Morale wpływa na to, jak GM opisuje nastrój drużyny. Nie zmienia twoich rzutów kośćmi.

## Powiązane przewodniki

- [Game Mode: pierwsze kroki](getting-started.md)
- [Game Mode: widgety HUD](hud-widgets.md)
- [Ustawienia wyglądu](../appearance/appearance-settings.md)
