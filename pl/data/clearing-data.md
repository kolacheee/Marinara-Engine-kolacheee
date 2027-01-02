# Czyszczenie i resetowanie danych

Usuń na stałe wszystkie dane albo ich część za pomocą sekcji **Usuń dane** w **Ustawienia → Dane → Usuń dane**. Nie ma cofania.

Aby usunąć jeden czat albo jedną postać, użyj ich własnych przycisków usuwania. Zobacz [Zarządzanie listą czatów](../chats/managing-chats.md) i [Tworzenie i edycja postaci](../characters/creating-and-editing-characters.md).

**Zanim zaczniesz:** zachowaj kopię zapasową. **Usuń dane** nie korzysta z sekcji [Ostatnio usunięte](../chats/managing-chats.md#recently-deleted): dane usuwa na stałe. Ostatnio usunięte przechowuje tylko elementy usuwane pojedynczo, przez 30 dni. Krok z ostrzeżeniem zawiera pole **Najpierw zapisz kopię zapasową**, które kopiuje wszystko do folderu `backups` przed usunięciem. Możesz zapisać kopię na etapie potwierdzania albo pobrać ją wcześniej. Zobacz [Kopia zapasowa i przywracanie danych aplikacji Marinara](backup-and-restore.md). Jeśli korzystasz z aplikacji Marinara Engine z innego urządzenia, potrzebujesz też sekretu administratora. Zobacz [Dostęp zdalny](../REMOTE_ACCESS.md).

## Wyczyść wybrane kategorie

1. Otwórz **Ustawienia → Dane** i przejdź do sekcji **Usuń dane**.
2. Zaznacz każdą kategorię, którą chcesz usunąć. Przycisk **Zaznacz wszystko** zaznacza wszystkie pola. Gdy zaznaczone są już wszystkie, ten sam przycisk zmienia nazwę na **Wyczyść zaznaczenie** i odznacza je.
3. Kliknij **Wyczyść wybrane dane**. Przycisk jest nieaktywny, dopóki nie zaznaczysz kategorii.
4. Przeczytaj ostrzeżenie. Pokazuje, ile kategorii wybrano.
5. Opcjonalnie: zaznacz **Najpierw zapisz kopię zapasową**. Trwa to dłużej i wymaga wolnego miejsca mniej więcej równego rozmiarowi danych. Jeśli tworzenie kopii się nie uda, nic nie zostanie usunięte.
6. Kliknij **Potwierdź usunięcie** albo **Anuluj**, aby przerwać. Nic nie zostanie usunięte, dopóki nie potwierdzisz.

Czyszczenie trwa dalej po zamknięciu ustawień. Duże biblioteki mogą wymagać kilku minut. Gdy operacja się uda, pojawia się komunikat, że wybrane dane zostały wyczyszczone. Jeśli żądanie się nie powiedzie, pojawia się komunikat o błędzie ("Failed to clear selected data."). Część danych mogła już zostać wyczyszczona, więc sprawdź, co zostało. Sprawdź też, czy masz dostęp administratora.

## Wyczyść wszystko

1. W sekcji **Usuń dane** kliknij **Wyczyść wszystkie dane**. Nie musisz zaznaczać żadnego pola.
2. Ostrzeżenie pyta: "Delete all supported data except Professor Mari? This cannot be undone."
3. Opcjonalnie: zaznacz **Najpierw zapisz kopię zapasową**.
4. Kliknij **Potwierdź usunięcie** albo **Anuluj**, aby przerwać.

Efekt jest taki sam, jak po zaznaczeniu wszystkich ośmiu pól.

## Gdy czyszczenie zatrzyma się w trakcie

Wszystko, co już usunięto, pozostaje usunięte. **Usuń dane** informuje, że czyszczenie się nie zakończyło, i wymienia kategorie. Kliknij **Dokończ czyszczenie**, a potem **Confirm delete**, żeby usunąć resztę. Komunikat "Clearing stopped partway" oznacza to samo: uruchom czyszczenie ponownie, żeby je dokończyć.

## Osiem kategorii danych

Każda kategoria usuwa tylko to, co wymienia jej wiersz, z wyjątkiem folderu galerii opisanego pod tabelą.

| Kategoria | Co usuwa |
| --- | --- |
| **Czaty i wiadomości** | Wszystkie czaty wraz z zawartością oraz cały folder `gallery` i filmy scen gry. |
| **Characters** (postacie) | Wszystkie postacie i grupy wraz z awatarami, oprócz Professor Mari. |
| **Personas** (persony) | Wszystkie persony i grupy wraz z awatarami. |
| **Lorebooks** (lorebooki) | Wszystkie lorebooki, wpisy i foldery. |
| **Presets** (presety) | Wszystkie presety promptów i foldery presetów, oprócz presetu **Marinara's Universal Preset**, który jest przywracany do swojej wbudowanej wersji. |
| **Połączenia** | Wszystkie zapisane połączenia oraz powiązane z nimi wybory modeli i ustawienia głosu. |
| **Automatyzacja i dodatki** | Wszystkie ustawienia agentów, własne narzędzia, skrypty regex i ich foldery oraz zsynchronizowane motywy. Nie dotyczy to Personal Extensions ani External Extensions. |
| **Multimedia i zasoby** | Pliki teł, awatarów, sprite'ów, galerii, filmów scen, czcionek i źródeł wiedzy. |

Więcej szczegółów:

- **Czaty i wiadomości** usuwa też swipe'y (kilka odpowiedzi zachowanych w jednej wiadomości), wspomnienia, wyniki agentów, stan gry i obrazy czatów.
- **Characters** i **Personas** usuwają też modele awatarów 2D i 3D.
- **Presety** usuwa też ich grupy, sekcje i zmienne. **Marinara's Universal Preset** zostaje i staje się domyślny, jeśli wcześniej domyślny był inny preset. Twoje zmiany w nim są zastępowane wbudowaną wersją.
- **Połączenia** czyści też ustawienia zamiany tekstu na mowę i mowy na tekst oraz modele wybrane dla funkcji.
- **Automatyzacja i dodatki** usuwa też wyniki agentów, pamięć agentów, foldery agentów i widgety agentów na ekranie głównym.
- **Multimedia i zasoby** usuwa też listę zasobów i obrazy czatów.
- Pliki źródeł wiedzy to pliki, które wgrano dla agentów wiedzy. Zsynchronizowane motywy to twoje własne motywy zapisane w aplikacji Marinara Engine, w tym pobrane motywy startowe. Motywy startowe możesz pobrać ponownie z galerii motywów.

Niektóre kategorie usuwają pliki, których nie sugeruje ich nazwa. **Czaty i wiadomości** usuwa cały folder `gallery`, w tym obrazy z galerii postaci i person, nawet jeśli nie zaznaczono **Characters** ani **Personas**.

Czyszczenie nie rusza innych ustawień, folderu `backups/` ani pliku `.encryption-key`. Zostawia też Personal Extensions, zasoby trybu Game Mode, własne emoji i naklejki, twój dźwięk powiadomień oraz obrazy lorebooków, presetów, agentów i połączeń, a także pliki przechowywane przez zainstalowanych agentów, takie jak pamięć długoterminowa i klipy z rozmów. Zobacz [Gdzie Marinara przechowuje dane](where-data-is-stored.md).

## Professor Mari zostaje

Professor Mari to wbudowana asystentka na ekranie głównym. Sekcja **Usuń dane** nigdy jej nie usuwa, nawet po kliknięciu **Wyczyść wszystkie dane**.

## Powiązane przewodniki

- [Kopia zapasowa i przywracanie danych aplikacji Marinara](backup-and-restore.md)
- [Gdzie Marinara przechowuje dane](where-data-is-stored.md)
- [Dostęp zdalny](../REMOTE_ACCESS.md)
