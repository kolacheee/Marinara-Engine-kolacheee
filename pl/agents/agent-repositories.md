# Repozytoria agentów i rozszerzenia zewnętrzne

Marinara instaluje oficjalnych agentów z zaufanego katalogu. Ten przewodnik opisuje pozostałe źródła: pliki agentów od innych osób, repozytoria agentów i zestawów zasad Game Mode w serwisie GitHub oraz rozszerzenia od innych twórców. Wszystkie te źródła są wyłączone, dopóki nie zezwolisz na ich używanie, bo uruchamiają prompty lub kod, których nikt nie sprawdził.

<a id="how-installed-agent-packages-are-kept"></a>

## Przechowywanie zainstalowanych pakietów agentów

Opcjonalnych agentów od twórców aplikacji instaluje się w aplikacji, w sekcji **Biblioteka → Agenci**. Marinara wybiera katalog [Pasta-Devs/Marinara-Agents](https://github.com/Pasta-Devs/Marinara-Agents) zgodny ze swoją główną wersją.

- **Aktualizacje:** Marinara pyta o zgodę, zanim pobierze nową wersję zainstalowanego pakietu. **Not now** (nie teraz) zostawia bieżącą wersję, a działanie **Update** (aktualizacja) pozostaje dostępne na stronie Agenci. Świeża instalacja nie ma żadnych pakietów.
- **Lokalizacja pakietów:** `DATA_DIR/capability-packages`. Wolumeny Docker, niestandardowe foldery danych, kopie zapasowe i zwykłe aktualizacje je zachowują. Dotyczy to aplikacji desktopowej, kontenerów Docker i środowiska Termux. Przeglądarka na innym urządzeniu, na przykład Safari na iPhonie, korzysta z pakietów tej aplikacji Marinara, którą otwiera. Gdy [aplikacja na iPhone'a i iPada](../installation/iphone-app.md) działa samodzielnie, uruchamia tylko pakiety z oficjalnego katalogu pobrane na tym urządzeniu.
- **Miejsce na dysku:** Marinara trzyma bieżącą i poprzednią wersję każdego pakietu, a starsze wersje i tymczasowe kopie w `DATA_DIR/capability-runtime-snapshots` usuwa. Dane pakietów nigdy nie są usuwane.
- **Bez sieci:** Zainstalowane pakiety działają dalej w swojej wersji, gdy serwis GitHub jest nieosiągalny, gdy aktualizacja zostanie odrzucona albo gdy weryfikacja się nie powiedzie.

<a id="allow-custom-agent-imports"></a>

## Zezwalanie na import własnych agentów

Zewnętrzne pliki agentów, foldery i repozytoria są zablokowane. Żeby je dopuścić, włącz przełącznik **Allow custom Agent imports** (zezwolenie na import własnych agentów) w **Ustawienia → Zaawansowane → Bezpieczeństwo**. Nie wymaga to zmiennej środowiskowej. Dopóki tego nie zrobisz, kontrolki importu pozostają wyszarzone.

Każdy import najpierw pokazuje możliwości, o które prosi agent, a każde uprawnienie wymaga twojej zgody. Wyłączenie przełącznika zatrzymuje importowanych agentów. Nie wpływa na agentów utworzonych w aplikacji Marinara Engine ani na oficjalne pakiety. Kroki importu i informacje o tym, co Marinara usuwa z importowanego agenta, znajdziesz w sekcji [Import i eksport agentów](custom-agents.md#import-and-export-agents).

<a id="add-a-custom-agent-repository"></a>

## Dodawanie własnego repozytorium agentów

Repozytoria są domyślnie wyłączone, bo ich prompty i narzędzia nie zostały sprawdzone.

1. Na komputerze, na którym działa Marinara, ustaw `ENABLE_CUSTOM_AGENT_REPOS=true` w `.env`. Zobacz [Edycja pliku .env](../CONFIGURATION.md#edit-the-env-file).
2. Włącz **Zezwalaj na import własnych agentów** w **Ustawienia → Zaawansowane → Bezpieczeństwo**.
3. Otwórz **Biblioteka → Agenci**, wybierz **Własne źródła** w menu **⋯** obok tytułu i wpisz adres publicznego repozytorium na GitHubie. Przyjmowane są tylko adresy URL głównego katalogu repozytorium w serwisie GitHub.
4. Sprawdź podgląd i potwierdź dodanie źródła.

Synchronizacja jest ręczna. Marinara nigdy nie klonuje repozytoriów ani nie sprawdza ich w tle. Wprowadzenie późniejszych zmian ze źródła również wymaga twojego potwierdzenia.

### Co może zawierać repozytorium

Repozytorium może zawierać agentów, zestawy zasad Game Mode albo jedno i drugie. W jego katalogu głównym:

- `agents.json` to tablica w formacie agentów do pobrania:

  ```json
  [
    {
      "id": "continuity-helper",
      "name": "Continuity Helper",
      "description": "Checks recent turns for contradictions.",
      "phase": "post_processing",
      "enabledByDefault": false,
      "category": "writer",
      "defaultPromptTemplate": "Check {{messages}} for continuity errors."
    }
  ]
  ```

- Folder `rulesets` zawiera po jednym zestawie zasad w każdym pliku `.json`, do 32 plików po 512 KB. Odczytywane są tylko pliki leżące bezpośrednio w tym folderze. Podgląd pokazuje nazwę, wersję i zakres każdego zestawu. Tekst mistrza gry z zestawu zasad trafia do modelu w każdej grze, która go używa, więc instaluj zestawy tylko od osób, którym ufasz.

Importowane zestawy zasad otrzymują nazwy od właściciela repozytorium, na przykład `alice/my-5e`, więc nigdy nie zajmują oficjalnej nazwy. Zachowywana jest każda wersja, a gra korzysta z dokładnie tej wersji, na której się rozpoczęła. Jeśli ta sama wersja pojawi się z inną zawartością, Marinara zachowuje zainstalowaną i prosi, żeby zwrócić się do autora o podniesienie numeru wersji. Plik, którego Marinara nie potrafi odczytać, pojawia się na liście z podaną przyczyną i zostaje pominięty.

### Co zmienia synchronizacja

Podczas synchronizacji zdalne wartości promptów, ustawień i narzędzi zastępują wartości zarządzane przez repozytorium, pokazane w podglądzie. Twoje wybory konta i grafik pozostają lokalne. Jeśli agent zostanie usunięty z repozytorium, twoja kopia pozostaje zwykłym lokalnym agentem i traci tylko powiązanie z repozytorium. Usunięcie źródła działa tak samo na jego agentów, a jego zestawy zasad pozostają zainstalowane.

## Odczytywanie własnego ostatniego wyniku przez agenta

Własny agent może włączyć **Previous output** (Poprzedni wynik) w **Context Sources** (Źródła kontekstu), żeby odczytać swój ostatni pomyślny wynik, w tym prywatne pole kontekstu JSON. Zobacz [Pozostałe ustawienia](custom-agents.md#other-settings).

<a id="allow-external-extensions"></a>

## Zezwalanie na rozszerzenia zewnętrzne

Import rozszerzeń od innych twórców wymaga dwóch zgód: `ENABLE_EXTERNAL_EXTENSIONS=true` w pliku `.env` (zgoda osoby prowadzącej serwer) oraz **Zezwalaj na import rozszerzeń innych firm** w **Ustawienia → Zaawansowane → Bezpieczeństwo** (twoja zgoda). Wtedy w **Biblioteka → Rozszerzenia** pojawia się sekcja **External Extensions** (rozszerzenia zewnętrzne). Kroki, formaty plików i ryzyko związane z **Full page access** (Dostęp do całej strony) opisuje sekcja [Zezwalanie na import od innych twórców](../extending/personal-extensions.md#allow-third-party-imports).

## Powiązane przewodniki

- [Agenci: pomocnicy AI w czatach](agents-overview.md)
- [Tworzenie własnych agentów](custom-agents.md)
- [Rozszerzenia osobiste](../extending/personal-extensions.md)
- [Konfiguracja serwera](../CONFIGURATION.md#privileged-apis-admin_secret)
