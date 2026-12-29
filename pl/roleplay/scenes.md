# Sceny: odgałęzienie roleplayu

Scena to krótki roleplay, który odgałęzia się od innego czatu, zwykle czatu Conversation. Przydaje się na retrospekcję, randkę albo walkę, bez utraty głównego wątku.

Każda scena to osobny czat Roleplay z własnym tłem, postaciami i wiadomością otwierającą. Dopóki scena jest otwarta, w pierwotnym czacie Conversation widnieje karta z napisem **A scene is in progress** (trwa scena) i przyciskiem **Go to Scene** (przejście do sceny).

W czasie trwania sceny jej postacie nie odpowiadają w czacie Conversation, a komunikat informuje, że są w aktywnej scenie. Żeby mimo to mogły ci tam odpowiadać, włącz na karcie przełącznik **Allow replies here** (zezwolenie na odpowiedzi tutaj). Domyślnie jest wyłączony. Po jego włączeniu postacie ze sceny odpowiadają, gdy do nich piszesz, ale nadal nie piszą z własnej inicjatywy.

## Rozpocznij scenę

Zanim zaczniesz: otwórz czat Conversation, w którym jest już trochę wiadomości. Zobacz [Tryb Conversation: pierwsze kroki](../conversation/getting-started.md).

1. W polu wiadomości wpisz `/scene` i krótki opis. `/rp` działa tak samo. Na przykład: `/scene we sneak into the old library at midnight`
2. Naciśnij <kbd>Enter</kbd>. Otwiera się okno **Scene prompt setup** (konfiguracja promptu sceny).
3. Jeśli widzisz **Scene persona** (persona sceny), wybierz, w kogo się wcielasz. **Use the Conversation persona** (użycie persony z czatu Conversation) zachowuje personę z czatu Conversation.
4. Jeśli widzisz **Scene characters** (postacie sceny), zostaw włączone **Let the scene planner choose characters** (wybór postaci przez planistę sceny), żeby Marinara wybrała je sama. Możesz też to wyłączyć i wybrać co najmniej jedną postać.
5. Wybierz **Prompt preset** (preset promptu). Zostaw **None** (brak), żeby użyć presetu z twojej domyślnej [konfiguracji czatu](../chats/settings-profiles.md#choosing-the-default-chat-setup) Roleplay. Marinara zapamiętuje ten wybór dla kolejnej sceny.
6. W sekcji **POV** wybierz sposób narracji: **First Person**, **Second Person** albo **Third Person**.
7. W sekcji **Tense** wybierz **Past**, **Present** albo **Future**.
8. Opcjonalnie: wpisz uwagi w polu **Extra instructions** (dodatkowe wskazówki), żeby pokierować sceną.
9. Kliknij **Plan scene** (zaplanowanie sceny).

Scena otwiera się jako nowy czat Roleplay na liście czatów, z wiadomością otwierającą, która przedstawia sytuację. Kliknij **Cancel** (anuluj) w oknie konfiguracji, żeby przerwać bez tworzenia sceny.

Sama komenda `/scene` też działa, gdy czat Conversation ma już dość historii. Jeśli w czacie Conversation nie ma jeszcze żadnych wiadomości, Marinara prosi o dopisanie opisu albo o wcześniejszą rozmowę.

Postać też może zaproponować scenę. Obok jej odpowiedzi pojawia się zaproszenie **Set up scene** (przygotuj scenę). Kliknij je, żeby otworzyć **Scene prompt setup**, a potem kontynuuj od kroku 3. **Cancel** zamyka konfigurację, a zaproszenie pozostaje dostępne, nawet po odświeżeniu strony.

Jak zaczyna się scena:

- Przejmuje ustawienia z twojej domyślnej konfiguracji czatu Roleplay, tak jak każdy nowy czat Roleplay. [Konfiguracja czatu](../chats/settings-profiles.md) to zapisany zestaw ustawień czatu.
- Marinara najpierw dodaje maksymalnie dwie wiadomości narratora: krótką notatkę o tym, jak rozegrać scenę, a potem jej opis. Jeśli plan sceny nie ma notatki albo opisu, odpowiadająca im wiadomość jest pomijana.
- Przy jednej postaci wiadomość otwierająca jest napisana jej głosem, a wypowiadane słowa są ujęte w podwójne cudzysłowy, chyba że twoje instrukcje pisania określają inny styl.
- W scenie grupowej początek jest zgodny z trybem grupy w konfiguracji czatu. Domyślny jest tryb **Merged (Narrator)** (odpowiedź scalona z narracją): jedna odpowiedź mówi głosem każdej postaci. W trybie **Individual** (osobno) wiadomość otwierającą pisze postać rozpoczynająca scenę. Zobacz [Czaty grupowe](../chats/group-chats.md#choose-who-speaks).

## Użyj paska sceny

Przyciski na pasku nad polem wiadomości pozwalają sterować sceną. To, które przyciski są widoczne, zależy od tego, czy scena rozpoczęła się z czatu Conversation.

| Przycisk | Do czego służy |
| --- | --- |
| **Back to conversation** (powrót do czatu Conversation) | Przenosi z powrotem do czatu Conversation, z którego wyszła scena. Scena zostaje otwarta. Widoczny tylko wtedy, gdy scena rozpoczęła się z czatu Conversation. |
| **End Scene** (zakończenie sceny) | Zapisuje podsumowanie i kończy scenę. Kliknij **Yes** (tak) przy pytaniu **End and save summary?**. |
| **Discard** (odrzucenie) | Usuwa scenę i niczego nie zapisuje. Kliknij **Yes** przy pytaniu **Discard scene?**. |
| **Convert** (przekształcenie) | Zamienia scenę w osobny, samodzielny czat Roleplay. Opis niżej. |

Żeby zakończyć scenę, kliknij **Zakończ scenę**, a potem **Tak** przy pytaniu **Zakończyć i zapisać podsumowanie?**. Przycisk pokazuje **Zapisywanie...**, gdy Marinara zapisuje krótkie podsumowanie w czacie Conversation jako wspomnienie, po czym przenosi cię tam z powrotem. **Nie** pozostawia scenę otwartą. **Odrzuć** niczego nie zachowuje. Zakończenie i odrzucenie usuwają scenę z czatu Conversation.

## Zmień sposób pisania podsumowania sceny

Podsumowanie stosuje **Scene Summary Prompt**: instrukcje wysyłane do modelu po wiadomościach sceny. Domyślnie prosi o barwne, ale zwięzłe podsumowanie do 200 słów. Te ustawienia dotyczą każdej sceny i są oddzielne od promptów **Podsumowanie czatu** w trybie Roleplay. Zobacz [Pamięć](../agents/memory.md#summaries-in-roleplay).

1. Otwórz **Ustawienia czatu** w scenie i przejdź do sekcji **Scene Summary Prompt**. Otwiera ją też koło zębate obok **Tak** i **Nie** przy pytaniu **Zakończyć i zapisać podsumowanie?**.
2. Kliknij **Zapisz jako szablon**, wpisz nazwę i kliknij **Zapisz jako szablon** w otwartym oknie. Wbudowanej wartości domyślnej nie można zmienić, więc edytujesz własną kopię.
3. Edytuj tekst pod **Scene Summary Prompt**. Zmiany zapisują się po kliknięciu poza polem.
4. Wpisz liczbę w **Maximum words**. `{{maxWords}}` w instrukcjach zostanie zastąpione tą liczbą.

Żeby zmienić prompt, wybierz zapisany szablon albo **Built-in default** z listy obok **Scene Summary Prompt**. **Usuń szablon** usuwa wybrany szablon. **Przywróć domyślne** wraca do wbudowanego promptu i 200 słów, zachowując twoje szablony.

## Sklonuj scenę od wybranej wiadomości

Aby skopiować scenę do wybranej wiadomości i ciągnąć ją osobno, a pierwotną scenę zostawić otwartą:

1. Najedź kursorem na wiadomość, od której chcesz utworzyć gałąź.
2. Kliknij jej akcję **Clone from here** (klonowanie od tego miejsca).

Marinara tworzy nowy, samodzielny czat Roleplay z wiadomościami do tej wiadomości włącznie, pokazuje potwierdzenie i otwiera nowy czat.

## Przekształć scenę w czat Roleplay

Użyj **Convert**, kiedy scena rozrosła się w historię, którą chcesz zachować jako zwykły czat Roleplay.

1. Kliknij **Convert** na pasku sceny.
2. Przeczytaj pytanie **Convert this scene into a standalone roleplay?** Przekształcenie tworzy ze sceny nowy czat Roleplay i odłącza pierwotną scenę od jej czatu Conversation. Do czatu nie trafia z powrotem ani podsumowanie sceny, ani wspomnienie postaci.
3. Kliknij **Convert** albo **Cancel**, żeby niczego nie zmieniać.

Klonowanie zostawia pierwotną scenę otwartą. Przekształcenie – nie.

## Kategoria treści sceny

Gdy Marinara planuje scenę, przypisuje jej kategorię **SFW** albo **NSFW** na podstawie jej tematu, a zasady dotyczące treści sceny wynikają z tej kategorii. Scena rozpoczęta z czatu w trybie Game Mode kieruje się zamiast tego ustawieniami gry: kategorią treści, wytycznymi kategorii treści, poziomem przemocy, stylem historii i granicami treści. Zobacz [Styl historii, przemoc i granice treści](../game/story-settings.md#story-style-violence-and-content-boundaries).

## Sceny i połączone czaty

Scena jest samodzielna. Nie pobiera kontekstu z połączonego czatu Conversation, nawet jeśli czat nadrzędny to robi, i ignoruje krótkie wskazówki, które połączony czat Conversation może wysyłać do powiązanego czatu Roleplay. Jeśli zależy ci na stałym, dwustronnym połączeniu między czatem Conversation a roleplayem, użyj połączonego czatu. Zobacz [Łączenie czatu Conversation z czatem Roleplay lub Game](../chats/connected-chats.md).

## Powiązane przewodniki

- [Tryb Roleplay: pierwsze kroki](getting-started.md)
- [Gałęzie czatu](../chats/branches.md)
- [Łączenie czatu Conversation z czatem Roleplay lub Game](../chats/connected-chats.md)
