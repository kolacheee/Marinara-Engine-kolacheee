# Prompt Overrides dla obrazów i wideo

Prompt Overrides (nadpisania promptów) to edytory szablonów, według których Marinara pisze prompty (tekst, który Marinara wysyła do AI) dla modeli obrazów i wideo. Za ich pomocą zmienisz, jak portrety, selfie, sprite'y, grafiki scen, storyboardy albo klipy wideo są opisywane modelowi.

Nie zmieniają one promptu wysyłanego do modelu czatu. Do tego służy preset. Zobacz [Edytor presetów i menedżer promptów](presets.md) i [Parametry generowania](generation-parameters.md).

Sprite to element grafiki postaci, na przykład wyraz twarzy albo poza. Storyboard to zestaw ilustrowanych klatek z jednej tury w trybie Game Mode albo z ukończonego odcinka w trybie Roleplay.

Zanim zaczniesz: Prompt Overrides mają znaczenie tylko dla funkcji, które generują obrazy lub wideo, a te wymagają najpierw połączenia do generowania obrazów lub wideo. Bez niego szablon nigdy nie zostanie użyty. Zobacz [Dostawcy generowania obrazów i konfiguracja](../media/image-providers.md) i [Generowanie wideo sceny](../media/scene-video.md).

## Gdzie znaleźć edytory

Szablony obrazów i wideo są w dwóch miejscach:

| Gdzie | Obsługiwane szablony |
| --- | --- |
| **Biblioteka → Konfiguracje czatu → Ustawienia obrazów → Prompty** | Selfie z trybu Conversation, portrety postaci NPC w trybie Game Mode, grafiki scen, prompty do storyboardów, grafiki miejsc w Maps, szablon **Noodle Post Image** obrazy z przycisków **Generuj z AI** w edytorach i inne generatory obrazów. |
| **Ustawienia → Media → Nadpisania promptów** (**Nadpisania promptów generowania wideo**) | Wideo ze scen w trybie Game Mode i w galerii, wiadomości wideo w trybie Conversation, klipy postaci z rozmów w trybie Conversation, animowane portrety z wyrazem twarzy. Dopóki agent Illustrator nie jest zainstalowany, zakładka **Media** oferuje tylko jego pobranie. |

## Edytowanie szablonu

1. Otwórz edytor.
2. Wybierz szablon z listy rozwijanej **Registered prompt** (zarejestrowany prompt). Zawartość listy zależy od edytora.
3. Sprawdź kafelek stanu obok niej i przeczytaj krótki opis pod listą rozwijaną.
4. W sekcji **Available variables** (dostępne zmienne) kliknij kafelek zmiennej, żeby ją wstawić. Zmienne mają postać `${charName}`.
5. Zmień tekst w polu **Template** (szablon).
6. Sprawdź pole **Rendered preview** (podgląd wyniku). Uzupełnia ono szablon przykładowymi wartościami.
7. Popraw każde ostrzeżenie **Unknown variables** (nieznane zmienne). Nazwa spoza listy **Available variables** nie zostanie uzupełniona.
8. Kliknij przycisk **Save** (zapis).

Pojawi się komunikat "Prompt override saved", a kafelek stanu zmieni się na **Custom active**.

| Kafelek stanu | Znaczenie |
| --- | --- |
| **Default** | Nie zapisano żadnego własnego szablonu. |
| **Custom active** | Używany jest twój zapisany szablon. |
| **Custom paused** | Twój szablon jest zapisany, ale wyłączony. |

## Jak zachować szablon i z niego nie korzystać

Wyłącz przełącznik **Apply this override** (stosowanie tego nadpisania) pod podglądem. Jego tekst pomocy brzmi "Turn this off to keep the template saved without using it." Marinara nadal używa wbudowanego szablonu, a kafelek stanu pokazuje **Custom paused**.

## Powrót do wbudowanego szablonu

Kliknij przycisk **Reset to Default** (przywrócenie domyślnego). Jeśli zapisano nadpisanie, Marinara poprosi o potwierdzenie. Kafelek stanu wraca do **Default**.

## Szablony przycisków Generuj z AI w edytorach

Przyciski **Generuj z AI** w edytorach postaci, person, garderoby, sprite'ów i lorebooków używają własnych szablonów w **Szablony promptów obrazów**:

| Przycisk | Szablon |
| --- | --- |
| Awatar → **Generuj z AI** | **Character Avatar Portrait** |
| **Garderoba** → **Obrazy** przedmiotu → **Generuj z AI** | **Wardrobe Outfit Picture** |
| **Arkusz postaci** → **Generuj z AI** albo **Galeria** → **Generuj z AI** → **Karta postaci** | **Character Reference Sheet** |
| **Galeria** → **Generuj z AI** → **Tło** | **Character Gallery Background** |
| **Galeria** → **Generuj z AI** → **Arkusz naklejek** | **Character Sticker Sheet** |
| **Galeria** → **Generuj z AI** → **Arkusz emoji** | **Character Emoji Sheet** |
| Edytor lorebooka → okładka → **Generuj z AI** | **Lorebook Cover** |
| **Sprite'y** → **Cała postać** → **Generuj sprite'y** | **Full-Body Sprite Framing**, dodawany po szablonie sprite'a całej postaci |

**Character Avatar Portrait** i **Wardrobe Outfit Picture** to prompt obrazu, do którego dodawane są tagi profilu stylu. `${appearance}` to wygląd w oknie **Generuj z AI**. Dla przedmiotu garderoby jest to postać ubrana w ten przedmiot. Trafia tylko tam, gdzie szablon zawiera `${appearance}`. Wbudowany tekst zależy od **Gramatyka promptu** profilu stylu obrazów. Przy **Język naturalny** lub **Hybrydowa** oraz profilu stylu **Wyłączone** jest zdaniem. Przy **Tagi** lub **Tagi Danbooru** składa się z tagów. Gdy profil ma już własne tagi awatara, wbudowany tekst awatara zawiera tylko `${appearance}`. Zapisany szablon jest wysyłany w zapisanej postaci niezależnie od gramatyki. Tagi już dodawane przez profil stylu, takie jak `upper body`, nie są wysyłane dwukrotnie. Zobacz [Profile stylu obrazów](../media/style-profiles.md).

**Full-Body Sprite Framing** można zapisać jako pusty. Puste kadrowanie nic nie dodaje po prompcie sprite'a. Tagi negatywne całej postaci, takie jak `cropped legs`, pozostają.

## Powiązane przewodniki

- [Dostawcy generowania obrazów i konfiguracja](../media/image-providers.md)
- [Generowanie wideo sceny](../media/scene-video.md)
- [Profile stylu obrazów](../media/style-profiles.md)
- [Ustawienia Noodle i przeniesienie do czatów](../agents/noodle-settings.md)
- [Edytor presetów i menedżer promptów](presets.md)
- [Parametry generowania](generation-parameters.md)
