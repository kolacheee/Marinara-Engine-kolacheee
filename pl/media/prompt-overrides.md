# Prompt overrides dla obrazów i wideo

Gdy Marinara tworzy obraz lub klip wideo, pisze prompt dla modelu obrazów lub wideo na podstawie szablonu. Prompt overrides pozwalają edytować te szablony, żeby zmienić sposób opisywania modelowi portretów, selfie, sprite'ów, grafik scen, storyboardów lub klipów wideo.

Te szablony wpływają tylko na obrazy i wideo, z wyjątkiem dwóch szablonów **Noodle timeline**, które zmieniają sposób pisania wpisów w Noodle. Żeby zmienić treść wysyłaną do modelu czatu, edytuj preset: zobacz [Edytor presetów i menedżer promptów](../prompts/presets.md).

Sprite to element grafiki postaci, na przykład wyraz twarzy albo poza. Storyboard to zestaw ilustrowanych klatek z jednej tury w trybie Game mode albo z ukończonego odcinka w trybie Roleplay.

Zanim zaczniesz: Prompt overrides mają znaczenie tylko dla funkcji, które generują obrazy lub wideo, a te wymagają najpierw połączenia do generowania obrazów lub wideo. Bez niego szablon nigdy nie zostanie użyty. Zobacz [Dostawcy generowania obrazów i konfiguracja](image-providers.md) i [Generowanie wideo sceny](scene-video.md).

## Gdzie znaleźć edytory

Szablony obrazów i wideo są w dwóch miejscach:

| Miejsce | Obsługiwane szablony |
| --- | --- |
| **Biblioteka → Konfiguracje czatu → Ustawienia obrazów → Prompty** | Selfie z trybu Conversation, portrety postaci NPC w trybie Game Mode, grafiki scen, prompty do storyboardów, grafiki miejsc agenta Maps, szablon **Noodle post image**, obrazy z przycisków **Wygeneruj z AI** w edytorach i inne generatory obrazów. |
| **Ustawienia → Multimedia → Nadpisania promptów** | Wideo scen w trybie Game Mode i w galerii, wiadomości wideo w trybie Conversation, klipy postaci z rozmów głosowych w trybie Conversation, animowane portrety z wyrazem twarzy. Dopóki agent Illustrator nie jest zainstalowany, zakładka **Multimedia** pozwala tylko go pobrać. |

## Edytowanie szablonu

1. Otwórz edytor.
2. Wybierz szablon z listy **Zarejestrowany prompt**. Zawartość listy zależy od edytora.
3. Sprawdź kafelek stanu obok niej i przeczytaj krótki opis pod listą rozwijaną.
4. W sekcji **Available variables** (dostępne zmienne) kliknij kafelek zmiennej, żeby ją wstawić. Zmienne mają postać `${charName}`.
5. Zmień tekst w polu **Template** (szablon).
6. Sprawdź **Wyrenderowany podgląd**. Wypełnia szablon przykładowymi wartościami.
7. Popraw każde ostrzeżenie **Unknown variables** (nieznane zmienne). Nazwa spoza listy **Available variables** nie zostanie uzupełniona.
8. Kliknij przycisk **Save** (zapis).

Pojawi się komunikat "Prompt override saved", a kafelek stanu zmieni się na **Custom active**.

| Kafelek stanu | Znaczenie |
| --- | --- |
| **Default** | Nie zapisano żadnego własnego szablonu. |
| **Custom active** | Używany jest twój zapisany szablon. |
| **Custom paused** | Twój szablon jest zapisany, ale wyłączony. |

## Jak zachować szablon i z niego nie korzystać

Wyłącz **Zastosuj to nadpisanie** pod podglądem. Podpowiedź mówi: "Wyłącz, aby zachować zapisany szablon bez jego używania." Marinara nadal używa wbudowanego szablonu, a plakietka pokazuje **Własny wstrzymany**.

## Powrót do wbudowanego szablonu

Kliknij przycisk **Reset to default** (przywrócenie domyślnego). Jeśli zapisano nadpisanie, Marinara poprosi o potwierdzenie. Kafelek stanu wraca do **Default**.

## Szablony dla przycisków Generate with AI w edytorach

Każdy z przycisków **Generate with AI** w edytorach postaci, persony, garderoby, sprite'ów i lorebooków korzysta z jednego szablonu z edytora **Image prompt templates**:

| Przycisk | Szablon |
| --- | --- |
| **Basics** → **Generate** | **Character avatar portrait** |
| **Wardrobe** (garderoba) → **Images** (obrazy) elementu → **Generate with AI** | **Wardrobe outfit picture** |
| **Character sheet** (arkusz postaci) → **Generate with AI** albo **Gallery** (galeria) → **Generate with AI** → **Character sheet** | **Character reference sheet** |
| **Gallery** → **Generate with AI** → **Background** (tło) | **Character gallery Background** |
| **Gallery** → **Generate with AI** → **Sticker sheet** (arkusz naklejek) | **Character sticker sheet** |
| **Gallery** → **Generate with AI** → **Emoji sheet** (arkusz emoji) | **Character emoji sheet** |
| Edytor lorebooka → okładka → **Generate with AI** | **Lorebook cover** |
| **Sprites** (sprite'y) → **Full-body** (całe sylwetki) → **Generate sprites** | **Full-body sprite framing**, dodawany po szablonie sprite'a całej sylwetki |

Szablony **Character avatar portrait** i **Wardrobe outfit picture** to prompt obrazu, do którego dodawane są tagi twojego profilu stylu. `${appearance}` to wygląd z okna **Generate with AI**. W przypadku elementu garderoby jest to postać ubrana w ten element. Marinara wysyła wygląd tylko wtedy, gdy twój szablon zawiera `${appearance}`. Wbudowany tekst zależy od ustawienia **Prompt grammar** twojego profilu stylu obrazów. Dla **Natural language** lub **Hybrid** oraz dla profilu stylu **Off** (wyłączone) jest to zdanie. Dla **Tags** lub **Danbooru tags** są to tagi. Gdy profil ma już własne tagi awatara, wbudowany szablon awatara dla gramatyki tagów zawiera wyłącznie `${appearance}`. Zapisany szablon jest wysyłany tak, jak go zapisano, niezależnie od gramatyki. Tagi, które profil stylu i tak dodaje, na przykład `upper body`, nie są wysyłane dwa razy. Zobacz [Profile stylu obrazów](style-profiles.md).

Szablon **Full-body sprite framing** można zapisać jako pusty. Jeśli kadrowanie jest puste, Marinara nie dodaje tekstu kadrowania po prompcie sprite'a. Negatywne tagi dla całej sylwetki, takie jak `cropped legs`, zostają.

## Powiązane przewodniki

- [Dostawcy generowania obrazów i konfiguracja](image-providers.md)
- [Generowanie wideo sceny](scene-video.md)
- [Profile stylu obrazów](style-profiles.md)
- [Ustawienia Noodle i przeniesienie do czatów](../agents/noodle-settings.md)
- [Edytor presetów i menedżer promptów](../prompts/presets.md)
- [Parametry generowania](../prompts/generation-parameters.md)
