# Podpinanie lorebooków do postaci i person

Podepnij lorebook do postaci albo persony, a będzie się sam włączał w odpowiednich czatach. Lorebook można też osadzić w karcie postaci oraz sterować lorebookami w jednym czacie. Lorebooki to dla ciebie nowość? Zacznij od przewodnika [Lorebooki – przegląd](overview.md).

## Podpięcie czy osadzenie

| Cecha | Podpięcie (Assign) | Osadzenie (Embed) |
| --- | --- | --- |
| Co się dzieje | Postać lub persona wskazuje na lorebook w twojej bibliotece. | Lorebook zostaje zapisany w karcie postaci. |
| Kiedy się włącza | W czatach z tą postacią lub personą. | Tak samo, a do tego jest częścią karty. |
| Eksportuje się z kartą | Nie | Tak |
| Dostępne dla | Postaci i person | Tylko postaci |

Najczęściej wystarczy podpięcie. Osadzaj tylko wtedy, gdy zamierzasz udostępnić kartę razem z jej lorebookiem.

<a id="the-lorebook-tab-in-the-editor"></a>

## Sekcja **Lorebook** w edytorze

Edytor postaci i edytor persony mają sekcję **Lorebook**.

1. Otwórz postać albo personę do edycji.
2. Otwórz sekcję **Lorebook**. Sekcja **Lorebooks** (lorebooki) ma dwa przyciski: **New** (nowy) i **Assign lorebook** (podpięcie lorebooka).

**New** tworzy lorebook od razu podpięty do tej postaci lub persony, z kategorią ustawioną na **Character**. **Przypisz lorebook** podpina lorebook, który już masz.

## Podpięcie istniejącego lorebooka

Zanim zaczniesz: lista wyboru pokazuje tylko lorebooki, których pole **Kategoria** ma wartość **Postać**, także przy edycji persony. Jeśli jakiegoś lorebooka brakuje, otwórz go, ustaw **Kategoria** na **Postać** w **Ustawienia lorebooka** (zakładka **Przegląd** w klasycznym układzie), zapisz i spróbuj ponownie.

1. W sekcji **Lorebook** kliknij **Assign lorebook**.
2. Wpisz fragment nazwy w polu wyszukiwania.
3. Kliknij lorebook. Pojawia się znacznik wyboru.
4. Zostaw **Scope** (zasięg) na opcji **All chats with** z nazwą albo zmień to ustawienie (zobacz niżej).
5. Kliknij **Przypisz lorebook**.

Lorebook pojawia się teraz na liście podpiętych. Przyciskiem **Scope** w jego wierszu zmienisz zasięg, a ikoną kosza usuniesz podpięcie. Kliknij nazwę, żeby otworzyć lorebook.

Lorebooka globalnego nie da się dodatkowo podpiąć. Zobacz [Lorebooki – przegląd](overview.md).

### Scope

**Scope** decyduje, które czaty mogą korzystać z podpiętego lorebooka. Lorebook może się włączyć tylko w czatach, które zawierają tę postać albo używają tej persony.

| Scope | Efekt |
| --- | --- |
| **All chats with** (a po nim nazwa) | Ustawienie domyślne. Lorebook włącza się w każdym takim czacie. |
| **Disabled for all chats** | Podpięcie zostaje, ale lorebook nigdy się nie włącza. Tak wstrzymuje się lorebook. |
| **Specific chats** | Tylko czaty zaznaczone na liście. Przed zapisem trzeba zaznaczyć co najmniej jeden. |

Żeby zmienić zasięg później, kliknij **Zakres** w wierszu, popraw ustawienie i kliknij **Przypisz lorebook** jeszcze raz.

## Osadzanie lorebooka w karcie postaci

Zanim zaczniesz: najpierw podepnij lorebook do postaci (zobacz wyżej).

1. Otwórz postać i jej sekcję **Lorebook**.
2. W wierszu lorebooka kliknij **Embed into card** (osadzenie w karcie).

W wierszu pojawia się plakietka **Embedded**, a wpisy eksportują się od teraz razem z kartą.

