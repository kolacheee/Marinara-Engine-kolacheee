// ──────────────────────────────────────────────
// The elevated railways of real cities (fork): each line by the years it ran and its stations, in kilometers east and
// north of the city's middle as in real-city-plans.ts. The town lays the track over its own streets from station to
// station (the owner, 2026-12-26: "Why are the elevated train lines missing"). Lines underground or at street level are
// left out, and so are the parts of these lines that ran there.
// ──────────────────────────────────────────────

/** What carries the track: steel posts with girders, a viaduct of brick, or concrete piers. */
export type WorldCityRailKind = "steel" | "brick" | "concrete";
export interface WorldCityRailStop {
  name: string;
  x: number;
  y: number;
}
interface ReadStop extends WorldCityRailStop {
  /** Earlier names, each until the year the next was given. */
  was: Array<{ name: string; until: number }>;
  from?: number;
  to?: number;
}
export interface WorldCityRail {
  name: string;
  kind: WorldCityRailKind;
  from: number;
  to?: number;
  stops: WorldCityRailStop[];
}

/** `name @from-to: stop x y, stop x y`; a line of another make than its city's says so after the years (`/brick`). A stop
 *  in brackets only bends the line. A stop renamed says so in its name (`Grenelle |1949| Bir-Hakeim`: the new name from
 *  that year), and one that opened or shut while its line ran gives its years (`Vinetastrasse +1930`, `+1913-1951`):
 *  outside them the train passes it, or the line ends before it. */
