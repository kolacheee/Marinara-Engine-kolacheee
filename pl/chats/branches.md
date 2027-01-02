# Gałęzie czatu

Gałąź to kopia czatu do wybranej wiadomości. Pozwala sprawdzić inny przebieg, a oryginał pozostaje bezpieczny.

Wszystkie gałęzie jednego czatu są zgrupowane. Na liście czatów czat zachowuje jeden wiersz i pokazuje liczbę gałęzi. Gdy co najmniej jedna gałąź w grupie ma zapisane, z którego czatu powstała, kliknij tę liczbę, żeby rozwinąć drzewo; gałąź bez takiego zapisu znajduje się bezpośrednio pod czatem. Jeśli żadna gałąź w grupie nie ma tego zapisu (starsze lub zaimportowane gałęzie), grupa zostaje w jednym wierszu, a jej gałęzie otwiera się z sekcji **Chat branches** (gałęzie czatu). Gałąź utworzona z innej gałęzi pojawia się pod nią w drzewie. Każda gałąź ma nazwę wyświetlaną i czas ostatniej aktywności, więc da się je opisać na przykład jako "przyjazne zakończenie" i "mroczne zakończenie". Nazwa wyświetlana jest niezależna od nazwy czatu. Grupa Game zawsze zajmuje jeden wiersz, bo jej wpisy to numerowane sesje gry, a nie gałęzie.

## Przycisk Branch from here

1. Na komputerze najedź kursorem na wiadomość, żeby pokazać jej przyciski. Na telefonie lub tablecie przytrzymaj wiadomość.
2. Kliknij **Utwórz gałąź od tego miejsca**, małą ikonę rozgałęzienia. Jeśli nie ma jej przy wiadomości, znajdziesz ją w **⋯** (**Więcej działań**).
3. W oknie **Utworzyć nową gałąź?** kliknij **Utwórz gałąź**.

Marinara kopiuje czat do tej wiadomości włącznie i zapisuje go jako nową gałąź. Dopóki nie zmienisz jej nazwy, pokazuje nazwę czatu z numerem gałęzi, na przykład **Wren · gałąź 3**. Numer pozostaje przypisany do tej gałęzi: usunięcie innej gałęzi nie zmienia numerów pozostałych, a nowa gałąź nigdy nie używa ponownie numeru usuniętej gałęzi.

Nowa gałąź:

