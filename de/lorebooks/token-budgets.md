# Token-Budgets und Rekursion bei Lorebooks

Budgets begrenzen, wie viel Lorebook-Text bei der KI ankommt, damit Lorebooks nicht den Platz belegen, den der Chat braucht. In dieser Anleitung geht es um das **Token-Budget** und das **Eintragslimit** jedes Lorebooks, um das **Lorebook-Token-Budget** des Chats, darum, wie Marinara Einträge aussortiert, und um das rekursive Durchsuchen mit **Rekursiv**.

Tokens sind kleine Textstücke, die Modelle zählen. Das Kontextfenster eines Modells gibt an, wie viel Text es auf einmal lesen kann, gemessen in Tokens. Lorebook-Text teilt sich dieses Fenster mit dem restlichen Prompt.

## Zwei Token-Budgets

Marinara wendet jedes Mal, wenn es einen Prompt baut, zwei Budgets an. Würde ein Eintrag eines der beiden über seine Grenze bringen, wird er übersprungen.

- Jedes Lorebook hat ein eigenes **Token Budget**: die Höchstzahl an Tokens, die dieses Lorebook zu einer Antwort beisteuern kann.
- Jeder Chat hat ein einziges **Lorebook-Token-Budget**: die Höchstzahl an Tokens, die alle aktiven Lorebooks zusammen beisteuern können.

## Token Budget und Entry Limit eines Lorebooks festlegen

1. Öffne ein Lorebook über **Bibliothek → Lorebooks**.
2. Klick auf **Lorebook-Einstellungen** (im klassischen Layout der Tab **Übersicht**).
3. Leg unter **Durchsuchen** **Token-Budget** und **Eintragslimit** fest und klick dann auf **Speichern**.

| Einstellung | Standard | Was sie tut |
| --- | --- | --- |
| **Token Budget** | 2048 | Die Höchstzahl an Tokens, die dieses Lorebook zu einer Antwort beisteuert. 0 bedeutet unbegrenzt. |
| **Eintragslimit** | 100 | Die Höchstzahl an Einträgen, die dieses Lorebook zu einer Antwort beisteuert. Möglich sind Werte von 1 bis 1000. |

Das **Eintragslimit** zählt Einträge, nicht Tokens. Ein Lorebook fügt keine weiteren Einträge mehr hinzu, sobald es eine der beiden Grenzen erreicht.

Ein Beispiel: Bei einem **Token Budget** von 2048 kann ein einzelner Eintrag mit 3000 Tokens nie hinzukommen. Senke ein Budget, wenn ein Lorebook zu viel Platz belegt. Erhöhe es, wenn wichtige Einträge immer wieder übersprungen werden.

## Das Lorebook-Token-Budget des Chats festlegen

1. Öffne einen Chat.
2. Öffne **Chat-Einstellungen**.
3. Suche den Abschnitt **Lorebooks** und trag einen Wert unter **Lorebook-Token-Budget** ein.

Der Standard ist 8192, 0 bedeutet unbegrenzt. Das ist die Summe für alle Lorebooks, die in diesem Chat aktiv sind – zusätzlich zum eigenen **Token Budget** jedes Lorebooks.

## So werden Einträge aussortiert

Passen mehr Einträge, als ein Budget zulässt, fügt Marinara die Einträge in dieser Reihenfolge hinzu.

1. **Constant**-Einträge.
2. Einträge, die zu den letzten Nachrichten gepasst haben.
3. Der Rest, in seiner Reihenfolge beim Einfügen (das Feld **Order** des Eintrags).

Marinara nimmt jeden Eintrag mit, der noch hineinpasst. Passt einer nicht, überspringt Marinara ihn und prüft die übrigen weiter. So kann ein kleinerer Eintrag noch hineinkommen, nachdem ein größerer übersprungen wurde.

<a id="seeing-skipped-entries-in-active-context"></a>

## Übersprungene Einträge im aktiven Kontext sehen

1. Öffne **Chat-Einstellungen**.
2. Klapp **Aktiver Kontext** auf. Dort steht die letzte Lorebook-Suche.

Wurden passende Einträge übersprungen, steht oben ein Hinweis: „N matching lore entries were skipped by token budget.“ Er nennt jedes Budget, durch das Einträge übersprungen wurden, und wo du es änderst. Klapp ihn auf, um jeden übersprungenen Eintrag zu sehen, mit seinem Lorebook, seinen passenden Schlüsselwörtern, seiner geschätzten Größe und dem bereits verbrauchten Anteil des Budgets. Als Grund steht einer der folgenden da.

