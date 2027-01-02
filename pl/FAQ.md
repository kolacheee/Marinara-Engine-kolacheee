# Najczęściej zadawane pytania

Krótkie odpowiedzi na częste pytania o aplikację Marinara Engine. Każda z nich prowadzi do przewodnika z pełnym opisem kroków.

## Jak otworzyć aplikację Marinara Engine na telefonie lub innym urządzeniu?

Marinara działa jako serwer na jednym komputerze, a otwiera się ją w przeglądarce na drugim urządzeniu. Inne urządzenia pozostają zablokowane, dopóki serwer nie będzie osiągalny i nie zostanie ustawione logowanie (nazwa użytkownika i hasło). Do tego czasu zdalne urządzenie widzi stronę **Access blocked** (dostęp zablokowany) z formularzem na jednorazowy kod konfiguracji z logu serwera. Urządzenie łączące się bezpośrednio przez sieć Tailscale przy użyciu jej adresu IP nie potrzebuje logowania: zobacz [Łączenie z dowolnego miejsca przez sieć Tailscale](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale).

Gdy to zrobisz, otwórz **Settings → Advanced → Access** (ustawienia, zaawansowane, dostęp) na komputerze serwera. W sekcji **Open on a phone or tablet** (otwórz na telefonie lub tablecie) zeskanuj kod QR drugim urządzeniem albo wpisz wyświetlony adres. Aplikacja desktopowa i kontener Docker wymagają wcześniej jednego dodatkowego kroku. Wszystkie kroki opisuje sekcja [Dostęp z telefonu lub tabletu](REMOTE_ACCESS.md#access-from-a-phone-or-tablet). Dla urządzeń w różnych sieciach użyj [sieci Tailscale](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale). Jeśli nie możesz się połączyć, zobacz [Aplikacja nie ładuje się na telefonie lub innym urządzeniu](TROUBLESHOOTING.md#app-not-loading-on-mobile--another-device).

## Czy jest aplikacja mobilna Marinara?

Tak. [Aplikacja na system Android](installation/android-app.md) i [aplikacja na iPhone'a i iPada](installation/iphone-app.md) działają na telefonie lub tablecie samodzielnie, a potrafią też otworzyć aplikację Marinara Engine na innym urządzeniu. Aplikacja na iPhone'a i iPada jest w fazie testów i trafi do App Store, gdy Apple ją zatwierdzi.

Na każdym telefonie lub tablecie możesz też otworzyć aplikację Marinara Engine z innego urządzenia w przeglądarce. Większość przeglądarek oferuje opcję **Add to Home Screen** (dodanie do ekranu głównego) albo **Install App** (instalacja aplikacji), która zapisuje ją jako PWA (stronę internetową, która otwiera się jak aplikacja, bez paska przeglądarki). Na urządzeniach iPhone i iPad zobacz [Przewodnik po PWA na iOS / iPadOS](installation/ios-pwa.md).

## Czy jest aplikacja desktopowa Marinara?

Tak, dla systemów Windows, macOS i Linux. Działa we własnym oknie i nie potrzebuje przeglądarki, Node.js ani Git. Zobacz [Przewodnik instalacji aplikacji desktopowej](installation/desktop-app.md).

## Który plik na system Android jest mi potrzebny?

Wydanie może mieć dwa pliki na system Android. To osobne aplikacje.

- `marinara-engine-android-app.apk` to aplikacja na system Android. Działa na telefonie samodzielnie. Użyj tego pliku.
- `marinara-engine-android.apk` to plik APK dla środowiska Termux, czyli wcześniejszy sposób. Otwiera aplikację Marinara Engine, która działa w środowisku Termux, i potrafi za ciebie skonfigurować Termux. Zobacz [Przewodnik instalacji na Android (Termux)](installation/android-termux.md).

W aplikacji z pliku APK dla środowiska Termux ekran uruchamiania oferuje opcje **Open in browser** (otwórz w przeglądarce), **Retry connection** (ponów połączenie) i **Install / Start Marinara**. Aby później zmienić wybór, użyj **Ustawienia → Wygląd → Układ → Otwórz program uruchamiający dla Androida (aplikacja lub przeglądarka)**. Starsze pliki APK logują się ręcznie pod adresem `/android-login`.

## Czy mogę dalej używać instalatora dla systemu Windows, skryptów startowych albo środowiska Termux?

Tak, na razie. Późniejsze wydanie je usunie. Instalator dla systemu Windows i skrypty startowe zastępuje aplikacja desktopowa, a środowisko Termux – aplikacja na system Android. Jak zabrać ze sobą czaty i postacie, opisuje sekcja [Przeniesienie istniejącej instalacji do aplikacji](UPGRADING.md#move-an-existing-install-into-an-app). Docker, Podman i uruchamianie ze źródeł przez `pnpm start` zostają.

## Czy mogę grać z innymi osobami?

Tak. Opcjonalna gra wieloosobowa pozwala kilku osobom dzielić jedną sesję Conversation, Roleplay lub Game. Każdy uczestnik włącza ustawienie, a potem hostuje albo dołącza. Goście nie potrzebują klucza AI. Hasło nie czyni nieznanego gospodarza bezpiecznym. Przed włączeniem przeczytaj przewodnik [Gra wieloosobowa](settings/multiplayer.md), który opisuje konfigurację, ostrzeżenia i ograniczenia.

## Jakie są trzy tryby czatu?

- **Conversation**: czat z postacią w stylu komunikatora.
- **Roleplay**: wciągająca scena fabularna z narracją i awatarami postaci.
- **Game**: przygoda tekstowa prowadzona przez mistrza gry sterowanego przez AI.

Żeby wybrać tryb, zobacz [Pierwsze kroki z aplikacją Marinara Engine](home/welcome.md#choose-a-chat-mode).

## Jak zmienić strefę czasową harmonogramów w trybie Conversation?

Otwórz czat w trybie Conversation i wybierz opcję **Strefa czasowa harmonogramu** w panelu Ustawienia czatu. **Użyj strefy czasowej urządzenia**, na końcu opisu tej opcji, przywraca strefę czasową twojego urządzenia. To jedno globalne ustawienie dla wszystkich czatów w trybie Conversation, które synchronizuje się z innymi urządzeniami podłączonymi do tego samego serwera. Zobacz [Tryb Conversation: pierwsze kroki](conversation/getting-started.md).

## Czy każdy czat w trybie Conversation ma własny harmonogram?

Nie. Harmonogram należy do postaci, więc używa go każdy czat w trybie Conversation z tą postacią. Edytuj go w edytorze postaci, w sekcji **Profil Conversation → Harmonogram tygodniowy**.

Żeby w jednym czacie dostawać odpowiedzi od razu, wyłącz **Harmonogramy** w **Ustawienia czatu → Autonomiczne wiadomości** tego czatu. Ręczne nadpisanie statusu, takie jak `/status dnd` (**Zajęty**), nadal obowiązuje i należy do postaci we wszystkich czatach. Użyj `/status clear`, żeby je usunąć.

## Czy do korzystania z aplikacji Marinara Engine potrzebny jest klucz API?

Tak, w przypadku większości usług AI online. **Klucz API** to tajny kod od usługi AI, dzięki któremu Marinara może korzystać z twojego konta w tej usłudze. Przed rozpoczęciem czatu potrzebujesz co najmniej jednego połączenia. Otwórz **Biblioteka → Połączenia**, kliknij **Nowe połączenie**, wybierz usługę, wklej klucz i kliknij **Połącz**. Zobacz [Łączenie z dostawcą AI](connections/connecting-to-a-provider.md).

Niektóre opcje nie wymagają własnego klucza. **AI Horde** jest bezpłatne i działa bez konta w tej usłudze. **AI Horde** działa bez konta: Marinara wpisuje anonimowy klucz tej usługi. Opcje subskrypcyjne (Claude, ChatGPT i Grok) logują się przez narzędzie wiersza poleceń. **Sidecar**, model wbudowany, działa na komputerze, na którym działa Marinara, ale służy do zadań pomocniczych, a nie do prowadzenia czatów. Zobacz [Konfiguracja Sidecar](connections/local-model.md).

## Których dostawców AI obsługuje Marinara?

Marinara obsługuje OpenAI, Anthropic, Google Gemini, OpenRouter i wiele innych usług do generowania tekstu, obrazów i wideo, a także serwery **OpenAI-compatible** (zgodne z OpenAI), takie jak Ollama, LM Studio i KoboldCpp. Pełną listę zawiera przewodnik [Obsługiwani dostawcy AI](connections/providers-reference.md). Jak dodać usługę, opisuje przewodnik [Łączenie z dostawcą AI](connections/connecting-to-a-provider.md).

## Czy za korzystanie z aplikacji Marinara Engine trzeba płacić?

Marinara jest darmowa. Usługa AI zwykle nie: płacisz tyle, ile nalicza, a wiele usług wymaga doładowania konta, zanim klucz zacznie działać. Żeby zacząć za darmo:

- **AI Horde** udostępnia darmowe modele czatu i nie wymaga rejestracji. Modele uruchamiają wolontariusze, więc odpowiedzi mogą czekać w kolejce. **BeaverNet** to kolejna darmowa sieć wolontariuszy. Zobacz [AI Horde](connections/providers-reference.md#ai-horde).
- **OpenRouter** ma darmowe modele. Potrzebujesz darmowego konta, a darmowe modele mają limity żądań na minutę i na dzień.
- Do obrazów: **Pollinations** nie wymaga klucza, a **Stable Horde** jest darmowe.

**Sidecar**, model wbudowany, nic nie kosztuje, ale służy do zadań pomocniczych, takich jak trackery, a nie do prowadzenia czatów. Opcje subskrypcyjne korzystają z płatnego planu, który możesz już mieć. Zobacz [Łączenie z dostawcą AI](connections/connecting-to-a-provider.md).

## Czy klucze API są bezpieczne?

Tak. Każdy klucz API jest szyfrowany algorytmem AES-256, zanim zostanie zapisany. Eksport połączeń i profilu pomija tajne wartości, więc po użyciu funkcji **Importuj profil** (import profilu) wpisz klucze ponownie, także przy imporcie pliku ZIP z pełną kopią zapasową. Plik ZIP z pełną kopią zapasową zawiera zaszyfrowane rekordy i plik klucza, który je odblokowuje, więc trzymaj go prywatnie. Zobacz [Kopia zapasowa i przywracanie danych aplikacji Marinara](data/backup-and-restore.md).

## Czym jest karta postaci?

Karta postaci to zapisany profil postaci AI: imię, awatar, osobowość, historia i powitanie. Karty tworzy się w panelu **Edytor postaci** (edytor postaci) albo importuje z innych aplikacji. Zobacz [Tworzenie i edycja postaci](characters/creating-and-editing-characters.md).

## Czym jest lorebook i jak używać jednego przy kilku postaciach?

Lorebook to zbiór faktów o świecie. Każdy wpis trafia do promptu tylko wtedy, gdy w czacie pojawią się jego słowa wyzwalające. Możesz:

1. Wypełnić pole **Powiązane postacie** (powiązane postacie) lub **Powiązane persony** (powiązane persony) w edytorze lorebooka. Lorebook działa wtedy w każdym czacie z nimi.
2. Otworzyć **Ustawienia czatu → Lorebooki → Dodaj lorebook** (ustawienia czatu, lorebooki, dodanie lorebooka), żeby przypisać go do jednego czatu.
3. Ograniczyć pojedyncze wpisy do wybranych postaci.

Zobacz [Lorebooki](lorebooks/overview.md).

## Czym jest agent?

Agent to opcjonalny pomocnik AI, który działa w trakcie czatu i zajmuje się jednym konkretnym zadaniem, na przykład śledzi scenę albo dodaje mapy. Świeża instalacja nie ma żadnych agentów. Otwórz **Biblioteka → Agenci**, wybierz agenta i zainstaluj go. Potem włącz go osobno dla każdego czatu w **Ustawienia czatu**. Zobacz [Agenci](agents/agents-overview.md).

## Jak skonfigurować Noodle?

Noodle to lokalna, fikcyjna sieć społecznościowa dla twoich postaci. Zainstaluj **Noodle** z **Biblioteka → Agenci**, uruchom aplikację Marinara Engine ponownie, gdy pojawi się prośba, a potem otwórz **Home → Noodle** (ekran główny, Noodle). Zobacz [Noodle: wbudowana oś czasu społecznościowa](agents/noodle.md).

## Dlaczego postać nie odpowiada?

Zwykle czat nie ma połączenia ani modelu, klucz API jest błędny albo na połączeniu skończyły się środki. Zobacz [Postać nie odpowiada](TROUBLESHOOTING.md#my-character-does-not-reply).

## Dlaczego postać nie pamięta wcześniejszych wiadomości?

Modele czytają naraz tylko ograniczoną ilość tekstu, więc w długich czatach stare wiadomości wypadają z pola widzenia. Pomagają w tym dwa narzędzia. **Przywoływanie pamięci** przywraca pasujące starsze wiadomości, a podsumowania skracają stare wiadomości do streszczeń. Oba znajdziesz w **Ustawienia czatu**. W długich czatach w trybie Roleplay ustaw **Pamięć** na **Zaawansowana** w **Ustawienia czatu → Przywoływanie pamięci**. Zobacz [Memory Recall i podsumowania czatu](agents/memory.md).

## Jak utworzyć kopię zapasową danych?

Otwórz **Ustawienia → Dane → Kopie zapasowe i przywracanie** i kliknij **Pobierz kopię zapasową**. Zapisuje to plik `.zip` z twoimi danymi i wgranymi plikami. Żeby przywrócić dane, użyj funkcji **Importuj profil (JSON/ZIP)** w tej samej sekcji. Ta sama sekcja może też tworzyć kopię zapasową codziennie, co tydzień albo co miesiąc. Zobacz [Kopia zapasowa i przywracanie danych aplikacji Marinara](data/backup-and-restore.md).

## Jak działają rozszerzenia i czy da się importować kod z zewnątrz?

Domyślnie szkice rozszerzeń Personal Extension tworzy tylko Professor Mari. Szkic na starcie jest wyłączony, a przed jego uruchomieniem zatwierdzasz dokładny kod. Import z zewnątrz jest ukryty, dopóki host nie ustawi `ENABLE_EXTERNAL_EXTENSIONS=true` w pliku `.env`, a ty nie zaakceptujesz ostrzeżenia w **Ustawienia → Zaawansowane → Bezpieczeństwo**. Gdy Marinara działa na telefonie lub tablecie w aplikacji na system Android albo w aplikacji na iPhone'a i iPada, rozszerzenia od innych osób nie działają. Żeby ich używać, połącz aplikację z aplikacją Marinara na komputerze. Zobacz [Rozszerzenia osobiste](extending/personal-extensions.md).

## Gdzie przechowywane są moje dane?

Na urządzeniu, na którym działa Marinara. Aplikacja desktopowa i aplikacje na telefon mają własne foldery danych. Pozostałe instalacje używają folderu `data` w folderze instalacji. Marinara nie przechowuje niczego w chmurze. Kopia zapasowa, którą iPhone lub iPad tworzy samodzielnie, także ta w iCloud, obejmuje dane aplikacji. Zobacz [Gdzie Marinara przechowuje dane](data/where-data-is-stored.md).

## Czy aktualizacja skasuje moje dane?

Nie. Aktualizacja zachowuje postacie, czaty i ustawienia. Mimo to najpierw zrób kopię zapasową. Powrót do starszej wersji może spowodować utratę danych, które zapisuje tylko nowsza wersja. Zobacz [Aktualizacja](UPGRADING.md) i [Powrót do starszej wersji](UPGRADING.md#downgrading-to-an-older-version).

## Co potrafi Professor Mari?

Professor Mari to wbudowana asystentka na ekranie głównym. Wyjaśnia działanie aplikacji, a na twoją prośbę tworzy i edytuje postacie, persony, lorebooki i presety. Każda zmiana pokazuje kartę z przyciskiem **Undo** (cofnięcie). Zobacz [Professor Mari](home/professor-mari.md).

## Czym jest agent Storyboard i jak go używać w trybie Game Mode?

Zamienia gotowy tekst opowieści w obrazy. Zainstaluj agenta **Storyboard** z **Biblioteka → Agenci**, a potem włącz go w czacie. Zobacz [Przewodnik po agencie Storyboard](game/storyboard.md).

## Czy postacie mogą mówić na głos w rozmowie?

Tak, w trybie Conversation. Zainstaluj **Rozmowy głosowe** z sekcji **Agenci → Przeglądaj agentów**. Potrzebujesz też modelu w zadaniu **Głos** w **Połączenia**. Kroki, w tym rozpoznawanie mowy z mikrofonu, opisuje przewodnik [Rozmowy](conversation/calls.md).

## Czy Marinara potrafi generować obrazy?

Tak. Dodaj połączenie do generowania obrazów, na przykład **Pollinations** (bez klucza) albo płatną usługę. Zobacz [Łączenie z dostawcą AI](connections/connecting-to-a-provider.md).

## Jak czytać dokumentację w aplikacji?

Kliknij **Dokumentacja** na górnym pasku. Na telefonie dokumentacja znajduje się na dole strony biblioteki (przycisk ze stosem w prawym górnym rogu). W klasycznym układzie kliknij **Dokumentacja** w zakładkach ekranu głównego. W sekcji FAQ na ekranie głównym możesz też kliknąć **Otwórz dokumentację**.

- **Szukaj we wszystkich poradnikach**, na górze strony dokumentacji, przeszukuje wszystkie poradniki i pokazuje pasujący wiersz każdego z nich. W otwartym poradniku każde trafienie jest podświetlone: naciśnij <kbd>Enter</kbd> lub strzałki, aby przechodzić między nimi.
- **Na tej stronie** wyświetla sekcje otwartego poradnika. Kliknij jedną, aby do niej przejść.
- Na bardzo szerokim ekranie (od około 2560 pikseli) otwarty poradnik pokazuje listę poradników z polem **Szukaj we wszystkich poradnikach** po lewej i **Na tej stronie** po prawej, oba panele otwarte obok poradnika; **Na tej stronie** zaznacza czytaną sekcję. **Ukryj panel** pod dowolną z list ukrywa oba panele; **Pokaż panel** obok pola wyszukiwania przywraca je.
- **Wszystkie poradniki** wyświetla wszystkie poradniki według tematu. **Wstecz** i **Dalej** na końcu poradnika prowadzą do sąsiednich poradników.
- Aby czytać poradniki w innym języku, wybierz go w **Ustawienia → Ogólne → Język → Język dokumentacji**.

## Czy mogę wrócić do starego układu?

Tak. Wyłącz **Nowy układ** w **Ustawienia → Wygląd → Motyw**. Ustawienie jest zapisywane osobno dla każdej przeglądarki, więc każde urządzenie może używać układu, który mu najbardziej odpowiada. Twoje czaty, postacie i ustawienia pozostają takie same.

## Dlaczego lista czatów nie pokazuje czatu rozpoczętego na innym urządzeniu?

Lista czatów od razu pokazuje zmiany wprowadzone na tym urządzeniu. Zmiany z innego urządzenia pojawiają się, gdy wracasz do aplikacji z innej aplikacji lub karty przeglądarki. Zobacz [Kiedy lista się odświeża](chats/managing-chats.md#when-the-list-updates).

## Jak skopiować część wiadomości na telefonie lub tablecie?

Przytrzymanie wiadomości otwiera jej menu, więc tekst nie jest zaznaczany. Użyj **Kopiuj** w tym menu, aby skopiować całą wiadomość, albo **Edytuj**, aby zaznaczyć i skopiować jej część, a potem **Anuluj**.

## Gdzie szukać pomocy albo zgłosić błąd?

Zacznij od przewodnika [Rozwiązywanie problemów](TROUBLESHOOTING.md). Na ekranie głównym **Discord** otwiera czat społeczności, a **Wesprzyj** – stronę wsparcia projektu. Błędy i propozycje funkcji zgłaszaj na stronie projektu w serwisie GitHub. Możesz też [zgłosić problem w aplikacji](TROUBLESHOOTING.md#report-a-problem-in-the-app) bez konta w serwisie GitHub, ale nikt nie może odpowiedzieć na takie zgłoszenie.

## Powiązane przewodniki

- [Rozwiązywanie problemów](TROUBLESHOOTING.md)
- [Instalacja](INSTALLATION.md)
- [Dostęp zdalny](REMOTE_ACCESS.md)
- [Łączenie z dostawcą AI](connections/connecting-to-a-provider.md)