const RAILS: Record<string, readonly [kind: WorldCityRailKind, ...lines: string[]]> = {
  chicago: [
    "steel",
    "Loop Elevated @1897: (Tower 18) -.5 .25, Clark and Lake -.1 .25, Randolph and Wabash .3 .1, Adams and Wabash .3 -.45, (Tower 12) .3 -.85, LaSalle and Van Buren -.25 -.85, (Tower 8) -.5 -.85, Quincy -.5 -.55, Washington and Wells -.5 0, (Tower 18) -.5 .25",
    "South Side Elevated @1892: Adams and Wabash .3 -.45, Roosevelt .3 -1.8, 35th Street .3 -5.8, Indiana .7 -7.5, 47th Street .6 -8.1, 51st Street .6 -9.1, 63rd Street .6 -11.5",
    "Jackson Park branch @1893: 51st Street .6 -9.1, 61st Street .8 -11.2, Cottage Grove 1.9 -11.6, Stony Island 3.6 -11.6",
    "Lake Street Elevated @1893: Clark and Lake -.1 .25, Clinton -1.1 .3, Halsted -1.8 .3, Ashland -3.3 .3, Garfield Park -7.6 .4, Austin -12 .5",
    "Garfield Park Elevated @1895-1958: Quincy -.5 -.55, Halsted Street -1.7 -.9, Marshfield -3.2 -.9, Garfield Park South -7.6 -1.1, Cicero Avenue -9.6 -1.1",
    "Douglas Park Elevated @1896: Marshfield -3.2 -.9, 18th Street -3.2 -2.9, Western Avenue -4.7 -3.4, Pulaski -8 -3.5",
    "Logan Square Elevated @1895: Marshfield -3.2 -.9, Lake Street Transfer +1913-1951 -3.3 .3, Division -3.3 2.3, Damen -3.8 3.1, Western -4.6 3.8, Logan Square -6.2 5.3",
    "Humboldt Park Elevated @1895-1952: Damen -3.8 3.1, North and Western -4.7 3, Humboldt Park -6.4 3",
    "Northwestern Elevated @1900: Clark and Lake -.1 .25, Kinzie -.5 .7, Chicago Avenue -.6 1.5, Sedgwick -.8 3.1, Fullerton -1.9 4.7, Belmont -2 6.4, Addison -1.9 7.2, Wilson -2.3 9.2",
    "Howard extension @1908: Wilson -2.3 9.2, Bryn Mawr -2.4 11.2, Howard -3.4 15.2",
    "Ravenswood branch @1907: Belmont -2 6.4, Southport -2.9 6.7, Western and Lincoln -4.8 9.2, Kimball -6.9 9.4",
    "Kenwood branch @1907-1957: Indiana .7 -7.5, Drexel 1.9 -7.5, 42nd Place 2.6 -7.6",
    "Stock Yards branch @1908-1957: Indiana .7 -7.5, Halsted and Exchange -1.7 -7.3, Stock Yards -2.6 -7.4",
    "Orange Line @1993/concrete: Roosevelt .3 -1.8, Halsted and Archer -1.8 -4.1, 35th and Archer -4.4 -5.8, Pulaski and Archer -8 -9.2, Midway -8.8 -10.4",
  ],
  "new york": [
    "steel",
    "Ninth Avenue El @1868-1940: South Ferry -.6 -1.3, Cortlandt Street -.55 -.15, Franklin Street -.35 .7, Christopher Street -.1 2.2, 14th Street West 0 3.1, 34th Street West .8 4.4, 59th Street West 1.8 6.3, 81st Street 2.7 7.9, 116th Street 4.4 10",
    "Sixth Avenue El @1878-1938: Franklin Street -.35 .7, Bleecker Street .5 1.6, 14th Street .8 2.7, 34th Street 1.5 4.1, 50th Street 2.1 5.2, 59th Street West 1.8 6.3",
    "Third Avenue El @1878-1955: South Ferry -.6 -1.3, Fulton Street .2 -.5, Chatham Square .7 .1, Grand Street 1 .7, Houston Street 1.15 1.25, 14th Street East 1.7 2.2, 34th Street East 2.4 3.6, 59th Street 3.3 5.5, 86th Street 4.3 7.4, 125th Street 5.9 10.1",
    "Second Avenue El @1880-1942: Chatham Square .7 .1, Allen and Grand 1.35 .5, First Avenue 2.1 2, 34th Street and Second 2.75 3.4, 57th Street 3.6 5.1, 92nd Street 4.9 7.6, 125th and Second 6.2 9.9",
  ],
  boston: [
    "steel",
    "Washington Street Elevated @1901-1987: Dover Street .1 -1.1, Northampton -.7 -2, Dudley Square -1.4 -3.1",
    "Forest Hills extension @1909-1987: Dudley Square -1.4 -3.1, Egleston Square -2.2 -4.6, Forest Hills -3.5 -6",
    "Charlestown Elevated @1901-1975: North Station Elevated .3 1.1, City Square .5 1.9, Thompson Square .1 2.4, Sullivan Square -.6 3.2",
    "Atlantic Avenue Elevated @1901-1938: North Station Elevated .3 1.1, Battery Street 1.1 1.3, State Street 1 .5, Rowes Wharf 1.1 .1, South Station Elevated .8 -.4, Beach Street .5 -.6, Dover Street .1 -1.1",
    "Causeway Street Elevated @1912-2004: North Station Elevated .3 1.1, Science Park -.2 1.3, Lechmere -.8 1.6",
  ],
  berlin: [
    "steel",
    "Stadtbahn @1882/brick: Schlesischer Bahnhof |1950| Ostbahnhof 1.5 -1.3, Jannowitzbrücke .3 -.8, Alexanderplatz Station -.1 0, Börse |1951| Marx-Engels-Platz |1992| Hackescher Markt -.75 .1, Friedrichstrasse -1.75 -.2, Lehrter Stadtbahnhof |2006| Hauptbahnhof -3 .4, Bellevue -4.5 -.2, Zoologischer Garten -5.5 -1.6, Savignyplatz -6.4 -1.8, Charlottenburg -7.4 -1.9",
    "Hochbahn @1902: Warschauer Brücke 2.4 -1.9, Schlesisches Tor 1.9 -2.3, Görlitzer Bahnhof 1 -2.5, Kottbusser Tor .3 -2.5, Prinzenstrasse -.5 -2.6, Hallesches Tor -1.5 -2.7, Möckernbrücke -2 -2.55, Gleisdreieck -2.6 -2.45, Bülowstrasse -3.5 -2.6, Nollendorfplatz -4 -2.5",
    "Schönhauser Allee Hochbahn @1913: (Senefelderplatz) -.05 1.3, Danziger Strasse |1950| Dimitroffstrasse |1991| Eberswalder Strasse -.05 2.2, Nordring |1936| Schönhauser Allee .1 3.1, Vinetastrasse +1930 0 4.2",
  ],
  paris: [
    "steel",
    "Métro Line 2 @1903: (Anvers) -.6 2.9, Barbès-Rochechouart -.2 3, La Chapelle .6 3.1, Aubervilliers |1946| Stalingrad 1 3.05, Rue d’Allemagne |1914| Jaurès 1.35 2.8, (Colonel Fabien) 1.35 2.4",
    "Métro Line 6 @1906: (Trocadéro) -4.7 .8, Passy -4.85 .1, Grenelle |1949| Bir-Hakeim -4.6 -.3, Dupleix -4.3 -.7, La Motte-Picquet -3.9 -.9, Cambronne -3.6 -1, Sèvres-Lecourbe -3.1 -1.2",
    "Métro Line 6 east @1909: (Place d’Italie) .25 -2.8, Nationale .8 -2.6, Quai de la Gare 1.5 -2.2, (Bercy) 2 -1.8",
  ],
  london: [
    "brick",
    "London and Greenwich Railway @1836: London Bridge Station 2.9 -.35, Spa Road 4 -1.2, Deptford 7 -3.2",
    "Charing Cross Railway @1864: Charing Cross Station .3 0, Waterloo Junction |1977| Waterloo East 1.35 -.45, (Blackfriars Road) 1.8 -.35, London Bridge Station 2.9 -.35",
    "London and Blackwall Railway @1841-1966: Fenchurch Street Station 3.4 .3, Shadwell 5 .35, Stepney |1923| Stepney East 6.1 .5, Poplar 7.6 .2",
    "Docklands Light Railway @1987: Tower Gateway 3.8 .2, Shadwell 5 .35, Limehouse 6.1 .5, Canary Wharf 7.6 -.3",
  ],
  vienna: [
    "brick",
    "Gürtel line of the Stadtbahn @1898: Meidling Hauptstrasse -3.3 -2.7, Gumpendorfer Strasse -2.6 -1.9, Westbahnhof Station -2.7 -1.2, Burggasse -2.6 -.6, Josefstädter Strasse -2.6 .2, Alser Strasse -2.4 .8, Währinger Strasse -1.9 1.6, Nussdorfer Strasse -1.6 2.4, Heiligenstadt -.8 3.8",
  ],
  prague: [
    "brick",
    "Negrelli Viaduct @1850: Masaryk Viaduct Halt .9 .15, Karlín Viaduct 1.5 .5, (Štvanice Island) 1.4 1, Holešovice-Bubny 1.2 1.6",
  ],
  dublin: ["steel", "Loop Line @1891: Amiens Street .7 .8, Tara Street .5 .25, Westland Row .7 -.2"],
  manchester: [
    "brick",
    "Manchester South Junction Railway @1849: London Road 1.1 -.25, Oxford Road .1 -.6, Knott Mill -.8 -.5, Cornbrook -1.9 -.9",
  ],
  tokyo: [
    "brick",
    "Yamanote Line @1910: Shimbashi Station -1.4 -2, Yurakucho -1 -.9, Tokyo Station Viaduct -.6 -.3, (Gofukubashi) -.6 .1",
    "Yamanote Line north @1925: (Gofukubashi) -.6 .1, Kanda Station -.4 .9, Akihabara Station -.1 1.6, Okachimachi 0 2.4, Ueno Station Viaduct .3 3.1",
    "Sobu Line @1932/concrete: Ryogoku Station 1.8 1.4, Asakusabashi 1 1.5, Akihabara Station -.1 1.6, Ochanomizu Station -.9 1.7",
    "Tokyo Monorail @1964/concrete: Hamamatsucho -1.6 -2.8, (Shibaura) -1.6 -4, Tennozu Isle -2 -6",
  ],
  osaka: [
    "concrete",
    "Osaka Loop Line @1961: Osaka Station Viaduct -.4 3.2, Fukushima Station -1.3 2.6, Nishikujo -3 1.2, Bentencho -3.4 -.5, Taisho Station -1.9 -1, Shin-Imamiya .3 -2.8, Tennoji Station 1.3 -3, Tsuruhashi Station 2.6 -1, Morinomiya 2.9 .7, Kyobashi Station 2.9 2.4, Temma Station 1 2.9, Osaka Station Viaduct -.4 3.2",
  ],
  shanghai: [
    "concrete",
    "Metro Line 3 @2000: Shanghai South -4 -8.5, Hongqiao Road -5 -3.6, Zhongshan Park -5 -.9, Caoyang Road -5 1, Zhongtan Road -2.8 2.9, Shanghai Railway Station -1.6 2.2, Baoxing Road .4 3.1, Hongkou Stadium .7 4.4, Jiangwan 1 7",
  ],
  seoul: [
    "concrete",
    "Subway Line 2 @1980: (Sangwangsimni) 4.5 -.8, Hanyang University 5.9 -1.7, Ttukseom 6.2 -2.8, Seongsu 7 -3, Konkuk University 8.1 -3.4, Gangbyeon 10.3 -4",
  ],
};

