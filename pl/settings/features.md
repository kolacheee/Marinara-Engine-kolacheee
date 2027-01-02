# Przełączniki funkcji

Niektóre zachowania serwera są opcjonalne. Wszystkie przełączniki są początkowo wyłączone z wyjątkiem **Odzyskuj usunięte wiadomości czatu**, który jest włączony, aby usuniętą wiadomość można było przywrócić przyciskiem **Cofnij**. Znajdują się w różnych miejscach w **Ustawieniach**:

- **Stabilne wybory lorebooka**, **Statystyki lorebooków i narzędzi** i **Wektory włączone dla nowych lorebooków**: **Ustawienia → Zaawansowane → Lorebooki**.
- **Ponawiaj nieudane wywołania dostawcy** i **Shuffle z wagami**: **Ustawienia → Zaawansowane → Limity czasu i ponawianie**.
- **Odzyskuj usunięte wiadomości czatu**: **Ustawienia → Dane → Ostatnio usunięte**.

Możesz też wyszukać nazwę przełącznika w ustawieniach: każdy przełącznik ma własny wynik.

Zmiany obowiązują od razu, bez restartu serwera ani odświeżania strony.

<a id="overview"></a>

<a id="switches-at-a-glance"></a>

## Przełączniki w skrócie

To jedyna lista przełączników. Inne przewodniki odsyłają tutaj.

| Przełącznik | Domyślnie | Miejsce w ustawieniach | Zmienna środowiskowa | Wymaga restartu |
| --- | --- | --- | --- | --- |
| **Stabilne wybory lorebooka** | Wyłączony | **Ustawienia → Zaawansowane → Księgi wiedzy** | `LOREBOOK_STABLE_GROUP_WINNERS` | Nie |
| **Ponawiaj nieudane wywołania dostawcy** | Wyłączony | **Ustawienia → Zaawansowane → Limity czasu i ponawianie** | `PROVIDER_RETRY_TRANSIENT_ERRORS` | Nie |
| **Statystyki lorebooków i narzędzi** | Wyłączony | **Ustawienia → Zaawansowane → Lorebooki** | brak | Nie |
| **Odzyskuj usunięte wiadomości czatu** | Włączone | **Ustawienia → Dane → Ostatnio usunięte** | brak | Nie |
| **Wektory włączone dla nowych lorebooków** | Wyłączony | **Ustawienia → Zaawansowane → Księgi wiedzy** | `LOREBOOK_NEW_BOOK_VECTORS` | Nie |
| **Shuffle z wagami** | Wyłączone | **Ustawienia → Zaawansowane → Limity czasu i ponawianie** | brak | Nie |

