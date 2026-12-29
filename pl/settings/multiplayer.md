# Tryb wieloosobowy

Udostępnij znajomym nową sesję Conversation, Roleplay lub Game Mode. Każdy uruchamia własną aplikację Marinara. Tylko host potrzebuje połączenia AI do odpowiedzi. Możesz użyć istniejącego czatu jako źródła konfiguracji, ale jego wiadomości, notatki i wspomnienia pozostają prywatne.

> **Ostrzeżenie:** Graj tylko z osobami, którym ufasz. Host widzi twój adres sieciowy, może zachować udostępniane treści i wysłać je do swoich usług AI. Nigdy nie udostępniaj danych logowania, kluczy API ani danych osobowych i nie instaluj pliku, rozszerzenia ani klienta od hosta.

## Włączanie trybu wieloosobowego

1. Ustaw `MULTIPLAYER_ENABLED=true` w pliku `.env` aplikacji Marinara Engine każdego gracza. Działa tylko dokładna wartość `true`. Aby znaleźć plik, zobacz [Edycja pliku .env](../CONFIGURATION.md#edit-the-env-file).
2. Uruchom ponownie każdą aplikację Marinara.
3. Otwórz **Ustawienia → Zaawansowane → Tryb wieloosobowy**. Przeczytaj ostrzeżenie i wybierz **Włącz tryb wieloosobowy**.

Tryb wieloosobowy jest domyślnie wyłączony. Te kroki udostępniają kontrolki. Nikt się nie łączy, dopóki nie rozpoczniesz hostowania lub nie dołączysz.

<a id="prepare-the-hosts-https-address"></a>

## Przygotowanie adresu HTTPS hosta

Wybierz nazwę dostępną dla aplikacji gości i osobny port pokoju, na przykład `7861`. Zezwól graczom na dostęp do tego portu przez zaporę. Zwykły port aplikacji Marinara zachowaj jako prywatny. Marinara nie przekierowuje portów za ciebie.

Host potrzebuje certyfikatu dla tej nazwy od urzędu, któremu ufają aplikacje gości. Jeśli istniejące `SSL_CERT` i `SSL_KEY` spełniają już oba wymagania, a `MULTIPLAYER_SSL_CERT` i `MULTIPLAYER_SSL_KEY` są puste, przejdź do sekcji [Hostowanie pokoju](#host-a-room).

Na przykład przy korzystaniu z Tailscale połącz wszystkie komputery z aplikacją Marinara z tą samą prywatną siecią Tailscale. Włącz MagicDNS i HTTPS w [ustawieniach DNS Tailscale](https://tailscale.com/docs/how-to/set-up-https-certificates). Wydanie certyfikatu umieszcza pełną nazwę urządzenia hosta w publicznym rejestrze.

1. Otwórz terminal w prywatnym folderze na hoście. Zastąp `host.example.ts.net` pełną nazwą hosta w Tailscale i uruchom [polecenie certyfikatu](https://tailscale.com/docs/reference/tailscale-cli#cert).

   ```bash
   tailscale cert --cert-file=room.crt --key-file=room.key host.example.ts.net
   ```

2. Ustaw obie ścieżki w pliku `.env` hosta. Zastąp przykłady pełnymi ścieżkami do swoich plików. Zachowaj klucz prywatny na hoście.

   ```text
   MULTIPLAYER_SSL_CERT=/path/to/room.crt
   MULTIPLAYER_SSL_KEY=/path/to/room.key
   ```

3. Uruchom ponownie aplikację Marinara hosta. W adresie pokoju użyj tej samej pełnej nazwy, na przykład `https://host.example.ts.net:7861`.

Te dwa ustawienia dotyczą tylko pokoju. Gdy oba są puste, pokój używa `SSL_CERT` i `SSL_KEY`. Ustawienie tylko jednego blokuje hostowanie. Odnów certyfikat przed wygaśnięciem. Po zmianie certyfikatu uruchom ponownie aplikację Marinara Engine i wyślij nowe zaproszenie.

<a id="host-a-room"></a>

## Hostowanie pokoju

1. Wybierz **Utwórz wspólną sesję** lub **Grajcie razem**. Sprawdź konfigurację, swoją wyświetlaną nazwę i udostępniany tekst persony.
2. Wpisz **Twój adres HTTPS trybu wieloosobowego** i osobne hasło pokoju. Użyj co najmniej 12 znaków. Spacje na początku i końcu się nie liczą.
3. Wybierz **Rozpocznij hostowanie**. Otwiera to port pokoju.
4. Otwórz **Gracze** i wybierz **Kopiuj kod zaproszenia**. Wyślij kod gościom. Hasło wyślij osobno.
5. Sprawdź każdą prośbę w sekcji **Gracze**. Przejrzyj postać gracza i wybierz **Zatwierdź**, żeby udostępnić historię pokoju.

Zaproszenia wygasają po 30 minutach. **Zastąp zaproszenie** i **Odwołaj zaproszenie** uniemożliwiają nowym gościom użycie starego kodu. Żeby rozłączyć przyjętego gościa, wybierz **Usuń gracza**. Sesja gościa trwa do 12 godzin.

## Dołączanie do pokoju

1. Otwórz **Dołącz do sesji** we własnej aplikacji Marinara. Wklej kod w pole **Kod zaproszenia** i wybierz **Przejrzyj zaproszenie**.
2. Sprawdź nazwę pokoju. Porównaj **Odcisk hosta** z hostem przez zaufany kanał. Marinara sprawdza łańcuch certyfikatu, nazwę hosta i odcisk przed wysłaniem hasła.
3. Wpisz hasło pokoju i sprawdź udostępnianą wyświetlaną nazwę oraz tekst persony.
4. Wybierz **Poproś o dołączenie**. Pokój otworzy się, gdy host cię zatwierdzi.

Jeśli zaproszenie nie działa, sprawdź [adres pokoju i certyfikat](../TROUBLESHOOTING.md#multiplayer-connection-or-turn-problems). Natywna aplikacja na system Android nie może dołączać jako gość.

<a id="play-game-mode-as-a-party"></a>

## Gra w trybie Game Mode jako drużyna

1. Jako host sprawdź drużynę w sekcji **Gracze** i wybierz **Rozpocznij grę**. Towarzysze AI są opcjonalni.
2. Jako gość otwórz **Stan gry**, żeby sprawdzić swoją postać, torbę, zadania drużyny i odkryte miejsca. Wybierz przedmiot, zdolność, cel podróży lub sugerowaną akcję, żeby dodać je do szkicu. **Rzuć kośćmi** rozpoczyna edytowalny rzut w pustym szkicu.
3. Przed wysłaniem otwórz **Postać**, żeby edytować **Arkusz postaci** lub zarządzać sekcją **Twoja torba**. Zobacz [Zarządzanie postacią](#manage-your-character).
4. Wybierz **Wyślij akcję** lub **Pas**. Host może też grać z widoku **Ekran Game**. Użyj **Edytuj akcję**, żeby zmienić ruch, gdy drużyna jeszcze podejmuje decyzję.

Mistrz gry rozstrzyga rundę, gdy wszyscy są gotowi. Nowi gracze i zmiany person obowiązują od następnej rundy. Jeśli ktoś się rozłączy, host może poczekać, wybrać **Odnotuj pas** dla tego gracza lub **Usuń gracza**.

Host steruje automatycznymi odpowiedziami oraz opcjami **Wstrzymaj sesję** i **Wznów sesję**. Domyślny limit to 100 tur generowania na sesję hostowania. Tura grupowa lub konfiguracja gry może wywołać model kilka razy.

Jeśli runda zatrzyma się w trakcie, gra czeka na hosta. **Ponów rundę** ponownie wykorzystuje wysłane akcje, gdy mistrz gry jeszcze nie odpowiedział. W przeciwnym razie **Wznów sesję** rozpoczyna następną rundę.

Wybierz **Wyjdź**, żeby rozłączyć się jako gość, lub **Zakończ hostowanie**, żeby zakończyć pokój dla wszystkich. Wyłączenie trybu wieloosobowego lub restart aplikacji kończy jej aktywne połączenie. Marinara nigdy nie łączy się ponownie automatycznie po restarcie.

<a id="manage-your-character"></a>

### Zarządzanie postacią

Jako gość możesz wprowadzać zmiany między turami, gdy drużyna decyduje, co robić. Po wysłaniu akcji lub spasowaniu poczekaj na następną rundę. Podczas walki używaj kontrolek walki.

- W sekcji **Arkusz postaci** zmień opis, klasę, zdolności, mocne lub słabe strony. Wybierz **Zapisz kartę**. Zmienia to postać w tej grze.
- W sekcji **Rozwój postaci** wybierz pole i wartość, a potem **Zastosuj zmianę**. Dostępne opcje zależą od zestawu zasad i poziomu postaci.
- W sekcji **Twoja torba** wybierz przedmiot. Możesz zmienić jego nazwę lub podzielić stos. Żeby przekazać zwykły przedmiot, ustaw **Ilość**, wybierz gracza i **Daj**. Żeby przekazać wyposażenie, najpierw je zdejmij i odwiąż. Wybierz gracza i **Zaoferuj**.
- Gdy ktoś oferuje ci wyposażenie, wybierz **Accept gear** (przyjęcie wyposażenia) lub **Odrzuć**. Przedmiot, który wygląda nieszkodliwie, nadal może zadać obrażenia, gdy go przyjmiesz. Oferta wygasa, gdy którekolwiek z was wyśle akcję lub spasuje.
- Zasady gry określają, które przedmioty możesz założyć, związać lub włączyć. Te zmiany nie kończą twojej tury.
- **Użyj i wyślij turę** natychmiast zużywa przedmiot lub ładunek i informuje mistrza gry, co się stało. Tego ruchu nie można potem edytować. Żeby najpierw opisać ruch, wybierz przedmiot w sekcji **Stan gry**.

### Wspólna podróż i walka

- W sekcji **Stan gry** otwórz **Mapa drużyny** i wybierz odkryte miejsce. Dodaje to propozycję podróży do szkicu. Mistrz gry decyduje, dokąd drużyna pójdzie po zakończeniu rundy.
- Podczas walki poczekaj na turę swojej postaci. Wybierz akcję i zgodnie ze wskazówkami wybierz cel lub pole. Jeśli stracisz połączenie, host może przejąć sterowanie. Po powrocie sprawdź, czyja jest tura, zanim wykonasz akcję.
- Otwórz **Minigry drużyny**, żeby zagrać w **Dopasuj runy** lub **Otwórz zamek**. Wszyscy otrzymują to samo wyzwanie na daną rundę. W przypadku **Quick-time event** uruchom zegar, gdy zechcesz zacząć. Wybierz **Wyślij wynik jako moją akcję**, żeby przesłać wynik mistrzowi gry. Zużywa to twoją turę.

<a id="share-a-scene"></a>

## Udostępnianie sceny

1. Otwórz **Wspólna scena** w pokoju. Żeby pozwolić graczom udostępniać podglądy, host wybiera **Zezwalaj gościom zastępować wspólną scenę**.
2. Wybierz obraz lub plik audio do 24 MB. Host może też wybrać film. Sprawdź podgląd przed udostępnieniem. Audio trwa do 5 sekund, a niema pętla filmu obejmuje pierwsze 3 sekundy.
3. Wybierz **Udostępnij wszystkim**. Każdy w pokoju, także gracze dołączający później, może otworzyć podgląd. Wybierz **Odtwórz**, żeby usłyszeć audio lub rozpocząć pętlę.
4. Żeby usunąć podgląd, nadawca lub host wybiera **Wyczyść dla wszystkich**.

Oryginalny plik pozostaje na twoim urządzeniu. Aplikacja hosta przechowuje jeden podgląd, dopóki ktoś go nie zastąpi, nie wyczyści lub nie zakończy hostowania. Marinara pomija podglądy w historii czatu i żądaniach AI.

<a id="what-works-in-a-shared-room"></a>

## Co działa we wspólnym pokoju

Wszystko działa w aplikacji hosta. Gość nigdy nie uruchamia poleceń ani kodu na potrzeby pokoju we własnej aplikacji, a jeśli pokój nie zezwala na komendę, nie zostaje ona uruchomiona, a pole wiadomości wyjaśnia dlaczego.

| Funkcja | We wspólnym pokoju |
| --- | --- |
| Wiadomości i `/send` | Każdy gracz może pisać. `/send` wysyła bez automatycznej odpowiedzi. W trybie Game Mode wiadomości trafiają do rundy. |
| `/roll`, `/r`, `/dice` | Każdy gracz może rzucać kośćmi. Wynik pokazuje się z jego nazwą. W trybie Game Mode rzut liczy się jako akcja gracza w rundzie. |
| Generowanie i `/trigger` | Każdy gracz może poprosić o odpowiedź w trybach Conversation i Roleplay. Tryb Game Mode nie ma osobnego wyzwalania: runda jest rozstrzygana, gdy wszyscy są gotowi. |
| Inne komendy slash | Niedostępne. |
| Czaty grupowe | Host wybiera postacie AI. `{{user}}` oznacza personę hosta, a nie ostatniego gościa, który zabrał głos. |
| Harmonogramy trybu Conversation | Uruchamia je tylko host. Wstrzymują się, gdy przez 45 sekund nie wykryto żadnego gracza, i nigdy nie działają w trybie Game Mode. |
| Wspomnienia, zmiany harmonogramu, reakcje | Pozostają w czacie tego pokoju. Nigdy nie zmieniają wspomnień postaci w innych czatach. |
| Notatki, szepty i maski w trybie Roleplay | Prywatne notatki pozostają prywatne. Szept widzi tylko gracz, do którego jest skierowany, ale host nadal go przechowuje. Goście widzą tylko określenie z maski, nigdy jej prawdę. Agenci nigdy nie czytają szeptów ani prawdy ukrytej za maską. |
| Sceny między czatami i przypomnienia w przeglądarce | Niedostępne. Zamiast tego opisz scenę w czacie lub użyj harmonogramów trybu Conversation. |
| Lorebooki | Tylko lorebooki dołączone do pokoju przez hosta. Globalne lorebooki i wspomnienia z innych czatów są pomijane. |
| Trackery, podsumowania i stan gry | Gracze widzą tylko publiczne części. Ukryte rozumowanie, prompty debugowania i prywatne notatki mistrza gry pozostają u hosta. |
| Akcje, arkusze i torby w grze | Każdy gość widzi własne statystyki i torbę, publiczne zadania i odkryte miejsca. Zobacz [Gra w trybie Game Mode jako drużyna](#play-game-mode-as-a-party). |
| Walka | Host prowadzi walkę. Każdy gość dowodzi własną postacią i może działać tylko w swojej turze. |
| Sugerowane odpowiedzi i kości | Wybranie sugerowanej odpowiedzi (tryby Conversation i Roleplay) lub użycie selektora kości (wszystkie tryby) wypełnia wersję roboczą wiadomości, którą możesz sprawdzić przed wysłaniem. |
| Własne narzędzia, rozszerzenia i urządzenia | Gość nie może uruchamiać kodu innego gracza, używać funkcji urządzenia, takich jak haptyka, ani instalować pakietów przez zaproszenie. |

Każda wiadomość tekstowa może mieć do 8 000 znaków. Nie ma stałego limitu liczby osób ani postaci AI, ale duży pokój zależy od komputera i sieci hosta oraz okna kontekstu modelu.

## Powiązane przewodniki

- [Przegląd ustawień](settings-overview.md#the-advanced-tab)
- [Konfiguracja serwera](../CONFIGURATION.md#optional-multiplayer)
- [Udostępnianie przez HTTPS](../REMOTE_ACCESS.md#serving-over-https)
- [Rozwiązywanie problemów: połączenie lub tury w trybie wieloosobowym](../TROUBLESHOOTING.md#multiplayer-connection-or-turn-problems)
