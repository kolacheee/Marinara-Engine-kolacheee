# Importowanie i eksportowanie kart postaci

Karta postaci to jeden plik z jedną postacią: jej nazwą, opisem, osobowością, powitaniami i często też awatarem. Importuj karty, żeby dodać postacie z innych aplikacji i stron. Eksportuj własne postacie, żeby zrobić ich kopię zapasową albo je udostępnić.

<a id="importing-a-character"></a>

## Importowanie postaci

Zanim zaczniesz: przygotuj plik karty postaci na swoim urządzeniu. Jeśli wolisz poszukać kart w internecie, zobacz [Card Browser](bot-browser.md).

1. Otwórz **Biblioteka**, a potem **Postacie**.
2. Kliknij **Importuj** u góry. Na początku strony, nad kartami, otwiera się pasek **Importuj postać** z opcjami importu.
3. Jeśli chcesz, ustaw opcje importu na pasku, a potem kliknij **Przeglądaj…** i wybierz pliki. Możesz wybrać kilka, także różnych typów. Opcje obowiązują dla każdego pliku w tej partii. Możesz też upuścić pliki na pasek. Żeby zamiast tego zaimportować kartę ze strony Chub albo JannyAI, wklej jej link w polu **Link** i kliknij **Otwórz**: karta otworzy się w widoku [Przeglądaj online](bot-browser.md#open-a-card-from-a-link), gdzie przycisk **Importuj** ją pobiera.
4. Poczekaj na listę wyników na pasku. Przy każdym pliku widać zielony znak zaznaczenia albo czerwony znak z błędem. Tekst brzmi `Imported "Name"`, `Imported "Name" with its embedded lorebook` albo `Imported "Name" without creating the embedded lorebook`.
5. Pod wierszem każdej zaimportowanej postaci są przyciski **Otwórz** (edytor postaci) i **Rozpocznij czat**, a po zaimportowaniu jednej karty pojawia się też komunikat z przyciskiem **Otwórz**. Nową postać znajdziesz również w panelu **Postacie**. Kliknij **Zamknij** albo **×**, żeby schować pasek.

Okno pozostaje otwarte z listą wyników, gdy coś wymaga uwagi: import pliku się nie udał (czerwony znak z błędem), karta została pominięta, nie udało się utworzyć wbudowanego lorebooka albo opcja **Split description into fields** przeniosła tekst.

Marinara przyjmuje cztery typy plików:

| Typ pliku | Co to jest |
| --- | --- |
| **.json** | Karta zapisana jako tekst. Eksporty z aplikacji Marinara Engine (`.marinara.json`) to również pliki .json. |
| **.png** | Obrazek karty z danymi karty ukrytymi wewnątrz obrazu. |
| **.charx** | Pakiet karty zapisany jako plik zip. |
| **.marinara** | Plik eksportu aplikacji Marinara Engine. |

Eksport z aplikacji Marinara Engine zachowuje najwięcej szczegółów. Pozostałe typy pochodzą z SillyTavern, Chub, Risu i podobnych narzędzi.

Jeśli to nie zadziałało: przeczytaj czerwony komunikat obok pliku. Pozostałe pliki z partii i tak zostaną zaimportowane.

<a id="import-options"></a>

### Opcje importu

| Opcja | Możliwości |
| --- | --- |
| **Tagi karty** | **Wszystkie** (domyślnie): zachowaj każdy tag. |
| | **Brak**: pomiń je. |
| | **Existing only**: zachowanie tylko tych tagów, które już są w twojej bibliotece. |
| **Skrypty regex** | **Ta postać** (domyślnie): reguły działają dla tej postaci. |
| | **Globalny**: reguły trafiają do sekcji **Biblioteka → Skrypty regex** (**Presety → Regexy** w klasycznym układzie) i działają w każdym czacie. |
| **Lorebooki** | **Pytaj** (domyślnie): pytaj, gdy karta ma wbudowany lorebook. Zobacz niżej. |
| | **Wszystkie**: importuj lorebook każdej karty również do biblioteki lorebooków. |
| | **Ukryte**: importuj lorebook każdej karty, ale ukryj go na liście lorebooków. Nadal działa dla swojej postaci. |
| | **Brak**: zachowaj lorebooki tylko wewnątrz kart. |
| **Opis** | **Podziel opis na pola**, domyślnie wyłączone. Zaznacz, żeby przenieść oznaczone etykietami fragmenty tekstu o osobowości, wyglądzie i podobnych cechach z pola **Opis** do ich własnych pól. |
| **Tagi importu** | **Oznacz jako zaimportowane** (domyślnie włączone): dodaje tag **Zaimportowane**. |
| | **Tag źródła** (domyślnie włączone): dodaje źródło pliku: **ST** dla karty z aplikacji SillyTavern, **CharX** dla pliku `.charx`, **Marinara** dla eksportu z aplikacji Marinara. |

Karta wyeksportowana przez samą aplikację Marinara Engine (dowolny plik w formacie **Compatible** albo **Marinara Native**) nie dostaje żadnego z tych tagów przy ponownym imporcie, bo to twoja własna karta, która wraca. Informuje o tym wskazówka pod polami wyboru. Karty z [przeglądarki kart](bot-browser.md) nadal dostają tag swojej strony.

Zaimportowane elementy zachowują swoją nazwę i opis. Aby znaleźć wszystko, co zaimportowano, wybierz **Zaimportowane** w filtrze **Tagi** obok wyszukiwarki. Każdy pasek importu w bibliotece (postaci, person, lorebooków i presetów) oraz import czatu mają te same dwa pola wyboru w sekcji **Tagi importu**. [Przeglądarka kart](bot-browser.md) używa nazwy witryny jako źródła, na przykład **Chub**.

Data **Utworzono** zaimportowanej postaci oznacza datę powstania karty: datę zapisaną w karcie, jeśli ją podano, a w przeciwnym razie datę pliku na twoim komputerze. **Zaktualizowano** to data importu. Aktualizacja postaci z nowszej karty zachowuje jej datę **Utworzono**. Sortowanie według **Najnowsze** lub **Najstarsze** używa daty **Utworzono**.

Skrypty regex to małe reguły zamiany tekstu. Zostaw **Character only**, chyba że reguły mają działać wszędzie. Podział nie zmienia kart narratora, kart świata ani kart z wieloma postaciami.

<a id="cards-with-a-built-in-lorebook"></a>

### Karty z wbudowanym lorebookiem

Lorebook to zestaw faktów o tle historii, do których AI zagląda podczas czatu. Jeśli karta ma wbudowany lorebook, a opcja **Lorebooki** jest ustawiona na **Pytaj**, import zatrzymuje się i pokazuje **Znaleziono osadzony lorebook**. Lista wymienia każdy plik i liczbę jego wpisów. Wybierz jedną opcję dla całej partii:

- **Importuj lorebook** tworzy też osobny lorebook aplikacji Marinara Engine powiązany z postacią.
- **Importuj jako ukryty** też go tworzy, ale ukrywa na liście lorebooków. Nadal działa dla swojej postaci. Wybierz tę opcję, gdy lorebook dotyczy tylko tej jednej postaci i nie chcesz go wśród własnych lorebooków.
- **Bez importu** zachowuje lorebook tylko wewnątrz karty.

Gdy import czeka tu na odpowiedź albo na ekranie **Już w twojej bibliotece**, upuszczone lub wybrane pliki nie przepadają: pasek pokazuje, ile plików czeka, i importuje je zaraz po twojej odpowiedzi. Podsumowanie liczy wtedy wszystkie pliki, a karty pominięte (lub z anulowanym importem) wymienia jako **Pominięto**, oddzielnie od zaimportowanych.

### Importowanie całego folderu SillyTavern

Aby przenieść całą instalację aplikacji SillyTavern, użyj importu zbiorczego w **Ustawienia** na zakładce **Importy**. Przenosi on jednocześnie postacie, czaty, presety i lorebooki. Zobacz [Importowanie z SillyTavern](../data/importing-from-sillytavern.md).

<a id="update-a-character-you-already-have"></a>

## Aktualizowanie posiadanej postaci

Gdy autor karty opublikuje nowszą wersję, możesz zaktualizować swoją kopię zamiast dodawać drugą. Postać zachowuje pole **Title / comment** (tytuł / komentarz), czaty, wspomnienia, galerię, sprite'y, folder, gwiazdkę ulubionych, kolory i twoje tagi. Jej obecna karta najpierw trafia do sekcji **Historia wersji** (nawet przy wyłączonym automatycznym wersjonowaniu), więc możesz do niej wrócić.

### Z paska importu

1. Zaimportuj nowszy plik karty jak zwykle (kroki powyżej).
2. Jeśli przypomina posiadaną postać, import zatrzymuje się na ekranie **Już w twojej bibliotece**, a okno przewija się do niego. Marinara dopasowuje kartę pobraną z tej samej strony przeglądarki kart albo o tym samym imieniu i twórcy. Powód widać pod każdą opcją.
3. Dla każdej karty wybierz jedną opcję:
   - **Zaktualizuj "Name"**: zaktualizuj tę postać na miejscu. To opcja domyślna tylko dla karty z tej samej strony w przeglądarce kart.
   - **Zaktualizuj inną postać...**: wybierz dowolną postać z listy. Użyj tej opcji dla karty pozyskanej inną drogą, na przykład ze strony internetowej do aplikacji SillyTavern, a potem do aplikacji Marinara, przez co jej imię lub twórca już się nie zgadzają.
   - **Dodaj jako nową postać**: zachowaj obie. To opcja domyślna, gdy pasuje tylko imię i twórca, na przykład dla samodzielnie wyeksportowanej karty, więc nic nie zostaje nadpisane bez twojej decyzji.
   - **Pomiń tę kartę**: pomiń ją.
4. Wybierz, czy włączyć **Użyj obrazu z nowej karty**, i co zrobić z polem **Notatki twórcy** (zobacz niżej).
5. Kliknij przycisk pod opcjami. Dla jednej karty mówi, co zrobi (**Zaktualizuj "Nazwa"**, **Dodaj jako nową postać** albo **Pomiń tę kartę**); dla kilku ma etykietę **Kontynuuj**. **Anuluj** pomija karty, a wynik pokazuje liczbę pominiętych. Jeśli karta ma wbudowany lorebook, następny krok pyta o niego jak zwykle. Powiązany lorebook aktualizowanej postaci otrzymuje nowe wpisy, zamiast tworzyć drugą kopię.
6. Okno się zamyka, a komunikat brzmi `Updated "Name". Its old card is in Version history.` Jeśli jakaś karta została pominięta, okno pozostaje otwarte i pokazuje wyniki.

### Z edytora postaci

1. Otwórz postać i najpierw zapisz zmiany.
2. Kliknij **⋯** u góry i wybierz **Zaktualizuj z pliku karty...**.
3. Wybierz nowszą kartę (.png, .json lub .charx), sprawdź opcje i kliknij **Zaktualizuj**.

Dla postaci pobranej z [przeglądarki kart](bot-browser.md) to samo menu zawiera opcję **Sprawdź aktualizację**. Otwiera ona stronę tej karty w przeglądarce kart, gdzie możesz porównać i zaimportować nowszą wersję.

### Notatki twórcy

Notatki twórcy to krótki tekst pod każdą kartą w sekcji **Postacie**. Niektórzy przechowują tam własny CSS. Wybierz jedną opcję:

| Opcja | Co się dzieje |
| --- | --- |
| **Połącz moje i autora** (domyślna) | Twój tekst i CSS zostają. Wiersze dodane przez autora trafiają przed pierwszy blok stylów, a usunięte przez autora znikają, o ile nie zostały przez ciebie zmienione. Jeśli notatki nigdy nie były edytowane, zostają po prostu zastąpione notatkami z nowej karty. |
| **Użyj notatek z karty** | Twoje notatki zostają zastąpione notatkami z karty. |
| **Zachowaj moje** | Twoje notatki pozostają dokładnie takie, jakie są. |

Karty zaimportowane przed wprowadzeniem tej funkcji nie pamiętają pierwotnych notatek, więc pierwsze scalenie tylko dodaje wiersze, których jeszcze nie masz.

### Cofanie aktualizacji

Otwórz postać, znajdź **Historia wersji** w sekcji **Szczegóły** i przywróć wersję sprzed aktualizacji. Zobacz [Historia wersji](creating-and-editing-characters.md#version-history).

## Eksportowanie postaci

1. Otwórz postać w edytorze.
2. Kliknij **⋯** u góry, a potem **Eksportuj postać**. Otwiera się okno **Eksportuj postać**.
3. Wybierz format. Marinara pobiera plik.

| Format | Co otrzymujesz | Najlepszy do |
| --- | --- | --- |
| **Marinara Native** | Plik `.marinara.json` z metadanymi aplikacji Marinara Engine, sprite'ami, obrazami z galerii i dołączonymi lorebookami. | Przenoszenia postaci między instalacjami aplikacji Marinara Engine z pełnią szczegółów. |
| **Compatible JSON** | Zwykły plik karty, który odczytają inne aplikacje. Pomija dodatki dostępne tylko w aplikacji Marinara Engine, takie jak sprite'y i obrazy z galerii. | Innych aplikacji, które czytają karty JSON. |
| **Compatible PNG Card** | Obrazek karty z danymi wewnątrz obrazu. Pomija sprite'y i obrazy z galerii, chyba że zaznaczysz **Dołącz sprite'y** (zobacz niżej). | Aplikacji i stron, które oczekują karty PNG, takich jak SillyTavern, Chub i Risu. |

Gdy postać ma sprite'y, pod formatami w oknie pojawia się pole wyboru **Dołącz sprite'y** z informacją, o ile zwiększą plik (na przykład "około 7,5 MB więcej"). Domyślnie jest niezaznaczone: inne aplikacje ignorują sprite'y aplikacji Marinara, a mogą one wielokrotnie zwiększyć rozmiar karty PNG. Zaznacz je, gdy plik PNG trafi do innego użytkownika aplikacji Marinara, który otrzyma wtedy sprite'y przy imporcie. **Marinara Native** zawsze je zachowuje.

Format **Compatible PNG Card** używa awatara przyciętego w edytorze, więc kadr jest taki sam w innych aplikacjach. Bez przycięcia używany jest cały obraz.

Każdy format powstaje z zapisanej karty. Jeśli edytor ma niezapisane zmiany, takie jak właśnie ustawiony kadr, okno **Eksportuj postać** informuje o tym i oferuje **Zapisz zmiany**; zapisz przed wyborem formatu, żeby je uwzględnić.

Oba formaty **Compatible** pomijają dane ważne tylko dla twojej biblioteki: sposób i źródło importu karty oraz przełącznik historii wersji. Krótkie **Podsumowanie** aplikacji Marinara Engine trafia do rozszerzenia Marinara w karcie i wraca po zaimportowaniu pliku do aplikacji Marinara Engine.

Jeśli postać ma powiązany lorebook z sekcji **Lorebooki**, który nie jest osadzony w karcie, plik go nie zawiera. Okno **Eksportuj postać** informuje o tym przed wyborem formatu:

- Lorebook **postaci** można przenieść wewnątrz karty: najpierw użyj **Osadź w karcie** w sekcji **Lorebook** postaci.
- Lorebook **świata** (albo dowolny lorebook, który nie jest lorebookiem postaci) jest zawsze tylko powiązany, nigdy osadzony, więc żaden format go nie przenosi. Okno oferuje przycisk **Eksportuj** dla każdego z nich, który pobiera go jako osobny plik Compatible JSON do wysłania razem z kartą.

Oba formaty **Compatible** dopisują niepuste pola **Backstory** (historia postaci) i **Appearance** (wygląd) do standardowego pola **Description**, żeby inne aplikacje zachowały te informacje. Twoja zapisana karta pozostaje bez zmian.

Wszystkie trzy formaty zachowują pole **Title / comment** postaci, czyli krótką notatkę pod jej nazwą. Gdy ty albo osoba, której udostępnisz kartę, zaimportuje plik do aplikacji Marinara Engine jako nową postać, ta postać będzie mieć tę samą notatkę. Inne aplikacje ją ignorują.

[Konfiguracja gracza](interactive-onboarding.md) z karty zostaje zachowana w formatach **Marinara Native** i **Compatible PNG Card**, więc karta nadal zadaje pytania po zaimportowaniu do aplikacji Marinara Engine. Format **Compatible JSON** ją pomija.

## Eksportowanie wielu postaci naraz

1. Otwórz **Biblioteka → Postacie**.
2. Kliknij **Zaznacz** obok tytułu strony (ikona zaznaczenia) i kliknij wybrane postacie.
3. Kliknij **Export** (eksport) na pasku na dole. Marinara pobiera plik `marinara-characters.zip`.

W pliku zip jest jeden plik **Marinara Native** na każdą postać. Eksport zbiorczy nie ma opcji PNG ani JSON. Do tych formatów użyj eksportu pojedynczej postaci. Więcej sposobów zaznaczania postaci opisuje przewodnik [Porządkowanie biblioteki postaci](library-organization.md#export-or-delete-many-characters).

## Powiązane przewodniki

- [Tworzenie i edycja postaci](creating-and-editing-characters.md)
- [Card Browser: wyszukiwanie i importowanie postaci](bot-browser.md)
- [Importowanie z SillyTavern](../data/importing-from-sillytavern.md)