"Wymaga restartu" dotyczy zarówno przełącznika, jak i jego zmiennej: zmiana w ustawieniach działa od razu, a zmiana zmiennej w `.env` obowiązuje, gdy tylko Marinara odczyta plik (zobacz [Restart lub przeładowanie bez restartu](../CONFIGURATION.md#restart-or-hot-reload)). Klucze ustawień podano w sekcji [Przełączniki](#switches).

<a id="server-switches-in-env"></a>

## Przełączniki serwera w .env

To nie są przełączniki funkcji, ale włączają kod innych osób albo funkcję serwera, więc często pojawiają się w pytaniach razem z nimi. Każdy jest domyślnie wyłączony i ustawia się go tylko w `.env`.

| Zmienna | Co odblokowuje | Wymaga restartu |
| --- | --- | --- |
| `CUSTOM_TOOL_SCRIPT_ENABLED` | Typ **Skrypt** w edytorze własnych narzędzi. Zobacz [Własne narzędzia](../extending/custom-tools.md#script). | Nie |
| `ENABLE_EXTERNAL_EXTENSIONS` | Przełącznik **Zezwalaj na import rozszerzeń innych firm** w **Ustawienia → Zaawansowane → Bezpieczeństwo**. Zobacz [Rozszerzenia osobiste](../extending/personal-extensions.md#allow-third-party-imports). | Nie |
| `ENABLE_CUSTOM_AGENT_REPOS` | Repozytoria agentów w serwisie GitHub w **Biblioteka → Agenci → Własne źródła**, przy włączonym **Zezwalaj na import własnych agentów**. | Nie |
| `MULTIPLAYER_ENABLED` | Pokoje wieloosobowe. Zobacz [Opcjonalny tryb wieloosobowy](../CONFIGURATION.md#optional-multiplayer). | Tak |

"Nie" oznacza, że Marinara sama odczytuje zmianę w `.env`. Potem odśwież stronę, żeby aplikacja ją zobaczyła. Jeśli obserwowanie `.env` jest wyłączone (`MARINARA_ENV_WATCH=0`), zamiast tego uruchom aplikację ponownie.

<a id="switches"></a>

## Przełączniki

<a id="stable-lorebook-picks"></a>

### Stabilne wybory lorebooka

Klucz: `stableLorebookGroupPicks`. Zmienna środowiskowa: `LOREBOOK_STABLE_GROUP_WINNERS`.

Włączony: grupa włączania lorebooka zachowuje tego samego zwycięzcę w czacie, dopóki pasujący kandydaci się nie zmieniają. Inne czaty i zestawy kandydatów mogą wybrać inaczej.

Wyłączony: zwycięzca jest losowany przy każdym generowaniu.

<a id="retry-failed-provider-calls"></a>

### Ponawiaj nieudane wywołania dostawcy

Klucz: `providerRetry`. Zmienna środowiskowa: `PROVIDER_RETRY_TRANSIENT_ERRORS`.

Włączony: odmowa lub nieosiągalność połączenia albo błąd bramy 502/503 są ponawiane najwyżej dwukrotnie po krótkim losowym opóźnieniu, tylko przed otrzymaniem jakiegokolwiek tekstu. 504 i zerwane połączenie nigdy nie są ponawiane. Jeśli połączenie ma fallback, Marinara nie ponawia próby i od razu korzysta z niego.

Wyłączony: ponawiane są tylko ograniczenia częstotliwości.

### Statystyki lorebooków i narzędzi

Klucz: `usageAndActivationStats`. Bez zmiennej środowiskowej.

Włączony: po pomyślnym zapisaniu odpowiedzi Marinara rejestruje, które wpisy lorebooka zostały aktywowane, więc w edytorze lorebooka można sortować i filtrować wpisy według użycia. Tekst dodany funkcją **Kontynuuj** nie dodają zapisów aktywacji.

Marinara liczy też, jak często każde własne narzędzie jest wywoływane i jak często wywołanie kończy się błędem. Edytor narzędzia pokazuje te liczby i pięć ostatnich błędów. Zobacz [Sprawdzanie działania narzędzia w czatach](../extending/custom-tools.md#see-how-a-tool-does-in-your-chats).

Wyłączone: nic nie jest zapisywane, a edytory lorebooków i narzędzi ukrywają swoje statystyki.

<a id="keep-deleted-conversation-messages"></a>

### Odzyskiwanie usuniętych wiadomości czatu

Klucz: `messageTrash`. Bez zmiennej środowiskowej.

Włączone (domyślnie): usunięte wiadomości czatu trafiają do zakładki **Kosz** w wyszukiwaniu czatu, a powiadomienie **Przeniesiono do kosza** oferuje **Cofnij**. Użyj **Przywróć** w zakładce Kosz w ciągu 30 dni; potem wiadomości są usuwane na stałe. Wiadomości Game i usunięcia przy cofaniu nadal są trwałe.

Wyłączony: usunięte wiadomości znikają od razu.

### Wektory włączone dla nowych lorebooków

Klucz: `newLorebookVectors`. Zmienna środowiskowa: `LOREBOOK_NEW_BOOK_VECTORS`.

Włączony: nowy lorebook ma włączoną opcję **Wektory**, więc jego wpisy można od razu wektoryzować i wyszukiwać po znaczeniu.

Wyłączony: nowy lorebook ma wyłączoną opcję **Wektory**. Słowa kluczowe nadal działają, a opcję **Wektory** możesz włączyć w lorebooku później.

Ten przełącznik ustawia tylko początkową wartość dla lorebooków tworzonych bez własnej wartości opcji **Wektory**: przez **Utwórz lorebook** (gdzie przełącznik jest widoczny, więc możesz go zmienić dla tego lorebooka), import plików bez własnego ustawienia oraz tworzenie przez tryb Game Mode lub agenta Lorebook Keeper. Istniejące lorebooki zachowują własne ustawienie. Lorebooki tworzone przez asystentkę Professor Mari już mają na początku włączoną opcję **Wektory**.

### Shuffle z wagami

Klucz ustawienia: `weightedShuffle`. Brak zmiennej środowiskowej.

Włączone: każdy model w puli Shuffle ma wagę, a model z wyższą wagą jest wybierany częściej. Pola wag pojawiają się obok modeli na liście Shuffle w oknie wyboru modelu czatu. Zobacz [Częstszy wybór niektórych modeli](../connections/organizing-connections.md#pick-some-models-more-often).

Wyłączony: każdy model w puli ma taką samą szansę. Zapisane wagi zostają zachowane.

## Pierwszeństwo

1. **Zmienna środowiskowa.** Jeśli zmienna przełącznika jest ustawiona, ma pierwszeństwo przed zapisanym ustawieniem, niezależnie od tego, czy włącza funkcję, czy ją wyłącza. Settings pokazuje blokadę z nazwą zmiennej. Pusta wartość oznacza brak ustawienia.
2. **Zapisany przełącznik.** Wartość zapisana w ustawieniach, w miejscu podanym w tabeli [Przegląd](#overview).
3. **Domyślne.** Wyłączone z wyjątkiem **Odzyskuj usunięte wiadomości czatu**, który jest włączony.

| Zmienna | Steruje | Wartości |
| --- | --- | --- |
| `LOREBOOK_STABLE_GROUP_WINNERS` | Stabilne wybory lorebooka | `true`, `1`, `yes` lub `on` włączają. Każda inna wartość wyłącza. |
| `PROVIDER_RETRY_TRANSIENT_ERRORS` | Ponawiaj nieudane wywołania dostawcy | `true`, `1`, `yes` lub `on` włączają. Każda inna wartość wyłącza. |
| `LOREBOOK_NEW_BOOK_VECTORS` | Wektory włączone dla nowych lorebooków | `true`, `1`, `yes` lub `on` włączają. Każda inna wartość wyłącza. |

Zmienne są odczytywane przy każdej kontroli, więc zmiana `.env` nie wymaga restartu.

## Dla programistów

<a id="where-the-settings-are-stored"></a>

Wszystkie przełączniki są zapisywane razem w ustawieniu aplikacji `features`, jako obiekt JSON wartości logicznych. Zapisywane są tylko odstępstwa od wartości domyślnej. Brak klucza, pusty obiekt lub nieczytelna wartość oznaczają domyślne zachowanie: wszystko wyłączone z wyjątkiem **Odzyskuj usunięte wiadomości czatu**. Serwer trzyma kopię w pamięci, a dowolny zapis wiersza `features` od razu ją odświeża. API to `GET` oraz `PUT /api/app-settings/features`. `PUT` zastępuje cały obiekt i odrzuca nieznane klucze oraz wartości inne niż logiczne.

Rejestr to `packages/shared/src/schemas/feature-settings.schema.ts`: nazwy i wartości domyślne. Dodaj przełącznik do `FEATURE_SWITCH_NAMES`, `FEATURE_SWITCH_DEFAULTS` i `featureSettingsSchema`, nadaj etykietę i opis pod `settings.features.<key>` w angielskim katalogu (albo pod inną nazwą wymienioną w `TEXT_KEYS` w `FeatureSwitchesSettings.tsx`), a potem dopisz go do `SERVER_SWITCHES` w `packages/client/src/components/panels/settings/FeatureSwitchesSettings.tsx`, aby pojawił się w Ustawieniach. Na serwerze sprawdzaj go przez `isFeatureEnabled("<key>")` z `packages/server/src/services/features/feature-settings.ts`. W kliencie używaj `useFeatureEnabled("<key>")` z `packages/client/src/hooks/use-feature-settings.ts`.

## Powiązane przewodniki

- [Przegląd ustawień](settings-overview.md)
- [Konfiguracja serwera](../CONFIGURATION.md#feature-switches)
- [Działania na wiadomości: edycja, usuwanie, swipe'y, ponowne generowanie](../chats/messages.md)
