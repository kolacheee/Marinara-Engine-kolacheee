# AIO: przeglądarka całego promptu

AIO zestawia preset, lorebooki, postacie i personę oraz pokazuje zbudowany prompt w kolejności wysyłania. Kliknij część, by edytować ją na miejscu. Zmiany zapisują się w rzeczywistym presecie, lorebooku, karcie lub personie i od razu pojawiają się w innych edytorach.

Zaczęło jako rozszerzenie AIO Prompt Viewer and Editor autorstwa kolache, a teraz jest częścią nowego układu. Wcześniej nazywało się Prompt viewer.

## Otwieranie

- **Komputer:** przycisk AIO (🥞) na górnym pasku, tuż za wyszukiwaniem.
- **Telefon lub tablet:** dotknij licznika kart na górnym pasku, aby otworzyć Wszystkie karty, a potem przycisku AIO (🥞) obok **+**.
- **Wszędzie:** otwórz wyszukiwanie i wpisz `aio` (`prompt viewer` i `inspect` też je znajdują).

Otwiera się we własnej karcie. Jeśli otworzysz je przy otwartym czacie, zaczyna od jego danych: presetu, odczytywanych lorebooków (dodanych w ustawieniach czatu, przypisanych do postaci i persony oraz globalnych), postaci i persony, z zaznaczonymi stałymi wpisami lorebooków. Pasek tytułu podaje nazwę czatu. Twój wybór pozostaje, dopóki nie otworzysz AIO z innego czatu. Aby obejrzeć inny czat bez otwierania go, wybierz go w **Sources › Czat**: jego źródła zostaną uzupełnione, a **Zbadaj** pokaże, co wysyła. **No chat** daje swobodny podgląd (kilka postaci tworzy w nim grupę), a **Otwórz czat** ponownie śledzi czat otwarty w aplikacji. Zmiana karty zachowuje wybór i niezapisane zmiany; zamknięcie pyta o potwierdzenie, jeśli coś jest niezapisane.

## Trzy kolumny

| Kolumna | Zastosowanie |
| --- | --- |
| **Sources** | Wybierz czat do śledzenia, a potem preset, lorebooki, postać (kilka dla grupy) i personę. Zaznacz wpisy lub foldery, aby włączyć je do promptu. **+** tworzy nowy element, ołówek otwiera jego ustawienia. |
| **Prompt** | Wybrane elementy w kolejności składania: sekcje presetu, wpisy na swoich pozycjach i głębokościach, postać i persona w znacznikach. **Validate** szuka niezamkniętych tagów XML i uszkodzonych `{{macros}}`. Przeciągaj sekcje, by zmienić kolejność presetu. |
| **Editor** | Pola klikniętego elementu. **Zapisz** zapisuje, **Przywróć** odrzuca zmiany. |

Na telefonie i pionowym tablecie kolumny przełącza **Sources / Prompt / Editor**; kliknięcie bloku otwiera Editor.

## Inspekcja, podsumowania i ustawienia

Przyciski u góry otwierają te widoki na stronie; **Wstecz** wraca do kolumn.

- **Zbadaj** pokazuje prompt wysyłany do modelu. Przy otwartym czacie **Include history** pobiera dokładny prompt z rozwiniętymi makrami i przyciętą historią; **Omit history** pokazuje strukturę z miejscem na czat. Skopiuj jako tekst lub listę wiadomości JSON. Każda wiadomość ma etykietę roli, a wiersz nad nimi pokazuje szacowaną liczbę tokenów według ról. To ten sam szacunek, którego używają kolumna Prompt i **Podejrzyj prompt**; liczba "wysłanych tokenów" odpowiedzi pochodzi od dostawcy, więc może się różnić. Przy **Include history** wiersz **Settings sent** wymienia ustawienia generowania, które zawierałoby żądanie (temperaturę, top P, maksymalną liczbę tokenów wyjściowych, rozumowanie i tak dalej); ustawienie z wyłączonym przełącznikiem wysyłania w **Parametry zaawansowane** jest pomijane, tak jak w rzeczywistym żądaniu. Aby zobaczyć podział na części (postać, wpisy lorebooków, historia), otwórz menu ⋯ odpowiedzi > **Podejrzyj prompt**.
- **Summaries** eksportuje wszystkie podsumowania czatów z biblioteki do Markdown lub JSON, także wyłączone wpisy. Żaden czat nie musi być otwarty.
- **Ustawienia** ustawia historię w Inspect, liczbę tur czatu bez połączenia, odznaki kolumny Prompt i kolory Inspect.

## Czego nie pokazuje

- Kolumna Prompt pomija agentów; Inspect ich uwzględnia, bo pyta Engine.
- Historia, podsumowania, przykłady dialogów i dane agentów są w Prompt symbolami zastępczymi: zawartość istnieje dopiero podczas działania czatu.
- Zachowanie grupy w turze (kto odpowiada, „Respond only as…”) jest opisane, ale nie składane, dopóki czat nie jest otwarty.
