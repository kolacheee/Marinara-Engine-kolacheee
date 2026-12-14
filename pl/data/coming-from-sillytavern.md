# Przejście z aplikacji SillyTavern

Większość funkcji znanych z aplikacji SillyTavern znajdziesz w aplikacji Marinara Engine (dalej Marinara), czasem pod inną nazwą. Znajdź znany termin w tabeli, a potem naciśnij **Pokaż mi**, żeby otworzyć odpowiednie miejsce w aplikacji, albo nazwę, żeby przeczytać przewodnik.

Możesz też wpisać termin z aplikacji SillyTavern w wyszukiwarce (**Ctrl+K** albo dotknięcie tytułu na telefonie). "chat completion preset", "world info", "regex" i "author's note" prowadzą do odpowiednich funkcji aplikacji Marinara.

Żeby przenieść postacie, czaty, presety i World Info, zobacz [Importowanie z aplikacji SillyTavern](importing-from-sillytavern.md). Czaty zachowują daty wiadomości, notatkę autora, personę, zmienne czatu i rozumowanie, presety zachowują ustawienia samplerów, a lorebooki pozostają powiązane z postaciami i personami, do których należały.

## Ta sama funkcja pod nazwą z aplikacji Marinara

| W aplikacji SillyTavern | W aplikacji Marinara | Gdzie | |
| --- | --- | --- | --- |
| Chat Completion presets, AI Response Configuration (samplery) | [Presety](../prompts/presets.md) | Biblioteka → **Presety**. Temperatura, Top P/K, Min P i kary to **Parametry** presetu | [Pokaż mi](#show-presets) |
| Prompt Manager | [Sekcje presetu](../prompts/presets.md) | Biblioteka → **Presety**, otwórz preset → **Kolejność promptów** | [Pokaż mi](#show-presets) |
| Zapisane konfiguracje czatu, domyślne ustawienia czatu | [Konfiguracje czatu](../chats/settings-profiles.md) | Biblioteka → **Konfiguracje czatu** albo Nowy Roleplay → **Użyj konfiguracji czatu** | [Pokaż mi](#show-settingsProfiles) |
| World Info, World Book | [Lorebooki](../lorebooks/overview.md) | Biblioteka → **Księgi wiedzy** | [Pokaż mi](#show-lorebooks) |
| Author's Note | [Notatki autora](../roleplay/getting-started.md#authors-notes) | Ustawienia czatu → **Notatki autora** | [Pokaż mi](#show-authorsNotes) |
| Regex | [Skrypty regex](../extending/regex-scripts.md) | Biblioteka → **Skrypty regex** | [Pokaż mi](#show-regexScripts) |
| Czaty grupowe | [Czaty grupowe](../chats/group-chats.md) | Dodaj do czatu co najmniej dwie postacie | [Pokaż mi](#show-groupChats) |
| Karty postaci, alternatywne powitania | [Karty postaci](../characters/import-export.md) | Biblioteka → **Postacie** → **Importuj**. Alternatywne powitania stają się swipe'ami pierwszej wiadomości | |
| Quick Replies | [Szybkie odpowiedzi i komendy slash](../chats/guided-and-impersonate.md) | Ustawienia → **Czatowanie** → **Pole wiadomości** → **Szybkie odpowiedzi** (początkowo włączone) albo wpisz `/` | [Pokaż mi](#show-quickReplies) |
| Extensions (Summarize, Image Generation…) | [Agenci](../agents/agents-overview.md) | Biblioteka → **Agenci**, potem włączenie dla każdego czatu | [Pokaż mi](#show-agents) |
| Summarize, Vector Storage | [Przywoływanie pamięci i podsumowania](../agents/memory.md) | Ustawienia czatu → **Przywoływanie pamięci** | [Pokaż mi](#show-memory) |
| Data Bank | [Źródła wiedzy](../agents/knowledge-sources.md) | Biblioteka → **Agenci** → **Knowledge Retrieval** albo **Knowledge Router**, potem włączenie osobno w każdym czacie (Roleplay) | [Pokaż mi](#show-knowledgeSources) |
| API Connections, Connection Profiles | [Połączenia](../connections/connecting-to-a-provider.md) | Biblioteka → **Połączenia** | [Pokaż mi](#show-connections) |
| Prompt Itemization | [Podgląd promptu](../chats/peek-prompt.md) | Najnowsza odpowiedź AI → **⋯** → **Podgląd promptu** | [Pokaż mi](#show-peekPrompt) |
| Rozszerzenie AIO Prompt Viewer | [AIO](../prompts/prompt-viewer.md) | Przycisk **AIO** (🥞) na górnym pasku albo wyszukiwanie `aio` | |
| Checkpoints, branches | [Gałęzie](../chats/branches.md) | Wiadomość → **Utwórz gałąź stąd** | [Pokaż mi](#show-branches) |
| Swipes, reroll | [Swipe'y](../chats/messages.md) | Strzałki pod odpowiedzią albo przesunięcie palcem na ekranie dotykowym | [Pokaż mi](#show-swipes) |
| Persona Management | [Persony](../characters/personas.md) | Biblioteka → **Persony** | [Pokaż mi](#show-personas) |
| UI Themes, Custom CSS | [Motywy i motywy CSS](../appearance/custom-css-themes.md) | Ustawienia → **Wygląd** | [Pokaż mi](#show-themes) |

**Pokaż mi** otwiera stronę albo rozpoczyna dany krok, gdy to możliwe. Dla funkcji wewnątrz czatu (podgląd promptu, pamięć) najpierw otwórz czat; w przeciwnym razie otworzy się przewodnik. Dla notatki autora otwiera przewodnik, który wskazuje, gdzie znaleźć ją w ustawieniach czatu.

Żeby zobaczyć cały prompt przed wysłaniem czegokolwiek i edytować dowolny jego fragment na miejscu, otwórz **AIO** (przycisk 🥞 na górnym pasku). Zobacz [AIO: przeglądarka całego promptu](../prompts/prompt-viewer.md).

## Co działa inaczej

- **Presety.** Preset otwiera się jako strona. Po lewej **Przegląd**, **Prompty trybów**, **Zmienne**, **Parametry** i **Regex** zawierają jego ustawienia, a **Kolejność promptów** poniżej wymienia jego sekcje, podobnie jak Prompt Manager w aplikacji SillyTavern.
- **Brak szablonów instruct i kontekstu.** Marinara wysyła wiadomości czatu, a serwer modelu stosuje własny szablon tego modelu, więc nie ma tu nic do wybrania w sekcji **Advanced Formatting** aplikacji SillyTavern. Sekcje presetu zastępują tekst story string.
- **Samplery.** Ustawienia presetu to wartości początkowe dla czatów, które go używają. Wartości ustawione w połączeniu lub czacie mają pierwszeństwo. Maksymalna długość odpowiedzi i rozmiar kontekstu należą do połączenia. Top A i kara za powtórzenia nie mają tu ustawienia.
- **Notatka autora.** Trafia do czatu na swojej głębokości co N wiadomości, liczonych tak jak w aplikacji SillyTavern. Przy roli **System** i opcji **Przetwarzanie końcowe wiadomości** ustawionej na **Scal wiadomości o tej samej roli** (domyślnie) jest wysyłana wewnątrz wiadomości, za którą trafia: twojej albo AI. Przy roli **Użytkownik** lub **Asystent** jest dodawana do twojej wiadomości albo wiadomości postaci na tej głębokości, zamiast jako osobna wiadomość. **Podejrzyj prompt** oznacza miejsce, w które trafiła.
- **Czaty grupowe.** W trybie Roleplay jeden narrator domyślnie mówi za wszystkie postacie, co zużywa mniej tokenów. Żeby każda postać odpowiadała po kolei, jak w aplikacji SillyTavern, otwórz Ustawienia czatu → **Czat grupowy** i zmień tryb. Grupy zaimportowane z aplikacji SillyTavern już używają trybu **Indywidualnie**.
- **Klawisze.** W trybie Roleplay Enter dodaje nowy wiersz, a **Ctrl+Enter** wysyła wiadomość. W trybach Conversation i Game Enter wysyła wiadomość. Aby zmienić to dla każdego trybu, użyj **Wysyłaj klawiszem Enter** w Ustawienia → **Czatowanie** → **Pole wiadomości**. Strzałki przełączają swipe'y dopiero po włączeniu opcji **Strzałki lewo/prawo przełączają swipe'y** w tej samej zakładce, w sekcji **Edycja i swipe'y**. Aby jednym kliknięciem uzyskać klawisze takie jak w aplikacji SillyTavern, włącz **Używaj skrótów klawiszowych SillyTavern** w Ustawienia → **Czatowanie** → **Pole wiadomości** (albo wyszukaj "Skróty klawiszowe SillyTavern" w ustawieniach lub za pomocą **Ctrl+K**). Włącza to obie opcje; wyłączenie przywraca obie do wartości domyślnych. Import folderu oferuje tę samą opcję (zobacz [Import folderu SillyTavern](importing-from-sillytavern.md#import-a-sillytavern-folder)).
- **Szybkie odpowiedzi.** Tutaj są to działania uruchamiane jednym kliknięciem obok **Wyślij**: **Tylko opublikuj**, **Pokieruj odpowiedzią** i **Podszyj się**, a w trybie Roleplay także czwarte działanie, **Impersonate jako szkic** (albo **Impersonate i wyślij**, zależnie od tego, czego nie robi **Impersonate**). Początkowo są włączone i dostępne pod przyciskiem z trzema kropkami obok **Wyślij**. Aby je ukryć albo wybrać, które mają się pojawiać, użyj **Szybkie odpowiedzi** w Ustawienia → **Czatowanie** → **Pole wiadomości**. W sekcji **Własne szybkie odpowiedzi** przycisk **Dodaj** tworzy własne przyciski wysyłające stałą wiadomość, makro albo komendę slash. Zestawy Quick Reply z aplikacji SillyTavern nie są importowane.
- **Ustawienia World Info.** SillyTavern przechowuje głębokość skanowania, rekurencję i budżet w globalnych ustawieniach World Info. Tutaj każdy lorebook ma własne. Import folderu kopiuje ustawienia aplikacji SillyTavern do importowanych lorebooków. Pojedynczy plik World Info otrzymuje głębokość skanowania 2 z wyłączonym skanowaniem rekurencyjnym, chyba że jego wpisy używają przełączników rekurencji; import informuje, które ustawienie zastosowano.
- **Regex postaci.** Skrypty regex karty pozostają przypisane do tej postaci. Czaty z tą postacią zaczynają z opcją **Skrypty regex z zakresem** ustawioną na **Wyłączne**, chyba że preset lub zapisany układ czatu wybiera inny tryb, więc skrypty zmieniają wiadomości tej postaci, tak jak w aplikacji SillyTavern. Zobacz [Skrypty regex](../extending/regex-scripts.md#the-per-chat-scoped-regex-scripts-setting).
- **Domyślny regex.** Każda instalacja ma globalny skrypt **Clean HTML (Outgoing Prompt)**, który usuwa HTML z tekstu wysyłanego do AI. Wiadomości nadal wyświetlają swój HTML. Karta, której formatowanie opiera się na HTML, co jest częste w serwisie Chub, wysyła tekst bez niego. Wyłącz skrypt w Biblioteka → **Skrypty regex**, jeśli karta wymaga, żeby AI widziało HTML.
- **Trzy tryby czatu.** Marinara dzieli czaty na **Conversation** (wiadomości jak na komunikatorze), **Roleplay** (długie sceny z narracją) i **Game** (mistrz gry prowadzi świat z zasadami). Każdy nowy czat pyta o wybór trybu, a jego konfiguracja pokazuje tylko opcje używane w tym trybie.
- **Rozpoczynanie czatu.** Nowy czat otwiera krótką konfigurację. Zapisz często używany zestaw opcji jako konfigurację czatu, a następnym razem wystarczy jeden krok: **Użyj konfiguracji czatu**, a potem **Zastosuj i rozpocznij**. Oznacz konfigurację czatu gwiazdką, żeby ustawić ją jako domyślną dla nowych czatów w tym trybie.
- **Wyszukiwarka znajduje wszystko.** **Ctrl+K** znajduje czaty, postacie, ustawienia i przewodniki, uruchamia polecenia oraz odpowiada na pytania z pomocą asystentki Professor Mari.
- **Professor Mari.** Wbudowana asystentka aplikacji Marinara odpowiada na pytania o aplikację i może tworzyć dla ciebie postacie, lorebooki i agentów. Otwórz jej czat z ekranu głównego.

## Funkcje niedostępne lub działające inaczej

| W aplikacji SillyTavern | W aplikacji Marinara |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| STscript (potoki, zmienne, domknięcia, `/run`) | Stały zestaw [komend slash](../chats/slash-commands.md). Nie łączą się w łańcuchy ani nie uruchamiają skryptów. Do powtarzanego tekstu użyj własnej szybkiej odpowiedzi lub makra. |
| Logit bias | Niedostępne. |
| CFG (classifier-free guidance) | Niedostępne. |
| API Text Completion, szablony instruct i kontekstu | Tylko uzupełnienia czatu. Lokalne serwery działają przez swój endpoint czatu, który stosuje własny szablon modelu. |
| Pozycja notatki autora | Notatka zawsze trafia do czatu na swojej głębokości. Importowane notatki zachowują głębokość, częstotliwość i rolę, a import wymienia czaty, w których SillyTavern umieszczał notatkę przed lub po tekście historii. |
| Makra | Popularne makra działają tak samo, na przykład `{{char}}`, `{{user}}`, `{{random:a,b,c}}`, `{{random::a::b}}`, `{{pick}}`, `{{roll}}`, `{{setvar}}` i `{{getvar}}`, a zmienne czatu są przenoszone z importowanymi czatami. Makra funkcji, których Marinara nie ma, takich jak STscript, nie mają odpowiedników. Pełną listę znajdziesz w [Makrach promptów](../prompts/macros.md). |

## Powiązane przewodniki

- [Importowanie z aplikacji SillyTavern](importing-from-sillytavern.md)
- [Konfiguracje czatu](../chats/settings-profiles.md)
- [Ustawienia czatu](../chats/chat-settings.md)
