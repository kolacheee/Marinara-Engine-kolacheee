# Limity tokenów i rekurencja w lorebookach

Limity ograniczają, ile tekstu z lorebooków trafia do AI, żeby lorebooki nie zajmowały miejsca potrzebnego na czat. Ten przewodnik omawia pola **Token Budget** (limit tokenów) i **Limit wpisów** każdego lorebooka, pole **Budżet tokenów lorebooków** czatu, sposób, w jaki Marinara przycina wpisy, oraz skanowanie **Recursive** (rekurencyjne).

Tokeny to małe kawałki tekstu, które liczą modele. Okno kontekstu modelu to ilość tekstu, jaką model potrafi przeczytać naraz, liczona w tokenach. Tekst z lorebooków dzieli to okno z resztą promptu (tekstu, który Marinara wysyła do AI).

## Dwa limity tokenów

Marinara stosuje dwa limity przy każdym budowaniu promptu. Wpis zostaje pominięty, jeśli przekroczyłby którykolwiek z nich.

- Każdy lorebook ma własne pole **Token Budget**: największa liczba tokenów, jaką ten lorebook może dodać do jednej odpowiedzi.
- Każdy czat ma jedno pole **Budżet tokenów lorebooków**: największa liczba tokenów, jaką wszystkie aktywne lorebooki mogą dodać łącznie.

## Ustawianie pól Token Budget i Entry Limit w lorebooku

1. Otwórz lorebook z **Biblioteka → Księgi wiedzy**.
2. Kliknij **Ustawienia lorebooka** (zakładka **Przegląd** w klasycznym układzie).
3. W sekcji **Skanowanie** ustaw pola **Budżet tokenów** i **Limit wpisów**, a potem kliknij **Zapisz**.

| Ustawienie | Domyślnie | Co robi |
| --- | --- | --- |
| **Token Budget** | 2048 | Największa liczba tokenów, jaką ten lorebook dodaje w jednej odpowiedzi. 0 oznacza brak limitu. |
| **Limit wpisów** | 100 | Największa liczba wpisów, jaką ten lorebook dodaje w jednej odpowiedzi. Zakres od 1 do 1000. |

Pole **Limit wpisów** liczy wpisy, a nie tokeny. Lorebook przestaje dodawać wpisy, gdy osiągnie którykolwiek z limitów.

Przykładowo przy polu **Token Budget** ustawionym na 2048 pojedynczy wpis o długości 3000 tokenów nigdy nie zostanie dodany. Zmniejsz limit, jeśli lorebook zajmuje za dużo miejsca. Zwiększ go, jeśli ważne wpisy stale są pomijane.

## Ustawianie pola Budżet tokenów lorebooków w czacie

1. Otwórz czat.
2. Otwórz **Ustawienia czatu**.
3. Znajdź sekcję **Księgi wiedzy** i ustaw pole **Budżet tokenów lorebooków**.

Domyślna wartość to 8192, a 0 oznacza brak limitu. To łączny limit dla wszystkich lorebooków aktywnych w tym czacie, działający dodatkowo, obok własnego pola **Token Budget** każdego lorebooka.

## Jak przebiega przycinanie wpisów

Kiedy pasujących wpisów jest więcej, niż mieści limit, Marinara dodaje wpisy w tej kolejności.

1. Wpisy **Constant** (stałe).
2. Wpisy, które pasowały do ostatnich wiadomości.
3. Pozostałe wpisy, w kolejności wstawiania (pole **Order** wpisu).

Marinara dodaje każdy wpis, który jeszcze się mieści. Gdy któryś się nie mieści, Marinara go pomija i dalej sprawdza pozostałe, więc mniejszy wpis nadal może się zmieścić po pominięciu większego.

<a id="seeing-skipped-entries-in-active-context"></a>

## Podgląd pominiętych wpisów w sekcji Aktywny kontekst

1. Otwórz **Ustawienia czatu**.
2. Rozwiń sekcję **Aktywny kontekst**. Pokazuje ona wynik ostatniego skanowania lorebooków.

Jeśli pominięto jakieś pasujące wpisy, na górze pojawia się komunikat "N matching lore entries were skipped by token budget." Wymienia on każdy limit, przez który pominięto wpisy, i podaje, gdzie go zmienić. Rozwiń go, żeby zobaczyć każdy pominięty wpis, jego lorebook, dopasowane słowa kluczowe, szacowany rozmiar i to, ile limitu było już zajęte. Powód jest jeden z poniższych.