- Zachowuje ten sam tryb, postacie, personę, preset promptu i połączenie.
- Używa tych samych ustawień sekcji **Warianty pól karty** co czat źródłowy. Zmiana wariantu w gałęzi nie zmienia czatu źródłowego. Zobacz [Używanie wariantu pola w wybranych czatach](../characters/creating-and-editing-characters.md#use-an-alternate-field-in-selected-chats).
- Kopiuje każdą wiadomość ze wszystkimi swipe'ami i informacją o tym, który swipe był aktywny. Zobacz [Działania na wiadomości](messages.md).
- Kopiuje stan trackerów i stan gry powiązane ze skopiowanymi wiadomościami.
- Zachowuje dane Advanced Memory w czacie w trybie Roleplay. Wspomnienia wcześniejszych, zakończonych scen pozostają gotowe do przywołania. Scena, od której tworzysz gałąź, znów staje się sceną w toku, a jej stare wspomnienia zostają odrzucone. Zobacz [Zaawansowane przywoływanie wspomnień](../agents/advanced-memory.md#prepare-existing-history).
- Zostaje w tym samym folderze czatów co czat źródłowy.

Podsumowania dzienne i tygodniowe nie są przenoszone. Podsumowania bieżące obejmujące wyłącznie skopiowane wiadomości są kopiowane. Podsumowania, które przekraczają punkt utworzenia gałęzi, oraz stare podsumowania bez danych o wiadomościach są pomijane, a gałąź tworzy je od nowa.

Jeśli to nie zadziałało: w czacie sceny przycisk **Branch from here** się nie pojawia. Czaty sceny mają zamiast niego **Clone from here** (klonowanie od tego miejsca). Zobacz [Sceny: odgałęzienie roleplayu](../roleplay/scenes.md).

## Sekcja Gałęzie czatu

Otwórz **Ustawienia czatu** i rozwiń sekcję **Gałęzie czatu** pod **Nazwa czatu**. Jej nagłówek pokazuje liczbę gałęzi. Na komputerze możesz wydzielić ją do osobnego okna. Zobacz [Przegląd ustawień czatu](chat-settings.md#popping-a-section-out-into-its-own-window).

Sekcja wypisuje wszystkie gałęzie czatu, a oglądana gałąź jest na pierwszym miejscu. Każdy wiersz pokazuje nazwę wyświetlaną i czas ostatniej aktualizacji. Kliknij wiersz, żeby przełączyć się na tę gałąź.

Przyciski nad listą. Każdy ma ikonę i krótką nazwę. W wąskim panelu Ustawienia czatu widać tylko ikony; najedź na jedną z nich, żeby zobaczyć nazwę.

| Przycisk | Do czego służy |
| --- | --- |
| **Graf gałęzi** (ikona rozgałęziających się linii) | Otwiera okno grafu. Opis poniżej. |
| **Import** (import) | Dodaje plik `.jsonl` jako nową gałąź. Opis poniżej. |
| **Eksportuj** | Otwiera menu: **JSONL**, **Zwykły tekst**, **Markdown** i **Historia** eksportują oglądaną gałąź. Zobacz [Eksport i import czatów](export-import.md). **Eksportuj zakres** eksportuje część czatu (niedostępne w trybie Game). Zobacz [Eksport i import czatów](export-import.md#export-part-of-a-chat). |
| **Statystyki** (ikona wykresu słupkowego) | Otwiera statystyki czatu dla oglądanej gałęzi. |

### Wyświetlanie grafu gałęzi

Graf pokazuje, w którym miejscu oddzieliła się każda gałąź, czego lista nie potrafi pokazać.

1. Otwórz sekcję **Gałęzie czatu** i kliknij **Graf gałęzi** (ikona rozgałęziających się linii, "Otwórz graf gałęzi"). Kliknij go ponownie, aby zamknąć graf.

Graf otwiera się we własnym oknie, które można przenosić i skalować. Na telefonie otwiera się jako wysuwany panel. Każdy czat w grupie ma jeden wiersz, w tej samej kolejności co lista czatów. Wiadomości biegną od lewej do prawej, po jednej kropce na wiadomość.

- Szare kropki to twoje wiadomości, kropki w kolorze akcentu to odpowiedzi postaci, a puste kółka to wiadomości narratora lub systemowe.
- Wiersz gałęzi pokazuje tylko jej własne wiadomości. Linia łączy go z wiadomością, od której powstała gałąź.
- Gałąź bez zapisanego punktu rozwidlenia jest rysowana od czatu na górze przerywaną linią, a legenda pokazuje **Fork not recorded** (nie zapisano rozwidlenia). Dotyczy to starszych gałęzi i gałęzi, których czat źródłowy usunięto.
- Długie odcinki bez rozwidlenia zwijają się do znacznika **··· N ···**, gdzie N to liczba ukrytych wiadomości. Kliknij go, aby je pokazać. **Expand all** (rozwiń wszystko) rozwija każdy odcinek, a **Collapse long runs** (zwiń długie odcinki) zwija je ponownie.
- Punkty rozwidleń i ostatnia wiadomość każdej gałęzi mają obwódkę. Dotknij jej, najedź na nią kursorem lub ustaw na niej fokus klawiaturą, aby zobaczyć numer wiadomości, jej autora i początek tekstu.
- Kliknij nazwę lub wiersz gałęzi, aby się na nią przełączyć. Oglądana gałąź jest wyróżniona.

Graf aktualizuje się po utworzeniu gałęzi, zmianie nazwy lub usunięciu czatu oraz krótko po pojawieniu się nowych wiadomości.

### Zmiana nazwy gałęzi

1. W sekcji **Gałęzie czatu** kliknij przycisk z ołówkiem w wierszu gałęzi.
2. W oknie **Zmień nazwę gałęzi** (zmiana nazwy gałęzi) z komunikatem "Set a display name for this chat branch." wpisz nową nazwę.
3. Kliknij **Rename** (zmień nazwę).

Pusta albo niezmieniona nazwa jest ignorowana.

### Usuwanie gałęzi

1. W sekcji **Gałęzie czatu** kliknij przycisk z koszem w wierszu gałęzi.
2. W oknie **Usuń gałąź** z pytaniem "Usunąć tę gałąź? Trafi do sekcji Ostatnio usunięte, skąd możesz ją przywrócić przez 30 dni." kliknij **Usuń**.

Usuwa to tylko tę gałąź i jej wiadomości. Pozostałe gałęzie zostają.

Przy co najmniej dwóch gałęziach na dole sekcji pojawia się przycisk **Usuń wszystkie gałęzie**. Pyta on "Usunąć wszystkie gałęzie (N)? Trafią do sekcji Ostatnio usunięte, gdzie możesz je przywrócić przez 30 dni." Potwierdź przyciskiem **Usuń wszystkie**. Możesz też zacząć od listy czatów: przy usuwaniu czatu z gałęziami są tam do wyboru **Usuń tylko tę gałąź** i **Usuń wszystkie gałęzie (N)**. Zobacz [Zarządzanie listą czatów](managing-chats.md#delete-a-chat).

### Importowanie pliku jako nowej gałęzi

1. W sekcji **Gałęzie czatu** kliknij **Import**.
2. Wybierz plik `.jsonl` wyeksportowany z aplikacji SillyTavern lub Marinara Engine.

Marinara dodaje go jako nową gałąź w grupie bieżącego czatu, pokazuje komunikat "Imported N messages as a new branch" i przełącza się na nią.

## Jak gałęzie są ze sobą powiązane

Ta sekcja jest dla osób, które budują rozwiązania na danych gałęzi.

- Każda gałąź zapisuje swój bezpośredni czat źródłowy i wiadomość, przy której powstało rozwidlenie. Zachowywane jest zarówno ID wiadomości źródłowej, jak i ID jej kopii, więc integracje znajdą granicę rozwidlenia, mimo że skopiowane wiadomości dostają nowe ID.
- Utworzenie gałęzi z gałęzi zapisuje tę gałąź jako rodzica, a nie pierwotny czat główny.
- Gdy co najmniej jedna gałąź w grupie ma zapisane źródło, kliknięcie liczby na liście czatów rozwija drzewo. Gałąź o nieznanym źródle znajduje się bezpośrednio pod czatem. Grupa bez żadnego znanego źródła zajmuje jeden wiersz, a do jej gałęzi przechodzi się z sekcji **Gałęzie czatu**.
- Usunięcie czatu nadrzędnego nie zmienia zapisanego źródła jego dzieci. Usunięcie całej grupy usuwa każdy jej czat.

## Powiązane przewodniki

- [Eksportowanie i importowanie czatów](export-import.md): eksport gałęzi lub import z pliku.
- [Zarządzanie listą czatów](managing-chats.md): grupy gałęzi na liście czatów.
- [Sceny: odgałęzienie Roleplay](../roleplay/scenes.md): **Sklonuj od tego miejsca** w czatach scen.
- [Akcje wiadomości](messages.md): swipe'y kopiowane przez gałąź.