| Grund | Bedeutung |
| --- | --- |
| **lorebook budget** | Der Eintrag passte nicht ins **Token Budget** dieses Lorebooks. |
| **chat budget** | Der Eintrag passte nicht ins **Lorebook-Token-Budget** des Chats. |
| **lorebook and chat budgets** | Beide Grenzen waren bereits ausgeschöpft. |
| **current-location context cap** | Der Eintrag ist mit dem aktuellen Kartenort verknüpft, für den eine eigene, feste Grenze von 2.048 Tokens gilt. |

Ein Eintrag mit leerem Text oder mit Text, den Makros zu nichts machen, steht nicht in der Liste. Seine Makros laufen trotzdem, ein `{{setvar}}` darin setzt die Variable also weiterhin. Stehen beide Budgets auf 0, kann nur die Grenze für den Ort übersprungene Einträge aufführen.

Werden große Lorebooks immer wieder übersprungen, empfiehlt **Aktiver Kontext** die Agenten **Knowledge Retrieval** oder **Knowledge Router**. Siehe [Wissensquellen](../agents/knowledge-sources.md). Für große Lorebooks eignen sie sich oft besser als eine höhere Grenze.

<a id="recursive-scanning"></a>

## Rekursives Durchsuchen

Normalerweise durchsucht Marinara nur deine letzten Nachrichten nach Schlüsselwörtern. Ist **Recursive** an, durchsucht es auch den Text neu aktivierter Einträge. So kann ein Eintrag verwandte Einträge nachziehen.

1. Öffne das Lorebook und klick auf **Lorebook-Einstellungen** (auf dem Handy die Schaltfläche mit den Schiebereglern oben). Im klassischen Layout öffnest du den Tab **Übersicht**.
2. Schalte unter **Durchsuchen** die Option **Rekursiv** ein. Standardmäßig ist sie aus.
3. Passe **Maximale Tiefe** an, wenn du ändern willst, wie weit die Verkettung reicht. Die Einstellung erscheint, sobald **Rekursiv** an ist.
4. Klick auf **Speichern**.

**Maximale Tiefe** ist die Anzahl zusätzlicher Suchdurchläufe. Der Standard ist 3, möglich sind Werte von 1 bis 10. Höhere Werte finden mehr verwandte Einträge und brauchen mehr Rechenzeit.

Jeder Eintrag hat außerdem in seinem Panel unter **Verhalten** drei Schalter, die bestimmen, wie er daran teilnimmt:

| Schalter | Standard | Wenn er an ist |
| --- | --- | --- |
| **Rekursion verhindern** | Bei neuen Einträgen an | Der Inhalt dieses Eintrags kann keine anderen Einträge auslösen. Schalte ihn bei Einträgen aus, die weitere nachziehen sollen. |
| **Von Rekursion ausschließen** | Aus | Der Inhalt anderer Einträge kann diesen Eintrag nicht aktivieren; das kann nur der Chat. |
| **Bis zur Rekursion verzögern** | Aus | Dieser Eintrag wird nur durch den Inhalt anderer Einträge aktiviert, nie allein durch den Chat. |

Auch mit eingeschaltetem **Rekursiv** wird also nichts verkettet, bis du **Rekursion verhindern** bei mindestens einem Eintrag ausschaltest. Aus SillyTavern importierte Einträge behalten ihre dortigen Rekursionseinstellungen. Im klassischen Layout hat jeder Eintrag stattdessen einen einzelnen Schalter **Rekursion**, der standardmäßig aus ist – also das Gegenteil von **Rekursion verhindern**. Siehe [Lorebook-Einträge: Schlüsselwörter, Position und Timing](entries.md#groups-filters-and-other-options).

Rekursion umgeht die Budgets nicht. Einträge aus einem rekursiven Durchlauf zählen auf das **Token-Budget**, das **Eintragslimit** und das **Lorebook-Token-Budget** des Chats.

## Verwandte Anleitungen

- [Lorebook-Einträge: Schlüsselwörter, Position und Timing](entries.md)
- [Lorebooks – Überblick](overview.md)
- [Wissensquellen: die Agenten Knowledge Retrieval und Knowledge Router](../agents/knowledge-sources.md)