| Powód | Znaczenie |
| --- | --- |
| **lorebook budget** | Wpis nie zmieścił się w polu **Token Budget** tego lorebooka. |
| **chat budget** | Wpis nie zmieścił się w polu **Budżet tokenów lorebooków** czatu. |
| **lorebook and chat budgets** | Oba limity były już wyczerpane. |
| **current-location context cap** | Wpis jest przypięty do bieżącej lokalizacji na mapie, która ma własny, stały limit 2 048 tokenów. |

Wpis z pustą treścią albo z treścią, którą makra zamieniają w nic, nie trafia na tę listę. Jego makra nadal się wykonują, więc `{{setvar}}` w takim wpisie wciąż ustawia zmienną. Gdy oba limity mają wartość 0, pominięte wpisy może tu pokazać tylko limit lokalizacji.

Jeśli duże lorebooki stale są pomijane, **Aktywny kontekst** proponuje agentów **Knowledge Retrieval** lub **Knowledge Router**. Zobacz [Źródła wiedzy](../agents/knowledge-sources.md). Często radzą sobie z dużymi lorebookami lepiej niż wyższy limit.

<a id="recursive-scanning"></a>

## Skanowanie rekurencyjne

Normalnie Marinara szuka słów kluczowych tylko w twoich ostatnich wiadomościach. Przy włączonej opcji **Recursive** przegląda też treść wpisów, które właśnie się aktywowały, więc jeden wpis może wciągnąć powiązane wpisy.

1. Otwórz lorebook i kliknij **Ustawienia lorebooka** (na telefonie przycisk z suwakami u góry). W klasycznym układzie otwórz zakładkę **Przegląd**.
2. W sekcji **Skanowanie** włącz przełącznik **Rekurencyjny**. Domyślnie jest wyłączony.
3. Ustaw pole **Maksymalna głębokość**, jeśli chcesz zmienić zasięg łańcucha. Pojawia się po włączeniu opcji **Rekurencyjny**.
4. Kliknij **Zapisz**.

Pole **Maksymalna głębokość** to liczba dodatkowych przebiegów skanowania. Domyślnie wynosi 3, a zakres to od 1 do 10. Wyższe wartości znajdują więcej powiązanych wpisów i wymagają więcej czasu przetwarzania.

Każdy wpis ma też w swoim panelu trzy przełączniki w sekcji **Zachowanie**, które decydują o jego udziale:

| Przełącznik | Domyślnie | Gdy jest włączony |
| --- | --- | --- |
| **Zapobiegaj rekursji** | Włączony dla nowego wpisu | Treść tego wpisu nie może wyzwalać innych wpisów. Wyłącz go we wpisach, które mają prowadzić do kolejnych. |
| **Wyklucz z rekursji** | Wyłączony | Treść innych wpisów nie może aktywować tego wpisu; może to zrobić tylko czat. |
| **Opóźnij do rekursji** | Wyłączony | Ten wpis aktywuje się tylko na podstawie treści innych wpisów, nigdy na podstawie samego czatu. |

Tak więc przy włączonej opcji **Rekurencyjny** żaden wpis nie wyzwala kolejnych, dopóki nie wyłączysz **Zapobiegaj rekursji** w co najmniej jednym wpisie. Wpisy zaimportowane z aplikacji SillyTavern zachowują swoje ustawienia rekurencji. W klasycznym układzie każdy wpis ma zamiast tego jeden przełącznik **Rekurencja**, domyślnie wyłączony, który działa odwrotnie niż **Zapobiegaj rekursji**. Zobacz [Wpisy lorebooka: słowa kluczowe, pozycja i czas działania](entries.md#groups-filters-and-other-options).

Rekurencja nie omija limitów. Wpisy znalezione w przebiegu rekurencyjnym liczą się do pól **Token Budget** i **Limit wpisów** oraz do pola **Budżet tokenów lorebooków** czatu.

## Powiązane przewodniki

- [Wpisy lorebooka: słowa kluczowe, pozycja i czas działania](entries.md)
- [Lorebooki – przegląd](overview.md)
- [Źródła wiedzy: agenci Knowledge Retrieval i Knowledge Router](../agents/knowledge-sources.md)