const read = new Map<string, Array<WorldCityRail & { stops: ReadStop[] }>>();

function readStop(stop: string): ReadStop {
  const [, called, x, y] = /^(.+) (-?[\d.]+) (-?[\d.]+)$/u.exec(stop)!;
  if (called!.startsWith("(")) return { name: "", x: Number(x), y: Number(y), was: [] };
  const [, words, from, to] = /^(.+?)(?: \+(\d{4})(?:-(\d{4}))?)?$/u.exec(called!)!;
  const names = words!.split(/ \|(\d{4})\| /u);
  const was: ReadStop["was"] = [];
  for (let i = 0; i + 2 < names.length; i += 2) was.push({ name: names[i]!, until: Number(names[i + 1]) });
  return {
    name: names[names.length - 1]!,
    x: Number(x),
    y: Number(y),
    was,
    ...(from ? { from: Number(from) } : {}),
    ...(to ? { to: Number(to) } : {}),
  };
}

/** A line's stops as they stood that year: by the names they had, and the stations not yet open (or shut) passed by. */
function stopsIn(stops: ReadStop[], year: number): WorldCityRailStop[] {
  const open = (stop: ReadStop) => (stop.from ?? 0) <= year && (stop.to === undefined || stop.to > year);
  let first = 0;
  let last = stops.length - 1;
  while (first < last && stops[first]!.name && !open(stops[first]!)) first++;
  while (last > first && stops[last]!.name && !open(stops[last]!)) last--;
  return stops.slice(first, last + 1).map((stop) => ({
    name: !stop.name || !open(stop) ? "" : (stop.was.find((each) => year < each.until)?.name ?? stop.name),
    x: stop.x,
    y: stop.y,
  }));
}

