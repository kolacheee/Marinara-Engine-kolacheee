# Walka według zestawu zasad

Ta strona pomoże ci zdecydować, jak twój zestaw zasad uczestniczy w walce: blok `battle` udostępnia arkusz postaci systemowi walki aplikacji Marinara Engine, a blok `combat` rozstrzyga całą walkę według własnych reguł zestawu zasad, z jego bestiariuszem, planszą, reakcjami i testami przeciwstawnymi. Jest przeznaczona dla osób piszących zestawy zasad. Zanim zaczniesz, przeczytaj przewodnik [Pisanie zestawów zasad Game Mode](writing-rulesets.md).

Sekcje na tej stronie:

- [Bitwy: udostępnienie karty systemowi walki Marinara](#battles-lending-the-sheet-to-marinaras-combat)
  - [Co trafia do walki i co wraca na kartę](#what-is-carried-in-and-what-is-carried-out)
  - [Jak wpis staje się umiejętnością](#how-an-entry-becomes-a-skill)
- [Walka: starcie rozstrzygane przez twoje własne zasady](#combat-a-fight-your-own-rules-resolve)
  - [Wszystkie klucze](#every-key)
  - [Rzuty obronne przeciw stanom, obrażeniom lub magii](#saves-against-conditions-damage-or-magic)
  - [Umieranie jako jeden licznik](#dying-as-one-counter)
  - [Cztery stopnie powodzenia](#four-degrees-of-success)
  - [Walka rzucana pulami: dice-pool](#a-fight-thrown-in-pools-dice-pool)
  - [Walka rzucana kośćmi symbolicznymi: symbol-pool](#a-fight-thrown-in-symbol-dice-symbol-pool)
  - [Minimalne kości obrażeń](#minimum-damage-dice)
  - [Trafienie, które oszałamia](#a-hit-that-dazes)
  - [Cel wybiera rodzaj rany](#the-target-chooses-the-wound-kind)
  - [Inicjatywa przesuwana atakami](#initiative-that-attacks-move)
  - [Co walka odczytuje z mechanics](#what-a-fight-reads-from-mechanics)
  - [Stworzenia: bestiariusz odczytywany przez walkę](#creatures-a-bestiary-a-fight-reads)
  - [Pozycje: walka na planszy](#positions-a-fight-on-a-board)
  - [Co walka robi z twoim blokiem na serwerze](#what-a-fight-does-with-your-block-on-the-server)
  - [Na ekranie](#on-screen)
  - [Testy przeciwstawne: chwytanie, pchanie, uwalnianie się](#contests-grabbing-shoving-breaking-free)
  - [Kolejne ataki i akcje o większym koszcie](#later-attacks-and-actions-that-cost-more)
  - [Stany z wartością](#conditions-with-a-value)
  - [Okna: wstrzymywanie walki](#windows-holding-the-fight-open)
  - [Jeszcze niedostępne](#not-yet)

## Bitwy: udostępnienie karty systemowi walki Marinara

Domyślnie bitwa nic nie wie o karcie. Tworzy walczących tak jak dotychczas, a postać może wyjść z walki z niezmienionymi punktami wytrzymałości na karcie.

Opcjonalny blok `battle` zmienia to tylko w jednym kierunku: udostępnia walce liczby z karty i zapisuje jej wynik z powrotem. **Nie sprawia, że walka stosuje twoje zasady.** Matematyka kości nadal należy do aplikacji Marinara Engine, podobnie jak ustalanie, kto kogo trafia i za ile. Dlatego zdrowie jest przenoszone jako ułamek maksimum, a nie twoja własna liczba: postać z połową zdrowia na karcie zaczyna walkę z połową paska zdrowia utworzonego dla niej przez aplikację Marinara Engine. Twoja 9-punktowa pula zdrowia nigdy nie trafia bezpośrednio do walki, w której jeden cios zadaje 12.

```json
"battle": {
  "health": { "pool": "grit" },
  "energy": { "pool": "luck" },
  "skills": [{ "list": "knacks" }]
}
```

- `health`: wymagane. Bieżąca pula stanowiąca punkty wytrzymałości postaci w walce. Musi należeć do pul w `sheet.live.pools`, a nie być listą, której wiersze są pulami.
- `energy`: opcjonalne. Bieżąca pula zużywana przez walkę, stająca się paskiem MP. Musi być inna niż `health`, ponieważ walka nie może zużywać punktów wytrzymałości jako paliwa.
- `slots`: opcjonalne. Bieżące pule zużywane przez walkę po jednym punkcie, każda z `level` od 1 do 9: `[{ "pool": "slots_1", "level": 1 }]`. Każdy poziom i każda pula mogą wystąpić tylko raz.
- `skills`: opcjonalne, do ośmiu. Listy karty, których wiersze stają się umiejętnościami bojowymi postaci. Liczą się tylko wiersze z twoich katalogów i tylko wtedy, gdy ich wpis źródłowy ma blok `mechanics`: wiersz wpisany ręcznie nie opisuje działania liczbowego. `onlyWhen` wskazuje kolumnę logiczną, która musi być włączona w wierszu, np. przygotowane zaklęcie. `alwaysWhen` wskazuje kolumnę i wartość przepuszczającą wiersz mimo tego warunku, np. zaklęcia rzucane bez przygotowania. Jest wyjątkiem od `onlyWhen`, więc bez niego jest odrzucane.

### Co trafia do walki i co wraca na kartę

**Do walki**, dla każdego członka drużyny, którego kartę ma gra: udział puli zdrowia w jej maksimum ustala początkowy stan własnego paska zdrowia Marinara, pula energii staje się MP, każda pula komórek staje się komórkami danego poziomu, a oznaczone wiersze stają się umiejętnościami. Maksymalne punkty wytrzymałości, atak, obrona, szybkość i poziom pozostają własnymi liczbami Marinara. Postać z zerem w puli zdrowia zaczyna walkę powalona, ponieważ tak mówi karta, a postać z wartością dodatnią nigdy nie zaczyna poniżej jednego punktu wytrzymałości, więc zaokrąglenie małego ułamka nie może nikogo znokautować.

**Na kartę**, po zakończeniu walki: końcowy udział zdrowia walczącego jest przeliczany na skalę jego puli zdrowia, a różnica wobec początku walki jest stosowana jako obrażenia lub leczenie. Energia i komórki są licznikami, nie ułamkami, więc zapisuje się je bez przeliczania. Wszystko podlega tym samym zasadom co przyciski karty; zmiana odrzucona przez kartę jest pomijana i zgłaszana, zamiast wymuszana. Walka, która nie zmieniła punktów wytrzymałości walczącego, nie zapisuje żadnej zmiany zdrowia, więc same dwa przeliczenia nie mogą zmienić karty.

**W żadną stronę**: rzuty ataku, rzuty obronne, koncentracja i dodatkowe efekty wyższego kosztu. Są w bloku `mechanics`, by kiedyś odczytał je właściwy system walki; ten pomost ich nie stosuje i zestaw zasad nie powinien twierdzić inaczej.

Porzucona bitwa niczego nie zapisuje. Jeżeli usuniesz wiadomość rozpoczynającą walkę lub walka nie dojdzie do końca, karta pozostaje dokładnie taka jak wcześniej: walka nie miała miejsca.

### Jak wpis staje się umiejętnością

Blok `mechanics` wpisu katalogu jest odczytywany następująco:

- `kind` staje się typem umiejętności. Wpisy `utility` i wszystko oznaczone jako `reaction` są pomijane, ponieważ system walki Marinara nie ma dla nich miejsca.
- `amount` ustala siłę efektu jako mnożnik własnego ataku walczącego, a nie liczbę obrażeń. Większe kości nigdy nie dają słabszego efektu, a mnożnik pozostaje w zakresie już używanym przez generowane umiejętności.
- `range` i `area.size` są dzielone przez `units.distance.perCell` katalogu, by uzyskać pola siatki, i nigdy nie są zaokrąglane do zera. Wybuch staje się swoim promieniem, stożek połową tej wartości, a linia jednym polem. Wszystko z obszarem obejmuje każdego znajdującego się w nim wroga; `friendlyFire` jest respektowane.
- `damageType` staje się żywiołem umiejętności. `targets` nie jest przenoszone: system walki Marinara ustala dozwolone cele leczenia, wzmocnienia lub ataku na podstawie typu umiejętności.
- `cost` puli energii staje się kosztem MP, a kilka kosztów energii jest sumowanych. `cost` dokładnie jednej komórki zużywa jedną komórkę tego poziomu. System walki Marinara pobiera jedną ilość energii albo jedną komórkę, nigdy oba naraz, więc wpis kosztujący dwie komórki, komórki dwóch poziomów lub komórkę i energię nie trafia do walki. Tak samo koszt z dowolnej innej puli, np. punktów wytrzymałości lub zasobu klasowego, ponieważ inaczej Engine udostępniałby go za darmo.
- `buff` lub `debuff` staje się własnym wzmocnieniem lub osłabieniem Marinara. Inne obietnice tekstu wpisu, np. usunięcie stanu z karty, nie są wykonywane w walce. Nie dodawaj `mechanics` do wpisu, którego efekt ma sens wyłącznie poza bitwą.

`coverage.combat` jest osobne i nadal oznacza to samo: ustawiaj je tylko wtedy, gdy bitwy stosują zasady twojego systemu.

## Walka: starcie rozstrzygane przez twoje własne zasady

Powyższy blok `battle` udostępnia walce liczby z karty, pozostawiając matematykę Marinara. Opcjonalny blok `combat` służy do czegoś innego: określa, jak twoje zasady ROZSTRZYGAJĄ walkę. Parametryzuje należący do Engine rodzaj walki, tak jak `resolution` parametryzuje rodzaj testu; wszystkie nazwy w nim należą do ciebie. Istnieją trzy rodzaje: `attack-vs-defense`, w którym kości są sumowane i porównywane z liczbą, `dice-pool`, w którym walka rzuca własnymi pulami twojego zestawu `dice-pool` i liczy sukcesy (zobacz niżej Walka rzucana pulami), oraz `symbol-pool`, w którym walka rzuca kośćmi narracyjnymi twojego zestawu `symbol-pool` i wydaje to, co pozostaje po anulowaniu symboli (zobacz niżej Walka rzucana kośćmi symbolicznymi).

**Gra, której zestaw zasad deklaruje `combat`, prowadzi walki według twojego bloku.** Liczby drużyny są odczytywane z jej własnych kart, przeciwnicy pochodzą z twojego bestiariusza lub skali zagrożenia, każdą turę rozstrzygają twoje kości, a wszystkie wydatki i straty postaci są natychmiast zapisywane na jej karcie, więc zamknięcie zakładki w trakcie walki niczego nie gubi. Ekran bitwy używa twoich słów: twoje ataki i zdolności w menu, twoje budżety, twoje stany i dziennik z rzeczywistymi obliczeniami. To, czego jeszcze nie robi, opisano w sekcji "Jeszcze niedostępne".

```json
"combat": {
  "kind": "attack-vs-defense",
  "health": { "pool": "grit" },
  "defense": { "derived": "guard" },
  "initiative": { "dice": { "count": 2, "sides": 6 }, "modifier": { "abilityMod": "wits" } },
  "attackRoll": { "dice": { "count": 2, "sides": 6 } },
  "economy": { "budgets": [{ "id": "act", "label": "Action", "per": "turn", "count": 1 }] },
  "attacks": [
    {
      "list": "gear",
      "budget": "act",
      "name": "name",
      "toHit": { "ability": { "column": "swing" } },
      "damage": { "dice": { "column": "damage" }, "ability": { "column": "swing" }, "type": { "column": "harm" } }
    }
  ],
  "abilities": [{ "list": "knacks", "budget": "act" }],
  "standard": ["dodge", "help"],
  "conditions": [
    { "condition": "shaken", "effects": ["own-attacks-disadvantage", "ends-on-damage"] },
    { "condition": "pinned", "effects": ["cannot-act", "speed-zero"] }
  ]
}
```

To cały blok Ember Roads, według którego walczy gra używająca Ember Roads. Szkic 5e używa tych samych kluczy dla systemu d20:

```json
"combat": {
  "kind": "attack-vs-defense",
  "health": { "pool": "hp" },
  "defense": { "field": "ac" },
  "initiative": { "dice": { "count": 1, "sides": 20 }, "modifier": { "derived": "initiative" } },
  "attackRoll": {
    "dice": { "count": 1, "sides": 20 },
    "advantage": true,
    "naturals": { "max": "critical", "min": "miss" },
    "critical": "double-dice"
  },
  "economy": {
    "budgets": [
      { "id": "action", "label": "Action", "per": "turn", "count": 1 },
      { "id": "bonus", "label": "Bonus action", "per": "turn", "count": 1 },
      { "id": "reaction", "label": "Reaction", "per": "turn", "count": 1 }
    ],
    "movement": { "field": "speed" }
  },
  "abilities": [
    {
      "list": "spells",
      "onlyWhen": "prepared",
      "alwaysWhen": { "column": "level", "equals": 0 },
      "budget": "action",
      "toHit": { "derived": "spell_attack" },
      "saveDifficulty": { "derived": "spell_save_dc" }
    }
  ],
  "concentration": { "text": "concentration", "save": "con_save", "floor": 10, "fromDamage": 0.5 }
}
```

### Wszystkie klucze

- `kind`: `"attack-vs-defense"` (jedna strona rzuca kośćmi przeciw obronie drugiej; trafienie zadaje obrażenia), `"dice-pool"` (zobacz Walka rzucana pulami) lub `"symbol-pool"` (zobacz Walka rzucana kośćmi symbolicznymi). Każdy z poniższych kluczy znaczy to samo we wszystkich rodzajach i jest odczytywany tak, jak dany rodzaj odczytuje liczby.
- `health`: wymagane. To, co zabiera walka. Albo `{ "pool": "grit" }`, bieżąca pula pomniejszana liczbowo, której bufor tymczasowy, jeśli istnieje, pochłania obrażenia jako pierwszy; albo `{ "track": "harm" }`, tor ran, który jest ZAZNACZANY. Tor ran wymaga obok `damageKinds`. Można też podać `{ "track": "wounds" }`, wskazując zwykły tor (bez `levels` ani `boxes`), który WYPEŁNIA SIĘ od `min` do `max` (Capability API 1.383): obrażenia dodają punkty, leczenie je odejmuje, a tor przy `max` oznacza wyeliminowanie z walki, tak jak pula przy zerze. Tak działa Wounds z Genesys, z Wound Threshold jako `max`; system, w którym pada się dopiero PO przekroczeniu progu, ustawia `max` o jeden wyżej od niego. Zwykły tor zdrowia zaczyna od `default` (nie `startFrom`), nie może zaczynać przy `max` i nie przyjmuje `damageKinds`. `max` obliczane przez arkusz jest indywidualne dla każdej postaci, tak jak maksimum puli. Żaden tor nie przyznaje punktów tymczasowych.
- `defense`: wymagane, odwołanie do wartości. Pole wypełniane przez gracza albo obliczana przez ciebie wartość pochodna.
- `initiative`: wymagane. Kości rzucane raz na początku i opcjonalne odwołanie do modyfikatora. Remis wygrywa wyższy modyfikator, następnie kolejność tworzenia uczestników walki. `"each": "round"` ponownie rzuca inicjatywą wszystkich na początku każdej nowej rundy, z modyfikatorem w jego ówczesnej wartości (więc modyfikator odczytujący tor ran spowalnia po zranieniu), a runda zaczyna się od tego, kto jest pierwszy w nowej kolejności. Capability API 1.47. Walka `dice-pool` może zamiast tego rzucać inicjatywą jako pulą: `pool` (odwołanie do wartości) to liczba kości, a ich sukcesy plus `plus` dają wartość, bez `dice` ani `modifier` obok. `resource`, które wymaga `pool`, zachowuje tę wartość i pozwala atakom ją przesuwać (zobacz niżej "Inicjatywa przesuwana atakami"). Capability API 1.48.
- `attackRoll`: wymagane przy `attack-vs-defense` i odrzucane przy `dice-pool`, który rzuca własnymi pulami rozstrzygania. Kości, informacja, czy system rzuca dwa razy i zachowuje jeden wynik (`advantage`), działanie skrajnych ścian pojedynczej kości (`naturals.max`: `critical`, `hit` lub `none`; `naturals.min`: `miss` lub `none`) oraz wpływ trafienia krytycznego na obrażenia (`critical`: `double-dice` ponownie rzuca kośćmi obrażeń, `max-dice` dodaje raz ich najwyższe wyniki, `double-total` zadaje dwa razy tyle, ile wypadło dla ciosu, `none` oznacza zwykłe trafienie; zobacz [Cztery stopnie powodzenia](#four-degrees-of-success)). Szczególne wyniki naturalne wymagają jednej kości, dokładnie jak przy testach. Rzuty obronne w walce używają tych samych kości. `criticalFrom` poszerza zakres trafienia krytycznego: to wartość odczytywana z karty atakującego, będąca najniższym naturalnym wynikiem liczonym jako trafienie krytyczne, np. `{ "field": "critical_from" }` dla Championa z 5e, którego karta podaje 19. Jest ograniczana do najwyższej ścianki kości, wartość poniżej 2 oznacza brak zakresu (tylko najwyższa ścianka, jak u postaci, której pole pozostawiono na 0) i wymaga pojedynczej kości z `naturals.max` ustawionym na `critical`. Capability API 1.81. `outcomes: "resolution"` sprawia, że ataki i rzuty obronne odczytują twoje przedziały wyników (zobacz [Cztery stopnie powodzenia](#four-degrees-of-success)).
  `multipleAttack` (Capability API 1.856) odejmuje karę od każdego ataku po pierwszym w turze: `steps` wymienia do sześciu kar od -100 do 0, a ostatnia się powtarza. `[-5, -10]` oznacza brak kary w pierwszym ataku, -5 w drugim i -10 w trzecim oraz każdym kolejnym. `lighter` zawiera stopnie dla ataków oznaczonych `lighter`, a jego opcjonalne `column` wskazuje kolumnę tak/nie oznaczającą wiersze list `attacks`. Walka z pulą kości lub symboli odrzuca ten klucz, bo dodaje on liczbę do sumowanego rzutu. Zobacz [Kolejne ataki i akcje o większym koszcie](#later-attacks-and-actions-that-cost-more).
- `economy`: wymagane. `budgets` określa dostępne elementy tury: identyfikator, etykietę, `per` (`turn` uzupełnia na początku własnej tury posiadacza, `round` na początku nowej rundy) i `count`. PIERWSZY zadeklarowany budżet jest główny i zużywa go akcja standardowa. `movement` to opcjonalne odwołanie do wartości: odległość ruchu w jednej turze, we własnej jednostce odległości. Odczytuje ją walka na planszy (zob. Pozycje).
  `movementCosts` (Capability API 1.864) sprawia, że chodzenie zużywa budżet; zobacz **Chodzenie za akcję** w sekcji [Pozycje](#positions-a-fight-on-a-board).
- `attacks`: opcjonalne. Listy karty, których wiersze są bronią. `name` to kolumna tekstowa nadająca wierszowi nazwę, `damage.dice` to kolumna kości, a każde z `toHit.ability`, `toHit.proficiency`, `toHit.bonus`, `damage.ability`, `damage.bonus` i `damage.type` wskazuje kolumnę tej samej listy. Kolumna `ability` to `enum` zawierające identyfikator jednej z twoich cech; inna wartość niczego nie dodaje. Kolumna `proficiency` to `boolean`; gdy jest włączona, dodaje premię z biegłości. Wiersz bez czytelnych kości nie jest atakiem, więc lina na tej samej liście pozostaje liną. `toHit.skill` wskazuje kolumnę `enum` zawierającą identyfikator jednej z twoich umiejętności: wiersz dodaje to, co dodaje test tej umiejętności, z własnym `ability` wiersza zamiast atrybutu umiejętności, jeśli go wskazuje, dokładnie tak jak podmienia go `with=` testu (Capability API 1.47). `abilityChoices` przypisuje wartości z kolumny atrybutu wiersza dwa lub więcej identyfikatorów twoich atrybutów (Capability API 1.793): wiersz, który ją odczytuje, wykonuje atak z tym atrybutem, który dodaje najwięcej do trafienia, i zadaje obrażenia z tym samym atrybutem. Służy to właściwości Finesse z SRD 5.1, zapisanej jako `{ "finesse": ["str", "dex"] }`, z `finesse` wśród wartości kolumny. Wartość jest odrzucana, jeśli sama jest atrybutem, wskazuje atrybut, którego nie ma w twoim arkuszu postaci, albo nie jest dostępna w kolumnie atrybutu. `toHit.sheetBonus` (Capability API 1.800) dodaje do trafienia liczbę z arkusza postaci: `value` to dowolne odwołanie do wartości, a `when: { "column": ..., "equals": ... }` ogranicza tę premię do wierszy, których kolumna zawiera tę wartość. Styl walki Archery z SRD 5.1, "+2 premii do rzutów ataku wykonywanych bronią dystansową", odczytuje `listSum` kolumny zdolności w wierszach, których `reach` wynosi 0, więc rzucony sztylet nie otrzymuje tej premii. `strikes` to opcjonalne odwołanie do wartości określające, ile uderzeń kupuje JEDNO zużycie budżetu listy: wybranie wiersza bez uderzeń w zapasie zużywa budżet i daje pozostałe uderzenia, a dopóki zapas istnieje, każdy wiersz deklarujący `strikes` nie kosztuje budżetu. Dzięki temu menu samo pozwala zmienić broń, cel i przejść między nimi. `strikesCappedBy` wskazuje kolumnę logiczną ograniczającą JEJ WŁASNY wiersz do jednego uderzenia, niezależnie od liczby kupowanej przez listę, dla broni strzelającej raz na turę bez względu na liczbę ataków właściciela: powstała dla właściwości Loading z SRD 5.1. Na liście kupującej i tak jedno uderzenie jest bez znaczenia i jest odrzucana. Zapas uderzeń należy do WALCZĄCEGO, nie do jednej listy: postać z dwiema listami broni deklarującymi `strikes` korzysta z tego samego zapasu niezależnie od użytego wiersza. Jest on zerowany na końcu tury, w której go kupiono. Lista bez deklaracji kupuje jedno uderzenie za zużycie budżetu, jak każda walka przed wprowadzeniem tej funkcji.

  ```json
  {
    "list": "attacks",
    "budget": "action",
    "name": "name",
    "strikes": { "field": "attacks_per_action" },
    "damage": { "dice": { "column": "damage" } }
  }
  ```

- `abilities`: opcjonalne. Listy karty, których wiersze oznaczone katalogiem są zdolnościami, filtrowane przez `onlyWhen` i `alwaysWhen` tak samo jak `battle.skills`. Działanie każdej określa `mechanics` jej wpisu; blok wskazuje domyślny `budget`, dodawane `toHit` dla wpisu z rzutem na trafienie oraz `saveDifficulty`, przeciwko któremu wykonuje się rzut obronny wpisu. Wpis wymagający rzutu obronnego, własnego lub kończącego nakładany stan, jest odrzucany, jeśli lista docelowa nie ma `saveDifficulty`: rzut przeciwko niczemu zawsze byłby udany. Z Capability API 1.108 `byColumn: { "column": "class", "values": { "cleric": { "toHit": { "derived": "spell_attack_cleric" }, "saveDifficulty": { "derived": "spell_dc_cleric" } }, "wizard": { "toHit": { "derived": "spell_attack_wizard" }, "saveDifficulty": { "derived": "spell_dc_wizard" } } }` wybiera odwołania według klasy wiersza. Kleryk 3 / czarodziej 2 może wywieść atak kleryka z biegłości plus Wisdom, a trudność z 8 plus tego ataku, a odpowiednie wartości czarodzieja z Intelligence. Kolumna musi istnieć na liście źródła, a `values` zawiera od 1 do 20 wpisów. Każdy wpis może zastąpić dowolne z odwołań; pominięte odwołanie, brak wartości kolumny lub wartość spoza listy zachowuje własne odwołanie źródła. Walka, podsumowanie wiersza na karcie i podsumowanie dla Mistrza Gry odczytują te same liczby dla każdego wiersza. Zarówno `stamp`, jak i `byColumn` wymagają schemaVersion 2 i capabilityApi 1.108 lub nowszego.
  `actions` (Capability API 1.856) to `{ "column": "beats" }`: ilość budżetu zużywana przez jedno użycie wiersza, odczytana z kolumny liczbowej tej samej listy. Liczy się liczba całkowita od 1 do 10. Pusta wartość, 0 lub cokolwiek innego daje 1. Własne `mechanics.actions` wpisu ma pierwszeństwo. Zobacz [Kolejne ataki i akcje o większym koszcie](#later-attacks-and-actions-that-cost-more).
  `invented: false` (Capability API 1.874): przeciwnik wymyślony przez mistrza gry nie otrzymuje nic z tej listy, niezależnie od tego, czy jest bossem, np. zaklęć pakietu 2e. Arkusz stworzenia z bestiariusza nadal ją otrzymuje, podobnie jak drużyna. Dozwolone jest tylko `false`; pomiń klucz, żeby wymyśleni przeciwnicy mogli mieć tę listę.
- `standard`: opcjonalne, z zamkniętej listy `dash`, `disengage`, `dodge`, `help`, `hide`, `ready`. `dodge` (ataki przeciw unikającemu rzuca się dwa razy i zachowuje gorszy wynik) i `help` (następny atak wspieranego sojusznika rzuca się dwa razy i zachowuje lepszy wynik) są zawsze rozstrzygane. `dash` (ponowny przydział tego samego ruchu) i `disengage` (nikt nie uderza cię za odejście w tej turze) są rozstrzygane na planszy, a poza nią odnotowywane. `hide` tylko oznacza wykonawcę jako ukrytego, chyba że `combat.hiding` włącza rzeczywisty rzut (Capability API 1.287). `ready` tylko oznacza wykonawcę jako przygotowanego i niczego nie wstrzymuje, chyba że `combat.readying` włącza rzeczywiste przygotowanie (Capability API 1.288); [Ready](ruleset-mechanics.md) opisuje oba.
- `standardCosts`: opcjonalne (Capability API 1.856). Ile pierwszego budżetu zużywa akcja standardowa, gdy kosztuje więcej niż jeden: `{ "ready": 2 }` nadaje Ready koszt dwa. Każdy koszt to liczba całkowita od 1 do 10, a każda wskazana akcja musi należeć do listy `standard`. Akcja standardowa przyznana przez wpis z innego budżetu nadal kosztuje jeden punkt tego budżetu.
- `standardEffects`: opcjonalne, dla części akcji standardowej niewyrażonej jej flagą. Obecnie tylko `dodge` ma taki efekt: `{ "dodge": { "saves": ["dex_save"] } }` określa, które twoje rzuty obronne unikający wykonuje dwa razy z zachowaniem lepszego wyniku przez czas trwania uniku. Wskazuj tylko rzuty zadeklarowane na karcie i tylko gdy lista `standard` zawiera `dodge`. Pominięcie zachowuje dotychczasowe działanie uniku: trudniej trafić i nic więcej. `{ "help": { "beside": true } }` (Capability API 1.771) udostępnia akcję pomocy tylko obok przeciwnika, a pomoc działa tylko przeciwko przeciwnikowi, który znajdował się obok pomagającej postaci; wymaga `help` na twojej liście `standard`.
- `conditions`: opcjonalne. Mapuje TWOJE identyfikatory stanów na ich działanie, dzięki czemu stany karty i walki są jednym zapisem, a zatruta postać pozostaje zatruta po walce. Efekty tworzą zamkniętą listę: `own-attacks-advantage`, `own-attacks-disadvantage`, `attacks-against-advantage`, `attacks-against-disadvantage`, `attacks-against-adjacent-advantage`, `attacks-against-far-disadvantage`, `attacks-from-adjacent-critical`, `cannot-act`, `cannot-react`, `speed-zero`, `half-move-to-stand`, `ends-on-damage`, `own-saves-advantage`, `own-saves-disadvantage`, `own-checks-advantage`, `own-checks-disadvantage`, `resist-all`, `cannot-target-source`, `cannot-target-source-side` (1.278) i `cannot-approach-source`. `failsSaves` wskazuje rzuty obronne automatycznie nieudane w tym stanie. Sześć efektów wymagających odległości lub ruchu (`attacks-against-adjacent-advantage`, `attacks-against-far-disadvantage`, `attacks-from-adjacent-critical`, `speed-zero`, `half-move-to-stand`, `cannot-approach-source`) odczytuje walka na planszy; poza nią nie działają (zob. Pozycje). `cannot-react` wyklucza posiadacza z okna otwieranego przez ruch, więc nie jest pytany. Obok efektów są cztery dodatkowe klucze:
  - `modifiers`: liczby zmieniane przez stan, dopóki trwa. Zobacz niżej Liczby zmieniane przez stan.
  - `saves`: których rzutów obronnych dotyczą dwa efekty rzutów obronnych i każdy modyfikator rzutów obronnych. Pominięcie oznacza wszystkie; podanie bez żadnego z nich jest odrzucane.
  - `skills`: których umiejętności dotyczą dwa efekty testów i każdy modyfikator testów niewskazujący własnych umiejętności. Pominięcie oznacza wszystkie; podanie bez żadnego z nich jest odrzucane. Testy przeciwstawne w walce rzucają własne testy walki, a nie umiejętności, więc coś zawężonego do umiejętności nigdy do nich nie trafia; odczytuje to test jednej z tych umiejętności poza walką (zob. [Testy poza walką](ruleset-items.md#checks-outside-a-fight)). Capability API 1.53.
  - `whileSourceInSight`: co działa tylko wtedy, gdy osoba nakładająca stan znajduje się w polu widzenia posiadacza. `true` uzależnia cały stan; lista jego własnych efektów uzależnia tylko je, pozostawiając resztę. Tego wymaga strach zabraniający zbliżenia niezależnie od widoczności źródła. Wskazanie efektu nieobecnego w stanie jest odrzucane. Bez planszy nie ma linii widzenia do przerwania, więc wszystko działa w obu przypadkach.
  - `endsWhenSourceDown`: stan znika natychmiast po powaleniu osoby, która go nałożyła.
  - Zmysły (Capability API 1.127): `lacks` stanu wskazuje zmysły, których posiadacz nie ma, a `mechanics.needs` wpisu katalogu lub `needs` akcji stworzenia wskazuje zmysły, które cel musi mieć, aby efekt na niego zadziałał. Dla Deafened z 5e zapisz `"lacks": ["hearing"]`; dla Command zapisz w jego mechanice `"needs": ["hearing"]`. Ogłuszony cel nie pojawia się w menu celów Command. Efekt obszarowy lub wielocelowy wymagający słuchu całkowicie pomija taki cel: bez rzutu obronnego, obrażeń i stanów. Gdy Deafened się skończy, cel znów jest dozwolony. Każda lista ma od jednego do czterech unikalnych identyfikatorów zmysłów, we własnych słowach zestawu; Engine nie zna żadnych nazw zmysłów.
  - Użycie tylko wtedy, gdy pozwala na to karta (Capability API 1.166): `mechanics.usableWhen` wpisu katalogu to `{ "value": <value reference>, "atLeast": n, "atMost": n }` (jedna granica lub obie). W walce wpis jest oferowany, w turze posiadacza lub w oknie reakcji, tylko wtedy, gdy wartość odczytana z karty, stanu bieżącego i przedmiotów posiadacza mieści się w granicach; odczytuje się ją przy każdym rysowaniu menu. Protection z 5e wymaga tarczy w ręce: `"usableWhen": { "value": { "itemStat": { "from": "worn", "pick": "count", "category": "shield" } }, "atLeast": 1 }`. "Bez ciężkiego pancerza" z Rage to to samo z `"atMost": 0` dla liczby ciężkich pancerzy. Stworzenie zapisane jako blok statystyk nie ma karty, więc nic go nie ogranicza.
  - Stany nakładane tylko wtedy, gdy pozwala na to karta nakładającego (Capability API 1.167): wpis `applies` w mechanice wpisu katalogu lub w użyciu przedmiotu może zawierać `"when"` o tej samej postaci co `usableWhen`. Odczytuje się je z karty, stanu bieżącego i przedmiotów tego, kto nakłada stan, w chwili nakładania, a wpis poza granicami jest pomijany; pozostałe nadal działają. Rage z 5e nakłada `raging` i jeden z trzech stanów obrażeń w granicy czterech wpisów: `{ "condition": "raging_damage_2", "duration": { "rounds": 10 }, "when": { "value": { "derived": "barbarian_level" }, "atMost": 8 } }`, a potem `raging_damage_3` z `"atLeast": 9, "atMost": 15` i `raging_damage_4` z `"atLeast": 16`. Nakładający bez karty nakłada każdy wpis. Blok statystyk stworzenia i `onEnd` stanu nie mają karty nakładającego do odczytania, więc `when` jest tam odrzucane. Wymaga schemaVersion 2 i capabilityApi 1.167 lub nowszego.
  - Typy stworzeń i testy celu (Capability API 1.168): `combat.creatureTypes` wymienia, czym może być uczestnik walki, `{ "types": [{ "id": "dragon", "label": "Dragon" }, ...], "tags": [{ "id":
"devil", "label": "devil" }], "field": "race", "default": "humanoid" }`.
    Stworzenie wskazuje własne `type` i `tags`; typ postaci to wartość pola tekstowego lub wyboru `field`, jeśli jest jednym z typów, a w przeciwnym razie `default` (postacie z 5e to humanoidy). Test celu to `{ "types": [...], "tags": [...] }` i jest spełniony przy dowolnym dopasowaniu; uczestnik walki bez typu i bez tagów nigdy nie pasuje. Umieszcza się go w trzech miejscach: `targetIs` klauzuli obrażeń zadaje tę klauzulę tylko pasującemu celowi (dragon slayer: `"plus": [{ "dice": "3d6", "type": "slashing", "targetIs": { "types": ["dragon"] } }]`, woda święcona: `{ "dice": "2d6", "type": "radiant", "targetIs": { "types": ["fiend", "undead"] } }`); `targetIs` wpisu `applies` nakłada ten stan tylko na pasujący cel; a `mechanics.targetTypes: { "is": test, "not": test }` określa, kogo w ogóle można wybrać lub objąć (Animal Friendship: `{ "is": { "types": ["beast"] } }`; Sleep: `{ "not": { "types": ["undead"] } }`). Obszar omija każdego, kogo wyklucza `targetTypes`. Prognoza liczy klauzulę `targetIs` tylko przeciw celowi, którego by dotyczyła; zwykła średnia na karcie ją pomija. Panel bitwy i Mistrz Gry widzą typ i tagi każdego uczestnika walki. Wymaga schemaVersion 2 i capabilityApi 1.168 lub nowszego.
  - Zakończenia stanów (Capability API 1.125): Charm Person używa `"endsWhen": ["harmed-by-source-side"]`. Obrażenia większe od zera od tego, kto nałożył stan, lub od kogokolwiek z jego strony albo wymierzenie przez nich w posiadacza ataku, rzutu obronnego lub szkodliwego stanu kończy stan po pełnym rozstrzygnięciu szkodliwej akcji, nawet jeśli atak chybi lub rzut obronny się powiedzie. `"saveWhenDamaged": true` powtarza rzut obronny z tury przy obrażeniach: każde obrażenia większe od zera powtarzają `saveEnds` nakładającej akcji z zapisaną trudnością; sukces kończy stan. Bez zapisanego rzutu obronnego lub trudności nic nie jest rzucane. Hypnotic Pattern używa `"endsWhen": ["damaged"]` i `"shakeOff": { "budget": "action" }`: dowolne obrażenia większe od zera natychmiast go kończą, a inny uczestnik walki po stronie posiadacza może w swojej turze wydać ten budżet, aby go zakończyć. `shakeOff.reach` jest w jednostce odległości zestawu i domyślnie wynosi jedno pole; bez planszy żadna odległość nie jest mierzona. Ekonomia musi deklarować ten budżet. `endsWhen` ma jeden lub dwa unikalne wpisy. Te klucze nie zmieniają zakończeń przy upadku źródła i przy końcu koncentracji. Dla rzutu obronnego wykonywanego tylko przy obrażeniach większych od zera, nigdy na początku ani na końcu tury, użyj `saveEnds.at: "damaged"` (Capability API 1.129): applies z Dominate Person to `{"condition":"dominated","duration":"until-save","saveEnds":{"save":"wis_save","at":"damaged"}}`, które rzuca raz na cios z zapisaną trudnością nakładającej akcji, bez potrzeby `saveWhenDamaged`.
  - `value` (Capability API 1.860): liczba przechowywana przez stan, na przykład frightened 2. Ma postać
    `{ "max": 4, "decreases": { "at": "turn-end", "by": 1 } }`, a `decreases` jest opcjonalne. Zobacz
    [Stany z wartością](#conditions-with-a-value).
  - Ekonomia akcji (Capability API 1.76), tak jak zmieniają ją Haste i Slow:
    - `budgets`: `[{ "budget": "haste", "flat": 1 }]` daje posiadaczowi w każdej turze o tyle więcej (lub mniej) jednostek budżetu tury, nigdy poniżej zera. Zmienić w ten sposób można tylko budżet uzupełniany `per` turę. Budżet można zadeklarować z `"count": 0` dla takiego, który uzupełnia tylko stan, a ekran pokazuje go tylko wtedy, gdy ktoś go ma. Wymyślony przeciwnik nigdy go nie wydaje.
    - `grants`: `{ "budget": "haste", "standard": ["dash", "disengage", "hide"], "attacks": true,
"items": true }`
    określa, na co można wydać ten budżet: wskazane akcje standardowe (z własnej listy `standard` zestawu, nigdy na pierwszym budżecie, gdzie każda akcja standardowa już jest), jeden atak bronią z pojedynczym uderzeniem (niezależnie od tego, ile uderzeń dałaby akcja; dla stworzenia atak z jego bloku statystyk w jeden cel, nigdy wielokrotny atak) oraz użycie przedmiotu: `true` dla dowolnego przedmiotu albo `{ "tags": ["mundane"] }` tylko dla przedmiotu z jednym z tych tagów (Use an Object z 5e dotyczy przedmiotu zwykłego, nigdy aktywacji przedmiotu magicznego). Są oferowane, gdy budżet, który zwykle by zużywały, się wyczerpie, i tylko we własnej turze posiadacza: przyznanie nigdy nie płaci za reakcję.
    - `exclusive`: `["action", "bonus"]`, dwa budżety, z których tura zużywa tylko jeden: wydanie któregokolwiek opróżnia drugi.
    - `attacksPerTurn`: ile ataków (akcji z rzutem na trafienie, każdej atakującej części sekwencji i testu przeciwstawnego zastępującego uderzenie, np. pochwycenia) posiadacz wykonuje we własnej turze, niezależnie od tego, co dałaby akcja. Reakcja w turze kogoś innego nie jest ani ograniczana, ani liczona.
    - `onEnd`: `{ "applies": [{ "condition": "lethargic", "duration": { "rounds": 1 } }] }`, to, co stan zostawia po sobie, gdy kończy się na dobre (upływa jego czas, kończy go rzut obronny lub obrażenia, przerwana zostaje koncentracja), nigdy gdy zostaje nałożony ponownie. Trwa pewną liczbę `rounds` (nigdy `"until-save"` ani `"instant"`). Pozostawiony w środku tury posiadacza zaczyna odliczać rundy od następnej tury, więc jedna runda to cała następna tura.
  - Gdy walka się kończy, niezależnie od tego jak, każdy stan, który nałożyła z czasem trwania, `endsAfter` lub koncentracją, znika z karty, niczego nie zostawiając, a koncentracja się kończy. Stan bez czasu trwania (powalenie po upadku) pozostaje.

  `own-saves-advantage` i jego przeciwieństwo rzucają obronę dwa razy z zachowaniem jednego wyniku, dokładnie jak atak, i wzajemnie się znoszą. `own-checks-advantage` i jego przeciwieństwo robią to samo ze stroną posiadacza w teście przeciwstawnym, bo tam walka wykonuje testy atrybutów, oraz z jego testami poza walką. `resist-all` zmniejsza o połowę każdy rodzaj obrażeń, oprócz działania własnej ochrony celu, i tak samo znosi się z podatnością. `cannot-target-source` zabrania posiadaczowi kierowania czegokolwiek na osobę, która nałożyła stan (`cannot-target-source-side`, 1.278: ani na nikogo z jej strony, chyba że jest to strona posiadacza), a `cannot-approach-source` zabrania zbliżenia się do niej bardziej niż z obecnego pola, także na trasie: obejście do równie odległego pola jest nadal oferowane, ale trasa przechodząca bliżej i wychodząca po drugiej stronie już nie.

  ```json
  { "condition": "restrained", "effects": ["own-saves-disadvantage"], "saves": ["dex_save"] }
  ```

  **Obrażenia zmieniane przez stan (Capability API 1.133).** `damage` zmienia to, co zadaje posiadacz; `damage-taken` zmienia to, co otrzymuje. Oba przyjmują `flat`, `dice` (i `minus`) albo `times: 0.5 | 2`. Dodatki działają raz na trafienie atakiem, nawet gdy trafienie ma kilka klauzul obrażeń; trafienia krytyczne podwajają dodane kości tak, jak zestaw podwaja inne kości. Rzuty obronne i automatyczne trafienia ich nie dostają. `times` zmienia całe trafienie po dodatkach i przed odpornością, zaokrąglając sumę w dół raz dla wszystkich jego klauzul. Dodane wielkości są redukowane przez odporność według własnego `damageType`, a po jego pominięciu według typu trafienia. Dodatki tego samego typu łączą się z tą wielkością przed odpornością.

  `attacks` to `weapon`, `spell` lub `any` (domyślnie). Wiersze listy ataków i ataki założonych przedmiotów to broń, podobnie jak jednocelowe rzuty ataku z bloku statystyk; zdolności z katalogu (łącznie z rzucaniem zaklęć przez stworzenia) i użycia przedmiotów to ataki zaklęciami lub inne. `blow: "melee" | "ranged"` działa zgodnie z 1.118, więc broń do rzucania użyta w zasięgu wręcz to atak wręcz. `ability` wskazuje atrybut wybrany do rzutu ataku: atrybut wiersza albo pierwszy najlepszy atrybut oferowany przez przedmiot (łącznie z finezją). Zwykłe akcje z bloku statystyk go nie mają i nigdy nie pasują do ograniczenia atrybutu. Te klucze i `damageType` są odrzucane przy innych celach modyfikatorów. `fromSource: true` dotyczy tylko `damage-taken`: trafienie musi pochodzić od tego, kto nałożył śledzony stan. Nieśledzony stan, poziom lub przedmiot nie ma nakładającego źródła i nie może do niego pasować.

  W 5e zadeklaruj te identyfikatory stanów na karcie, a potem umieść te wpisy w `combat.conditions`:

  ```json
  [
    {
      "condition": "divine_favor",
      "modifiers": [{ "to": "damage", "attacks": "weapon", "dice": "1d4", "damageType": "radiant" }]
    },
    {
      "condition": "rage",
      "modifiers": [{ "to": "damage", "attacks": "weapon", "blow": "melee", "ability": "str", "flat": 2 }]
    },
    {
      "condition": "enfeebled",
      "modifiers": [{ "to": "damage", "attacks": "weapon", "ability": "str", "times": 0.5 }]
    },
    {
      "condition": "hunters_mark",
      "modifiers": [{ "to": "damage-taken", "attacks": "weapon", "fromSource": true, "dice": "1d6" }]
    }
  ]
  ```

  Divine Favor i Rage nakłada się na rzucającego; Ray of Enfeeblement i Hunter's Mark na cel. Hex używa wpisu `damage-taken` znaku z `attacks: "any"` i `damageType: "necrotic"`. Poziomy oraz efekty przedmiotów `worn`, `carried` i `otherwise` wymagań korzystają z tych samych modyfikatorów. Menu ataku liczy tylko własne dodatki i mnożniki posiadacza; znak na celu nigdy nie jest tam obiecywany. Podsumowania karty i promptu opisują własne modyfikatory obrażeń posiadacza, a widok bitwy opisuje też przychodzące. Pakiety używające któregokolwiek z tych celów wymagają schemaVersion 2 i capabilityApi 1.133 lub nowszego, także wtedy, gdy przedmiot znajduje się w osobnym pliku katalogu.

  **Liczby zmieniane przez stan.** Każdy wpis w `modifiers` wskazuje, co zmienia (`to`) i o ile:
  - `defense`: liczba, którą musi osiągnąć atak przeciw posiadaczowi. Tylko stała liczba.
  - `attacks`, `saves`, `checks`: własne rzuty ataku, rzuty obronne i testy przeciwstawne posiadacza. Stała liczba albo `dice` rzucane przy każdym rzucie (`"1d4"`); `minus: true` odejmuje kości zamiast je dodawać.
  - `speed`: zasięg ruchu posiadacza we własnej jednostce odległości (`flat`) albo `times` 0.5 lub 2 dla połowy lub podwojenia, stosowane po wszystkich zmianach stałych. Odczytywane tylko na planszy, tak jak `speed-zero`.
  - `health-max`: samo `times` 0.5 zmniejsza o połowę maksimum zdrowia posiadacza, z zaokrągleniem w dół i nigdy poniżej 1 (Capability API 1.115). Tor zdrowia z polami nie ma maksimum, które można by zmniejszyć. Zdrowie powyżej zmniejszonego maksimum przepada na początku walki, a leczenie nigdy go nie przekracza.

  Stały modyfikator może też zawierać `kind`, a stan z `value` może zapisać `perValue` zamiast `flat` (także we wpisie `budgets`). Oba wymagają Capability API 1.860: zobacz [Stany z wartością](#conditions-with-a-value).

  Modyfikator `checks` może wskazywać własne `skills`, a modyfikator `saves` własne `saves`, które zawężają go zamiast zawężenia stanu. Każdy może rzucać dwa razy przez `mode: "advantage"` lub `"disadvantage"`, liczone razem z efektami o tej samej nazwie i znoszące się tak jak one, z liczbą obok albo bez niej; jeden stan może więc jednocześnie utrudniać Sneak i ułatwiać Climb. Te trzy klucze wymagają Capability API 1.53.

  ```json
  { "condition": "muddy", "modifiers": [{ "to": "checks", "skills": ["sneak"], "mode": "disadvantage" }] }
  ```

  Stała liczba ma własny znak, a 0 jest odrzucane. Każdy modyfikator jest pokazywany w dzienniku obok zmienionego rzutu, z nazwą stanu ("12 + 5 + 3 (Blessed) = 20"), a szansa trafienia i szansa wygranej w menu go uwzględniają. Stany kumulują się ze sobą; ten sam stan nałożony dwa razy to nadal jeden stan.

  ```json
  "conditions": [
    { "condition": "blessed", "modifiers": [{ "to": "attacks", "dice": "1d4" }, { "to": "saves", "dice": "1d4" }] },
    { "condition": "shielded", "modifiers": [{ "to": "defense", "flat": 5 }] },
    { "condition": "slowed", "modifiers": [{ "to": "speed", "times": 0.5 }, { "to": "defense", "flat": -2 }] }
  ]
  ```

- `levels`: opcjonalne. Poziomy bieżącego toru liczone jako stany, gdy tor jest dostatecznie wysoko; tak wyraża się stan pogarszający się stopniowo, np. wyczerpanie. Każdy wpis wskazuje zwykły `track` (nie tor ran), poziom `at`, od którego działa, i jego działanie, z tymi samymi `effects`, `modifiers`, `failsSaves`, `saves` i `skills` co stan. Liczy się każdy osiągnięty przez tor poziom, więc sumują się w miarę wzrostu toru. Poziom nie ma źródła i kończy się tylko wtedy, gdy spada odczytywana przez niego wartość, więc `half-move-to-stand`, `ends-on-damage`, `cannot-target-source`, `cannot-target-source-side` i `cannot-approach-source` są w nim odrzucane. Tory ma tylko walczący z kartą. Dziennik nazywa poziom torem i numerem ("- 1 (Heat 3)").

  Zamiast `track` poziom może odczytywać wartość `derived` (Capability API 1.54), obliczaną z bieżącym stanem i przedmiotami postaci, więc nikt nie musi niczego zaznaczać: Ember Roads spowalnia każdego, kto niesie 10 lub więcej jednostek objętości.

  ```json
  {
    "derived": "bulk_carried",
    "at": 10,
    "modifiers": [
      { "to": "speed", "flat": -2 },
      { "to": "checks", "skills": ["sneak"], "flat": -1 }
    ]
  }
  ```

  Próg różny dla każdej postaci ("więcej niż pięciokrotność Strength") to wartość pochodna, która go odejmuje: `scale` przez -1 daje część do odjęcia, a `sum` obu wartości jest tym, co odczytuje poziom.

  ```json
  "levels": [
    { "track": "exhaustion", "at": 1, "effects": ["own-checks-disadvantage"] },
    { "track": "exhaustion", "at": 2, "modifiers": [{ "to": "speed", "times": 0.5 }] },
    { "track": "exhaustion", "at": 3, "effects": ["own-attacks-disadvantage", "own-saves-disadvantage"] },
    { "track": "exhaustion", "at": 4, "modifiers": [{ "to": "health-max", "times": 0.5 }] },
    { "track": "exhaustion", "at": 5, "effects": ["speed-zero"] },
    { "track": "exhaustion", "at": 6, "defeats": true }
  ]
  ```

  `"defeats": true` od razu na początku walki, zanim ktokolwiek się ruszy, eliminuje posiadacza z walki na dobre (Capability API 1.115). To i utrata zdrowia przy zmniejszonym maksimum są rozstrzygane raz, na początku walki; każdy inny poziom jest odczytywany zawsze wtedy, gdy odczytywana jest zmieniana przez niego liczba.

  Przeciwnicy także mają tory (Capability API 1.115). Przeciwnik bez karty zaczyna z przekazanymi mu `tracks`, według identyfikatorów twoich torów: stworzenie proponowane przez Mistrza Gry może je wskazywać (`"tracks": { "exhaustion": 2 }`), podobnie jak przeciwnik z bestiariusza wprowadzony do walki. `conditionImmunities` stworzenia może wskazywać tor odczytywany przez poziom, a wtedy żaden z poziomów tego toru go nie dotyczy, z kartą czy bez: nieumarli i konstrukty z 5e, niewrażliwi na wyczerpanie.

  Modyfikatory, poziomy i efekty testów wymagają Capability API 1.45.

- `checks` i `contests`: opcjonalne. Co odczytuje test przeciwstawny i jakie testy przeciwstawne może rozpocząć każdy uczestnik walki: chwytanie, pchnięcie, uwolnienie się. Zobacz niżej Testy przeciwstawne. Capability API 1.43.
- `concentration`: opcjonalne. Bieżące pole `text` zapisujące podtrzymywany efekt, `save` wymuszany obrażeniami, dolna granica trudności `floor` i `fromDamage`, czyli część otrzymanych obrażeń wyznaczająca trudność, gdy jest wyższa. Uruchomienie drugiej zdolności wymagającej koncentracji kończy pierwszą; nieudany rzut obronny kończy ją wraz z podtrzymywanymi stanami.
- `dying`: opcjonalne, z `kind: "saves"` lub `kind: "value"`. Przy `"saves"` dwa tory liczące rzuty (wymaganą liczbę określa maksimum każdego toru), `dice`, `succeedAt`, działanie skrajnych wyników (`naturals.max`: `revive-1` lub `success`; `naturals.min`: `one-failure` lub `two-failures`), koszt obrażeń po powaleniu (`damageWhileDown`, `criticalWhileDown`) oraz `condition` powalonej postaci. Bez tego bloku postać z zerem jest powalona, a leczenie przywraca ją do walki.
  Przy `kind: "value"` reguła używa jednego rosnącego i malejącego licznika; zobacz niżej Umieranie jako jeden licznik. Capability API 1.875.
- `damageTypes`: opcjonalne. Typy twojego systemu, dopasowywane bez uwzględniania wielkości liter.
- `damageKinds`: wymagane, gdy `health` wskazuje tor ran, a odrzucane, gdy wskazuje pulę, ponieważ tylko znacznik przechowuje rodzaj, a pula punktów nie ma na niego miejsca (zob. [Tory ran](ruleset-sheets.md#wound-tracks-health-that-is-a-track-not-a-number)). Określa, który z `kinds` toru zaznacza cios i ile pól wypełnia. `default` jest rodzajem dla wszystkiego bez mapowania, w tym ciosu bez typu, a `byType` mapuje twoje `damageTypes` na rodzaje; klucze, jak same typy, są dopasowywane bez wielkości liter, więc `"Fire"` i `"fire"` są jednym kluczem i podanie obu jest odrzucane. `marks` nie ma wartości domyślnej, ponieważ dwie odpowiedzi są przeciwne: `"per-point"`, gdy rzut obrażeń liczy poziomy zdrowia, więc cios za trzy zaznacza trzy pola i warto złagodzić go o jeden; oraz `"per-blow"`, gdy cios albo trafia, albo nie, więc zaznacza jedno pole niezależnie od siły. Cios z kilkoma składnikami obrażeń nadal zaznacza jedno pole, używając najcięższego rodzaju, który trafił. Wskaż, jak działa twój system. `{ "default": "bashing", "byType": { "fire": "aggravated" }, "marks": "per-point" }`.
- `pool`: wymagane przy `dice-pool`, odrzucane przy `attack-vs-defense`. Zobacz Walka rzucana pulami.
- `spendLimits`: opcjonalne. Ile z bieżącej puli jeden walczący może wydać na `turn` lub na `round` w walce dowolnego rodzaju: `[{ "pool": "blood", "max": { "derived": "blood_per_turn" }, "per": "turn" }]`. `max` jest odczytywane raz, na początku walki. Koszt przekraczający pozostałą część limitu jest niemożliwy do opłacenia, więc znika z menu, niezależnie od zawartości puli. Limit na turę odnawia się na początku własnej tury posiadacza, a limit na rundę na początku rundy. Przeciwnik zapisany zwykłymi liczbami za nic nie płaci z karty, więc limit nigdy go nie wiąże; przeciwnik zapisany jako karta płaci z własnych pul i podlega limitowi jak każdy inny. Capability API 1.47.
- `threat`: opcjonalne, wymagane przez bestiariusz. `tiers` to skala wyboru przeciwnika: identyfikator, etykieta, przedział `health`, `defense`, `toHit`, przedział `damagePerRound` i `saveDifficulty`. Każde dostarczane stworzenie wskazuje jeden z tych poziomów, a nienapisany wcześniej przeciwnik zostaje dopasowany do poziomu żądanego przez Mistrza Gry, więc nikt nie wypada poza skalę. Przedział `damagePerRound` oznacza działanie stworzenia na JEDEN cel w rundzie, łącznie z całą sekwencją. Poziom może zawierać `worth`, czyli wartość stworzenia tego poziomu w budżecie spotkania (punkty doświadczenia według stopnia wyzwania w 5e), a `threat` może zawierać `budget`, czyli dopuszczalną wartość walki dla drużyny, która do niej przystępuje (Capability API 1.803):
  - `level`: pola liczbowe, których suma jest poziomem członka drużyny (5e: po jednym na klasę).
  - `steps`: kroki trudności, od najniższego, każdy w postaci `{ "id", "label" }`.
  - `byLevel`: `[{ "level": 5, "worth": [500, 750, 1100] }]`, po jednej wartości na krok trudności dla jednego członka drużyny na danym poziomie lub wyższym, poziomy w kolejności rosnącej.
  - `crowd`: opcjonalne, `[{ "from": 2, "times": 1.5 }]`, mnożnik wartości przeciwników stosowany, gdy ich liczba osiągnie wskazaną wartość; `smallParty` i `largeParty` powodują odczyt wiersza wyżej dla drużyny mniejszej niż pierwszy próg i wiersza niżej dla drużyny większej niż drugi próg (mnożniki z 5e 2014). Pomiń dla budżetu z SRD 5.2, który sumuje wartości bez zmian.
  - `forGame`: opcjonalne, krok, na którym rozgrywana jest walka na każdym poziomie trudności gry (`casual`, `normal`, `hard`, `brutal`). Jeśli go nie podasz, poziomy trudności korzystają z kolejnych kroków, a każdy poziom wykraczający poza ostatni krok korzysta z ostatniego.

  Mistrz gry otrzymuje wartość każdego poziomu i budżet drużyny przed napisaniem walki. Wymyślona przez niego walka o wyższej wartości zostaje osłabiona: wymyślony przeciwnik o największej wartości spada o poziom, i tak wielokrotnie, aż walka zmieści się w budżecie; walka z bossem może sięgać następnego kroku trudności. Stworzenie z bestiariusza i stworzenie powracające z wcześniejszej walki są liczone bez zmian, a walka w historii pozostaje w gestii jej autora. Informacja o tym, co osłabiono, pojawia się w korektach walki.

### Rzuty obronne przeciw stanom, obrażeniom lub magii

Modyfikator z `to: "saves"` może zawierać `against`. Wymaga co najmniej jednego z: `conditions` (identyfikatory stanów karty), `damage` (typy obrażeń) lub `magic: true`. Wystarczy jedno dopasowanie; `saves` nadal zawęża, który rzut obronny, jako warunek łączny. Aby zawęzić w ten sposób ułatwienie, użyj `mode: "advantage"` modyfikatora, a nie `effects`. Te modyfikatory działają w stanach, osiągniętych poziomach torów lub wartości pochodnych oraz w efektach przedmiotów. Dla cech rasy wywiedź wartość z wyboru rasy na karcie i dołącz modyfikator do poziomu osiąganego, gdy ta wartość wynosi 1. Przykładowe modyfikatory:

```json
[
  {
    "$comment": "Dwarven Resilience",
    "to": "saves",
    "mode": "advantage",
    "against": { "conditions": ["poisoned"], "damage": ["poison"] }
  },
  { "$comment": "Fey Ancestry", "to": "saves", "mode": "advantage", "against": { "conditions": ["charmed"] } },
  {
    "$comment": "Gnome Cunning",
    "to": "saves",
    "saves": ["int_save", "wis_save", "cha_save"],
    "mode": "advantage",
    "against": { "magic": true }
  }
]
```

Brave używa `conditions: ["frightened"]`. Magic Resistance używa `magic: true` bez `saves`, na poziomie wywiedzionym z karty stworzenia lub na poziomie toru. `applies` akcji liczy się, nawet jeśli rzut obronny zapobiega stanowi; jej obrażenia obejmują każdą klauzulę `plus`. Nazwy obrażeń są dopasowywane bez względu na wielkość liter. Magia oznacza cechę `"magical"` z 1.101: `mechanics.qualities` katalogu (nawet bez obrażeń), `damage.qualities` akcji stworzenia albo tagi przedmiotu będącego bronią. Zaklęcie musi mieć tę cechę; sama jego nazwa lub katalog nie czyni go magicznym. Rzut obronny kończący stan, łącznie z `saveWhenDamaged` i `saveEnds.at: "damaged"`, jest rzutem tylko przeciw temu stanowi. Rzuty obronne koncentracji i przeciw śmierci nie są przeciw niczemu. Poza walką żądania rzutów obronnych od Mistrza Gry nie zawierają uporządkowanego źródła ani stanu; `against` nigdy do nich nie pasuje. Karta, szczegóły przedmiotu, szczegóły bitwy i podsumowanie karty dla Mistrza Gry pokazują te ograniczenia. Wymaga schemaVersion 2 i capabilityApi 1.134 lub nowszego.

### Umieranie jako jeden licznik

Niektóre systemy opisują umieranie jedną rosnącą i malejącą liczbą, zamiast dwóch liczników rzutów. `combat.dying` z `kind: "value"` (Capability API 1.875) stosuje tę regułę w walce, a arkusz zachowuje jej skutki. Blok wskazuje trzy bieżące tory arkusza i liczby używane przez regułę:

```json
"dying": {
  "kind": "value",
  "track": "dying",
  "wounded": "wounded",
  "doomed": "doomed",
  "diesAt": { "derived": "dies_at" },
  "down": { "normal": 1, "critical": 2 },
  "recovery": { "dice": { "count": 1, "sides": 20 }, "dc": 10 },
  "damageWhileDown": { "normal": 1, "critical": 2 },
  "condition": "unconscious",
  "movesInitiative": true,
  "rescue": { "pool": "hero_points" }
}
```

| Klucz | Działanie |
| --- | --- |
| `track` | Licznik powalonej postaci. Wymagany. |
| `wounded` | Opcjonalne. Drugi licznik: rośnie o 1 za każdym razem, gdy umieranie się kończy, z wyjątkiem `rescue` lub leczenia z `sparesWounded`. Postać powalona ponownie zaczyna umieranie o tyle wyżej. |
| `doomed` | Opcjonalne. Trzeci licznik, który obniża próg śmierci. Zeruje się po śmierci postaci. |
| `diesAt` | Próg śmierci licznika: liczba całkowita od 1 do 20 albo wartość obliczana przez arkusz, dzięki czemu atut może ją podnieść. |
| `down` | Wartość licznika po ciosie powalającym postać i po trafieniu krytycznym. Każda od 1 do 10. |
| `recovery` | Test bez modyfikatorów na początku każdej tury postaci: jedna kość (`count` zawsze wynosi 1) z `sides` od 2 do 1000, przeciw `dc` plus aktualny licznik. `dc` to liczba całkowita od 1 do 100 lub, od Capability API 1.876, wartość obliczana przez arkusz, dzięki czemu atut może ją obniżyć. |
| `damageWhileDown` | Wzrost licznika po ciosie w powaloną postać i po trafieniu krytycznym. |
| `condition` | Opcjonalne. Stan powalonej postaci. |
| `movesInitiative` | Opcjonalne, tylko `true`. Powalona postać ma turę tuż przed turą, w której padła. |
| `rescue` | Opcjonalne (Capability API 1.876). `pool` wskazuje bieżącą pulę, np. punkty bohaterstwa, zużywaną w całości, żeby utrzymać postać przy życiu, gdy licznik miałby ją zabić. Nie może to być pula zdrowia. |

`track`, `wounded` i `doomed` muszą być trzema różnymi zwykłymi bieżącymi torami. Tor ran jest odrzucany, podobnie jak tor, który można ukryć, lub tor zdrowia. Każdy liczy od 0, więc `min` lub `default` inne niż 0 są odrzucane, podobnie jak `startFrom`. Stałe `diesAt`, zapisane jako liczba lub `const`, musi być liczbą całkowitą od 1 do 20 i nie może przekraczać maksimum `track`. `diesAt` obliczane przez arkusz jest ograniczane do tego maksimum, więc nadaj torowi umierania maksimum co najmniej równe najwyższemu możliwemu limitowi `diesAt`. Inaczej licznik nie może pokazać limitu, a postać na granicy wyglądałaby tak samo jak postać tuż przed nią.

`recovery.dc` obliczane przez arkusz jest odczytywane z arkusza umierającej postaci przy każdym teście. Część ułamkowa jest odcinana, a wynik ograniczany do zakresu 1-100. Jeśli arkusz nie daje żadnej liczby, `dc` wynosi 1.

Działanie w walce dla członka drużyny z arkuszem:

| Moment | Wynik |
| --- | --- |
| Spadek do 0 | Licznik przyjmuje `down.normal` lub `down.critical` po trafieniu krytycznym albo własnej krytycznej porażce postaci w rzucie obronnym przeciw obrażeniom, które ją dosięgły, plus zranienie. Nakładany jest `condition`, chyba że powalenie zabija postać. |
| Powalenie z `movesInitiative` | Tura przesuwa się tuż przed turę, w której postać padła, więc pierwszy test następuje po rundzie. Nikt nie traci ani nie powtarza tury. Gdy inicjatywa jest `resource` lub rzucana w `each` rundzie, następna runda podąża za tymi liczbami, więc test może nastąpić wcześniej. |
| Początek tury postaci | Test odzyskania stabilności. Osiągnięcie trudności to sukces, a niższy wynik to porażka. Różnica co najmniej dziesięciu w dowolną stronę daje wynik krytyczny. Najwyższa ścianka kości poprawia wynik o stopień, a najniższa pogarsza go o stopień. Licznik zmienia się o -2, -1, +1 lub +2. |
| Obrażenia po powaleniu | Licznik rośnie o `damageWhileDown.normal` lub `.critical` po trafieniu krytycznym albo takiej krytycznej porażce. Zranienie nie jest dodawane ponownie. |
| Licznik osiąga 0 przez test lub ktoś stabilizuje postać | Zranienie rośnie o 1. Postać nadal ma 0 zdrowia i zachowuje `condition`, a kolejnych testów już nie wykonuje. |
| Obrażenia po ustabilizowaniu przy 0 | Umieranie zaczyna się ponownie jak po powaleniu, ze zranieniem włącznie. |
| Uleczenie powyżej 0 | `condition` znika, a postać działa w następnej turze. U nadal umierającej postaci licznik spada do 0, a zranienie rośnie o 1, chyba że leczenie podaje `sparesWounded`. Postać już ustabilizowana otrzymała zranienie przy spadku licznika do 0 i leczenie go nie zmienia. |
| Licznik osiąga `diesAt` minus zguba | Postać nie żyje. Najpierw zeruje się zguba, a potem umieranie jest zapisywane jako `diesAt`, żeby arkusz nadal wskazywał śmierć. |
| Licznik miałby osiągnąć ten limit, z `rescue` | Jeśli pula ma co najmniej 1, cała zostaje wydana, a postać żyje: licznik spada do 0, zranienie pozostaje bez zmian, a postać leży ustabilizowana z 0 zdrowia i `condition`. Przy pustej puli umiera. |
| Zguba obniża limit do 0 | Natychmiastowa śmierć. |

Kilka szczegółów:

- **Stan pozostaje.** Gdy postać ma 0 według tej reguły, nic nie usuwa `condition`: ani obrażenia, ani upływ czasu, ani koniec walki. Znika po uleczeniu powyżej 0. Inny stan kończący się od obrażeń nadal się kończy.
- **Umieranie zaczyna się pierwsze.** Wszystko wywołane potem przez powalenie liczy się jako obrażenia po powaleniu: upadek latającej postaci lub obrażenia od efektu powstrzymywanego przez jej koncentrację.
- **Co obejmuje ratunek.** Odpowiada na każdy wzrost licznika do limitu: powalenie, cios po powaleniu, nieudany test odzyskania stabilności lub nieudaną pierwszą pomoc. Działa automatycznie, a dziennik podaje wydatek. Zguba obniżająca limit do aktualnego poziomu postaci niczego nie zużywa i zabija. Tak samo działa efekt zabijający natychmiast; nic nie jest też wydawane na cios, który i tak na pewno zabije. Po ratunku kolejny cios rozpoczyna umieranie ponownie, jak u każdej ustabilizowanej postaci.
- **Test nie ma modyfikatorów.** Efekty zmieniające rzuty obronne na niego nie wpływają.
- **Wejście do walki przy 0.** Postać zaczynająca walkę z 0 zdrowia jest odczytywana z arkusza: licznik umierania powyżej 0 zostaje, a 0 oznacza stabilność tylko wtedy, gdy arkusz ma znacznik stabilności. Inaczej postać zaczyna umierać od `down.normal` plus zranienie, jak po właśnie otrzymanym powaleniu. Licznik umierania pozostawiony u postaci ze zdrowiem powyżej 0 zeruje się na początku walki, bez dodawania zranienia. Członek drużyny będący stworzeniem z bestiariusza z arkuszem podlega tej samej regule.
- **Przeciwnicy i sojusznicy bez arkusza.** Przeciwnik przy 0 odpada, jak w każdej walce, podobnie jak sojusznik walczący z bloku statystyk bez arkusza.
- **Nikt nie stoi.** Walka jest przegrana, gdy nikt w drużynie nie stoi, nawet jeśli ktoś nadal umiera. Trwa dalej tylko wtedy, gdy umierający członek ma `regenerates` działające przy 0, które może postawić go na nogi na początku tury.
- **Natychmiastowa śmierć.** Sama siła ciosu nigdy nie zabija według tej reguły. Cios zabija tylko przez doprowadzenie licznika do limitu. `instantDeath` należy do `kind: "saves"` i nie jest tu odczytywane.
- **Held Ground.** Dopóki działa, powalone przez nie postacie leżą ustabilizowane. Gdy odpuszcza w walce i uwolnienie je powala, natychmiast zaczynają umierać, bez rzutu za należność (uwolnienie, które ich nie powala, zabija je). Poza walką dług wobec ziemi spłaca się rzutami obronnymi przeciw śmierci, których ta reguła nie wykonuje, więc mistrz gry otrzymuje informację i rozstrzyga to jak w zestawie zasad bez reguły umierania.

Poza walką ta sama reguła działa dla komend arkusza mistrza gry, przycisku **Odpoczynek**, używanych przedmiotów i przedmiotów zadających obrażenia przy dotyku. Zranienie postaci przy 0 zwiększa umieranie, podobnie jak każde obrażenia zadawane przez stan z upływem dni: trzy dni z obrażeniami zwiększają je trzykrotnie, niezależnie od tego, czy mijają razem, czy osobno, a obrażenia sprowadzające zdrowie do 0 rozpoczynają umieranie. Leczenie kończy je i zwiększa zranienie, jeśli postać nadal umierała; zwykła komenda leczenia lub odpoczynku nie przywraca zmarłej postaci do życia. W jednej odpowiedzi mistrza gry powalenie liczy się raz, niezależnie od zapisu: umieranie rośnie o większą z liczby wpisanej ręcznie przez mistrza gry i liczby wynikającej z reguły, nigdy o ich sumę. Własne zmiany gracza w arkuszu nie uruchamiają reguły, choć arkusz na granicy nadal wskazuje śmierć. Zdrowie na torze zamiast w puli nie jest rozstrzygane poza walką, jak w wariancie rzutów obronnych.

`rescue` i `sparesWounded` też tam działają. Obrażenia są rozstrzygane w kolejności zapisu, więc późniejsze zastają pustą pulę. Gdy postać umiera, podsumowanie arkusza dla mistrza gry podaje licznik z limitem i wymaganą wartość następnego testu odzyskania stabilności: "Umieranie 2 z 4 (DC odzyskania stabilności 12)". Postać, której nie można uratować z innego powodu, np. poziomu z `defeats`, nie otrzymuje takiej liczby.

Co pozostaje mistrzowi gry:

- Wydawanie puli, żeby zakończyć umieranie, zanim zabije. `rescue` działa tylko na granicy.
- Natychmiastowa śmierć od jednego potężnego ciosu. Reguła nie odczytuje `instantDeath`.
- Usuwanie zranienia po leczeniu lub odpoczynku. Dzieje się to poza walką.
- Ataki nieśmiercionośne i regeneracja utrzymująca umieranie poniżej śmierci.
- Testy odzyskania stabilności przeciwników.
- Testy odzyskania stabilności w fabule, które mistrz gry może prowadzić przez ręczne zwiększanie lub zmniejszanie umierania.

Zestaw zasad używający tego klucza deklaruje Capability API 1.875, a starsza aplikacja Engine go odrzuca. `recovery.dc` odczytywane z arkusza, `rescue`, `sparesWounded` oraz `recoveryDc` i `raisesDying` testu przeciwstawnego wymagają 1.876.

#### Pierwsza pomoc i leczenie bez zwiększania zranienia

Pierwsza pomoc to test przeciwstawny względem własnej wartości odzyskania stabilności umierającej postaci (Capability API 1.876). `recoveryDc` dodaje się do liczby, którą postać musiałaby teraz osiągnąć w teście odzyskania stabilności:

```json
{
  "id": "first_aid",
  "label": "Administer First Aid",
  "budget": "actions",
  "actions": 2,
  "attacker": { "checks": ["medicine"] },
  "targets": "ally",
  "targetDying": true,
  "recoveryDc": 5,
  "onWin": { "stabilizes": true },
  "onCriticalLoss": { "raisesDying": 1 }
}
```

Dla postaci z umieraniem 2 i `dc` równym 10 jest to test przeciw 17. Sukces stabilizuje ją, a zranienie jak zwykle rośnie o 1. Krytyczna porażka zwiększa umieranie o 1, co może zabić postać lub uruchomić `rescue`.

- **`recoveryDc`** to liczba od 0 do 100. Wymaga `"targetDying": true` i reguły umierania z `kind: "value"`, a zastępuje `defender`, `difficulty` i `defenderDc`. Walka oferuje ten test tylko przeciw umierającej postaci, która jeszcze nie jest ustabilizowana.
- **`onCriticalLoss.raisesDying`** to liczba całkowita od 1 do 10. Wymaga tych samych dwóch rzeczy i walki z czterema wynikami (`attackRoll.outcomes` ustawione na `"resolution"`), jak wszystko w `onCriticalLoss`. Może występować samodzielnie lub obok `appliesToActor`.
- **Potrzebne narzędzie.** Noszony przedmiot może utrzymywać stan noszącej go postaci (`worn.keepsOn`), a `actorHolds` testu przeciwstawnego może wymagać tego stanu, więc pierwsza pomoc jest dostępna tylko dla kogoś z narzędziami pod ręką.

Leczenie kończące umieranie bez zwiększania zranienia podaje `"sparesWounded": true` we wpisie katalogu lub użyciu przedmiotu. Klucz jest odrzucany przy czymkolwiek innym niż `heal` oraz w zestawie zasad, którego reguła umierania nie ma `wounded`.

### Cztery stopnie powodzenia

Niektóre systemy odczytują atak lub rzut obronny jako jeden z czterech wyników: krytyczny sukces, sukces, porażkę lub krytyczną porażkę. Ustaw `attackRoll.outcomes` na `"resolution"`, a walka odczyta przedziały zadeklarowane w `resolution.outcomes` zamiast zwykłego trafienia lub pudła. Samo zadeklarowanie przedziałów nie wystarcza: bez tego przełącznika walka rzuca i porównuje jak wcześniej. Wymaga Capability API 1.855.

Przełącznik ma pięć wymagań; zestaw zasad zostaje odrzucony, jeśli ich nie spełnia:

- `resolution.kind` to `"dice-sum"`, bo tylko suma rzutu ma margines względem obrony lub trudności.
- `resolution.outcomes` jest zadeklarowane i odczytywane przez `by: "margin"`, czyli o ile rzut przekracza obronę lub trudność.
- `attackRoll.dice` to jedna kość.
- `attackRoll.naturals` ma wartość `none` zarówno dla `max`, jak i `min`. Zamiast tego pozwól, aby naturalny wynik przesuwał przedziały przez `resolution.outcomes.naturals: "shift"`.
- Nie ma `criticalFrom`.

Każdy przedział jest odczytywany według flag, a nie nazwy:

| Przedział | Atak oznacza | Obrażenia przy podstawowym rzucie obronnym |
| --- | --- | --- |
| Krytyczny i sukces | trafienie krytyczne | brak obrażeń |
| Sukces | trafienie | połowa, zaokrąglona w dół |
| Porażka | pudło | całość |
| Krytyczny i porażka | pudło | podwójne |

Walka z rzutem obronnym używa tej samej kości co atak (`attackRoll.dice`), więc te same przedziały odczytują też rzuty obronne. Wynik rzutu obronnego wynika z jego przedziału, więc każda reguła sprawdzająca, czy rzut się powiódł, widzi odpowiedź przedziału. Legendary Resistance zamienia porażkę w zwykły sukces, więc podstawowy rzut obronny oznacza połowę obrażeń. Evasion oznacza brak obrażeń przy dowolnym sukcesie i połowę przy dowolnej porażce. `failedBy` rzutu obronnego nadal odczytuje liczbowy margines, a nie przedział, więc naturalne 20, które podnosi porażkę do przedziału sukcesu, nie zmienia tego, ile zabrakło w rzucie. Modyfikatory obrażeń wynikające ze stanów są stosowane po podstawowym podziale, tak jak po `half`.

`onSuccess: "basic"` to nowa wartość rzutu obronnego. Występuje obok `none`, `half` i `negates` w `save` akcji lub wpisu oraz obok `none` i `half` we własnym rzucie obronnym klauzuli `plus`. Zostaje odrzucona, jeśli `attackRoll.outcomes` nie ma wartości `"resolution"`.

`critical: "double-total"` zadaje dwa razy tyle, ile wypadło dla ciosu, łącznie z kośćmi i stałą częścią, dla pierwszej wartości i każdej klauzuli `plus`. Podwaja przeskalowaną sumę, podczas gdy `double-dice` rzuca ponownie tylko kośćmi i pozostawia stałą część bez zmian. Własne modyfikatory obrażeń atakującego też się podwajają, dodatnie i ujemne, ale redukcje obrażeń celu nie. Klauzula występująca tylko przy trafieniu krytycznym nie jest podwajana ponownie. Działa z przełącznikiem lub bez niego.

Zdarzenie ataku wskazuje przedział ostatecznego wyniku, a dziennik walki wypisuje ten przedział zamiast "hit", "miss" lub "critical". Gdy efekt zmienia wynik po rzucie, na przykład Adamantine zamienia trafienie krytyczne w zwykłe, zdarzenie wskazuje przedział zestawu zasad dla nowego wyniku lub nie wskazuje żadnego, jeśli żaden nie pasuje. `outcome` zdarzenia nadal ma wartość `hit`, `miss` lub `critical`.

Zdarzenie rzutu obronnego wskazuje przedział wyrzuconego wyniku. Gdy Legendary Resistance zamienia nieudany rzut obronny w sukces, zdarzenie zachowuje wyrzucony przedział, a w dzienniku pojawia się po nim wiersz Legendary Resistance.

Testy przeciwstawne odczytują te same przedziały. Test z `defenderDc`, `onCriticalWin` lub `onCriticalLoss` odczytuje różnicę względem tej liczby według tych przedziałów: krytyczny sukces może dać więcej niż sukces, a krytyczna porażka może nałożyć stan na wykonawcę. Zobacz [Rzut przeciw własnemu DC celu](#rolled-against-the-targets-own-dc).

Tak wyglądają stopnie powodzenia zasad 2e Remaster, gdzie naturalne 20 lub naturalne 1 przesuwa wynik o jeden przedział:

```json
"resolution": {
  "kind": "dice-sum",
  "dice": { "count": 1, "sides": 20 },
  "outcomes": {
    "by": "margin",
    "naturals": "shift",
    "tiers": [
      { "id": "critical_success", "label": "Critical success", "atLeast": 10, "success": true, "critical": true },
      { "id": "success", "label": "Success", "atLeast": 0, "success": true },
      { "id": "failure", "label": "Failure", "atLeast": -9 },
      { "id": "critical_failure", "label": "Critical failure", "critical": true }
    ]
  }
},
"combat": {
  "kind": "attack-vs-defense",
  "attackRoll": {
    "dice": { "count": 1, "sides": 20 },
    "naturals": { "max": "none", "min": "none" },
    "critical": "double-total",
    "outcomes": "resolution"
  }
}
```

Rzut obronny zapisany jako `{ "save": "reflex", "difficulty": 20, "onSuccess": "basic" }` oznacza wtedy brak obrażeń przy krytycznym sukcesie, połowę przy sukcesie, całość przy porażce i podwójne obrażenia przy krytycznej porażce. Efekty nakładane na cel przez przedział, takie jak stan o jednej wartości przy porażce i wyższej przy krytycznej porażce, zapisuje się przez `on` (zobacz [Stany z wartością](#conditions-with-a-value)).

### Walka rzucana pulami: `dice-pool`

Zestaw `dice-pool` liczy sukcesy zamiast sumować kości, a jego walki też mogą tak działać. `"kind": "dice-pool"` wymaga, aby `resolution.kind` miało wartość `"dice-pool"`, i odczytuje kartę tak, jak już robią to twoje testy puli: **każda liczba dodawana przez rzut to liczba kości, a każda liczba, którą rzut musi osiągnąć, to liczba sukcesów.** Nic więc nie zmienia nazwy:

- Liczba trafienia (wiersza ataku, `toHit` listy zdolności, akcji stworzenia) to pula rzucana przez atak. Kość, próg, który musi osiągnąć kość, oraz wyniki, przy których kości liczą się podwójnie, eksplodują, anulują sukcesy i dają krytyczną porażkę, pochodzą z twojego `resolution`. Tor ran wskazany w `resolution.penaltyFrom` odejmuje swoją karę od puli, tak jak w teście.
- `defense` to liczba sukcesów wymagana przez atak, nigdy mniejsza niż jeden. Dodaje się do niej modyfikator `defense` ze stanu oraz osłonę (`cover.bonus` lub `cover.threeQuarters`).
- Każdy sukces ponad wymagane dodaje jedną kość obrażeń. Krytyczna porażka chybia, niezależnie od zliczonych sukcesów. Nie ma trafień krytycznych: mocne trafienie jest warte swoich dodatkowych kości.
- Liczba rzutu obronnego to jego pula, a trudność to wymagane sukcesy. Test przeciwstawny rzuca test każdej strony jako pulę i wygrywa strona z większą liczbą sukcesów.
- Modyfikator ataków, rzutów obronnych lub testów ze stanu to dodawane lub odejmowane kości, więc jest liczbą `flat`: modyfikator rzucany (`dice`) jest odrzucany.
- Obrażenia to kości twojego rodzaju: `dice` ilości (stworzenia, wpisu) określa, ile ich jest, i musi używać twojej kości, a część `flat` to automatyczne sukcesy, nigdy nierzucane. Z kolumny kości obrażeń wiersza ataku odczytuje się liczbę kości, `damage.ability` dodaje wartość tego atrybutu jako kości, a `damage.bonus` dodaje automatyczne sukcesy. `perCostStep` i `scales` dodają kości, jak zawsze. Leczenie i punkty tymczasowe to ilości sumowane jak wcześniej.
- Inicjatywa jest sumą (`initiative.dice` i `modifier`) albo pulą, jeśli o nią poprosisz (`initiative.pool`, niżej), a reguła umierania zachowuje własne kości.

To, co walka pulami rzuca poza tym, określa jej blok `pool`:

```json
"pool": {
  "advantage": true,
  "damageTarget": 6,
  "soak": { "roll": true, "byKind": { "knock": { "abilityMod": "sinew" } } }
}
```

- `advantage`: czy rzut przechylony przez ułatwienie lub utrudnienie jest wykonywany dwa razy z zachowaniem tego z większą liczbą sukcesów (krytyczna porażka liczy się jako mniej niż każdy rzut bez krytycznej porażki). Bez tego walka rzuca raz, niezależnie od stanu.
- `damageTarget`: próg pojedynczej kości dla kości obrażeń i pochłaniania. Po pominięciu – domyślny próg twojego rozstrzygania. Te kości liczą raz każdy wynik równy progowi lub wyższy i nic poza tym: nic się na nich nie podwaja, nie eksploduje, nie anuluje ani nie daje krytycznej porażki.
- `soak`: co cel odejmuje od obrażeń trafienia, według rodzaju obrażeń. `all` to odwołanie do wartości dla dowolnego rodzaju, a `byKind` – po jednym dla każdego rodzaju twojego toru zdrowia, z pierwszeństwem przed `all` dla swojego rodzaju; rodzaj niewskazany przez żadne z nich nie jest pochłaniany. Przy `"roll": true` cel rzuca tyloma kośćmi przeciw progowi obrażeń, a każdy sukces odejmuje jeden. Przy `"roll": false` liczba jest odejmowana od kości obrażeń przed rzutem, więc nigdy nie dotyka automatycznych sukcesów, które pochłanianie rzucane odejmuje jak wszystkie inne. Nic nie spada poniżej zera i nic nie jest rzucane, by pochłonąć cios, który nic nie zliczył. Stworzenie podaje własne liczby jako `soak: { "all": 1, "byKind": { "knock": 3 } }`, co wymaga `soak` w bloku, określającego sposób pochłaniania. Odporność, podatność, niewrażliwość i `resist-all` działają po pochłonięciu, na to, co zostało.
- `hardness`: odwołanie do wartości twardości walczącego, gdy inicjatywa jest liczbą przesuwaną atakami. Zobacz [Pancerz i efekty założonych przedmiotów w walce](ruleset-items.md#armor-and-worn-effects-in-a-fight).

Obrażenia każdego celu są rzucane osobno dla niego, bo to, co trafienie uzyskało ponad wymagane sukcesy, i to, co cel pochłania, należą do niego. Drugi składnik ciosu i efekt dodatkowy to osobne pule obrażeń własnego rodzaju, bez dodatkowych kości z trafienia. Menu prognozuje pulę dokładnie: szansę osiągnięcia wymaganych sukcesów i wartość kości obrażeń po tym, co pochłonie pierwszy cel.

Tak zapisano Gravewatch: jego strażnicy rzucają cechą i umiejętnością zawodową, pochłaniają stłuczenia przez Sinew, a rozdarć wcale, mogą wydać jeden punkt Resolve na turę i rzucają inicjatywą ponownie w każdej rundzie.

**Deklarowanie w odwrotnej kolejności nie jest zaimplementowane.** W niektórych systemach wszyscy deklarują akcje, zanim ktokolwiek zacznie działać, od najwolniejszego. W walce, w której każdy walczący wybiera jedną akcję, gdy nadchodzi jego tura, wcześniejsza deklaracja nie zmienia niczego, co odczytuje jakakolwiek reguła, więc klucz nie miałby czego określać.

### Walka rzucana kośćmi symbolicznymi: `symbol-pool`

Zestaw `symbol-pool` odczytuje symbole zamiast liczb i tak samo mogą działać jego walki, więc Engine prowadzi całą walkę bez pytania Mistrza Gry, co kupił symbol przewagi. `"kind": "symbol-pool"` wymaga, aby `resolution.kind` miało wartość `"symbol-pool"`, i odczytuje arkusz tak, jak już robią to twoje testy symboliczne:

- Liczba trafienia to kości atakującego. W arkuszu liczba wiersza ataku to jego atrybut i rangi umiejętności razem: większa wartość określa, iloma kośćmi się rzuca, a mniejsza – ile z nich się ulepsza, tak jak `pool.build: "larger-upgraded"` buduje test. Akcja stworzenia podaje to przez `toHit` (swoje kości) i `upgrades` (ile z nich zostaje ulepszonych), co wymaga puli z kością `upgrade`, która nie jest budowana przez `sum`.
- `defense` to liczba kości trudności rzucanych przeciw kościom atakującego. `defense` stworzenia to jego własna liczba tych kości. Osłona i modyfikator `defense` ze stanu dodają kości trudności.
- Modyfikator ataków, rzutów obronnych lub testów ze stanu oraz kara za rany wskazana w `penaltyFrom` dają kości wzmocnienia, gdy pomagają, i kości przeszkody, gdy utrudniają, więc są liczbami `flat`: modyfikator rzucany (`dice`) jest odrzucany. Rzut z utrudnieniem (daleki zasięg, utrudnienie ze stanu) otrzymuje jedną kość przeszkody więcej, a rzut z ułatwieniem – jedną kość wzmocnienia więcej.
- Sukcesy netto (w liczbie twojego `success.needed`) zapewniają trafienie. Liczba rzutu obronnego to jego kości, a trudność to kości przeciwko nim; test przeciwstawny rzuca kości każdej strony i wygrywa większa liczba sukcesów netto. Inicjatywę można rzucać jako pulę (`initiative.pool`): jej sukcesy netto dają wartość.
- Obrażenia są sumowane tak jak w walce `attack-vs-defense`. Każdy sukces netto dodaje do trafienia `damage.perSuccess` (jeden): każdy sukces (`"counts": "all"`) lub tylko te ponad wymagane do trafienia (`"beyond"`), a pochłanianie celu odejmuje się od całego ciosu, nigdy poniżej zera.
- Nic nie daje krytycznej porażki i nic nie podwaja rzutu obrażeń. Trafienie krytyczne kupuje się za symbole.

Działanie symboli określa blok `symbols`:

```json
"symbols": {
  "damage": { "perSuccess": 1, "counts": "all" },
  "soak": { "all": { "derived": "soak" } },
  "spends": [
    { "id": "boost", "label": "Boost an ally", "by": "attacker", "symbol": "a", "cost": 1, "boost": { "dice": 1, "on": "attacker-ally" } },
    { "id": "crit", "label": "Critical", "by": "attacker", "symbol": "a", "cost": 2, "when": "hit", "critical": true, "condition": { "id": "injured", "on": "target", "rounds": 3 } },
    { "id": "triumph", "label": "Triumphant blow", "by": "attacker", "symbol": "t", "cost": 1, "when": "hit", "critical": true, "damage": 2 },
    { "id": "strain", "label": "Overextend", "by": "target", "symbol": "h", "cost": 2, "track": { "id": "strain", "by": 1, "on": "attacker" } },
    { "id": "setback", "label": "Opening", "by": "target", "symbol": "h", "cost": 1, "setback": { "dice": 1, "on": "attacker" } },
    { "id": "despair", "label": "Weapon slips", "by": "target", "symbol": "d", "cost": 1, "condition": { "id": "disarmed", "on": "attacker" } }
  ]
}
```

- `soak`: to, co cel odejmuje od każdego trafienia, odczytywane z jego arkusza. `all` to odwołanie do wartości dla dowolnego rodzaju obrażeń, a `byKind` – po jednym dla każdego rodzaju twojego toru zdrowia, z pierwszeństwem przed `all` dla swojego rodzaju. Stworzenie podaje własne jako `soak: { "all": 2 }`, co wymaga zadeklarowania tego `soak`.
- `spends`: do 16 efektów, które kupuje symbol pozostały po anulowaniu w rzucie ataku. Liczba `cost` symboli `symbol` kupuje efekt raz, a `max` (jeden) określa, ile razy można go kupić w jednym rzucie; efekt dający `condition` lub `critical` działa raz, więc jego `max` pozostaje równe jeden, a żadne dwa efekty nie nakładają tego samego stanu (ani dwóch z jednej grupy `oneAtATime`) na tę samą osobę w tym samym rzucie. Efekt nie zostaje kupiony, jeśli niczego by nie zrobił: jego stan nie zostałby nałożony (jest blokowany lub posiadacz ma już stan tego rodzaju) albo na jego torze nie ma miejsca na cały krok w danym kierunku (miejsce mógł już wykorzystać wcześniejszy efekt z tego samego rzutu). `by` określa, która strona wybiera efekt: atakujący wydaje sprzyjające mu symbole (przewagę, triumf), a cel te sprzyjające celowi (zagrożenie, rozpacz). Dany symbol wydaje jedna strona, a efektu nigdy nie kupuje się za sukcesy, które już zapewniają trafienie i zwiększają jego obrażenia.
- `when`: efekt kupuje się tylko przy `hit`, tylko przy `miss` albo przy obu (`any`, domyślnie). `damage` (obrażenia dodawane do trafienia przed pochłanianiem) i `critical` (trafienie jest krytyczne, więc działa klauzula z `onCritical`, a dziennik to odnotowuje) wymagają `"when": "hit"` i `"by": "attacker"`.
- Działanie kupionego efektu, dowolne z następujących: `condition` nakłada na kogoś jeden z twoich stanów, na `rounds` lub dopóki coś go nie zakończy; `track` przesuwa zwykły bieżący tor o `by` (napięcie, stres), nigdy tor zdrowia; `boost` i `setback` dodają tyle kości do następnego rzutu wykonanego w tej walce przez osobę, której dotyczą, a ten rzut je zużywa. `on` to `attacker`, `target`, `attacker-ally` lub `target-ally`; sojusznik to następna osoba danej strony, która będzie miała turę, a efekt bez dostępnego takiego sojusznika nie jest kupowany.
- `worth`: opcjonalne, wartość kupowanego efektu w punktach obrażeń według AI. Bez tego Engine oblicza ją na podstawie działania: obrażenia są warte tyle, ile wynoszą, stan jest wart dwa, kość w następnym rzucie nieco ponad pół, a krok toru pół – przeciw drugiej stronie lub dla własnej strony wybierającego, gdy obniża tam tor albo dodaje kości wzmocnienia. Efekt nic niewarty dla wybierającego nigdy nie jest kupowany.

Engine kupuje dla każdej strony efekty warte najwięcej za posiadane przez nią symbole, zarówno dla graczy, jak i przeciwników, i wypisuje każdy w dzienniku. Gracz może zamiast tego wybierać samodzielnie: po zaznaczeniu na ekranie walki **Choose my own symbol spends** (samodzielny wybór wydawania symboli) rzut, który zostawia coś do kupienia granemu przez niego członkowi drużyny, czeka, aż gracz wybierze efekty po jednym, przyjmie wybór Engine dla reszty lub zrezygnuje z dalszego wydawania. Jego wybór podlega tym samym zasadom co wybór Engine (koszt, `max`, `when` i to, co mogłoby zadziałać), a Engine nadal wybiera za wszystkich pozostałych. Zestaw zasad nie potrzebuje do tego żadnych zmian. Niewydane przez nikogo symbole pozostają przy rzucie do opisania przez Mistrza Gry. Prognoza menu uwzględnia każdy możliwy wynik rzutu: szansę trafienia i obrażenia trafienia z jego sukcesami i kupionymi efektami, po pochłanianiu. AI ocenia według tego każdy atak, odejmując koszt efektów, które mogłaby kupić druga strona.

**Co pozostaje Mistrzowi Gry.** Koszt efektu kupowanego za symbole należy do zestawu zasad, a nie do poszczególnej broni, więc broń z własnym progiem trafienia krytycznego zapisuje się jako efekt wspólny dla zestawu; rzut w tabeli trafień krytycznych wykonuje Mistrz Gry. Przewaga w rzucie obronnym, teście lub teście przeciwstawnym niczego nie kupuje: wydaje się tylko symbole z rzutu ataku. Ulepszanie kości trudności w walce nie jest zaimplementowane.

### Minimalne kości obrażeń

Walka pulami może zachować kości nawet przeciw silnemu pochłanianiu, tak jak **Overwhelming** z Exalted:

```json
"damage": { "minimum": { "derived": "overwhelming" } }
```

To jest `combat.damage.minimum`, odwołanie do wartości odczytywane z bieżącej karty **atakującego**. Gdy statyczne pochłanianie odejmie kości od pierwszej puli obrażeń trafienia, pula jest podnoszona co najmniej do tej liczby. To pełne kości, zaokrąglone w dół i ograniczone przez zero i `resolution.pool.max`, a nie automatyczne sukcesy: każda pozostała kość może zawieść. Rzucane pochłanianie nadal odejmuje sukcesy po rzucie obrażeń; nie zmniejsza puli kości, więc minimum nie chroni przed nim sukcesów. Odporność i niewrażliwość nadal działają. Ciosy wydające inicjatywę ignorują minimum, tak jak ignorują obrażenia broni i pochłanianie; ciosy zabierające inicjatywę go używają.

Broń może zastąpić wspólne minimum przez `item.attack.damage.minimum`. Przyjmuje te same odwołania do wartości na posiadaczu albo `{ "stat": "overwhelming" }` dla jednej z własnych liczbowych statystyk przedmiotu. Zadeklarowane zero także zastępuje wspólne minimum. Różni się to od istniejącego `floor` broni, który gwarantuje określone obrażenia po pochłonięciu. Dodatkowe klauzule obrażeń i efekty dodatkowe nie otrzymują kolejnego minimum. Zapis walki i dziennik pokazują rozstrzygnięte minimum obok kości. Zarówno klucz walki, jak i klucz broni wymagają w pakiecie **Capability API 1.146**, także dla broni w zewnętrznych plikach katalogów.

### Trafienie, które oszałamia

```json
"daze": {
  "over": { "abilityScore": "stamina" },
  "measure": "damage",
  "condition": "dazed",
  "text": "The blow leaves them reeling until their next turn passes."
}
```

`combat.daze` jest przeznaczone dla walk pulami. `over` odczytuje bieżącą kartę **celu** bezpośrednio przed trafieniem. Jedno trafienie musi zadać **ściśle więcej** obrażeń niż ta liczba, po pochłanianiu, rzutach obronnych i odporności. Jego klauzule obrażeń liczą się razem; osobne trafienia nigdy nie sumują się na potrzeby oszołomienia. Na torze zaznaczanym za cios trafienie zadające obrażenia liczy się jako jeden poziom. Cios zabierający inicjatywę zamiast zdrowia nie może oszołomić. `measure` to obecnie tylko `"damage"`.

Cel pomija dokładnie swoją następną turę. Kolejne oszałamiające trafienia przed tą turą nie dodają kolejnych pominięć. Pominięta tura nadal przesuwa zegary stanów i inne rozliczenia tury, łącznie ze zmianami rund i ponownym rzutem inicjatywy. Zapisanie i ponowne wczytanie walki zachowuje oczekujące pominięcie. `condition`, jeśli występuje, wskazuje zadeklarowany stan karty. Walka oznacza nim cel, dopóki pominięta tura nie minie albo walka się nie skończy. Stan już obecny pozostaje na miejscu; niewrażliwość na stan zapobiega oznaczeniu, ale nie pominięciu. `text` to opcjonalna narracja, a nie kolejny efekt. Dziennik i kontekst walki dla Mistrza Gry zapisują trafienie i pominięcie. Klucz wymaga **Capability API 1.147**.

### Cel wybiera rodzaj rany

Dodaj `remap` do istniejącego mapowania `combat.damageKinds`; zachowaj jego `default`, `byType` i `marks`:

```json
"damageKinds": {
  "default": "bashing",
  "byType": { "bullet": "lethal", "fire": "aggravated" },
  "marks": "per-point",
  "remap": [
    { "when": { "field": "vampire" }, "from": "lethal", "to": "bashing", "tags": ["firearm"] }
  ]
}
```

Walka pulami najpierw wybiera rodzaj ataku według jego zwykłego mapowania, a potem odczytuje `when` każdego przemapowania na **celu**. Liczba różna od zera włącza regułę. `from` i `to` muszą być rodzajami na torze ran zdrowia. Wygrywa pierwsza pasująca reguła; przemapowania nie łączą się w łańcuchy. Można ich podać najwyżej 12. Z `tags` co najmniej jeden musi pasować do ataku: broń już ma `item.tags`, a mechanika katalogu i obrażenia stworzeń już mają `qualities`. Te nazwy pochodzą z `items.tags`. Bez `tags` może pasować każdy atak tego rodzaju. Nie potrzeba nowego pola tagów ataku.

Wynikowy rodzaj decyduje zarówno o **pochłanianiu**, jak i o znacznikach ran. Śmiertelne trafienie z broni palnej może więc wobec wampira stać się obuchowym i używać pochłaniania obuchowego; ta sama broń palna wobec kogoś innego albo ostrze wobec tego wampira zachowuje swój zwykły rodzaj. Pierwotny _typ_ obrażeń ataku nie zmienia się na potrzeby odporności i niewrażliwości. Każda klauzula obrażeń używa własnego rodzaju i tagów ataku. Zapis walki i dziennik pokazują pierwotne i przemapowane rodzaje, a prognoza obrażeń odczytuje tę samą regułę. Zwykłe stworzenie bez karty może spełnić stałe odwołanie, ale nie może dostarczyć wartości z karty dla tych reguł; daj mu w tym celu kartę stworzenia. Tylko nowy klucz `remap` wymaga **Capability API 1.148**; starsze mapowania rodzajów obrażeń zachowują dotychczasową zgodność.

### Inicjatywa przesuwana atakami

Niektóre systemy pul utrzymują inicjatywę jako liczbę przez całą walkę i pozwalają atakom ją przesuwać: jeden sposób ataku odbiera ją celowi, inny wydaje inicjatywę atakującego jako obrażenia, a kto spadnie do ustalonej granicy, ulega załamaniu. Walka `dice-pool` może to wyrazić (Capability API 1.48):

```json
"initiative": {
  "pool": { "abilityMod": "nerve" },
  "plus": 3,
  "resource": {
    "base": 3,
    "styles": [
      { "id": "press", "label": "Press", "takes": { "gain": 1 } },
      { "id": "telling", "label": "Telling blow", "spends": { "onMiss": [[0, 1], [6, 2], [11, 3]] } }
    ],
    "crash": { "at": 0, "condition": "reeling", "bonus": 5, "recoverAfter": 3 }
  }
}
```

- **Otwarcie.** Na początku walki każdy rzuca `pool` kośćmi, a sukcesy plus `plus` dają jego wartość, więc `resource` wymaga `pool`: zsumowane kości wyznaczają kolejność, a nie liczbę kości. `initiativeModifier` stworzenia to jego pula, bo każda liczba dodawana w walce pulami to kości. Wartość jest zachowywana: nigdy nie rzuca się nią ponownie (`each` obok `resource` jest odrzucane), a na początku każdej rundy kolejność jest sortowana według bieżących wartości.
- **Style.** Każdy atak (wiersz ataku, zdolność lub wpis katalogu z rzutem na trafienie zadający obrażenia, akcja stworzenia, która to robi, oraz akcja złożona z innych akcji) jest oferowany raz dla każdego stylu, a gracz wybiera styl przed celem. Najwyżej cztery, każdy albo zabiera, albo wydaje, i co najmniej jeden zabiera. Wybór niewskazujący stylu jest wykonywany w pierwszym; wybór stylu, w którym atak nie jest oferowany, jest odrzucany. Atak zachowuje styl, w którym go wykonano, do swojego końca, nawet gdy odpowiedź zmieni wartość wykonawcy, zanim cios dosięgnie celu.
- **Styl zabierający.** Przy trafieniu obrażenia rzuca się jak zwykle (dodatkowe kości z trafienia, kości broni, pochłanianie według rodzaju, automatyczne sukcesy), a zliczony wynik jest odejmowany od wartości celu zamiast od jego zdrowia. Atakujący zyskuje całość plus `gain`.
- **Styl wydający.** Oferowany tylko wtedy, gdy wartość atakującego jest powyżej granicy załamania (0, gdy nie podasz `crash`), i nigdy dla akcji złożonej z innych akcji, bo wartość wydaje się na jeden cios. Przy trafieniu obrażenia to wartość atakującego z chwili ataku, rzucana jako kości przeciw progowi obrażeń, i nic poza tym: bez kości broni, bez dodatkowych kości z trafienia, bez automatycznych sukcesów, bez pochłaniania. Zaznacza zdrowie własnym rodzajem obrażeń ataku. Po zakończeniu ataku wartość, która gdziekolwiek trafiła, wraca do `base`, a wartość, która nigdzie nie trafiła, traci tyle, ile określa `onMiss` dla wartości, z którą wykonano atak (tabela progów: pary `[at least, lose]`, rosnąco; poniżej pierwszego progu nic).
- **Załamanie.** Wartość, która spadnie do `crash.at` lub niżej, oznacza załamanie: na walczącego zostaje nałożony `condition` (jeden z twoich stanów, opcjonalny), a ten, kto go tam zepchnął, zyskuje `bonus`. Chybienie, które załamuje samego wykonawcę, nikomu nie daje premii. Załamany walczący nie może wydawać. Załamanie ustępuje, razem ze stanem, gdy jego wartość znów wzrośnie powyżej granicy, po `recoverAfter` jego własnych tur (jego wartość wraca do `base` na początku tej tury) oraz gdy walka się skończy, jakkolwiek się skończy. Ktoś, czyj rzut otwierający jest na granicy lub poniżej, zaczyna walkę załamany. `base` musi być powyżej `crash.at`, inaczej powrót do tej wartości ponownie by go załamał.

Menu pokazuje osobną prognozę każdego stylu: szansę trafienia oraz to, co zabrałby styl zabierający, lub obrażenia, które zadałby styl wydający. Panel statusu pokazuje wartości wszystkich, a dziennik podaje każdą zmianę i jej przyczynę: "Ada gains 5 initiative for crashing Rats, and is on 14." Mechanizm wyboru Engine ocenia cios zabierający z wyprzedzeniem o jedną turę: zabranie, a potem wydanie, wobec wydania teraz i ponownie od wartości bazowej.

### Co walka odczytuje z `mechanics`

`kind` określa, czy `amount` to obrażenia czy leczenie; wszystko oznaczone `reaction` jest pomijane w menu, podobnie jak wpis `utility`, chyba że zmienia możliwości samej tury (zob. niżej). `attackRoll` wymusza rzut przeciw obronie celu z `toHit` listy; `autoHit` całkowicie go pomija. `save` wykonuje własny rzut obronny celu przeciw `saveDifficulty` listy, a `onSuccess` określa, czy sukces pozostawia połowę, czy nic. `targetCount` określa dozwoloną liczbę celów. Zdolność bez rzutu ataku (obszar, przeciw któremu wszyscy się bronią, lub coś, co trafia) rzuca kośćmi RAZ dla wszystkich, a zdolność rzucająca na trafienie każdego celu rzuca obrażenia ponownie przy każdym trafieniu. `applies` nakłada stany na objęte cele, każdy z `duration`: `instant` (bez własnego zegara: trwa, dopóki coś go nie zdejmie), `until-save` (wymaga obok `saveEnds`) lub `{ "rounds": n }`, oraz opcjonalnym `saveEnds` wskazującym rzut obronny i powtarzanie przy `turn-end` lub `turn-start`. Rundy odliczają własne tury posiadacza w chwili zakończenia każdej z nich; `{ "rounds": 1, "at": "turn-start" }` odlicza je na początku każdej, co wyraża "do początku twojej następnej tury". `"of": "source"` (Capability API 1.119) odlicza zamiast tego tury tego, kto nałożył stan, zaczynając od jego następnej, co wyraża "do końca twojej następnej tury" w odniesieniu do kogoś innego. `{ "duration": { "rounds": 1, "of": "source" }, "endsAfter": "attacked" }` z Guiding Bolt daje ułatwienie następnemu rzutowi ataku przeciw celowi przed końcem następnej tury rzucającego. Jeśli źródło opuści walkę, rundy liczą się we własnych turach posiadacza. `delays` stanu bojowego (Capability API 1.120) wstrzymuje to, czego używa posiadacz: akcja z jednego z jego `catalogs`, opłacona jego `budget`, rzuca kością o `chance.sides` ściankach, a przy wyniku `chance.atLeast` lub wyższym jeszcze nie następuje. Na początku następnej tury posiadacza zostaje dokończona z tym samym budżetem i przebiega tak, jak by przebiegła, łącznie z odpowiedziami, a jeśli posiadacz nie może działać lub nie ma nic z tego budżetu, przepada. Koszt i tak pozostaje zużyty. Slow z 5e to `"delays": { "catalogs": ["spells"], "budget": "action", "chance": { "sides": 20, "atLeast": 11 } }`. `endsAfter` zdejmuje stan po pierwszym `own-attack` (następnym rzucie ataku posiadacza), `attacked` (następnym rzucie ataku wykonanym przeciw posiadaczowi) lub `own-save` (następnym rzucie obronnym posiadacza), niezależnie od jego zegara, więc `{ "duration": { "rounds": 1 }, "endsAfter": "own-attack" }` oznacza "przy jego następnym ataku przed końcem jego następnej tury". Stan trwający jeden atak trwa przez cały atak, łącznie z obrażeniami, a nowy stan nałożony przez ten sam cios zostaje. Oba wymagają Capability API 1.45. `temporary` przyznaje tymczasowe punkty puli zdrowia; nie kumulują się – pozostaje większy bufor. `scales` zwiększa wielkość o dodatkowe KOŚCI z tabeli dla odczytanej wartości. `cost` jest płacony przez własne polecenie `use` karty, a `budget` zastępuje domyślną część ekonomii akcji.

`plus` to do trzech DODATKOWYCH wielkości tego samego ciosu, obok `amount`, każda z osobnym rzutem i typem ("and 2d6 fire"). Składnik ma postać `{ "dice": "2d6", "flat": 1, "type": "fire" }` i może mieć własny `save`, `{ "save": "con_save", "difficulty": 13, "onSuccess": "none" | "half" }`, który CEL wykonuje niezależnie od pozostałych wymagań akcji: `none` usuwa cały ten składnik przy sukcesie, `half` pozostawia połowę, a reszta ciosu pozostaje niezmieniona. Bez `difficulty` używa liczby własnego rzutu obronnego akcji, a następnie `saveDifficulty` listy. Trafienie krytyczne podwaja kości każdego składnika według tej samej zasady co pierwszą wielkość; składnik bez `type` ma własny rodzaj obrażeń ciosu, a cały cios nadal oznacza JEDEN test koncentracji z sumą obrażeń i jeden test powalenia. Składnik wymaga bazowego `amount`; `heal` nie może mieć takich składników.

```json
{
  "kind": "attack",
  "attackRoll": true,
  "amount": { "dice": "1d8" },
  "damageType": "piercing",
  "plus": [{ "dice": "2d6", "type": "fire" }]
}
```

Trzy klucze określają wpływ wpisu na ekonomię samej tury; wpis `utility` deklarujący którykolwiek z nich jest oferowany zamiast pomijany:

- `free`: nie zużywa żadnego budżetu. Nadal płaci wskazany `cost` i nie może jednocześnie wskazywać `budget`.
- `gives`: `[{ "budget": "action", "count": 1 }]`, do czterech. W chwili użycia zwiększa te budżety, ograniczając ich wynik do pojemności tury powiększonej o przyznany dodatek, więc niczego nie można zachować na późniejszą turę.
- `standard`: `{ "actions": ["dash", "disengage", "hide"], "budget": "bonus" }`. Posiadacz może wykonywać te akcje standardowe za TEN budżet. Są oferowane obok zwykłych jako `standard:<id>@<budget>`, a sam wpis nie pojawia się w menu, gdy jest wyłącznie tym uprawnieniem, ponieważ uprawnienia się nie wykonuje.

Dwa kolejne klucze określają koszt ataku lub użycia (Capability API 1.856). Trafiają do każdego wpisu wybieranego z menu oraz do `use` przedmiotu:

- `actions`: liczba całkowita od 1 do 10 określająca, ile budżetu zużywa jedno użycie. Domyślnie jeden. Cały koszt pochodzi z jednego budżetu: własnego budżetu wpisu (jego `budget` lub budżetu listy) albo jednego budżetu oferowanego mu przez `grants` stanu. Dodatkowe akcje dodane przez stan do własnego budżetu wpisu liczą się do kosztu. Przyznany budżet jest osobny i nigdy nie dodaje się do własnego, więc dwa punkty w jednym i jeden w drugim nie opłacają użycia za trzy. Użycie jest oferowane tylko wtedy, gdy budżet mieści cały koszt. Nie można zapisać tego klucza obok `free`, we wpisie dającym tylko uprawnienie `standard` lub `hiding`, bo nikt go nie wykonuje, ani obok `rescue` bez `budget`, bo nic nie mogłoby go opłacić. Własna liczba wpisu ma pierwszeństwo przed kolumną `actions` listy.
- `lighter: true`: atak wykonany tym wpisem przyjmuje stopnie `lighter` z `combat.attackRoll.multipleAttack` zamiast zwykłych. Jest odrzucany, jeśli tych stopni nie zapisano. `attack` przedmiotu przyjmuje ten sam klucz.

Zobacz [Kolejne ataki i akcje o większym koszcie](#later-attacks-and-actions-that-cost-more).

Wpis nowego rodzaju `kind: "rider"` jest PASYWNY: nikt go nie wykonuje, nigdy nie ma go w menu i automatycznie dodaje kolejny składnik obrażeń do pierwszego kwalifikującego się trafienia w danym okresie. Zawiera `rider` i nic innego, co można wykonywać:

```json
{
  "kind": "rider",
  "rider": {
    "on": "hit",
    "sources": ["attacks"],
    "requires": { "column": "finesse" },
    "when": ["advantage", "ally-adjacent-no-disadvantage"],
    "oncePer": "turn",
    "amount": { "dice": "1d6" }
  },
  "scales": {
    "from": { "field": "level" },
    "table": [
      [1, 0],
      [3, 1]
    ]
  }
}
```

`sources` wskazuje listy ataków, z których pochodzi, a `requires` jedną kolumnę ich wierszy o wartości prawdziwej, więc dodatkowy efekt działający tylko z niektórymi broniami określa je bez znajomości pojęcia broni przez Engine; pominięcie obu oznacza każde trafienie posiadacza. Broń trzymana z torby nie jest wierszem, więc `weapons` (Capability API 1.70) wskazuje także tagi przedmiotów, przy których efekt działa: `"weapons": { "tags": ["finesse",
"ranged"] }` działa przy trafieniu trzymaną bronią z którymkolwiek z tych tagów, łącznie z uderzeniem drugą ręką. Wskazanie tylko `weapons` nie działa przy żadnym wierszu, a wskazanie tylko wierszy nie działa przy żadnej trzymanej broni. `when` oznacza DOWOLNY z warunków: `advantage` to ostateczna przewaga rzutu ataku, a `ally-adjacent` to stojący sojusznik atakującego zdolny do działania, oddalony od celu o najwyżej jedno pole na planszy lub znajdujący się gdziekolwiek bez planszy. `ally-adjacent-no-disadvantage` (Capability API 1.126) dodatkowo wymaga, aby ostateczny rzut nie był z utrudnieniem po wzajemnym zniesieniu ułatwienia i utrudnienia; przykład powyżej używa go dla Sneak Attack. `oncePer` to `turn` (odnawia się na początku każdej tury, więc uderzenie podczas cudzego działania również może go otrzymać) albo `round`. `amount` rośnie zgodnie z własnym `scales` wpisu, a `type` określa rodzaj obrażeń, domyślnie taki jak ciosu.

### Stworzenia: bestiariusz odczytywany przez walkę

Katalog deklarujący `"holds": "creatures"` zawiera przeciwników zamiast wierszy karty. Nie zasila żadnej listy, selektor edytora karty nigdy go nie oferuje, a wszystkie liczby są zapisane w kluczach już zadeklarowanych przez blok `combat`. Wymaga bloku `combat` i skali `threat`, ponieważ stworzenie należy do jednego z twoich poziomów.

```json
{
  "id": "road_trouble",
  "label": "Road trouble",
  "holds": "creatures",
  "filters": [{ "id": "tier", "label": "How bad", "type": "text" }],
  "entries": [
    {
      "id": "rust-jackal",
      "label": "Rust Jackal",
      "summary": "A lean thing that lives on the metal roads.",
      "filters": { "tier": "Pack trouble" },
      "creature": {
        "health": { "dice": "3d6" },
        "defense": 6,
        "initiativeModifier": 1,
        "speed": 16,
        "abilities": { "brawn": 1, "wits": 0, "heart": -1 },
        "tier": "pack",
        "actions": [
          {
            "id": "bite",
            "name": "Bite",
            "budget": "act",
            "toHit": 2,
            "damage": { "dice": "1d6", "flat": 1, "type": "cut" },
            "reach": 2
          },
          {
            "id": "worry",
            "name": "Worry",
            "budget": "act",
            "toHit": 2,
            "damage": { "dice": "1d4", "type": "cut" },
            "applies": [{ "condition": "shaken", "duration": { "rounds": 2 } }]
          },
          {
            "id": "snap_and_worry",
            "name": "Snap and worry",
            "budget": "act",
            "sequence": [
              { "action": "bite", "times": 1 },
              { "action": "worry", "times": 1 }
            ]
          }
        ]
      }
    }
  ]
}
```

Poniższe liczby to prosty sposób zapisania stworzenia. Stworzenie zapisane we własnych pojęciach zestawu zasad, jako `sheet`, pobiera zamiast tego `health`, `defense`, `initiativeModifier`, `speed`, `abilities`, `saves`, `checks`, `soak` i `hardness` z tej karty (zob. "Stworzenie zapisane we własnych pojęciach zestawu zasad" poniżej).

- `health`: liczba lub `{ "dice": "3d6", "flat": 2 }` rzucane raz przy tworzeniu walki. Prognoza odczytuje średnią, więc menu nigdy nie obiecuje wyniku kości, której nikt nie rzucił.
- `defense`, `initiativeModifier`, `speed`: wartość, przeciw której wykonuje się atak, dodatek do inicjatywy (albo, gdy inicjatywą rzuca się jako pulą, liczba rzucanych kości) i odległość ruchu w turze we własnej jednostce odległości.
- `abilities` i `saves`: klucze odpowiadają identyfikatorom cech i rzutów obronnych zadeklarowanych na karcie. Niewskazany rzut obronny ma wartość zero.
- `checks`: co stworzenie dodaje w teście przeciwstawnym, z kluczami będącymi identyfikatorami `combat.checks`. Niewskazany test ma wartość zero. Capability API 1.43.
- `soak`: tylko w walce `dice-pool` – co stworzenie pochłania: `all` dla dowolnych obrażeń, `byKind` dla rodzaju twojego toru zdrowia. Capability API 1.47.
- `hardness`: gdy inicjatywa jest liczbą przesuwaną atakami, cios wydający, którego kości są poniżej tej wartości, nic nie robi. Capability API 1.56.
- `speeds` i `hover`: jak porusza się poza chodzeniem (zobacz Inne sposoby poruszania się, w sekcji Pozycje). Capability API 1.113.
- `shield: true`: ma zajęte ręce, więc alternatywa `twoHanded` akcji nie obowiązuje. Capability API 1.102.
- `size`: jeden z `combat.sizes`, według identyfikatora, odczytywany przez `maxSizeAbove` testu przeciwstawnego (zobacz Rozmiary i trudności uwolnienia się). Capability API 1.103.
- `type` i `tags`: jeden z `combat.creatureTypes.types` i do ośmiu jego `tags`, według identyfikatorów, odczytywane przez testy celu (zobacz Typy stworzeń i testy celu). Capability API 1.168.
- `resist`, `vulnerable`, `immune`: typy obrażeń, dopasowywane bez wielkości liter i sprawdzane względem `combat.damageTypes`, jeśli jakieś deklarujesz. Wpis `resist` lub `immune` może też określać, co się przez niego przebija, `{ "type": "tearing", "except": ["silver"] }`: cios bronią-przedmiotem z jednym z tych tagów przedmiotów jest przyjmowany bez zmian (Capability API 1.55, zobacz [Broń w walce](ruleset-items.md#weapons-in-a-fight)), podobnie jak akcja, której `damage.qualities`, albo wpis katalogu, którego `mechanics.qualities` wskazuje jeden z nich (Capability API 1.101). `conditionImmunities` wskazuje twoje własne stany albo tor odczytywany przez twoje `combat.levels` (Capability API 1.115).
- `tier`: szczebel `combat.threat`, do którego należy stworzenie.
- `loot` (Capability API 1.63): identyfikator tabeli łupów losowanej za nie po wygranej walce (zobacz [Łupy](ruleset-items.md#loot)).
- `inventory` (Capability API 1.795): co stworzenie może mieć przy sobie na początku walki, do 16 wierszy. Każdy wiersz wskazuje jeden z twoich przedmiotów (`item`, jako `<catalog>/<entry>`) albo jedną z twoich tabel łupów (`table`), z `chance` (na sto, domyślnie 100) i `count` (liczba albo kości, domyślnie 1; tyle razy wykonuje się rzut z tabeli). `item`, który nie jest jednym z twoich przedmiotów, na przykład zaklęcie, jest odrzucany. W walce używa tego, czego może: stworzenie z `sheet` używa swoich przedmiotów tak jak członek drużyny, a zwykły blok statystyk używa przedmiotu, którego `use` zużywa go przy użyciu i nie odczytuje żadnych danych użytkownika (mikstura, olej). To, co mu zostanie, upuszcza po pokonaniu, obok swojego `loot`; jeśli ucieknie, zabiera to ze sobą. Mistrz gry może zamiast tego dać przeciwnikowi własny ekwipunek (`carrying` w starciu), który zastępuje te wiersze.
- `traits`: krótkie pary nazwy i tekstu pokazywane Mistrzowi Gry. Nigdy nie są rozstrzygane, więc wszystko zawierające liczby należy do akcji.
- `signaturePoints`: punkty zwracane na początku własnej tury, wydawane na akcje `signature`.
- `riders`: do czterech, to samo co `rider` wpisu katalogu, zapisane w bloku. Każdy ma postać `{ "id": "pack", "name": "Pack", "on": "hit", "oncePer": "turn" | "round", "amount": { "dice": "1d6" } }`, z opcjonalnym `type` i opcjonalnym `actions` wskazującym własne akcje bloku, przy których działa. Dodatkowy efekt bloku nie odczytuje list karty, więc nie ma dwóch kluczy: `sources` i `requires`. Stworzenie zapisane jako karta otrzymuje efekty dodatkowe ze swoich list, dokładnie jak postać.
- `actions`: do dwunastu, każda z własnym `id`. Akcja zawiera to, co ręcznie napisany blok statystyk (`toHit`, `autoHit`, `damage`, `save`, `applies`, `targetCount`, `reach`, `range`, `area`), oraz cztery rzeczy dostępne tylko stworzeniom. `reach` określa zasięg uderzenia, `range` zasięg rzutu lub strzału, a `area` kształt obszaru działania, wszystko we własnej jednostce odległości; `range` może być zwykłą liczbą albo `{ "normal": 30, "long": 120 }`, gdy dalszy zasięg wiąże się z karą, a `area` ma postać `{ "shape": "burst" | "cone" | "line", "size": n, "friendlyFire": false }` (zob. Pozycje):
  - `uses`: `{ "per": "encounter" | "day", "count": n }`. Po wyczerpaniu użyć akcja znika z menu.
  - `recharge`: `{ "dice": { "count": 1, "sides": 6 }, "from": 5 }`. Na początku walki jest dostępna, użycie ją zużywa, a na początku własnej tury stworzenia wykonuje rzut: `from` lub więcej przywraca ją. Dziennik zapisuje kości w obu przypadkach.
  - `damage.alternatives` (Capability API 1.102): do czterech wielkości zadawanych zamiast pierwszej, każda jako `{ "when": ..., "dice": "1d10", "flat": 3 }`; wygrywa pierwsza spełniona. Typ, klauzule i cechy pozostają własne akcji. `"when": "twoHanded"` obowiązuje, chyba że stworzenie ma `"shield": true`, co odpowiada "lub 8 (1d10 + 3) obrażeń ciętych przy użyciu oburącz" z 5e; `"when": { "selfHealthAtMost": 0.5 }` obowiązuje, dopóki jego zdrowie wynosi najwyżej taką część maksimum, co odpowiada "lub 5 (2d4) obrażeń kłutych, jeśli rój ma połowę punktów życia lub mniej". Prognoza w menu i sam cios odczytują to w bieżącym stanie.
  - `sequence`: inne akcje tego samego bloku, po kolei, każda z własnym celem. **Tak zapisuje się stworzenie uderzające dwa razy w jednej akcji.** Jeden budżet opłaca całą sekwencję. Sekwencja nie ma własnego efektu i nigdy nie może wskazywać kolejnej sekwencji.
  - `actions` i `lighter` (Capability API 1.856): `actions` określa ilość budżetu zużywaną przez jedno użycie, liczbę całkowitą od 1 do 10 (domyślnie jeden), a `lighter: true` sprawia, że ataki przyjmują stopnie `lighter` z `combat.attackRoll.multipleAttack`. Sekwencja jest opłacana raz, przez własne `actions`, a wskazane przez nią akcje nie są wyceniane ponownie. Akcja `free`, `signature` lub `lair` nie zużywa budżetu, więc nie przyjmuje `actions`. Zobacz [Kolejne ataki i akcje o większym koszcie](#later-attacks-and-actions-that-cost-more).
  - `signature`: `{ "cost": n }`, opłacane własnymi punktami stworzenia zamiast budżetu i dostępne tylko podczas działania kogoś innego: walka oferuje je w oknie między turami (zob. Okna).
  - `reaction`: ten sam obiekt co `mechanics.reaction` wpisu katalogu (zob. Okna): akcji nie ma w menu żadnej tury, a zamiast tego jest oferowana w chwili, którą wskazuje. Reakcja nie jest jednocześnie akcją specjalną i żadna sekwencja nie może jej zawierać.
  - `self: true`: działa na samo stworzenie, a nie na kogoś innego, więc nie przyjmuje `targetCount` ani `area`. Oba wymagają Capability API 1.46. Parry jest jednym i drugim, ze stanem `parrying`, który dodaje 2 do obrony:

    ```json
    {
      "id": "parry",
      "name": "Parry",
      "budget": "reaction",
      "self": true,
      "reaction": { "on": "hit" },
      "applies": [{ "condition": "parrying", "duration": { "rounds": 1 }, "endsAfter": "attacked" }]
    }
    ```
- Rzut obronny wymaga trudności na samej akcji: `save.difficulty` dla rzutu wymuszanego przez akcję lub `saveDifficulty` dla stanu kończonego rzutem obronnym, gdy akcja nie ma własnego rzutu. Akcja bloku jest zapisywana zwykłymi liczbami nawet u stworzenia z kartą, więc liczba należy do akcji. Własny rzut obronny składnika może pominąć `difficulty` i skorzystać z tej samej liczby.
- `damage.plus` to ta sama lista składników co `plus` wpisu katalogu, odczytywana identycznie: `"damage": { "dice": "1d6", "flat": 2, "type": "piercing", "plus": [{ "dice": "1d4", "type": "fire" }] }` to ugryzienie z osobną ilością obrażeń od żaru, osobno redukowaną przez odporność i osobno podwajaną.

Akcja stworzenia może przywracać punkty życia przez `heal` (kości, stała wartość lub oba), najwyżej do maksimum celu. `targets: "ally"` sięga własnej strony, łącznie z samym stworzeniem; `targets: "any"` sięga obu stron. Bez `targets` sięga drugiej strony jak wcześniej. Te klucze wymagają Capability API 1.121. Leczenie nie zawiera `damage`, `toHit`, `save` ani `area`; `targets` nie przyjmuje `self` ani `sequence`, a sekwencja nie zawiera żadnego z tych kluczy. Healing Touch devy wygląda tak:

```json
{
  "id": "healing_touch",
  "name": "Healing Touch",
  "budget": "action",
  "heal": { "dice": "4d8", "flat": 2 },
  "targets": "ally",
  "uses": { "per": "day", "count": 3 }
}
```

`spellcasting` stworzenia (Capability API 1.123) rzuca zaklęcia z katalogu bez wydawania komórek ani punktów. Jego `saveDifficulty` i `toHit` dostarczają liczb zaklęcia; stworzenie z `sheet` może je pominąć, aby użyć liczb rzucania zaklęć ze swojej karty. Zwykłe stworzenie musi podać każdą liczbę potrzebną jego zaklęciom. Każde `entry` wskazuje istniejący wpis katalogu z `mechanics`. Pominięte `uses` oznacza użycie bez ograniczeń; `level` to poziom rzucenia dla skalowania `perCostStep`, a po pominięciu poziom bazowy wpisu. Wpis nadal dostarcza budżet, cele, koncentrację, reakcje, obszary i przywołania. Listę driady można zapisać w ten sposób; te identyfikatory zaklęć są przykładowe i muszą zostać dostarczone w katalogu `spells`:

```json
"spellcasting": {
  "saveDifficulty": 14,
  "spells": [
    { "entry": "spells/druidcraft" },
    { "entry": "spells/entangle", "uses": { "per": "day", "count": 3 } },
    { "entry": "spells/goodberry", "uses": { "per": "day", "count": 3 } },
    { "entry": "spells/barkskin", "uses": { "per": "day", "count": 1 } },
    { "entry": "spells/pass-without-trace", "uses": { "per": "day", "count": 1 } },
    { "entry": "spells/shillelagh", "uses": { "per": "day", "count": 1 } }
  ]
}
```

Dla sabatu wiedźm dodaj `"coven": { "id": "marsh_hags", "size": 3, "within": 30 }` obok `spells` oraz `"coven": true` przy każdym wspólnym zaklęciu. Te zaklęcia są oferowane tylko wtedy, gdy co najmniej trzech stojących uczestników walki po stronie rzucającego ma ten identyfikator sabatu, każdy w odległości 30 jednostek odległości zestawu od rzucającego, mierzonej zwykłą odległością pól. Bez planszy liczą się wszyscy stojący członkowie. Użycia każdego zaklęcia stanowią jedną pulę wspólną dla sabatu, kluczowaną identyfikatorem sabatu i wpisem. Blok sabatu wymaga zaklęcia sabatu, a zaklęcie sabatu wymaga bloku; zduplikowane wpisy są odrzucane. Stworzenie zaproponowane przez Mistrza Gry traci `spellcasting` przy przycinaniu, bo skala zagrożenia nie może ograniczyć listy zaklęć.

Testowa kopia szkicu 5e w aplikacji Engine, `docs/development/ruleset-5e-2014.example.json`, zawiera bestiariusz pięciu ręcznie napisanych stworzeń, obejmujących sekwencję, odnowienie, rzut obronny ze stanem, odporności i niewrażliwości, ograniczone użycia, punkty akcji specjalnych i jedno stworzenie zapisane jako karta. Pełny bestiariusz SRD znajduje się w pliku `catalogs/creatures.json` oficjalnego [pakietu 5e (SRD 5.1)](https://github.com/Pasta-Devs/Marinara-Agents/tree/staging/packages/ruleset-5e-2014).

#### Stworzenie zapisane we własnych pojęciach zestawu zasad

Nie musisz zapisywać stworzenia zwykłymi liczbami. Nadaj mu zamiast tego `sheet` o dokładnie takim kształcie jak karta postaci, a walka zbuduje je jak członka drużyny: zdrowie, obrona, rzuty obronne, inicjatywa, szybkość oraz każdy atak i zdolność z list wynikają z twoich własnych formuł karty. Tak zestaw zasad określa, że przeciwnicy mają te same cechy, umiejętności i listy co postacie, niezależnie od tego, czym są. Toll Warden z Ember Roads:

```json
{
  "id": "toll-warden",
  "label": "Toll Warden",
  "creature": {
    "tier": "pack",
    "traits": [{ "name": "Knows the road", "text": "It will not follow anyone past the last milestone." }],
    "sheet": {
      "abilities": { "brawn": 2, "wits": 1, "heart": 1 },
      "skills": { "sway": "trained" },
      "fields": { "calling": "Hauler", "toughness": 3 },
      "lists": {
        "gear": [{ "name": "Toll hook", "swing": "brawn", "damage": "1d6", "harm": "cut" }],
        "knacks": [{ "name": "Hold the Line", "_catalog": "knacks/hold-the-line" }]
      }
    }
  }
}
```

- **Każda część jest opcjonalna**: `abilities`, `skills`, `saves`, `bonuses`, `fields` i `lists`, z kluczami będącymi identyfikatorami zadeklarowanymi na karcie. Wszystko pominięte przyjmuje własną wartość domyślną karty, dokładnie jak na pustej karcie postaci. Grit strażnika wynosi 9, ponieważ `grit_max` dodaje 4, jego Toughness i Brawn; Guard wynosi 7 z podobnego powodu.
- **Każda liczba ma jedno źródło.** Stworzenie z kartą nie podaje jednocześnie `health`, `defense`, `initiativeModifier`, `speed`, `abilities`, `saves` ani `checks`; jeśli to zrobi, Engine odrzuca plik. Może nie mieć żadnych własnych `actions`, ponieważ jego działania wynikają z list. Stworzenie bez karty nadal podaje pierwsze trzy wartości i co najmniej jedną akcję.
- **Jest sprawdzane jak autorskie dane, którymi jest.** Każdy identyfikator musi być zadeklarowany na karcie, umiejętność lub rzut obronny musi należeć do oferowanych dla niego poziomów biegłości, pole, wynik, premia lub kolumna muszą zawierać deklarowany typ wartości (liczbę całkowitą w zakresie, jedną z dopuszczalnych wartości itd.), a lista nie może przekraczać limitu wierszy. Nie ma części `live`, ponieważ wydatki stworzenia przechowuje walka.
- **Wiersz może pochodzić z katalogu.** `_catalog: "<catalog>/<entry>"` wskazuje wpis, z którego wybrano wiersz, tak jak na karcie postaci; tam walka odczytuje koszt i działanie wiersza. Katalog musi zasilać tę listę. Jeśli jest zapisany wewnątrz definicji, musi zawierać wpis; jeśli ma osobny plik, wiersz wskazujący nieobecny w nim wpis niczego stworzeniu nie daje. Katalogi wskazywane przez karty bestiariusza są ładowane do walki razem z bestiariuszem.
- **Informacje wpisu obok karty nadal się liczą**: `tier`, `traits`, `actions`, `signaturePoints`, `riders`, `resist`, `vulnerable`, `immune` i `conditionImmunities`.
- **Płaci z własnych pul.** Zaczynają pełne, wydaje je na działania z list i otrzymuje droższe warianty płacenia (zaklęcie z wyższej komórki) dokładnie jak członek drużyny, niezależnie od tego, czy decyduje Engine czy Mistrz Gry. Hold the Line strażnika kosztuje go Luck.
- **Przy torze ran jego zdrowiem jest tor.** Cios zaznacza własny tor stworzenia według `damageKinds`, po uwzględnieniu jego `resist`, `vulnerable` i `immune`, więc stworzenie niewrażliwe na dany rodzaj obrażeń nie otrzymuje od niego znacznika.
- **Nadal jest przeciwnikiem.** Przy zerze wypada z walki zamiast umierać, nigdy nie wykonuje rzutów przeciw śmierci, ekran pokazuje to samo co zawsze dla przeciwnika i nic z jego karty, a jego wydatki nie są nigdzie zapisywane z powrotem, nawet gdy postać ma to samo imię.
- **Karta nie dająca żadnego zdrowia** jest pomijana w walce; dziennik początkowy podaje powód, zamiast wpuszczać kogoś, kogo nie można zranić.
- Warstwa usuwająca wartość z jednego z pól wyliczeniowych nigdy nie odbiera stworzenia, które jej używa: gdy warstwa jest aktywna, pole przyjmuje dla stworzenia wartość domyślną, dokładnie jak u postaci, i stworzenie nie jest z tego powodu odrzucane.
- Mistrz Gry też może takie wymyślić; zostaje ograniczone do swojego poziomu (zob. Przeciwnicy, których nikt nie napisał).
- Pakiet dostarczający takie stworzenie deklaruje Capability API 1.34.

Toll Sergeant ze szkicu 5e robi to samo na karcie d20: jego Klasa Pancerza, punkty wytrzymałości, rzuty obronne i dwa zamachy na akcję wynikają z własnych pól i listy ataków.

#### Przeciwnicy, których nikt nie napisał

Gdy Mistrz Gry wymyśla przeciwnika, Engine dopasowuje propozycję do skali `threat` przed jakimkolwiek rzutem: zdrowie do przedziału poziomu, obronę, premię trafienia i trudności rzutów obronnych do najwyżej dwóch powyżej wartości poziomu, a obrażenia zmniejsza, aż najlepsza runda stworzenia (najsilniejsza sekwencja lub pojedyncza akcja, mierzona wobec jednego celu) mieści się w `damagePerRound` poziomu. Najpierw zmniejsza liczbę kości, potem stały składnik, następnie uderzenie z sekwencji, a dopiero potem rozmiar kości; nigdy nie zmniejsza niczego do zera. Nieistniejące w zestawie zasad nazwy są usuwane: nieznane typy obrażeń, stany i rzuty obronne oraz wszystko poza pierwszymi sześcioma akcjami. Niezadeklarowany poziom wraca do najniższego szczebla skali. Każda zmiana wraca jako zwykłe zdanie, by dziennik mógł opisać działanie.

Wymyślone stworzenie też można zapisać jako `sheet`, tak samo jak stworzenie bestiariusza; tak wymyślony mag otrzymuje komórki i zaklęcia. Mistrz Gry widzi identyfikatory karty i dozwoloną zawartość każdego, listy odczytywane przez walkę oraz nazwy oferowane dla nich przez katalogi, więc wskazuje zaklęcie nazwą zamiast opisem: wiersz wskazujący wpis katalogu, niezależnie od wielkości liter, staje się tym wpisem, a własne wartości Mistrza Gry (np. przygotowanie zaklęcia) są nakładane na wierzch. Kartę odczytuje się tolerancyjnie, ponieważ napisał ją model: nieznana nazwa jest usuwana, wartość dopasowywana do pola lub kolumny, a liczby zapisane obok karty nie są używane.

Wymyślone stworzenie niebędące bossem jest ograniczone do tego, co otwiera przed nim zestaw zasad. Filtr katalogu z `startFrom` wskazuje pole karty porządkujące wpisy (lista zaklęć pakietu 5e według `class`), a stworzenie zachowuje tylko wpisy, których filtr pasuje do jego własnej wartości tego pola, według dopasowania otwierającego selektor. Czarownik nie ma więc całej listy zaklęć, a stworzenie bez klasy nie otrzymuje nic z katalogu uporządkowanego według klasy. Pozostawione wybory są następnie uzupełniane bez ponownego pytania Mistrza Gry: dla każdej listy, której wiersze liczą się dopiero po wybraniu (`onlyWhen` źródła zdolności bojowych), spośród dostępnych i możliwych do opłacenia z własnych pul wpisów uzupełnia się dla każdej puli niewielką liczbę wpisów (więcej dla bardziej kompetentnego stworzenia), podobnie jak działania dostępne dowolnie. Dobór zależy od temperamentu i kompetencji, tych samych co w walce: stworzenie opiekuńcze lub wspierające sięga po to, co wspomaga jego stronę, lekkomyślne po obrażenia, metodyczne lub cierpliwe po ograniczanie wroga; im większa kompetencja, tym większa szansa na reakcję, kontrę lub coś innego zmieniającego turę. Losowanie używa ziarna samej walki, więc ta sama walka zawsze uzupełnia tak samo. Wiersz wskazany przez Mistrza Gry z takiej listy liczy się jako wybrany.

Lista, której źródło zdolności bojowych podaje `invented: false`, nie jest pokazywana mistrzowi gry dla wymyślonego arkusza, a wszystkie wpisane do niej wiersze są usuwane, także u bossa, wraz ze zdaniem podającym ich nazwy.

Bossa Mistrz Gry opisuje w całości, jako dopuszczalny wyjątek: poza zamkniętą listą nic nie jest odbierane ani uzupełniane.

Następnie oba warianty są ograniczane do swojego poziomu:

- Zdrowie trafia do przedziału poziomu przez jedyne pole, z którego jest odczytywane: maksimum puli jest tym polem albo `sum` zawierającym dokładnie jedno pole (maksimum punktów wytrzymałości w 5e, Toughness w Ember Roads). Formuła zdrowia bez takiego pojedynczego pola pozostaje zapisana bez zmian, a dziennik o tym informuje. Długość toru ran należy do ciebie i nigdy się nie zmienia.
- Po utworzeniu stworzenia obrona, premia trafienia i trudności rzutów obronnych są ograniczane do wartości poziomu plus dwa, a obrażenia zmniejszane, aż najlepsza runda mieści się w `damagePerRound` poziomu, z uwzględnieniem największej możliwej do opłacenia ceny. Najpierw ustępuje to, co kupuje droższy wariant, potem kości, stały składnik, uderzenie i dopiero na końcu rozmiar kości.

Twój własny bestiariusz nigdy nie jest ograniczany. To napisane przez ciebie dane, więc Engine przyjmuje je w zapisanej postaci.

#### Stworzenia spotykane w dziczy

Capability API 1.863 dodaje trzy klucze losowych spotkań na mapie świata gry, gdzie drużyna napotyka stworzenia danego terenu na drogach i w dziczy. Aplikacja sprawdza te klucze podczas importu zestawu zasad. Losowe spotkania, które je odczytują, nie są jeszcze dostępne w tej wersji, więc na razie klucze tylko przygotowują bestiariusz. Zestaw używający któregokolwiek deklaruje 1.863.

Mapa świata nadaje każdemu obszarowi poziom zagrożenia od 1 do 30: niski tam, gdzie zaczyna się gra, wyższy w odległych, surowych rejonach. `combat.threat.wildLevels` określa odpowiadający mu zakres poziomów drużyny jako `[lowest, highest]`. Zestaw 5e zapisałby `[1, 20]`. Bez tego aplikacja użyje najniższego i najwyższego `byLevel` budżetu starcia lub zakresu od 1 do 20, jeśli nie masz budżetu.

Każde stworzenie może określić, gdzie żyje:

```json
"creature": { "tier": "pack", "habitats": ["forest", "swamp"], "…": "…" }
```

Tereny to `grassland`, `forest`, `desert`, `snow`, `swamp`, `mountain`, `coast`, `ruins`, `underground` i `urban`. Stworzenie z `habitats` będzie spotykane tylko na tym terenie. Stworzenie bez nich będzie spotykane tam, gdzie nie żyje nic wskazującego dany teren.

Zapisz `"wild": false` przy stworzeniu, które nigdy nie powinno być spotykane losowo, na przykład zaplanowanym złoczyńcy lub postaci, w którą zmienia zaklęcie. Stworzenie z `legendaryResistance`, `lairInitiative` lub `signaturePoints` jest uznawane za bossa i też nigdy nie jest spotykane losowo.

### Pozycje: walka na planszy

Walka jest teatrem wyobraźni, dopóki blok nie określi wartości jednego pola planszy. Zadeklaruj `distance`, by można było walczyć na siatce; wtedy ruch, zasięg, obszary, linia widzenia, osłona i uderzenia w odchodzących nabierają znaczenia. Każda z tych wartości jest twoją liczbą; Engine dostarcza wyłącznie planszę.

```json
"distance": { "label": "ft", "perCell": 5 },
"ranged": { "long": "disadvantage", "adjacentFoe": "disadvantage" },
"cover": { "bonus": 2, "threeQuarters": 5, "saves": ["dex_save"], "creatures": true },
"opportunity": { "budget": "reaction" }
```

Ember Roads deklaruje jedną linię i nic więcej – właśnie o to chodzi: reszta nie jest wymagana.

```json
"distance": { "label": "paces", "perCell": 2 }
```

**Pole.** `distance.perCell` określa, ile TWOICH jednostek odpowiada polu, a `label` jest nazwą jednostki. Używa jej każda odległość w świecie bloku: `economy.movement`, `speed` stworzenia, `reach` i `range` broni oraz `reach` i `range` akcji stworzenia. Katalog z własnym `units.distance` przelicza własne `mechanics.range` i `area.size` swoim `perCell`; katalog bez niego używa tej definicji. Dodatnia odległość jest zaokrąglana do najbliższego pola i nigdy do zera, więc wszystko z podaną liczbą sięga co najmniej jednego. Zero nie jest krótką odległością, lecz zachowuje własne znaczenie: `mechanics.range` równe 0 oznacza siebie lub dotyk (a dotyk innej osoby sięga sąsiedniego pola), zaś 0 w kolumnie `reach` lub `range` broni oznacza brak tego rodzaju zasięgu w wierszu.

**Czy walka odbywa się na planszy.** Dwa warunki muszą być spełnione: blok deklaruje `distance`, a gra gracza używa stylu walki Tactical. W stylu Turn-Based lub zestawie zasad bez `distance` walka pozostaje teatrem wyobraźni jak dotychczas: każdy może celować w każdego i nic poniżej nie jest odczytywane.

**Które style może wykorzystywać gra.** `combat.styles` wskazuje identyfikatory stylów walki, które może wykorzystywać gra z twoim zestawem zasad: `classic`, `tactical` lub styl zarejestrowany przez klienta (do 8, każdy raz, w tym co najmniej jeden z `classic` i `tactical`). Po pominięciu wszystkie style są oferowane jak wcześniej. Zestaw zasad, którego reguły wymagają planszy (obszary, zasięg, osłona, flankowanie), podaje `"styles": ["tactical"]`: kreator **New Game** (nowa gra) i ustawienia gry oferują wtedy tylko Tactical, więc jej walki zawsze mają pozycje. Gra zapisana wcześniej ze stylem, którego nie wymieniasz, używa pierwszego wymienionego stylu, który klient potrafi narysować (pierwszego wymienionego stylu wbudowanego, jeśli klient nie ma wymienionego stylu rejestrowanego), a gry nie można utworzyć ani przełączyć w ustawieniach na pominięty styl. Trwająca już walka zachowuje styl, w którym się rozpoczęła. Lista obowiązuje niezależnie od tego, czy reżyser walki jest włączony, więc ogranicza także własne bitwy Turn-Based i Tactical aplikacji Marinara z twoim zestawem zasad. Zestaw używający `styles` wymaga Capability API 1.379.

```json
"combat": {
  "kind": "attack-vs-defense",
  "styles": ["tactical"],
  "distance": { "label": "feet", "perCell": 5 }
}
```

**Co widzi gracz.** Plansza jest rysowana z terenem stylu taktycznego. Każde pole jest przyciskiem dostępnym wskaźnikiem lub strzałkami i opisuje, czym jest, kto na nim stoi oraz co oznacza dla niego częściowo dokonywany wybór. Ruch podświetla pola oferowane przez menu, każde z kosztem W TWOJEJ JEDNOSTCE, rysuje trasę i oznacza bursztynowo każde pole, którego trasa wywołałaby uderzenie, podając napastników pod planszą. Opcja wymagająca celu jednocześnie podświetla dozwolone osoby na planszy i liście. Opcja z `area` jest kierowana na pole, a pole pod wskaźnikiem wskazuje objęte osoby, w tym sojuszników. Pozostały ruch jest pokazywany obok budżetów, ponownie w twojej jednostce. Ekran niczego z tego nie mierzy: każde pole, koszt, trasa, cel i punkt celowania przychodzą z serwera.

**Ruch.** Przydział na turę to `economy.movement` członka drużyny albo własne `speed` stworzenia, podzielone przez `perCell` i zaokrąglone W DÓŁ, zawsze co najmniej jedno pole, jeśli ruch jest w ogóle możliwy. Odnawia się na początku własnej tury posiadacza i można go wydawać przed akcjami, między nimi i po nich: ruch, uderzenie, kolejny ruch. Przy `economy.movementCosts` tura zaczyna się bez ruchu, który trzeba kupić (zobacz niżej **Chodzenie za akcję**). Wejście na pole kosztuje jeden lub więcej na trudnym terenie. Osiem kierunków kosztuje tyle samo, ponieważ tak gra się na siatkach stołowych, dla których powstał ten system. Można przejść przez sojusznika, ale nie zatrzymać się na nikim; przeciwnik jest ścianą; nie można wejść w stałą przeszkodę ani ściąć narożnika między dwoma zablokowanymi polami.

**Chodzenie za akcję** (Capability API 1.864). Domyślnie każda tura zaczyna się z pełnym ruchem, a `dash` dodaje drugi taki sam. System, w którym ruch zużywa jedną z akcji tury, zapisuje `movementCosts` w `combat.economy`:

```json
"economy": {
  "budgets": [{ "id": "action", "label": "Action", "per": "turn", "count": 3 }],
  "movement": { "field": "speed" },
  "movementCosts": { "budget": "action" }
}
```

`budget` to budżet opłacający chodzenie. Musi należeć do `budgets` i mieć `per: "turn"`, żeby kupiony ruch nie przechodził do następnej tury. Klucz wymaga też `economy.movement` i `combat.distance.perCell`, bo bez nich nie ma ani szybkości do kupienia, ani planszy.

- Tura i walka zaczynają się bez ruchu do wykorzystania.
- Wybranie ruchu dalszego niż pozostały zapas kupuje pełną szybkość za 1 punkt tego budżetu, tyle razy, ile potrzeba, za jednym wyborem. Nie ma osobnego przycisku. Koszt jest pobierany na początku ruchu, a ruch przerwany reakcją nie kosztuje ponownie po wznowieniu.
- Gdy posiadacz wybiera coś innego zużywającego ten budżet (uderzenie, zaklęcie, wstawanie), pozostały ruch przepada. Darmowe opcje, reakcje i wydatki z innego budżetu go nie kończą. Ruch przyznany przez samą opcję, np. `dash`, pozostaje.
- Wstawanie, dosiadanie i zsiadanie kosztują 1 punkt tego budżetu i nie zużywają ruchu.
- Skakanie, ostrożne chodzenie, wydostawanie się przez wspinaczkę oraz lot w górę lub w dół też są ruchami. Każdy jest dostępny, gdy pozostały zapas pokrywa koszt lub można kupić odpowiednią szybkość, i kupuje potrzebny ruch w ten sam sposób.
- Kupiona szybkość dodaje naraz wszystkie sposoby poruszania się, także lot i pływanie. Ruch łączący je jest wyceniany według największej szybkości.

Przyjmij szybkość 25 na siatce pięciostopowej, w turze z trzema akcjami na otwartym terenie:

| Tura | Zużyte akcje |
| --- | --- |
| Przejście 20 stóp | 1 |
| Przejście 40 stóp | 2 |
| Przejście 75 stóp | 3 |
| Przejście 80 stóp | Niedostępne |
| Przejście 10 stóp, uderzenie, przejście 10 stóp | 3. Pozostałe po pierwszym ruchu 15 stóp przepada przy uderzeniu, więc drugi ruch kupuje szybkość ponownie. |
| Trzy uderzenia | Ruch jest niedostępny |
| Przejście 25 stóp, a potem opcja o koszcie 2 | 3 |

`dash` działa jak wcześniej: daje pełną szybkość za swój koszt. Zestaw zasad z płatnym chodzeniem zwykle pomija `dash` w `standard`. Stan przyznający `dash` z własnego budżetu pozwala zapisać dodatkową akcję przeznaczoną wyłącznie na ruch.

Na planszy każde pole osiągalne za pozostały budżet jest podświetlone i pokazuje odległość. Pole wymagające akcji dodaje "1 akcja" lub "2 akcje" i ma przygaszony odcień. Dziennik walki dodaje "(zużywa 2 akcje)" do ruchu, który kupił odległość.

**Inne sposoby poruszania się** (Capability API 1.113). `speeds` stworzenia podaje, jak porusza się poza chodzeniem, `{ "fly": 60, "swim": 30, "climb": 30, "burrow": 20 }` w twojej jednostce, a `"hover": true` oznacza, że latający nie musi się ruszać, aby utrzymać się w powietrzu (wymaga szybkości `fly`). Wartości członka drużyny pochodzą z karty przez `economy.movementModes`, odwołania do wartości z takimi samymi kluczami, jak szybkość pływania z rasy albo szybkość lotu z zaklęcia; zero oznacza brak takiego sposobu poruszania się. `speed` i `economy.movement` pozostają chodzeniem. Na planszy:

- przydział ruchu to najszybszy sposób poruszania się, a każde przebyte pole odejmuje się od wszystkich sposobów naraz, więc stworzenie, które chodzi z szybkością 30 i lata z szybkością 60, może przejść 10, a potem przelecieć 40, ale nigdy nie przejdzie więcej niż 30;
- latający wchodzi za cenę jednego pola na każde pole, które nie jest lite, łącznie z wodą i stopniem dowolnej wysokości;
- pływający przekracza wodę za cenę jednego pola, a po lądzie chodzi;
- wspinający się pokonuje stopień dowolnej wysokości za cenę podłoża, na które wchodzi;
- szybkość kopania jest przekazywana Mistrzowi Gry, a na planszy działa jak chodzenie, bo plansza nie ma podłoża, w którym można drążyć tunele.

Każdy krok jest wykonywany najtańszym sposobem, który ma jeszcze dość zapasu. Walka bez planszy nic z tego nie odczytuje, a ktoś, kto tylko chodzi, porusza się dokładnie jak wcześniej.

**Wysokość lotu** (Capability API 1.114). Na planszy, dla której zestaw podaje `combat.elevation.levelHeight` i `combat.distance.perCell`, latający otrzymuje opcje Fly up i Fly down w miejscu, w którym się znajduje, każdą kosztującą równowartość jednego poziomu lotu (poziom 5 stóp na polach 5-stopowych to jedno pole). Może wznieść się do 20 poziomów nad podłożem, nad którym się znajduje. Dopóki jest w powietrzu:

- tylko lata, pole na krok, nad wszystkim, co nie jest lite;
- odległość między nim a kimkolwiek innym to większa z odległości płaskiej i różnicy wysokości, więc miecz o zasięgu 5 stóp nie dosięgnie smoka 30 stóp w górze, a jego ugryzienie nie dosięgnie rycerza;
- ma przewagę wysokości nad każdym niżej, tak jak dałoby mu ją wzgórze;
- wyjście z zasięgu kogoś, dla kogo jest za wysoko, nie prowokuje uderzenia;
- powalony, przewrócony lub unieruchomiony do szybkości zero spada na podłoże pod sobą zgodnie z `falling`, chyba że ma `hover`.

Wlot na podłoże tak wysokie jak on lub wyższe oznacza lądowanie, tak jak latający na ziemi wlatuje na klif. Nie ma nowego klucza: Engine sprzed 1.114 trzyma latających na ziemi, więc pakiet polegający na wysokości deklaruje 1.114.

**W powietrzu** (Capability API 1.354). Na każdej planszy to, czy latający jest w powietrzu, stanowi jego osobny stan: latający bez chodzenia lub z `hover` zaczyna w powietrzu; ten na ziemi startuje darmową opcją **Take off** (start), przez lot w górę lub krok możliwy tylko dzięki lotowi (nad wodą lub tam, gdzie lot jest tańszy niż chodzenie), a ląduje darmową opcją **Land** (lądowanie; tylko jeśli umie chodzić) lub gdy zostanie przewrócony, powalony lub unieruchomiony do szybkości zero, chyba że zawisa w powietrzu. Lot w dół do ziemi pozostawia go w powietrzu na wysokości podłoża, dopóki nie wyląduje. Gdy jest w powietrzu, używa swojej grafiki lotu. Żadna inna część zasad jeszcze nie odczytuje tego stanu.

**Zasięg wręcz i dystansowy.** Wiersz broni pobiera je z `combat.attacks[].reach` i `.range`, każde z kolumny tej samej listy lub tej samej liczby dla wszystkich wierszy:

```json
"attacks": [
  {
    "list": "attacks",
    "budget": "action",
    "name": "name",
    "toHit": { "ability": { "column": "ability" } },
    "damage": { "dice": { "column": "damage" } },
    "reach": { "column": "reach" },
    "range": { "normal": { "column": "range" }, "long": { "column": "long_range" } }
  }
]
```

Kolumna o wartości 0 oznacza brak danego rodzaju zasięgu w wierszu, dzięki czemu zwykły miecz może być na jednej liście z toporem do rzucania. Wiersz zupełnie bez zasięgu wręcz sięga jednego pola. Akcja stworzenia używa własnego `reach` lub `range`, a zdolność katalogu – `mechanics.range` (0 oznacza siebie lub dotyk, czyli jedno pole przy wskazaniu innej osoby).

Wiersz z OBU zasięgami jest bronią rzucaną: w zasięgu wręcz jest zamachem, dalej strzałem. Poniższe zasady strzału nie dotyczą więc broni trzymanej w dłoni, można też uderzyć nią przechodzącego przeciwnika, czego nie da się zrobić łukiem.

Akcja stworzenia może też zawierać swój `area`, we własnej jednostce: `{ "shape": "cone",
"size": 15 }`, z `"friendlyFire": false` chroniącym własną stronę. Dzięki temu broń oddechowa jest rzeczywistym stożkiem na planszy, a nie liczbą celów. Sekwencja nie ma własnego kształtu; mają go wskazywane akcje. Walka bez planszy ignoruje kształt i używa `targetCount`, więc wpis stworzenia może podać oba i pozostać zgodny z prawdą w obu trybach.

**Jak daleko można posłać obszar.** Określa to `range`: kula rzucana na sto stóp ma tę wartość. Bez zasięgu wybuch następuje tam, gdzie go umieszczono, na własnym polu wykonawcy, a stożek lub linię można skierować na dowolne pole w obrębie rysowanej długości, ponieważ pole określa tu tylko kierunek. Dotyczy to zarówno `mechanics.area` wpisu katalogu, jak i stworzenia.

`ranged` określa koszt strzału ponad zwykłą odległość `normal` lub przy przeciwniku na sąsiednim polu. Każdy wariant to `"disadvantage"` albo `"normal"`; pominięcie bloku usuwa oba koszty. Zamach nigdy nie jest strzałem, więc nie dotyczą go żadne z tych zasad, podobnie jak broni rzucanej użytej w zasięgu wręcz.

**Obszary.** `mechanics.area` wpisu staje się rzeczywistym kształtem na planszy, kierowanym na pole, a nie osobę; `targetCount` go nie dotyczy: to kształt określa liczbę objętych osób. Obejmuje wszystkich na polach, przyjaciół i wrogów, chyba że wpis podaje `"friendlyFire": false`.

```
burst, size 2, aimed at X        cone, size 3, aimed right      line, size 3, aimed right
. . . . .                        . . . .                        . . . .
. # # # .                        . . # .                        A # # #
. # X # .                        A # # #                        . . . .
. # # # .                        . . # .
. . . . .                        . . . .
```

Wybuch obejmuje każde pole w odległości jego rozmiaru od wskazanego pola. Stożek biegnie od wykonawcy w kierunku tego pola, na każdym kroku szeroki tak samo jak odległy. Linia biegnie tak samo, z szerokością jednego pola. Wszystkie trzy zatrzymują się na stałych przeszkodach.

Linia w `mechanics.area` wpisu lub w `area` akcji stworzenia może zawierać `width` w tej samej jednostce co `size`, zaokrąglane do pól z minimum jednego pola (Capability API 1.128), np. `{ "shape": "line", "size": 60, "width": 10 }` dla linii o długości 60 stóp i szerokości 10 stóp; pomiń je dla szerokości jednego pola, a parzysta szerokość w polach umieszcza dodatkową kolumnę po lewej stronie rzucającego.

**Linia widzenia i osłona.** Prosta linia pól między uczestnikami: ściana lub góra na niej blokuje strzał i rozchodzenie się obszaru za nią, a celu nie ma w menu. Przez wodę widać: strzał przelatuje nad rzeką, a obszar w kształcie linii biegnie nad nią dalej. Własne walki Engine używają tego samego testu widoczności.

Osłonę odczytuje się z miejsca atakującego, według linii narożnikowych z opcjonalnej reguły siatki z DMG: z najlepszego narożnika atakującego jedna linia do każdego narożnika pola celu. Trzy lub cztery linie przechodzące przez ścianę lub górę to osłona trzech czwartych; dowolna linia przechodząca przez nie albo przez teren stanowiący osłonę (las, ruiny) to połowiczna osłona; sam niski teren nigdy nie daje więcej niż połowę. Cel, którego atakujący w ogóle nie widzi, ma pełną osłonę i nie ma go w menu. Przeciw atakowi cel stojący na terenie stanowiącym osłonę ma co najmniej połowiczną osłonę, jak zawsze; rzutowi obronnemu pomaga tylko to, co leży między celem a efektem.

- `cover.bonus` to wartość, jaką połowiczna osłona dodaje do obrony, przeciw której wykonuje się atak; dziennik to odnotowuje.
- `cover.threeQuarters` (Capability API 1.74) to wartość dodawana przez osłonę trzech czwartych; bez niego `bonus` służy obu.
- `cover.saves` (1.74) wskazuje rzuty obronne, którym także pomaga osłona, przeciw własnemu rzutowi obronnemu akcji (nigdy rzutowi kończącemu stan ani podtrzymującemu koncentrację): od miejsca, w którym ląduje wybuch, a od twórcy w przypadku wszystkiego innego. Dziennik także to odnotowuje.
- `cover.creatures` (1.74) sprawia, że każdy stojący na drodze, przyjaciel czy wróg, daje połowiczną osłonę.
- Rzut obronny, którego tekst mówi, że cel nic nie zyskuje z osłony (Sacred Flame z 5e), zawiera `"ignoresCover": true` (1.74), w `mechanics.save` wpisu, `save` akcji stworzenia lub `save` użycia przedmiotu.

**Wysokość.** Plansza może mieć wysokość, do trzech poziomów, a każda walka z pozycjami chodzi i widzi według niej niezależnie od zestawu: wejście o poziom wyżej kosztuje jedno pole więcej, zejście nic nie kosztuje, stopień o dwa poziomy lub więcej to klif, po którym nikt nie chodzi (i na który nikt nie zostaje wepchnięty), a teren wyższy niż oba końce blokuje widoczność. Przy strzale w dół z wyższego terenu niska osłona pomiędzy niczego nie ukrywa. Zestaw określa, co dodaje jego system, przez `elevation` (Capability API 1.75; wymaga `distance`):

```json
"elevation": {
  "levelHeight": 5,
  "highGround": "advantage",
  "rangeBonus": 1,
  "falling": { "per": 10, "dice": { "count": 1, "sides": 6 }, "max": 20, "type": "bludgeoning", "prone": "prone" }
}
```

- `levelHeight` to wysokość jednego poziomu we własnej jednostce odległości zestawu.
- `highGround` to to, co daje rzutowi ataku uderzenie z wyższego terenu: `"advantage"` albo `{ "bonus": n }`, odejmowane od obrony, przeciw której wykonuje się atak. Pominięte nic nie daje.
- `rangeBonus` to liczba pól, o którą dalej sięga strzał z wyższego terenu.
- `falling` to skutek upadku: ktoś zepchnięty ze stopnia o dwa poziomy lub więcej ląduje niżej i otrzymuje `dice` za każde `per` wysokości upadku (poziomy razy `levelHeight`), najwyżej `max` kości, typu `type`, a potem stan `prone`, jeśli taki istnieje. Kośćmi rzuca się tak, jak system rzuca obrażenia: sumuje się je albo przy `dice-pool` liczy jako sukcesy pomniejszone o pochłanianie. Upadek jest ciosem jak każdy inny, więc może kogoś powalić lub przerwać jego koncentrację. Dziennik podaje, z jakiej wysokości ktoś spadł. Bez `falling` upadek jest odnotowywany i nic nie robi.

**Uderzenia w odchodzących.** Zadeklaruj `opportunity.budget`; gdy walczący wychodzi z zasięgu stojącego wroga, który może działać, ma ten budżet i coś do uderzenia wręcz, ruch ZATRZYMUJE SIĘ w bieżącym miejscu, a wróg otrzymuje pytanie o uderzenie. Przyjęcie zużywa budżet i rozstrzyga ten sam atak dokładnie jak we własnej turze; przepuszczenie nic nie kosztuje. Potem ruch wznawia się z miejsca zatrzymania, płacąc za każde przebyte pole, a uderzenie powalające poruszającego się kończy ruch tam, gdzie upadł. Każdy ma jedną okazję na cały ruch, niezależnie od liczby wyjść trasy z tego samego zasięgu. `disengage` zapobiega temu przez resztę tury; zestaw zasad bez `opportunity` nie ma żadnej z tych mechanik.

Pytanie jest OKNEM i zatrzymuje całą walkę: nic nie rusza, dopóki wszyscy pytani nie odpowiedzą. Za członka drużyny odpowiada gracz, wybierając uderzenie lub sąsiednie Pass; za pozostałych odpowiada ich prowadzący, a za bossa Mistrza Gry – jego własna decyzja. Zob. Okna poniżej.

**Co przeciwnik robi z planszą.** Przeciwnik nieprowadzony przez nikogo ocenia każde osiągalne pole względem każdej dostępnej z niego opcji, odejmuje wartość za każde uderzenie wywołane ruchem i woli pozostać w miejscu, jeśli już może wykonać najlepszą akcję. Gdy nic nie jest w zasięgu, skraca dystans; najpierw sprintem, jeśli lista `standard` zawiera `dash`. Przy `movementCosts` porównuje chodzenie za akcję z uderzeniem, zbliża się nawet bez początkowego ruchu, nie wydaje ostatniej akcji na Disengage, po którym nie może odejść, nie teleportuje się tam, gdzie wystarczyłby ruch, na który go stać, i nie wykonuje sprintu `dash` opłacanego z budżetu chodzenia.

**Możliwe odmowy.** `out-of-reach` (poza zasięgiem), `no-line-of-sight` (stała przeszkoda na drodze), `unreachable` (pole, którego ruch nie może opłacić lub na którym nie może się zakończyć) i `bad-cell` (obszar skierowany w niedozwolone miejsce).

### Co walka robi z twoim blokiem na serwerze

Gra, której zestaw zasad deklaruje `combat`, otrzymuje walkę rozstrzyganą przez ten blok, w tym samym zapisanym obiekcie bitwy, którego Engine używał dotychczas:

- **Kto uczestniczy.** Mistrz Gry wskazuje walczących; Engine odczytuje liczby każdego członka drużyny z jego własnej karty. Członek bez karty dla twojego zestawu zasad jest odrzucany imiennie, zamiast otrzymać liczby, których nie ma w twoim zestawie.
- **Skąd pochodzą liczby przeciwnika**, w tej kolejności: stworzenie wskazane przez Mistrza Gry w bestiariuszu, następnie stworzenie o etykiecie pasującej do imienia przeciwnika, potem blok statystyk zaproponowany przez Mistrza Gry dla tej walki i ograniczony do skali zagrożenia, a na końcu zwykłe stworzenie zbudowane z liczb poziomu. Każdy wariant zastępczy i każde ograniczenie jest zapisywane zwykłymi słowami, by walka mogła wyjaśnić działanie. Zestaw zasad bez wpisu bestiariusza, propozycji i skali zagrożenia odrzuca walkę zamiast ją wymyślać.
- **Karty są zapisem stanu.** Zdrowie, pule, stany, koncentracja i liczniki zasad umierania są zapisywane przez własne reguły karty po każdej zaakceptowanej akcji, więc ponowne wczytanie w trakcie walki pokazuje dokładnie jej ostatni stan; nie ma końcowego rozliczenia bitwy, które mogłoby się z nim nie zgadzać.
- **Menu określa jedyne dozwolone działania.** Każdy działający, gracz lub przeciwnik, wybiera identyfikator z tego samego menu generowanego przez blok. Przeciwnik prowadzony przez Engine wybiera z niego według własnej taktyki Engine, a przeciwnik prowadzony przez Mistrza Gry otrzymuje prośbę o wybór jednego identyfikatora z tego samego menu, z twoimi liczbami i bez ujawniania wyników kości.
- **Twoje kości.** Walka przechowuje własne ziarno i kursor, więc po odczycie z dysku kontynuuje z kośćmi, którymi i tak by rzuciła.

### Na ekranie

Walka odbywa się na ekranie bitwy w twoich słowach. Menu zawiera twoje ataki, zdolności, testy przeciwstawne i wymienione akcje standardowe; każda wskazuje koszt z twoich budżetów i pul. Widać kolejność tur, rundę, każdy nazwany stan z pozostałymi rundami, punkty tymczasowe, koncentrację i dwa liczniki zasad umierania. Reguła umierania z `kind: "value"` pokazuje jeden licznik w postaci kropek, a obok zranienie i zgubę, gdy przekraczają 0. Dziennik podaje każdy test: "Test odzyskania stabilności Miry: 15 przeciw 12, sukces. Umieranie z 2 na 1." Podsumowanie walki dla mistrza gry podaje liczbowo umieranie, zranienie i zgubę. Dziennik pokazuje rzeczywiste obliczenia w twoich pojęciach: "Juno attacks Rust jackal with Road axe: 8 (5 + 3) + 3 = 11 against Guard 6, a hit." Każda zaakceptowana akcja jest natychmiast zapisywana na karcie, więc ponowne wczytanie w trakcie walki jest dokładne, a Mistrz Gry otrzymuje później informację, by nie zmieniać tych liczb ponownie.

Walka z pozycjami jest rysowana na planszy zamiast na scenie z portretami; działania gracza opisuje sekcja Pozycje. Każda odległość na planszy, w menu i dzienniku jest podawana w TWOJEJ jednostce: "Juno moves to 4, 6 for 6 paces and has 2 paces left."

### Testy przeciwstawne: chwytanie, pchanie, uwalnianie się

Niektóre ruchy nie są atakiem przeciw obronie, lecz testem przeciwstawnym: obie strony rzucają, a ta, której pójdzie lepiej, dopina swego. Chwycenie kogoś, przewrócenie go lub odepchnięcie oraz uwolnienie się mają ten sam kształt, więc zestaw zasad zapisuje każde z nich jako dane:

```json
"checks": [
  { "id": "brawn", "label": "Brawn", "value": { "abilityMod": "brawn" } },
  { "id": "wits", "label": "Wits", "value": { "abilityMod": "wits" } }
],
"contests": [
  {
    "id": "grab",
    "label": "Grab",
    "budget": "act",
    "attacker": { "checks": ["brawn"] },
    "defender": { "checks": ["brawn", "wits"] },
    "onWin": { "applies": [{ "condition": "held" }] }
  },
  {
    "id": "break_free",
    "label": "Break free",
    "budget": "act",
    "attacker": { "checks": ["brawn", "wits"] },
    "defender": { "checks": ["brawn"] },
    "from": { "holding": "held" },
    "onWin": { "ends": [{ "condition": "held", "on": "actor" }] }
  },
  {
    "id": "shove",
    "label": "Shove back",
    "budget": "act",
    "attacker": { "checks": ["brawn"] },
    "defender": { "checks": ["brawn"] },
    "ties": "attacker",
    "onWin": { "push": 4 }
  }
]
```

- **`checks`** to liczby odczytywane przez test przeciwstawny, każda będąca wartością z karty, odczytywaną raz na początku walki, tak jak obrona lub rzut obronny. Stworzenie zapisane zwykłymi liczbami podaje własne (`"checks": { "brawn": 2 }`); stworzenie z kartą odczytuje je z niej. Najwyżej dwanaście.
- **Rzut.** Obie strony rzucają twoimi `attackRoll.dice` i dodają najlepszy z testów, których mogą tu użyć (`attacker.checks`, `defender.checks`). Wygrywa wyższa suma; remis wygrywa broniący się, chyba że `ties` ma wartość `"attacker"`. Dziennik podaje obie strony: "Juno tries Grab on Ash-hound: 12 (6 + 6) + 3 = 15 with Brawn against 2 (1 + 1) + 2 = 4 with Brawn, and wins."
- **Wygrana** robi to, co określa `onWin`, co najmniej jedną rzecz:
  - `applies` nakłada stany na przegranego, ze zwycięzcą jako ich źródłem, więc stan oznaczony `endsWhenSourceDown` kończy się, gdy trzymający padnie. `rounds` nadaje stanowi zegar; bez niego stan trwa, dopóki coś go nie zakończy.
  - `ends` zdejmuje stany z wykonawcy lub celu.
  - `push` przesuwa przegranego prosto od zwycięzcy, o tyle we własnej jednostce odległości, zatrzymując się przed czymkolwiek stałym, kimkolwiek stojącym, krawędzią planszy i narożnikiem zbyt ciasnym, by się przecisnąć. Jest wymuszony: nie zużywa ruchu przegranego i nikt w niego nie uderza. Walka bez planszy nikogo nie przesuwa. Przegrana nic nie robi; tak wygląda nieudany chwyt. Krytyczna porażka może coś zrobić w walce z czterema wynikami: zobacz poniżej Rzut przeciw własnemu DC celu.
- **`from: { "holding": "held" }`** sprawia, że test przeciwstawny celuje tylko w tego, kto nałożył ten stan na wykonawcę, i pojawia się w menu tylko wtedy, gdy stan trwa: tak wyraża się uwolnienie.
- **`reach`**, we własnej jednostce odległości, to zasięg; po pominięciu – sąsiednie pole. `reach` i `push` wymagają `combat.distance`.
- **`strike: true`** pozwala testowi zastąpić jedno uderzenie, gdy akcja kupuje kilka, tak jak atak: wykonany jako pierwszy zużywa budżet i zostawia resztę uderzeń w zapasie; wykonany przy uderzeniach w zapasie kosztuje jedno z nich. Tak chwyta i pcha przykład referencyjny 5e. Test `strike` liczy się też jako atak dla `combat.attackRoll.multipleAttack`, a rzut atakującego otrzymuje karę. Rzut obrońcy nigdy jej nie otrzymuje.
- **`actions`** (Capability API 1.856) określa, ile budżetu zużywa jedno użycie testu: liczba całkowita od 1 do 10, domyślnie jeden.
- **W menu** test przeciwstawny ma własną grupę i podaje szansę wygranej. Przeciwnik prowadzony przez Engine rozważa go jak wszystko inne, ale umiarkowanie: chwyt lub pchnięcie coś przygotowują, a uwolnienie jest warte najwięcej, ale tylko w czasie trzymania. Mistrz Gry prowadzący przeciwnika wybiera z tego samego menu.
- Testy przeciwnika wymyślonego przez Mistrza Gry są ograniczane do jego poziomu, tak jak jego szansa trafienia.

Testy przeciwstawne wymagają Capability API 1.43 w zestawie dostarczanym jako pakiet.

#### Rzut przeciw własnemu DC celu

W niektórych systemach cel podcięcia lub groźby nie rzuca. Wykonawca robi test przeciw liczbie zbudowanej z rzutu obronnego lub testu celu, z czterema możliwymi wynikami. Zapisz `defenderDc` zamiast `defender` lub `difficulty`. W walce odczytującej cztery wyniki określ działanie krytycznego sukcesu przez `onCriticalWin`, a krytycznej porażki przez `onCriticalLoss`. Każdy klucz w tej części wymaga Capability API 1.862, także `value` i `damage`.

Ten przykład przedstawia podcięcie i groźbę w stylu 2e. Karta ma rzuty obronne `reflex` i `will`, `combat.checks` zawiera `athletics` i `intimidation`, `frightened` to stan z `value`, walka odczytuje cztery wyniki jak w sekcji [Cztery stopnie powodzenia](#four-degrees-of-success), a `combat.distance` jest ustawione, bo wymaga go `reach` akcji Demoralize:

```json
"contests": [
  {
    "id": "trip",
    "label": "Trip",
    "budget": "action",
    "strike": true,
    "attacker": { "checks": ["athletics"] },
    "defenderDc": { "save": "reflex" },
    "onWin": { "applies": [{ "condition": "prone" }] },
    "onCriticalWin": {
      "applies": [{ "condition": "prone" }],
      "damage": { "dice": "1d6", "type": "bludgeoning" }
    },
    "onCriticalLoss": { "appliesToActor": [{ "condition": "prone" }] }
  },
  {
    "id": "demoralize",
    "label": "Demoralize",
    "budget": "action",
    "reach": 30,
    "attacker": { "checks": ["intimidation"] },
    "defenderDc": { "save": "will" },
    "onWin": { "applies": [{ "condition": "frightened", "value": 1 }] },
    "onCriticalWin": { "applies": [{ "condition": "frightened", "value": 2 }] }
  }
]
```

DC to 10 plus premia celu do tego rzutu obronnego. Wojownik z Athletics +7 podcina cel z Reflex +5, więc DC wynosi 15:

| Kość | Suma | Wynik | Co się dzieje |
| --- | ----- | ---------------- | ------------------------------------------------ |
| 18 | 25 | Krytyczny sukces | Cel pada na ziemię i otrzymuje 1d6 obrażeń obuchowych |
| 8 | 15 | Sukces | Cel pada na ziemię |
| 7 | 14 | Porażka | Nic |
| 1 | 8 | Krytyczna porażka | Wojownik pada na ziemię |

Sumie 8 brakuje 7, co daje porażkę, a naturalne 1 obniża ją o jeden przedział. Trip to test `strike`, więc drugi atak w tej samej turze dostaje -5 z `multipleAttack`: 8 na kości w drugim ataku daje sumę 10, czyli porażkę. Dziennik wypisuje rzut i przedział: "Juno próbuje Trip na Ash-hound: 18 + 7 = 25 z Athletics przeciw Reflex DC 15, krytyczny sukces: udaje się."

- **`defenderDc`** to `{ "save": <save id> }` lub `{ "check": <id in combat.checks> }`, z opcjonalnym `base` od 0 do 100 (domyślnie 10). DC to `base` plus wartość tego rzutu obronnego lub testu celu w chwili testu przeciwstawnego. Brak wartości u celu liczy się jako 0.
- **Co uwzględnia DC.** Liczą się modyfikatory stanów celu do tego rzutu obronnego lub testu, stałe liczby i wartości odczytane z karty przez `add`, a modyfikatory jednego rodzaju liczą się jak w sekcji [Liczby jednego rodzaju](#numbers-of-one-kind). Nie liczy się nic, co należy do rzutu, bo cel nie rzuca: dodatkowe kości, przewaga lub utrudnienie, premia zachowana na po rzucie, osłona ani nieudany rzut obronny bez rzucania.
- **Jedno z czterech.** Test wskazuje jedno z `defender`, `difficulty`, `defenderDc` i `recoveryDc` (zobacz [Pierwsza pomoc i leczenie bez zwiększania zranienia](#first-aid-and-healing-that-spares-wounded)). `defenderDc` i `recoveryDc` są odrzucane w walce `dice-pool` lub `symbol-pool`, która nie ma sumy do porównania, oraz w teście z `pulls` lub `from`, wykonywanym przeciw DC wyrwania się z chwytu.
- **W walce z dwoma wynikami** wykonawca wygrywa, gdy suma osiąga DC, jak przy `difficulty`. `ties` nie ma zastosowania.
- **W walce z czterema wynikami** (`attackRoll.outcomes` ustawione na `"resolution"`) test z `defenderDc`, `onCriticalWin` lub `onCriticalLoss` odczytuje przedziały `resolution.outcomes` według różnicy względem DC, uwzględniając naturalne 20 lub 1. Oba przedziały sukcesu wygrywają, oba przedziały porażki przegrywają. Test `difficulty` bez tych kluczy wygrywa lub przegrywa jak wcześniej, bez przedziału.
- **`onCriticalWin`** przyjmuje te same klucze co `onWin` i wykonuje je zamiast `onWin` przy krytycznym sukcesie. Bez niego krytyczny sukces robi to, co określa `onWin`.
- **`onCriticalLoss`** to `{ "appliesToActor": [...] }`: od jednego do ośmiu stanów, każdy `{ "condition", "rounds", "value" }`, z wymaganym tylko `condition`, nakładanych na wykonawcę przy krytycznej porażce, z nim jako źródłem. Zwykła porażka nic nie robi. Przeciw umierającej postaci może też podawać `raisesDying`.
- **Gdzie działają klucze krytyczne.** `onCriticalWin` i `onCriticalLoss` wymagają walki z czterema wynikami i testu przeciw `defenderDc`, `difficulty` lub `recoveryDc`. Są odrzucane w walce z dwoma wynikami, w teście z `defender`, gdzie cel rzuca, oraz w teście z `pulls` lub `from`.
- **Po rzucie.** Przedział jest odczytywany po wszystkich zmianach po rzucie, takich jak dodanie zachowanej premii lub odjęcie kości. Ratunek zamieniający porażkę w sukces daje zwykły sukces, nigdy krytyczny. Zachowana premia i kość liczona jako 20 zmieniają sumę jak każda inna zmiana, więc obie mogą doprowadzić do krytycznego sukcesu.
- **`value`** we wpisie `applies` w `onWin`, `onCriticalWin` lub `appliesToActor` nakłada stan z tą wartością, jak `applies` akcji (zobacz [Stany z wartością](#conditions-with-a-value)). Stan musi deklarować `value`, a liczba nie może przekraczać jego `max`. Wpis `both.applies` też może mieć postać `{ "condition": "frightened", "value": 2 }`, bez `rounds`. Sam identyfikator nadal tam działa.
- **`damage`** w `onWin` lub `onCriticalWin` to `{ "dice", "flat", "type" }`, z kośćmi, stałą ilością lub obiema. Gdy blok wymienia `combat.damageTypes`, `type` musi być jednym z nich. Cel otrzymuje jedną zwykłą ilość obrażeń, po stanach i odepchnięciu wyniku. Uwzględniane są odporności, podatności i niewrażliwości celu. To nie jest trafienie: nie otwiera momentu `hit`, nie uruchamia dodatkowego efektu i nigdy nie podwaja się przy wyniku krytycznym.
- **W menu** test pokazuje jedną szansę wygranej: sukces i krytyczny sukces łącznie. Przeciwnik prowadzony przez aplikację ocenia wszystkie cztery wyniki: obrażenia, efekty obu sukcesów i to, co krytyczna porażka nałożyłaby na niego samego.
- **Dziennik** podaje rzut obronny lub test, przeciw któremu rzucano, i jego DC. W walce z czterema wynikami podaje też przedział, z etykietą z twojego zestawu zasad.

### Kolejne ataki i akcje o większym koszcie

Niektóre systemy dają trzy akcje na turę, każą płacić dwie za niektóre działania i odejmują karę od każdego ataku po pierwszym. Określają to dwie grupy kluczy; obie wymagają Capability API 1.856. Zestaw bez nich działa jak wcześniej, poza trzema kosztami, jedną prognozą i jedną pozycją menu, które wcześniej były błędne, a teraz są poprawne w każdym zestawie:

- Teleport połączony z darmowym uderzeniem kosztuje tyle co teleport, gdy uderzenie następuje pierwsze. Wcześniej był darmowy.
- Darmowe zaklęcie rzucone przez zaklęcie powielające inne kosztuje tyle co to drugie. Wcześniej było darmowe.
- Wariant zaklęcia bez własnego wiersza listy, rzucany przez stworzenie, dozwolony przez stan albo przechowywany w przedmiocie lub stworzeniu, zużywa budżet listy swojego zaklęcia. Wcześniej zużywał pierwszy budżet zestawu.
- Oczekiwane obrażenia `sequence` pomijają dalszą akcję, której pierwszy atak nie dosięga celu, oraz atak wykonywany tylko w powietrzu (`whileFlying`) przez stworzenie na ziemi. Wcześniej liczyły oba, a przeciwnik wybierający akcję odczytuje tę liczbę.
- `sequence` złożona tylko z ataków `whileFlying` nie jest oferowana stworzeniu na ziemi. Wcześniej zużywała akcję i nic nie robiła.

#### Kara do kolejnych ataków

Zapisz `multipleAttack` wewnątrz `attackRoll`. Pierwszy atak w turze nie ma kary, drugi przyjmuje pierwszy stopień, trzeci drugi, a ostatni stopień powtarza się przy każdym następnym ataku.

```json
"combat": {
  "attackRoll": {
    "dice": { "count": 1, "sides": 20 },
    "multipleAttack": {
      "steps": [-5, -10],
      "lighter": { "column": "nimble", "steps": [-4, -8] }
    }
  }
}
```

- **Co liczy się jako atak.** Wszystko z rzutem na trafienie: broń, atak zaklęciem, akcja stworzenia, każdy atak w `sequence` i test oznaczony `strike`. Kara testu dotyczy tylko rzutu atakującego, nigdy obrońcy.
- **Jeden atak, niezależnie od liczby celów.** Jedno użycie wymierzone w kilka celów lub obszar to jeden atak. Każdy jego rzut ma tę samą karę.
- **Tylko we własnej turze atakującego.** Atak wykonany jako reakcja we własnej turze liczy się jak każdy inny. Atak poza własną turą nie ma kary i nie jest liczony, chyba że został przygotowany (zobacz następny punkt). Akcje leża i legendarne też nie mają kary i nie są liczone.
- **Przygotowany atak** zachowuje miejsce, które miał w chwili przygotowania, i karę tego miejsca, nawet gdy następuje w cudzej turze. Przygotowany po jednym ataku jest drugim atakiem. Atak wykonany po przygotowaniu tego nie zmienia.
- **Atak przeniesiony na późniejszą turę** liczy się raz, gdy dosięga celu, a nie w turze rozpoczęcia.
- **Lżejsze ataki.** Wykonywany atak decyduje, które stopnie stosuje. Oznacz broń kolumną tak/nie i wskaż ją w `lighter.column` albo zapisz `lighter: true` w `mechanics` wpisu katalogu, akcji stworzenia lub `attack` przedmiotu. Zapisanie `lighter` gdziekolwiek bez `lighter.steps` jest odrzucane.
- **Tylko sumowane kości.** Walka `dice-pool` lub `symbol-pool` odrzuca `multipleAttack`.
- **Co widzi gracz.** Szanse w menu, w oknie i oceniane przez przeciwnika uwzględniają karę. Dziennik nazywa ją według miejsca w turze: "12 + 9 - 5 (drugi atak) = 16", potem "trzeci atak", "atak 4" i tak dalej.

#### Akcja kosztująca więcej niż jeden

Nadaj akcji koszt przez `actions`, liczbę całkowitą od 1 do 10. Źródło kosztu, według pierwszego dopasowania:

1. Własne `actions` wpisu: `mechanics` wpisu katalogu, `use` przedmiotu, akcja stworzenia lub test przeciwstawny.
2. Kolumna `actions` listy zdolności: `{ "list": "knacks", "budget": "beats", "actions": { "column": "beats" } }` w `combat.abilities` odczytuje koszt każdego wiersza z kolumny `beats`. Kolumna liczy się tylko jako liczba całkowita od 1 do 10. Pusta wartość, 0 lub cokolwiek innego daje 1.
3. Jeden.

Jak opłacany jest koszt:

- **Całość z jednego budżetu.** Akcja jest oferowana tylko wtedy, gdy jeden budżet mieści cały koszt. Dodatkowe akcje, które stan dodaje do własnego budżetu akcji, liczą się, bo są w tym budżecie. Budżet przyznany przez stan jest osobny: nigdy nie dodaje się do własnego budżetu wykonawcy, więc opłaca akcję tylko wtedy, gdy sam mieści cały koszt.
- **Kilka uderzeń za jeden wydatek.** Gdy lista ataków kupuje kilka uderzeń jednym wydatkiem (`strikes`), koszt dotyczy wydatku, a uderzenia w zapasie pozostają darmowe.
- **Akcje standardowe.** `standardCosts` wycenia je po nazwie: `"standardCosts": { "ready": 2 }`. Akcja przyznana przez wpis z innego budżetu nadal kosztuje jeden punkt tego budżetu, niezależnie od kolumny `actions` wiersza wpisu.
- **Ready.** Przygotować można tylko akcję o koszcie jeden, a przygotowanie kosztuje `standardCosts.ready`. Reakcja uruchamiająca przygotowaną akcję kosztuje jeden.
- **Wstrzymane i długie rzucanie.** Rzucanie przeniesione na następną turę lub trwające kilka tur płaci własny koszt za każdym razem, gdy płaci.
- **Nadal jeden.** Podtrzymywanie (`sustains`), przesuwanie strefy, otrząsanie się z efektu i podnoszenie czegoś kosztują jeden.
- **Co widzi gracz.** Opcja kosztująca więcej niż jeden informuje o tym, "Zużywa 2 × Beat", a oznaczenie budżetu pokazuje liczbę. Menu mistrza gry mówi to samo. Przeciwnik porównuje wartość opcji za dwie akcje w przeliczeniu na akcję, więc nie rezygnuje z dwóch dobrych ataków dla zaklęcia wartego nieco więcej niż jeden. Odmowa mówi, że budżet nie wystarczał na koszt, a nie tylko że był pusty.

#### Tura z trzema akcjami

Ten przykład zmienia budżet `act` z Ember Roads w trzy punkty Beat na turę (identyfikator pozostaje `act`, bo testy i Second Breath zużywają i przyznają go pod tym identyfikatorem). Zawiera zaklęcie za dwa punkty, lekki nóż i Ready za dwa. Pokazuje tylko klucze zmieniane przez te dwie reguły; reszta bloku jest jak w przykładzie Ember Roads powyżej. Jest napisany dla karty, której lista `gear` ma kolumny wskazane w `attacks` i kolumnę tak/nie `nimble`, a lista `knacks` ma kolumnę liczbową `beats`.

```json
"combat": {
  "attackRoll": {
    "dice": { "count": 1, "sides": 20 },
    "multipleAttack": {
      "steps": [-5, -10],
      "lighter": { "column": "nimble", "steps": [-4, -8] }
    }
  },
  "economy": {
    "budgets": [
      { "id": "act", "label": "Beat", "per": "turn", "count": 3 },
      { "id": "answer", "label": "Answer", "per": "round", "count": 1 }
    ]
  },
  "standard": ["dodge", "ready"],
  "standardCosts": { "ready": 2 },
  "readying": { "budget": "answer" },
  "attacks": [
    {
      "list": "gear",
      "budget": "act",
      "name": "name",
      "toHit": { "ability": { "column": "swing" } },
      "damage": { "dice": { "column": "damage" }, "ability": { "column": "swing" }, "type": { "column": "harm" } }
    }
  ],
  "abilities": [{ "list": "knacks", "budget": "act", "actions": { "column": "beats" } }]
}
```

Wpis na liście `knacks`, który rzuca na trafienie i zapisuje własny koszt, mający pierwszeństwo przed kolumną `beats`:

```json
{
  "id": "ember-lance",
  "label": "Ember Lance",
  "rows": [{ "list": "knacks", "values": { "name": "Ember Lance" } }],
  "mechanics": {
    "kind": "attack",
    "attackRoll": true,
    "amount": { "dice": "3d6" },
    "damageType": "fire",
    "actions": 2
  }
}
```

Dwie tury według tych zasad:

| Pozostałe punkty Beat | Atak | Kara do rzutu |
| ---------- | -------------------------------------- | ------------------- |
| 3 | Ember Lance, 2 punkty, pierwszy atak | brak |
| 1 | Uderzenie mieczem, drugi atak | -5 |

| Pozostałe punkty Beat | Atak | Kara do rzutu |
| ---------- | --------------------------------- | ------------------- |
| 3 | Uderzenie nożem, pierwszy atak | brak |
| 2 | Uderzenie nożem, drugi atak | -4 |
| 1 | Uderzenie mieczem, trzeci atak | -10 |

Miecz nie jest oznaczony `nimble`, więc przyjmuje zwykły stopień trzeciego ataku, niezależnie od wcześniejszych kar noża. Gdy stan odbierze jeden punkt, tura mieści dwa: Ember Lance nadal jest oferowane, ale po nim już nic. Ready kosztuje dwa punkty, więc jest oferowane przy dwóch lub trzech pozostałych i może zatrzymać atak za jeden punkt, ale nie Ember Lance. Uderzenie mieczem przygotowane po jednym ataku we własnej turze następuje z karą -5 w cudzej turze. Przygotowane jako pierwsze, z uderzeniem wykonanym później, następuje bez kary. Akcja leża lub legendarne rzucanie odbywa się w pożyczonej turze: otrzymuje dość punktów, by opłacić koszt, niezależnie od reszty własnej tury stworzenia, i nie ma kary, nawet po trzech własnych atakach.

### Stany z wartością

Niektóre stany mają liczbę: frightened 2 daje -2 do rzutów, a slowed 1 odbiera jedną akcję z tury. Nadaj stanowi `value`, a walka zachowuje liczbę, odlicza ją i pokazuje. Zestaw bez poniższych kluczy działa jak wcześniej. Wymagają Capability API 1.860, a pakiet zawierający którykolwiek deklaruje tę wersję.

Ten przykład dotyczy wymyślonego systemu. Dread ma liczbę do 4 i spada o 1 na końcu tury posiadacza. Mire odbiera akcję za każdy punkt. Oba są stanami wymienionymi na karcie, a `action` jest pierwszym budżetem w `combat.economy`.

```json
{
  "conditions": [
    {
      "condition": "dread",
      "value": { "max": 4, "decreases": { "at": "turn-end", "by": 1 } },
      "modifiers": [
        { "to": "attacks", "perValue": -1, "kind": "status" },
        { "to": "saves", "perValue": -1, "kind": "status" },
        { "to": "checks", "perValue": -1, "kind": "status" },
        { "to": "defense", "perValue": -1, "kind": "status" }
      ]
    },
    {
      "condition": "mire",
      "value": { "max": 3 },
      "budgets": [{ "budget": "action", "perValue": -1 }]
    }
  ]
}
```

#### Liczba

- **`value`** przechowuje liczbę całkowitą od 1 do `max`, a `max` wynosi od 1 do 100. `decreases` obniża ją o `by` (od 1 do `max`) na początku lub końcu tury posiadacza, a przy 0 stan się kończy. Wszelkie `rounds` lub rzuty obronne, z którymi nałożono stan, działają jak wcześniej. Stan z `value` nie przyjmuje `stacks` ani `oneAtATime`, bo już jest jedną liczbą.
- **`perValue`** to stała zmiana mnożona przez liczbę, więc `-1` przy dread 2 daje -2. W modyfikatorze zastępuje `flat`, w zakresie od -100 do 100, a we wpisie `budgets` zastępuje `flat`, od -10 do 10. Jest odrzucane w modyfikatorze mającym też `flat`, `dice`, `times`, `mode` lub `atLeast` oraz w stanie bez `value`. Poziom lub przedmiot nie ma własnej liczby, więc zapisuje `flat`.
- **Budżet jest obcinany na początku tury.** Mire 1 odbiera akcję na początku następnej tury posiadacza, nigdy w środku tury, więc nie pochłania akcji przekazanej w trakcie tury przez stan lub sojusznika.
- **Nakładanie.** `applies` przyjmuje `"value": 2`, zwykłą liczbę całkowitą od 1 do 100, nie większą niż `max` stanu. Ten sam klucz już przyjmował liczbę odczytaną z karty rzucającego; działają obie formy. Bez liczby stan nakłada się z wartością 1.
- **Ponowne nakładanie.** Liczy się wyższa liczba, a liczby nigdy się nie dodają. Dread 1 na dread 3 pozostawia dread 3. Przy tej samej liczbie zostaje dłuższy efekt. Dwie równe liczby kończące się inaczej, na przykład przez rzut obronny i przez rundy, zostają, dopóki obie się nie skończą.
- **Dwa czasy trwania.** Niższa liczba o dłuższym czasie czeka pod spodem. Mire 2 na 1 rundę nad mire 1 na 6 rund daje mire 2, a po tej rundzie mire 1 na pozostałe 5. Czekająca liczba zużywa rundy i odlicza tak jak ta nad nią; przejmuje działanie, gdy tamta się kończy.
- **Co się kończy.** Własny koniec efektu, na przykład jego rundy, rzut obronny, upadek źródła lub podtrzymująca koncentracja, usuwa tylko jego liczbę, a czekająca przejmuje działanie. Wyleczenie usuwa wszystko, także to, co czeka.

#### Liczby jednego rodzaju

W jednym rzucie dwie kary jednego rodzaju nie sumują się. Nadaj każdemu modyfikatorowi `kind`, nazwę wybraną przez zestaw zasad, a każdy rodzaj uwzględnia najlepszą premię i najgorszą karę. Premia i kara tego samego rodzaju liczą się obie. Rodzaje rozróżnia tylko nazwa, więc `"status"` i `"item"` dodają się, podobnie jak modyfikator bez `kind`.

```json
{
  "conditions": [
    { "condition": "cowed", "modifiers": [{ "to": "attacks", "flat": -2, "kind": "status" }] },
    { "condition": "bolstered", "modifiers": [{ "to": "attacks", "flat": 1, "kind": "status" }] },
    { "condition": "cursed", "modifiers": [{ "to": "attacks", "flat": -1 }] }
  ]
}
```

Wojownik ze stanami cowed, bolstered i cursed otrzymuje -2 i +1 za status, czyli -1, oraz -1 z klątwy bez rodzaju: łącznie -2. Cowed i dread razem stosują gorszy z dwóch efektów.

- Najpierw zawężenie. Kara dotycząca tylko ataków dystansowych konkuruje tylko przy ataku dystansowym.
- Przy obrażeniach rodzaje konkurują w ramach jednego typu obrażeń. Modyfikator bez `damageType` dodaje się do własnego typu ciosu, więc przy ciosie ognistym konkuruje z modyfikatorem wskazującym ogień.
- `kind` trafia do stałego modyfikatora lub `perValue` stanu, poziomu lub przedmiotu oraz do modyfikatorów własnego `contextual` wpisu. Jest odrzucane obok `dice`, `times`, `diceTimes`, `criticalDice`, `mode`, `add`, `atLeast` i `rescue` oraz wymaga `flat` lub `perValue`.
- Kara `multipleAttack` nie ma rodzaju, więc zawsze się dodaje.
- Rzut podaje tylko karę, która się liczyła: "14 + 9 - 2 (Dread 2) = 21".

#### Wyniki nakładające stan

Wpis `applies` może zawierać `on`, identyfikatory przedziałów wyników (`resolution.outcomes.tiers`) rzutu obronnego akcji, które go nakładają, także przy udanym rzucie. Bez `on` wpis nakłada się przy nieudanym rzucie, jak wcześniej. Wymaga `attackRoll.outcomes` ustawionego na `"resolution"` (zobacz [Cztery stopnie powodzenia](#four-degrees-of-success)) i trafia tylko do akcji wykonującej rzut obronny.

Wymyślone zaklęcie Wail nakłada inną liczbę dread przy każdym wyniku. Krytyczna porażka dodatkowo zmusza cel do ucieczki przez rundę:

```json
{
  "id": "wail",
  "name": "Wail",
  "budget": "action",
  "save": { "save": "wis_save", "difficulty": 14, "onSuccess": "none" },
  "applies": [
    { "condition": "dread", "value": 1, "on": ["success"], "duration": "instant" },
    { "condition": "dread", "value": 2, "on": ["failure"], "duration": "instant" },
    { "condition": "dread", "value": 3, "on": ["critical_failure"], "duration": "instant" },
    { "condition": "fleeing", "on": ["critical_failure"], "duration": { "rounds": 1 } }
  ]
}
```

Krytyczny sukces niczego nie nakłada. Ten sam stan może być wymieniony kilka razy, gdy każdy wpis podaje swoje `on`, a żaden przedział nie występuje dwa razy dla tego samego stanu.

#### Poza walką

- **Na karcie.** Liczba zapisuje się ze stanem, a walka zaczyna od liczby z karty. Stan odliczający co turę, jak dread, kończy się wraz z walką, jak wszystko z zegarem rund. Stan bez `decreases` ani zegara rund zachowuje potem swoją liczbę.
- **Mistrz gry** ustawia liczbę przez `[sheet: who="Name" op="condition" condition="Dread" state="on" value="2"]`. W przeciwieństwie do zaklęcia ustawia ją dokładnie, więc może też obniżyć. Przy stanie bez `value` komenda ignoruje `value` i działa jak wcześniej.
- **Ekran karty** pozwala zwiększać lub zmniejszać liczbę stanu z wartością.
- **Testy poza walką** odczytują te same kary i tę samą regułę rodzajów.

#### Ograniczenia

- `kind` widzi tylko modyfikatory. Premia już uwzględniona we własnej liczbie karty, na przykład pancerz w obronie, nie ma rodzaju.
- W trakcie walki niższa liczba czekająca pod spodem nie wykonuje rzutów obronnych, dopóki nie przejmie działania. Po walce rzuty obronne liczące sukcesy lub porażki wykonuje się także dla czekających liczb.
- Rozproszenie usuwa każdą liczbę nałożoną przez swoje zaklęcia, także czekającą, i pozostawia liczby nałożone przez inne źródła.
- Poza walką karta przechowuje jedną liczbę i jeden zegar dla każdego stanu. Wyższa liczba nałożona na kilka dni zastępuje niższą, a stan kończy się po tych dniach, nawet jeśli niższa nie miała zegara. Spośród dwóch zegarów jednej liczby karta zachowuje ten trwający więcej pełnych dni przy codziennym odpoczynku, a przy remisie ten trwający dłużej bez odpoczynku.
- Dwa zaklęcia jednego rzucającego na jednym poziomie nie są rozróżniane przez rozproszenie jednego z nich, więc obie liczby mogą zniknąć.
- `raisesMax` jest odrzucane w stanie z wartością. Zwiększ maksimum zdrowia osobnym stanem.
- Przy `appliesOneOf` jeden stan jest wymieniony raz, ze wszystkimi wynikami w swoim `on`. Ten sam stan nie może wskazywać jednego wyniku dwa razy, niezależnie od `paidSteps`. Przy `sustains` jeden stan nie może mieć różnego czasu trwania dla różnych wyników.
- Komenda mistrza gry w trakcie walki jest zastępowana własną kartą walki przy następnym kroku, jak każda wartość karty.

### Okna: wstrzymywanie walki

Niektóre chwile należą do kogoś innego niż bieżący wykonawca. Engine pozostawia dla niego walkę otwartą, zamiast decydować za niego; ta pauza jest oknem.

Otwiera je siedem sytuacji, z których dwie wynikają z już zadeklarowanych danych:

- **Ktoś odchodzi.** Ruch wychodzący z zasięgu wroga zdolnego do uderzenia zatrzymuje się na tym kroku i pyta wroga. Zob. Uderzenia w odchodzących powyżej.
- **Między turami.** Po zakończeniu tury, zanim zacznie się następna, każdy przeciwnik z `signaturePoints`, którego stać na własną akcję `signature`, jest pytany o jej zakup. Można je kupować tylko wtedy, chyba że `combat.signatureAtTurnStart` stanowi inaczej: akcji specjalnej nie ma w menu niczyjej tury, także własnej.
- **Zaczyna się tura wroga** (Capability API 1.805). Przy `"combat": {"signatureAtTurnStart": true}` każdy posiadacz `signaturePoints` jest też pytany na początku tury przeciwnika, gdy już nastąpi to, co wyzwala ten początek (stany, rzuty obronne, reakcje), a zanim przeciwnik podejmie działanie: boss odpowiada bohaterowi, który zaraz zacznie działać, tak jak przy przewidywaniu w zwykłej walce. Akcje leża mają własny licznik i nie są tu oferowane. Jeśli to ustawienie pominięto, akcje specjalne kupuje się tylko między turami, tak jak legendarne akcje w 5e. Zestaw zasad, który go używa, wymaga Capability API 1.805.
- **Ktoś czegoś używa.** Przed rozstrzygnięciem pytana jest każda osoba z DRUGIEJ strony mająca wpis oczekujący takiej chwili, niezależnie od tego, w kogo wycelowano, o ile ten wpis sięga używającego. Akcja standardowa i test przeciwstawny nie otwierają takiej chwili.
- **Coś zostaje w kogoś wycelowane.** Przed rozstrzygnięciem pytana jest każda osoba z DRUGIEJ strony, w którą wycelowano i która ma wpis oczekujący takiej chwili. Leczący sojusznik nie stanowi zagrożenia wymagającego odpowiedzi, więc jego akcja nie otwiera okna.
- **Rzut ataku kogoś trafia.** Przed obrażeniami pytany jest trafiony, jeśli ma wpis oczekujący takiej chwili. To, co wykona, liczy się dla tego ataku: zobacz niżej Chwila po trafieniu.
- **Coś kogoś zraniło.** Po rozstrzygnięciu pytana jest każda zraniona osoba mająca wpis oczekujący TEJ chwili, niezależnie od sprawcy. Otrzymanie obrażeń jest faktem dotyczącym ciebie; wpis kierowany z powrotem na sprawcę nadal nie może być skierowany na sojusznika.
- **Ktoś spada.** Przed obrażeniami i powaleniem, dla każdego, kto ma reakcję sięgającą spadającego i dopuszczającą jego stronę (Capability API 1.124).

- **Ktoś zaczyna swoją turę.** Zanim zadziała, dla wpisu, który sięga go po stronie swoich celów (Capability API 1.131).

Sześć ostatnich sytuacji wpis katalogu lub własna akcja stworzenia mogą zamówić, wskazując oczekiwaną chwilę. Gdy jedna akcja otwiera zarówno `used`, jak i `aimed`, najpierw pyta się o użycie; jeśli nikt go nie odwoła, następnie pyta się tych, w których wycelowano, a akcja rozstrzyga się po obu odpowiedziach. O trafienie pyta się przy każdym trafiającym rzucie, a o zranienie po zakończeniu całej akcji.

Działanie okna, niezależnie od przyczyny otwarcia:

- **Gdy jest otwarte, nic innego nie rusza.** Ani wykonawca bieżącej tury, ani jej zakończenie, ani inne okno. Walka czeka. Upadek wstrzymuje lądowanie, dopóki nie zakończy się krok akcji, który go spowodował; o kolejne upadki pyta się potem.
- **Pyta po jednej osobie**, w kolejności tur, każdą raz. Pasowanie zawsze jest odpowiedzią i nic nie kosztuje. Osoba bez dostępnego działania jest pomijana zamiast pytana.
- **Wznawia dokładnie od miejsca zatrzymania.** Ruch kończy się na pozostałych polach, płacąc za każde przebyte.
- **Odpowiada ten, kto prowadzi.** Okno własnego członka drużyny należy do ciebie, z opcją i sąsiednim Pass w menu; za przeciwnika odpowiada prowadzący, a o bossa Mistrza Gry pytany jest Mistrz Gry, z możliwością przepuszczenia chwili jako jedną z odpowiedzi.
- **Jest zapisywane razem z walką.** Gra zamknięta w trakcie ruchu wraca z tymi samymi osobami do zapytania i polami do przejścia.

Dla pierwszych dwóch niczego dodatkowo nie deklarujesz: zestaw zasad z `opportunity.budget` otrzymuje jedno, bestiariusz z `signaturePoints` drugie, a zestaw bez obu nigdy ich nie widzi.

**Wskazanie chwili oczekiwanej przez wpis.** Zapisz `mechanics.reaction` jako obiekt zamiast `true`:

```json
"reaction": { "on": "aimed", "at": "source", "cancels": true }
```

- `on` to `used`, `aimed`, `hit`, `harmed`, `falls` albo `turn-start` i umieszcza wpis w menu tego okna. Tylko te sześć chwil Engine obserwuje. Wpis nadal podający `"reaction": true` mówi jedynie, że nie wykonuje się go w turze; to za mało, by gdziekolwiek go zaoferować, więc nie pojawia się w żadnym menu.
- `at` to `source` (domyślne), `target` albo `chosen`. `source` kieruje wykonywaną akcję na sprawcę chwili i uzupełnia cel, więc nikt go nie wybiera; `chosen` zachowuje własne cele wpisu i pyta o wybór. `target` wskazuje stworzenie, którego dotyczy chwila. Odpowiedź na `falls` trafia w wybranych spadających.
- `cancels` całkowicie zatrzymuje wydarzenie wstrzymane przez okno. Może je podać tylko wpis `used` lub `aimed`: nie można odwołać tego, co już się wydarzyło, a trafienie zostało już rzucone.
- `against` zawęża to, na co wpis odpowiada, do rzeczy użytych z określonych katalogów: `"against": { "catalogs": ["spells"] }` odpowiada na zaklęcie i na nic innego. Akcja bez wpisu za sobą (broń na liście, własna akcja stworzenia) nie pochodzi z żadnego katalogu, więc nigdy nie otwiera tej chwili dla wpisu wskazującego katalogi. Pomiń `against`, a wpis będzie odpowiadał na wszystko.

Nadaj też `budget`, inaczej zostanie wydany domyślny budżet listy. Reakcja niemal zawsze zużywa własny budżet, który uniemożliwia kilka reakcji w jednej turze.

**Koszt jest wydawany, zanim ktokolwiek zostanie zapytany.** Anulowana akcja nie dochodzi do skutku, ale została już kupiona: budżet i pule są już zużyte. Jeśli twój system je zwraca, nie potrafi jeszcze tego zadeklarować.

Kontrę zapisuje się tak; na planszy odpowiada ona tylko komuś w obrębie własnego `range`:

```json
"mechanics": {
  "kind": "utility",
  "range": 8,
  "free": true,
  "cost": [{ "pool": "luck", "amount": 1 }],
  "reaction": { "on": "used", "cancels": true, "against": { "catalogs": ["knacks"] } }
}
```

**Kontra sięgająca tylko do pewnego poziomu** (Capability API 1.116). `"upTo": "paid"` w reakcji `used` anulującej akcję zatrzymuje tylko to, co opłacono na poziomie nie wyższym niż sama odpowiedź, a `"above": { "check": <value>, "dc": 10 }` to test, który mimo to zatrzymuje coś wyższego, przeciw `dc` plus jego poziom. Counterspell z 5e, który zatrzymuje zaklęcie o poziomie swojej komórki lub niższym, a powyżej wymaga testu atrybutu rzucania zaklęć przeciw 10 + poziom zaklęcia, rzucany na wyższym poziomie jak każde zaklęcie:

```json
"reaction": {
  "on": "used",
  "cancels": true,
  "against": { "catalogs": ["spells"] },
  "upTo": "paid",
  "above": { "check": { "abilityModFromField": "spellcasting_ability" }, "dc": 10 }
}
```

Poziom wszystkiego, co opłacono, to poziom puli, z której pochodzi: własny `level` puli, wartość odczytywana z karty posiadacza, jeśli go podaje (komórki paktu z 5e, rzucane na poziomie komórki czarnoksiężnika), a w przeciwnym razie jej miejsce w grupie, przy czym pierwsza pula ma poziom 1. Coś, co nic nie kosztowało albo pochodzi z puli spoza grupy, ma poziom 0, więc każda taka kontra to zatrzymuje. Test używa własnych kości walki ze stanami odpowiadającego dotyczącymi testów; walka `dice-pool` nie ma trudności do osiągnięcia i odrzuca `above`. Stworzenie bez karty zapisuje swój test jako `{ "const": n }`. Dziennik podaje poziom i rzut zawsze, gdy odpowiedź sięga ponad siebie, a gdy zatrzymuje akcję, następuje zwykły wiersz. Bez `above` coś wyższego nie zostaje zatrzymane, a koszt odpowiedzi i tak zostaje poniesiony.

**Chwila po trafieniu.** Wpis z `hit` to sposób zapisania Shield, Parry i Uncanny Dodge. Atak zostaje wstrzymany po rzucie, a trafiony jest pytany, zanim zostaną zadane jakiekolwiek obrażenia. To, co wykona, liczy się dla tego ataku: jego rzut nie jest powtarzany, lecz ponownie sprawdzany względem obecnej obrony trafionego, więc stan dodający do obrony może zamienić trafienie w chybienie, a naturalny wynik, który zawsze trafia, nadal trafia. Stan trwający jeden atak (`endsAfter: "attacked"`) nałożony w odpowiedzi obejmuje ten atak, łącznie z obrażeniami, i zostaje przez niego zużyty; tak wyraża się "zmniejsz obrażenia tego ataku o połowę": `resist-all` na jeden atak.

```json
"mechanics": {
  "kind": "buff",
  "targets": "self",
  "budget": "reaction",
  "reaction": { "on": "hit" },
  "applies": [{ "condition": "shielded", "duration": { "rounds": 1, "at": "turn-start" } }]
}
```

Atak wznawia się dokładnie tam, gdzie go wstrzymano: z pozostałymi celami, a w przypadku akcji stworzenia złożonej z innych akcji – z pozostałymi częściami. Każdy rzut trafiający kogoś, kto ma taką odpowiedź, zostaje po kolei wstrzymany, a walka zapisana przy otwartym oknie wraca w tym samym stanie. Atak wykonany wewnątrz okna (uderzenie w odchodzącego, akcja specjalna, odpowiedź) nigdy nie jest wstrzymywany, bo nic otwartego wewnątrz okna nie otwiera kolejnego. Gdy okno się otwiera, dziennik pokazuje rzut i to, przeciw czemu go wykonano, a gdy odpowiedź zmieniła obronę – czy atak teraz chybia. Przeciwnicy prowadzeni przez Engine bronią się tylko wtedy, gdy zamienia to trafienie w chybienie.

Pakiet wskazujący chwilę wymaga Capability API 1.33, a używający `used` lub `against` – 1.44. Pakiet czekający na `hit` wymaga 1.46.

**Odpowiedź na jedno zaklęcie wskazane z nazwy** (Capability API 1.117). `against` może wskazywać `entries` w postaci `<catalog>/<entry>` obok `catalogs`, a dopasowanie któregokolwiek otwiera chwilę. `also` przyjmuje tę samą odpowiedź w maksymalnie trzech kolejnych chwilach, każdej z własnym `against`. `noDamageFrom` stanu całkowicie chroni posiadacza przed obrażeniami od tych wpisów, dopóki stan działa, niezależnie od rodzaju obrażeń. Shield z 5e wykonuje się, gdy atak trafia i gdy w rzucającego wycelowano Magic Missile, a pod jego działaniem Magic Missile nic nie robi:

```json
"reaction": {
  "on": "hit",
  "also": [{ "on": "aimed", "against": { "entries": ["spells/magic-missile"] } }]
}
```

```json
{
  "condition": "shielded",
  "modifiers": [{ "to": "defense", "flat": 5 }],
  "noDamageFrom": ["spells/magic-missile"]
}
```

Anulować może tylko pierwsza chwila, więc reakcja anulująca nie ma `also`. Katalog wskazany przez wpis musi istnieć w zestawie. Wpis, którego w nim nie ma, nigdy nie otwiera chwili. Cios zatrzymany w ten sposób jest pokazywany w dzienniku jako taki, na który cel jest niewrażliwy.

**Odpowiedź tylko na niektóre ciosy** (Capability API 1.118). Chwila `hit` może zawierać `"blow": "melee"` lub `"blow": "ranged"`. Cios jest ciosem wręcz, dopóki cel stoi w zasięgu wręcz broni, więc sztylet rzucony z daleka to cios dystansowy, a ten sam sztylet użyty obok celu to cios wręcz. Broń z zasięgiem wręcz i bez zasięgu dystansowego jest zawsze bronią do walki wręcz, a broń z zasięgiem dystansowym i bez zasięgu wręcz zawsze dystansową. W walce bez planszy broń z zasięgiem wręcz traktuje się jak trzymaną w ręce. `"seesSource": true`, w dowolnej chwili poza `falls`, otwiera ją tylko wtedy, gdy posiadacz widzi sprawcę. Oznacza to linię wzroku między nimi na planszy (bez planszy wszyscy widzą wszystkich), a nigdy kogoś, kto wykonał akcję standardową Hide, dopóki jej działanie nie minie na początku jego następnej tury. Parry z 5e używa obu:

```json
"reaction": { "on": "hit", "blow": "melee", "seesSource": true }
```

Oba klucze można też zapisać w chwili w `also`, a `blow` tylko w chwili `hit`.

**Łapanie spadających** (Capability API 1.124). Reakcja na `falls`, także w `also`, odpowiada na stworzenie spadające z krawędzi lub latającego zmuszonego do zejścia na ziemię, zanim upadek zada obrażenia lub go przewróci. Jej zasięg i strona celu są sprawdzane względem spadającego, a odpowiedź trafia w to stworzenie. Dla Feather Fall nadaj wpisowi taką mechanikę i zadeklaruj `feather_falling` w stanach bieżących karty:

```json
{
  "kind": "buff",
  "targets": "ally",
  "range": 60,
  "budget": "reaction",
  "cost": [{ "pool": "slots_1", "amount": 1 }],
  "reaction": { "on": "falls" },
  "applies": [{ "condition": "feather_falling", "duration": { "rounds": 10 } }]
}
```

Jego wpis `combat.conditions` to `{ "condition": "feather_falling", "fallsSafely": true }`. Dopóki ten stan trwa, zapobiega obrażeniom od upadku i stanowi prone, który nałożyłby upadek; nie usuwa stanu, który upadek spowodował. Użyj `targets: "self"` dla odpowiedzi tylko na upadek samego rzucającego. Upadek nie ma wpisu źródłowego, więc reakcja na niego nie może zawierać `cancels`, `blow`, `seesSource` ani `against`. Wpis jednocelowy pyta o każdy upadek osobno. To rozstrzyga lądowanie; nie śledzi spowolnionego opadania.

**Odpowiedź za inne stworzenie** (Capability API 1.131). `for` ma domyślnie wartość `self`; `ally` wyklucza posiadacza, a `any` go obejmuje. Oba pytają posiadaczy po stronie celu w wymaganej odległości `within`, w jednostce odległości katalogu, i tylko przy `aimed` lub `hit`. Te klucze działają też w każdej chwili w `also`. `seesSource` nadal wymaga widzenia atakującego. Protection nakłada `own-attacks-disadvantage` na źródło przed rzutem kośćmi ataku. Jego czas trwania `this-action` kończy się, gdy akcja się rozstrzygnie lub zostanie anulowana. Bez jawnego zasięgu wobec źródła odpowiedź postronnego sięga tego źródła; `within` mierzy odległość do chronionego stworzenia. Zadeklaruj `protected_attack` na karcie i nadaj jego stanowi bojowemu ten efekt:

```json
{
  "kind": "debuff",
  "targets": "enemy",
  "budget": "reaction",
  "reaction": { "on": "aimed", "for": "ally", "within": 5, "at": "source", "seesSource": true },
  "applies": [{ "condition": "protected_attack", "duration": "this-action" }]
}
```

**Kierowanie odpowiedzi na cel.** `at: "target"` dotyczy atakowanego stworzenia, a `source` pozostaje atakującym. Shield Guardian modeluje noszącego amulet jako sojusznika w odległości 5; `parrying` daje `+2` do obrony. Wstrzymane trafienie po odpowiedzi ponownie sprawdza obronę tego sojusznika:

```json
{
  "kind": "buff",
  "targets": "ally",
  "range": 5,
  "budget": "reaction",
  "reaction": { "on": "hit", "for": "ally", "within": 5, "at": "target" },
  "applies": [{ "condition": "parrying", "duration": "this-action" }]
}
```

**Na początku tury.** `on: "turn-start"` pyta, gdy stworzenie po stronie celów wpisu zaczyna turę w jego zasięgu, zanim to stworzenie zadziała. To stworzenie jest `source`. Szkodliwy wpis odpowiada drugiej stronie, a pomocny własnej. Nie może zawierać `cancels`, `blow`, `against` ani `upTo`. Akcja stworzenia Unnerving Mask wymaga rzutu obronnego Wisdom; jedna runda na zegarze objętego stworzenia trwa przez tę turę i wygasa na jej końcu (pomiń `of: "source"`):

```json
{
  "id": "unnerving_mask",
  "name": "Unnerving Mask",
  "range": 30,
  "budget": "reaction",
  "reaction": { "on": "turn-start", "at": "source", "seesSource": true },
  "save": { "save": "wis_save", "difficulty": 14, "onSuccess": "negates" },
  "applies": [{ "condition": "frightened", "duration": { "rounds": 1 } }]
}
```

**Anulowanie przy rzucie obronnym.** `cancelSave: { save, dc }` wymaga `cancels`; posiadacz rzuca ze swoimi zwykłymi modyfikatorami rzutów obronnych. Sukces anuluje, porażka pozwala rozstrzygnąć się pierwotnej akcji, a w obu przypadkach reakcja zostaje zużyta. `against.actions` wskazuje od jednej do dwunastu akcji z bloku statystyk, dopasowując całą nazwę bez względu na wielkość liter (każda do 80 znaków). Rock Catching modeluje łapanie skały przez anulowanie całego ataku, łącznie ze wszystkimi jego obrażeniami, a nie tylko obrażeń obuchowych. Identyfikatory rzutów obronnych pochodzą z twojego zestawu (tutaj `dex`; w dołączonym przykładzie 5e `dex_save`):

```json
{
  "on": "aimed",
  "cancels": true,
  "cancelSave": { "save": "dex", "dc": 10 },
  "against": { "actions": ["Rock"] }
}
```

**Łapanie kilku spadających.** Wpis `falls` z `targetCount` większym niż jeden oferuje kwalifikujące się stworzenia spadające wskutek jednego ciosu lub efektu, w zasięgu i po stronie jego celów. Menu i reżyser walki domyślnie wybierają wszystkie kwalifikujące się do tej liczby, zaczynając od najbliższych; gracz może zmienić wybór. Późniejszy upadek to osobne zdarzenie. Feather Fall używa tego samego stanu `fallsSafely` co wyżej:

```json
{
  "kind": "buff",
  "targets": "ally",
  "targetCount": 5,
  "range": 60,
  "budget": "reaction",
  "reaction": { "on": "falls" },
  "applies": [{ "condition": "feather_falling", "duration": { "rounds": 10 } }]
}
```

### Jeszcze niedostępne

Wprost, ponieważ zestaw zasad nie powinien przypisywać Engine nieistniejących możliwości:

- **Poza prostą planszą**: brak latania nad przeszkodami. Stworzenie przesuwa tylko jego własne chodzenie, chodzenie wierzchowca, teleportacja, to, co je pcha (test przeciwstawny, wpis, akcja stworzenia lub strefa), oraz ten, kto je ciągnie.
- **Test przeciwstawny jest prosty.** Jego rzut nie otwiera okna, ale na spowodowany przez niego upadek można odpowiedzieć.
- **Wpis może oczekiwać tylko sześciu chwil**, `used`, `aimed`, `hit`, `harmed`, `falls` i `turn-start` (zob. Okna powyżej). Te chwile Engine obserwuje w imieniu wpisu; dwa pozostałe okna, odejście i pauza między turami, otwiera sama walka, więc wpis nie może o nie prosić. Nie ma chwili rzutu obronnego ani śmierci.
- **Bez łańcucha okien.** Walka przechowuje jedno okno zamiast stosu, więc nic wewnątrz okna nie otwiera kolejnego: kontry nie można skontrować, obrażenia reakcji nie otwierają następnej chwili, a atak wykonany wewnątrz okna nie jest wstrzymywany, gdy trafia. Upadek, na który można odpowiedzieć, spowodowany w trakcie okna jest wstrzymywany do jego zamknięcia, a potem pyta się o niego po kolei.
- **Trafieniem jest tylko rzut ataku.** Coś, co trafia bez niego (pociski, które trafiają, obszar, przeciw któremu wszyscy wykonują rzut obronny), nie otwiera chwili `hit`.
- **Modyfikatory obrażeń dotyczą trafień atakiem.** Odpowiedź może nałożyć modyfikator obrażeń na posiadacza albo zmniejszyć o połowę przychodzące obrażenia przez `resist-all`; modyfikatory obrażeń nigdy nie zmieniają efektu opartego wyłącznie na rzucie obronnym.
- **Nie ma zwrotów.** Koszt anulowanej akcji pozostaje wydany.
- **To, co zmienia stan, jest zamkniętą listą.** Obrona, rzuty ataku, rzuty obronne, testy przeciwstawne, szybkość, maksimum zdrowia, zadawane obrażenia i otrzymywane obrażenia (także dla poziomów i efektów przedmiotów). Modyfikatory obrażeń zmieniają tylko trafienia atakiem; nigdy nie dodają się do obrażeń opartych na rzutach obronnych ani do automatycznych trafień.
- **Stworzenie zapisane zwykłymi liczbami nie ma toru ran.** W zestawie zasad ze zdrowiem jako torem takie stworzenie nadal traci punkty; nadaj mu `sheet`, by ciosy zaznaczały pola po wcześniejszym uwzględnieniu jego `resist`, `vulnerable` i `immune`.
- **Efekt dodatkowy uruchamia się sam.** `on` ma jedną wartość, `hit`, więc otrzymuje go pierwsze kwalifikujące trafienie okresu; nie ma chwili, w której pojawia się pytanie, czy go zużyć.
- **Wartość przesuwana atakami jest prosta.** Cios wydający rzuca tą wartością i niczym więcej, więc żadna broń jej nie zmienia, łącznie z jej `floor` (wytrzymały cel pochłania cios zabierający, a jego twardość zatrzymuje cios wydający, ale nic innego nie zmniejsza żadnego z nich); załamanie ustępuje po stałej liczbie tur, niezależnie od jego głębokości; a atak wykonany w oknie (uderzenie w odchodzącego, reakcja, akcja specjalna) jest wykonywany w pierwszym stylu.
- **Wymyślony przeciwnik niczego nie pochłania i nie ma twardości.** Stworzenie wymyślone przez Mistrza Gry na jedną walkę jest dopasowywane do twojej skali zagrożenia, która nic nie mówi o pochłanianiu ani twardości, więc nie ma żadnego z nich.
