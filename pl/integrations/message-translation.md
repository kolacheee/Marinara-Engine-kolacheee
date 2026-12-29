# Tłumaczenie wiadomości

Marinara Engine tłumaczy wiadomości czatu między językami. Z tego przewodnika dowiesz się, jak wybrać usługę tłumaczenia, ustawić języki, włączyć tłumaczenie automatyczne i przetłumaczyć pojedynczą wiadomość.

Tłumaczenie ustawia się osobno dla każdego czatu. Każdy czat ma własną usługę, własne języki i własne klucze. Żeby nowe czaty zaczynały z tymi samymi ustawieniami, zapisz je jako [domyślne ustawienia tłumaczenia](#translator-defaults-for-new-chats).

## Gdzie znaleźć ustawienia tłumaczenia

1. Otwórz czat w dowolnym trybie (Conversation, Roleplay lub Game).
2. Otwórz **Ustawienia czatu**.
3. Znajdź sekcję **Translation** (tłumaczenie).

Wszystkie opisane niżej ustawienia znajdują się w tej sekcji.

## Wybór usługi

Lista **Usługa** ma cztery opcje.

| Usługa | Czego wymaga | Uwagi |
| --- | --- | --- |
| **Google Translate** | Niczego | Opcja domyślna. Za darmo, bez klucza. Do 5000 znaków na żądanie. |
| **DeepL API** | Klucza API DeepL | Wyższa jakość. Działają klucze darmowe i płatne. |
| **DeepLX (self-hosted)** | Adresu serwera DeepLX | Dla serwera DeepLX uruchomionego samodzielnie. |
| **AI (przez połączenie)** | Połączenia AI | Tłumaczy jeden z twoich modeli AI. |

Usługa Google Translate działa bez żadnej konfiguracji. Inną opcję wybierz tylko wtedy, gdy potrzebujesz tego, co oferuje.

### Ustawianie języków

Języki ustawiają dwa pola. Oba mają domyślnie wartość `en` (angielski).

- **Język modelu** to język, który model AI rozumie i w którym odpowiada. Kiedy piszesz we własnym języku, twoja wiadomość jest tłumaczona na ten język, zanim przeczyta ją AI. Korzystają z niego **Tłumacz moje wiadomości** i **Przetłumacz szkic**.
- **Mój język** to język, w którym czytasz. Na ten język są tłumaczone odpowiedzi AI. Korzystają z niego **Automatyczne tłumaczenie odpowiedzi** i przycisk **Przetłumacz** przy pojedynczej wiadomości.

Na przykład jeśli piszesz po hiszpańsku, a AI najlepiej radzi sobie po angielsku, ustaw **Język modelu** na `en`, a **Mój język** na `es`.

Dla Google Translate, DeepL API i DeepLX wpisz krótki kod, na przykład `en`, `ja`, `es`, `de`, `fr`, `zh` albo `ko`. Dla AI (via connection) wpisz nazwę języka, na przykład `English`, `Japanese` albo `Spanish`.

Jeśli się nie udało: błędny kod albo nazwa kończy się błędem albo niezmienionym tekstem. Sprawdź format właściwy dla wybranej usługi.

### DeepL API

Wybierz **DeepL API** i wklej klucz ze swojego połączenia DeepL w pole **Klucz API DeepL**. Klucz zakończony na `:fx` pochodzi z planu darmowego i Marinara wysyła go do darmowej usługi DeepL. Każdy inny klucz traktowany jest jak płatny.

```text
xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx:fx
```

### DeepLX

DeepLX to darmowy serwer tłumaczeń, który uruchamiasz samodzielnie. Wybierz **DeepLX (self-hosted)** i wpisz adres swojego serwera w polu **DeepLX URL** (adres DeepLX), na przykład `http://localhost:1188`.

Serwer DeepLX na twoim komputerze albo w sieci lokalnej ma adres lokalny. Ze względów bezpieczeństwa Marinara domyślnie blokuje adresy lokalne. Aby je dopuścić, dodaj tę linię do pliku `.env` i zapisz plik. Ponowne uruchamianie nie jest potrzebne. Zmiana zaczyna działać zwykle w ciągu kilku sekund, najwyżej po około 30 sekundach. Gdzie jest ten plik, pokazuje [Konfiguracja serwera](../CONFIGURATION.md).

```text
DEEPLX_LOCAL_URLS_ENABLED=true
```

Serwer DeepLX pod publicznym adresem internetowym nie potrzebuje tego ustawienia.

### AI (via connection)

Wybierz **AI (przez połączenie)**, żeby tłumaczył jeden z twoich modeli AI. Pojawiają się trzy pola.

- **Połączenie**: połączenie AI, które tłumaczy. To pole jest wymagane. Jeśli zostanie puste, tłumaczenie kończy się błędem "Connection ID is required for AI translation". Zobacz [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md).
- **Prompt wiadomości wychodzących** i **Prompt odpowiedzi przychodzących**: instrukcje, które AI dostaje, gdy tłumaczy twoje wiadomości i własne odpowiedzi. Oba zaczynają od wbudowanego promptu domyślnego, który da się zmienić na potrzeby tego czatu. `{{targetLanguage}}` zamienia się w wartość pola **Język modelu** albo **Mój język**. Po zmianie promptu przycisk **Przywróć** cofa go do wartości domyślnej. Domyślny prompt brzmi:

```text
You are a translator. Translate the given text accurately into {{targetLanguage}}, preserving formatting, markdown, and any special characters like *asterisks* for actions. Output ONLY the translated text, nothing else -- no explanations, no extra commentary.
```

## Włączanie tłumaczenia automatycznego

Pod ustawieniami usługi są cztery przełączniki. Wszystkie są domyślnie wyłączone.

- **Automatyczne tłumaczenie odpowiedzi**: tłumaczy każdą odpowiedź AI zaraz po jej wygenerowaniu. W trybie Game Mode Marinara najpierw usuwa z narracji znaczniki przeznaczone wyłącznie dla mistrza gry.
- **Tłumacz moje wiadomości**: tłumaczy twoją wiadomość na język z pola **Język modelu** tuż przed wysłaniem jej do AI i zastępuje wpisany tekst. Kiedy tłumaczenie się nie uda, Marinara wysyła oryginalny tekst i pokazuje błąd.
- **Pokazuj przycisk tłumaczenia szkicu**: dodaje przycisk **Przetłumacz szkic** obok przycisku **Wyślij**, żeby można było przejrzeć i poprawić tłumaczenie przed wysłaniem. To ręczna alternatywa dla **Tłumacz moje wiadomości**.
- **Pokazuj tylko tłumaczenie**: pokazuje tłumaczenie przetłumaczonej wiadomości w miejscu oryginału, zamiast obu tekstów razem.

W trybie Conversation zawsze możesz przetłumaczyć niewysłany szkic: kliknij przycisk buźki przy polu wiadomości, a następnie **Tools → Translate draft** (narzędzia, przetłumacz szkic), na komputerze lub telefonie. Nie musisz włączać żadnego z tych przełączników. Ta pozycja menu używa ustawień tłumaczenia wiadomości wychodzących tego czatu i zastępuje szkic tłumaczeniem, które możesz sprawdzić. Niczego nie wysyła. Nieudane tłumaczenie pozostawia szkic bez zmian.

<a id="translator-defaults-for-new-chats"></a>

## Domyślne ustawienia tłumaczenia dla nowych czatów

Przycisk **Zapisz domyślne ustawienia tłumacza** pod przełącznikami zapisuje ustawienia tłumaczenia tego czatu dla nowych czatów w każdym trybie. Ustawienia z kreatora i z konfiguracji czatu mają pierwszeństwo. Istniejące czaty zachowują własne ustawienia. Przycisk **Zapomnij zapisane ustawienia domyślne** je czyści. [Noodle](../agents/noodle-settings.md#translation) korzysta z tych samych ustawień domyślnych.

Klucz API DeepL i adres DeepLX zostają w tej instalacji aplikacji Marinara Engine. Eksporty czatów, wyeksportowane konfiguracje czatu i pliki z **Eksportuj profil** je pomijają, a import żadnego z nich nigdy ich nie ustawia. Po przeniesieniu czatu do innej instalacji wpisz je ponownie.

## Tłumaczenie pojedynczej wiadomości

Każda wiadomość, twoja i ta od AI, ma akcję **Tłumacz** (ikona języków). Działa bez żadnego z powyższych przełączników.

1. Na komputerze najedź kursorem na wiadomość i kliknij **⋯** (**Więcej działań**). Na telefonie lub tablecie przytrzymaj wiadomość.
2. Wybierz **Tłumacz**. Jeśli umieścisz **Tłumacz** na wiadomości w **Ustawienia → Czatowanie → Przyciski wiadomości**, kliknij ten przycisk bezpośrednio.
3. Tłumaczenie pojawia się pod wiadomością albo, przy włączonym **Pokazuj tylko tłumaczenie**, w jej miejscu.
4. Wybierz tę akcję ponownie, żeby ukryć tłumaczenie. Jej etykieta brzmi wtedy **Ukryj tłumaczenie**.

Tłumaczenie zapisuje się razem z wiadomością i przetrwa odświeżenie strony oraz przejście do innego czatu. Korzysta z tej samej usługi i języka z pola **Mój język** co sekcja opisana wyżej.

## Ograniczenia usług

- **Google Translate** odrzuca tekst dłuższy niż 5000 znaków z błędem "Text too long for Google Translate (max 5000 characters). Use DeepL or AI provider for longer texts."
- **DeepL API**, **DeepLX (self-hosted)** i **AI (przez połączenie)** przyjmują dłuższy tekst, do serwerowego limitu 50000 znaków na żądanie.
- **Google Translate**, **DeepL API** i **DeepLX (self-hosted)** przerywają pracę z błędem po 15 sekundach.
- **AI (przez połączenie)** korzysta z limitu czasu twojego modelu AI, a nie z limitu 15 sekund.
- **DeepLX (self-hosted)** pod adresem lokalnym jest zablokowany, dopóki nie ustawiono `DEEPLX_LOCAL_URLS_ENABLED=true`.

## Powiązane przewodniki

- [Działania na wiadomości: edycja, usuwanie, swipe'y, ponowne generowanie](../chats/messages.md)
- [Panel **Chat Settings** – przegląd](../chats/chat-settings.md)
- [Łączenie z dostawcą AI](../connections/connecting-to-a-provider.md)
- [Konfiguracja serwera](../CONFIGURATION.md)