Karta mieści jeden osadzony lorebook. Jeśli już go ma, przycisk **Embed into card** jest nieaktywny, a jego podpowiedź mówi, żeby najpierw usunąć obecny osadzony lorebook.

Zmiany zapisane w podpiętym lorebooku same trafiają do kopii w karcie. Przycisk **Zaktualizuj kartę z biblioteki** w jego wierszu ponownie kopiuje bieżące wpisy do karty, na przykład po zmianie wprowadzonej poza edytorem.

### Zarządzanie osadzonym lorebookiem

Kiedy karta ma osadzony lorebook, pod listą podpiętych pojawiają się te kontrolki, razem z listą jego wpisów tylko do odczytu.

- **Importuj osadzony lorebook** zamienia wpisy z karty w zwykły lorebook w bibliotece, podpięty z powrotem do postaci. Gdy podpięta kopia już istnieje, przycisk nosi nazwę **Nadpisz kopię w bibliotece wersją z karty**: zastępuje wpisy lorebooka w bibliotece wpisami z karty.
- **Edytuj lorebook** otwiera ten podpięty lorebook. Zmiany trafiają z powrotem do kopii w karcie.
- Wiersz pod przyciskami wyjaśnia, w którą stronę każdy z nich kopiuje.
- **Remove from card** usuwa osadzoną kopię. Osobno podpięty lorebook zostaje nietknięty.

Wiele kart zaimportowanych z innych narzędzi przychodzi z osadzonym lorebookiem. Kliknij **Importuj osadzony lorebook**, żeby dostać wersję do edycji.

## Sekcja Księgi wiedzy w Ustawieniach czatu

Każdy czat ma własne kontrolki lorebooków.

1. Otwórz czat.
2. Otwórz **Ustawienia czatu**.
3. Znajdź sekcję **Lorebooks**. Plakietka pokazuje, ile lorebooków jest aktywnych.

Każdy aktywny lorebook ma plakietkę, która mówi, dlaczego jest włączony.

| Plakietka | Znaczenie |
| --- | --- |
| **Chat** | Został dodany do tego czatu. |
| **Global** | To lorebook globalny. |
| **Character** | Jest podpięty do postaci obecnej w tym czacie. |
| **Persona** | Jest podpięty do persony tego czatu. |

Zestaw aktywnych lorebooków da się zmienić tylko dla tego czatu.

- **Dodaj lorebook** dodaje lorebook do tego czatu. Taki lorebook ma plakietkę **Czat**.
- Ikona kosza (**Remove from chat**) usuwa dodany lorebook.
- Ikona przekreślonego oka (**Disable in this chat**) ukrywa tutaj automatycznie włączany lorebook bez usuwania podpięcia. Lorebook ma wtedy przekreśloną nazwę i plakietkę **Disabled**.
- Ikona oka (**Enable in this chat**) włącza go z powrotem.

Żeby włączyć lub wyłączyć pojedyncze wpisy w jednym czacie, kliknij ikonę ołówka (**Edytuj wpisy lorebooka**) obok lorebooka. Przełącznik każdego wpisu zmienia tam tylko ten czat. Pozostałe zmiany w tym miejscu dotyczą samego lorebooka.

### Budżet tokenów lorebooków

**Budżet tokenów lorebooków** ogranicza, ile tokenów tekstu z lorebooków może dodać ten czat. Domyślna wartość to 8192, a 0 oznacza brak limitu. Działa dodatkowo obok własnego **Token budget** każdego lorebooka. Zobacz [Limity tokenów i rekurencja w lorebookach](token-budgets.md).

## Powiązane przewodniki

- [Lorebooki – przegląd](overview.md)
- [Limity tokenów i rekurencja w lorebookach](token-budgets.md)
- [Importowanie i eksportowanie lorebooków](import-export.md)
- [Tworzenie i edycja postaci](../characters/creating-and-editing-characters.md)
- [Panel **Chat Settings** – przegląd](../chats/chat-settings.md)