/** The elevated lines of a listed city (its name as real-city-plans.ts has it), those running in the year when one is
 *  given. */
export function worldCityRails(city: string, year?: number): WorldCityRail[] {
  const row = Object.hasOwn(RAILS, city) ? RAILS[city] : undefined;
  if (!row) return [];
  if (!read.has(city)) {
    const [kind, ...lines] = row;
    read.set(
      city,
      lines.map((line) => {
        const [, name, from, to, own, stops] = /^(.+?) @(\d+)(?:-(\d+))?(?:\/(\w+))?: (.+)$/u.exec(line)!;
        return {
          name: name!,
          kind: (own as WorldCityRailKind | undefined) ?? kind,
          from: Number(from),
          ...(to ? { to: Number(to) } : {}),
          stops: stops!.split(", ").map(readStop),
        };
      }),
    );
  }
  const all = read.get(city)!;
  const plain = ({ stops, ...line }: WorldCityRail & { stops: ReadStop[] }, at?: number): WorldCityRail => ({
    ...line,
    stops: at === undefined ? stops.map(({ name, x, y }) => ({ name, x, y })) : stopsIn(stops, at),
  });
  return year === undefined
    ? all.map((line) => plain(line))
    : all.filter((line) => line.from <= year && (line.to ?? year) >= year).map((line) => plain(line, year));
}
