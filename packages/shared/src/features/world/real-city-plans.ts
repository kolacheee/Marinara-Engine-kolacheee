// ──────────────────────────────────────────────
// Where the parts of real cities are (fork): the water beside each city and which side of it the middle stands on, its
// best-known quarters and landmarks by their distance from the middle, in kilometers east and north. The streets are
// still drawn by the town generator; it lays a real city out with its shore, river, quarters and landmarks on the sides
// they are really on (the owner on a 1998 Chicago, 2026-12-26: "Was the 1998 Chicago map relatively realistic btw?").
// ──────────────────────────────────────────────
import { worldEarthFold } from "./real-cities.js";
import { worldCityRails, type WorldCityRail } from "./real-city-rails.js";

/** A compass side, as the plan has it: S is the near edge of the 3D town. */
export type WorldCitySide = "N" | "E" | "S" | "W";
export type WorldCityMarkKind = "church" | "castle" | "hall" | "place";
export interface WorldCitySpot {
  name: string;
  /** Kilometers east and north of the middle. */
  x: number;
  y: number;
}
export interface WorldCityQuarter extends WorldCitySpot {
  /** Over the river from the middle. */
  over?: true;
  /** On the sea shore, with the sea on its far side from the middle: Santa Monica, Venice. */
  shore?: true;
}
export interface WorldCityMark extends WorldCitySpot {
  /** Seen from a quarter of the city, standing well away from it (planFrom). */
  far?: true;
  kind: WorldCityMarkKind;
  /** The years it stood, where a game of the last century and a half could fall outside them. */
  from?: number;
  to?: number;
}
export interface WorldCityPlan {
  /** What it stands on: a sea or lake shore, a river, or neither. */
  site: "coast" | "lake" | "river" | "plain";
  /** The side of the middle the shore (or the river, in a river city) is on. */
  side: WorldCitySide;
  /** A shore city's river: the side of it the middle stands on; none has no river to speak of. */
  bank?: WorldCitySide;
  /** The square in its middle. */
  square: string;
  /** Water on the shore city's west side too: Manhattan between its rivers. */
  isle?: true;
  quarters: WorldCityQuarter[];
  marks: WorldCityMark[];
  /** Its elevated railways, where it had any. */
  rails: WorldCityRail[];
}

type Row = [
  site: WorldCityPlan["site"],
  side: WorldCitySide,
  bank: WorldCitySide | "",
  square: string,
  /** `~` before a name: over the river from the middle; `^`: on the sea shore, the sea beyond it. */
  quarters: string,
  /** `+` before a name: a church, `#`: a castle or fort, `=`: a civic hall; `@1973-2001` after it: the years it stood. */
  marks: string,
];

const PLANS: Record<string, Row> = {
  london: [
    "river",
    "S",
    "",
    "Trafalgar Square",
    "Westminster -.2 -1, Soho -.4 .6, Covent Garden .3 .5, Holborn .9 1.1, Bloomsbury .1 1.5, Clerkenwell 1.5 1.8, Whitechapel 4.2 1, Spitalfields 3.7 1.4, ~Southwark 2.3 -.5, ~Lambeth .9 -1.5, Mayfair -1.5 .3, Marylebone -1.9 1.3, Shoreditch 3.4 2.1, Bethnal Green 5 2.3, Limehouse 6.7 .5, Wapping 4.6 0, Poplar 7.7 .4, ~Bermondsey 4.1 -1.2, Chelsea -3 -1.8, Kensington -4.6 -.7, Islington 1.5 3.3, Camden Town -1 3.6, Paddington -3.5 1.1, ~Battersea -2.6 -3.6, Hackney 5 4.2, ~Greenwich 8.8 -2.9, Hampstead -3.5 5.5, Pimlico -.9 -1.9, Stepney 5.5 1.2, ~Deptford 6.9 -3",
    "+St Paul’s Cathedral 2 .7, +Westminster Abbey 0 -1, #Tower of London 3.6 .1, =Houses of Parliament .2 -1, =Guildhall 2.4 1, Big Ben .2 -.9, King’s Cross Station .3 2.6, Paddington Station -3.3 1, Victoria Station -1.1 -1.4, Waterloo Station 1 -.6, Liverpool Street Station 3.2 1.2, Euston Station -.4 2.3, British Museum .1 1.2, Buckingham Palace -1 -.8, Piccadilly Circus -.5 .3, Scotland Yard .2 -.3, Hyde Park -2.6 0, Tower Bridge 3.7 0, Bank of England 2.7 .7, London Bridge 2.8 0",
  ],
  paris: [
    "river",
    "S",
    "",
    "Place de l’Hôtel de Ville",
    "Le Marais .7 .3, Montmartre -.8 3.3, ~Saint-Germain-des-Prés -1.4 -.3, ~Quartier Latin -.4 -.9, Belleville 2.6 1.8, Les Halles -.5 .6, Bastille 1.3 -.4, ~Montparnasse -2 -1.6, Pigalle -1.1 2.9, Ménilmontant 2.7 1.2, Batignolles -2.5 3.2, Passy -5.3 .2, Auteuil -6.6 -.9, Bercy 2.3 -1.9, ~Grenelle -4.4 -.8, La Villette 2.3 3.6, Opéra -1.5 1.7, Champs-Élysées -3.3 1.5, ~Invalides -2.9 0, ~Gobelins .1 -2.3, Clignancourt -.5 4.3, Charonne 2.8 -.1, ~Vaugirard -3.7 -1.7, Ternes -4 2.5, République .8 1.3, ~Odéon -1 -.6, Madeleine -2 1.5, Monceau -3.1 2.5, Picpus 3.4 -1.4, ~Butte-aux-Cailles .2 -3.1",
    "+Notre-Dame -.1 -.4, +Sacré-Cœur -.6 3.4, #Conciergerie -.5 0, =Hôtel de Ville 0 0, Louvre -1.2 .5, Eiffel Tower -4.2 .2, Arc de Triomphe -4.2 1.9, Gare du Nord .3 2.7, Gare de Lyon 1.7 -1.2, Gare Montparnasse -2.4 -1.7, Gare de l’Est .5 2.2, Gare Saint-Lazare -1.9 2.2, Moulin Rouge -1.4 3.1, Panthéon -.4 -1.1, Père Lachaise 3 .6, Luxembourg Gardens -1.1 -1, Tuileries -1.8 .8, Catacombs -1.4 -2.5",
  ],
  berlin: [
    "river",
    "S",
    "",
    "Alexanderplatz",
    "Mitte -.8 0, Kreuzberg -.6 -2.8, Prenzlauer Berg .7 2.1, Wedding -3.5 3, Moabit -5 .7, Charlottenburg -7.5 -.6, Schöneberg -4 -4, Neukölln 1.6 -4.6, Friedrichshain 2.8 -.4, Tiergarten -4.2 -.8, Wilmersdorf -6.6 -3.6, Scheunenviertel -.3 .7, Gesundbrunnen -1.7 3.1, Alexanderplatz 0 0, Nikolaiviertel -.4 -.6, Friedrichstadt -1.7 -1.3, Tempelhof -1.8 -5.9, Treptow 3.8 -3, Pankow -.5 5.3, Weißensee 3.6 3.7, Lichtenberg 6 -.7, Spandau -14 1.4, Steglitz -6 -7, Grunewald -10 -3.5, Köpenick 11 -8, Dahlem -9 -7, Reinickendorf -5 6, Friedenau -5.5 -5.6, Westend -9.5 -.3, Rummelsburg 4.8 -2",
    "+Berlin Cathedral -.9 -.3, =Red Town Hall -.3 -.3, Brandenburg Gate -2.5 -.6, Reichstag -2.6 -.4, Friedrichstrasse Station -1.7 0, Anhalter Bahnhof @1841-1952 -2.2 -2, Zoo Station -5.6 -1.7, Potsdamer Platz -2.5 -1.4, Museum Island -1 0, Unter den Linden -1.7 -.5, Lehrter Bahnhof @1871-1951 -3 .3, Kurfürstendamm -5.8 -2, Television Tower @1969 -.2 -.1",
  ],
  "new york": [
    "coast",
    "S",
    "W",
    "City Hall Park",
    "Financial District -.3 -.8, Chinatown .7 .3, Little Italy .8 .8, Bowery 1 1, Lower East Side 1.7 .4, Greenwich Village .3 2.2, Gramercy 1.6 2.8, Chelsea .4 3.8, Murray Hill 2.4 3.9, Midtown 1.9 4.8, Times Square 1.6 5, Hell’s Kitchen .9 5.6, Upper East Side 4 6.8, Upper West Side 2.5 8.1, Yorkville 4.8 7.2, Harlem 5 11, Morningside Heights 3.6 10.7, Washington Heights 5.6 14.5, Inwood 7 17, ~Mott Haven 7 10.6, ~Brooklyn Heights 1.2 -1.8, ~Red Hook -.2 -4.2, ~Williamsburg 4 0, ~Greenpoint 4.6 1.9, ~Long Island City 5.2 3.5, ~Astoria 7.2 6.4, ~Bushwick 7 -2, ~Park Slope 2.3 -4.6, ~Flatbush 4 -7, ~Coney Island 2.4 -15",
    "+Trinity Church -.4 -.6, +St Patrick’s Cathedral 2.6 5.2, =City Hall 0 .1, #Castle Clinton -.8 -1.2, Wall Street -.3 -.8, World Trade Center @1973-2001 -.6 -.1, Brooklyn Bridge .9 -.8, Grand Central Station @1913 2.4 4.4, Penn Station @1910 1.1 4.2, Empire State Building @1931 1.7 4, Chrysler Building @1930 2.6 4.3, Central Park 3.2 7.5, Rockefeller Center @1933 2.3 5.1, Washington Square .7 2, Union Square 1.4 2.5, Battery Park -.8 -1.2, Broadway .3 1, Statue of Liberty -3.3 -2.6, Yankee Stadium @1923 6.8 12.8, Madison Square Garden 1.1 4.2",
  ],
  chicago: [
    "lake",
    "E",
    "S",
    "Daley Plaza",
    "The Loop .1 -.3, ~Streeterville .8 1.1, ~Near North Side .2 1.4, ~Gold Coast .3 2.4, ~Old Town -.3 3, Greektown -1.4 -.7, Little Italy -2.6 -1.4, Chinatown -.2 -3.3, Pilsen -2.4 -2.8, ~Lincoln Park -.9 4.4, ~Wicker Park -3.8 2.8, Bronzeville .8 -7.2, Bridgeport -1.6 -5.2, ~Humboldt Park -6.2 2.2, Garfield Park -7 -.3, ~Lakeview -1.5 6.4, ~Logan Square -6 4.9, Canaryville -1.2 -6.8, Back of the Yards -2.6 -8, Hyde Park 3 -9.7, ~Uptown -1.7 9.2, ~Ravenswood -3.7 8.8, Woodlawn 2.6 -11.3, ~Edgewater -2.4 11.3, Englewood -1 -11.6, ~Austin -11 .8, Cicero -10.5 -4, ~Rogers Park -3 14, South Shore 5 -13.5, Pullman 1.7 -21",
    "+Holy Name Cathedral .2 1.4, =City Hall -.1 0, Union Station -.9 -.6, Sears Tower @1973 -.5 -.5, Wrigley Building @1924 .5 .7, Tribune Tower @1925 .5 .8, John Hancock Center @1969 .5 1.7, Water Tower .4 1.6, Navy Pier @1916 1.8 .9, Grant Park .8 -1.2, Art Institute .5 -.5, Field Museum @1921 .9 -2, Soldier Field @1924 .9 -2.5, Wrigley Field @1914 -2.2 7.2, Comiskey Park @1910 -.3 -6, Union Stock Yards @1865-1971 -2.2 -7, Lincoln Park Zoo -.3 4.3, Merchandise Mart @1930 -.5 .5, Board of Trade -.1 -.7, LaSalle Street Station -.2 -.9, Dearborn Station @1885-1971 0 -1.3, Maxwell Street -1.6 -2.1, Michigan Avenue .5 .2, Rush Street .3 1.7, Taylor Street -2.4 -1.5, 47th Street .7 -8.1, Goose Island -1.9 2.5, 63rd Street .9 -11.4, Lake Shore Drive 1.2 .4, O’Hare Airport @1955 -20 11, Midway Airport @1927 -10 -11, University of Chicago 2.4 -10.5",
  ],
  "los angeles": [
    "river",
    "E",
    "",
    "Pershing Square",
    "Bunker Hill -.2 .5, Little Tokyo 1 .2, Chinatown 1.1 1.6, Westlake -2.4 .9, Angelino Heights -.2 2, Echo Park -.9 3.2, Silver Lake -2.6 4.5, ~Boyle Heights 3.6 -.9, ~Lincoln Heights 3.3 2.8, ~Highland Park 5.8 7, West Adams -6 -2, Mid-Wilshire -8 1.5, Los Feliz -4 6.6, Hollywood -7 5.5, ~Eagle Rock 4.2 10.5, Watts 1 -12, ^Santa Monica -22 -3, ^Venice -20 -6, ^San Pedro -4 -35",
    "+Cathedral of Saint Vibiana .8 0, =City Hall .9 .5, Union Station 1.6 .7, Olvera Street 1.4 .9, Grauman’s Chinese Theatre @1927 -8.3 5.9, Hollywood Sign @1923 -6.5 9.5, Griffith Observatory @1935 -4.5 8, Angels Flight .1 .3, Coliseum @1923 -3 -4.2, Venice Beach -20.5 -6.5, Santa Monica Pier @1909 -23 -4",
  ],
  "san francisco": [
    "coast",
    "E",
    "",
    "Union Square",
    "Chinatown .2 .8, Nob Hill -.6 .6, Tenderloin -.7 -.3, South of Market .5 -1.1, North Beach -.1 1.6, Russian Hill -.9 1.6, Telegraph Hill .2 1.8, Embarcadero 1.1 1, Fillmore -2.2 -.4, Pacific Heights -2.3 .6, Marina -2.6 1.8, Mission District -.9 -3, Castro -2.4 -2.9, Haight-Ashbury -3.4 -1.9, Potrero Hill .6 -3.1, Dogpatch 1.6 -3, Noe Valley -2.2 -4.1, Bernal Heights -.6 -5.2, Richmond -6 -.8, Sunset -7 -3.6",
    "+Grace Cathedral -.5 .4, +Mission Dolores -1.6 -2.6, =City Hall -1 -.9, Ferry Building 1.2 .8, Coit Tower @1933 .2 1.6, Fisherman’s Wharf -.6 2.4, Golden Gate Bridge @1937 -6 3.8, Alcatraz -1.3 4.4, Golden Gate Park -6 -2.2, Transamerica Pyramid @1972 .5 .8, Palace of Fine Arts @1915 -3.6 1.7, Lombard Street -1 1.6, Market Street .2 -.4",
  ],
  "new orleans": [
    "river",
    "S",
    "",
    "Jackson Square",
    "French Quarter -.2 .2, Faubourg Marigny .8 .7, Tremé -.6 1, Bywater 2 .6, Storyville -1 .7, Warehouse District -1.1 -1.2, Central City -2.6 -1.4, Lower Garden District -1.9 -2.2, Irish Channel -2.6 -3.3, Garden District -2.9 -2.6, ~Algiers .8 -1.2, Mid-City -3.4 2, Uptown -4.8 -3.2, Holy Cross 4.2 .1, Bayou St. John -2 2.6, Gentilly .4 5, Carrollton -6.4 .2, Lakeview -4 5.5",
    "+St. Louis Cathedral 0 .1, =Cabildo 0 .1, French Market .3 .1, Bourbon Street -.4 .3, Canal Street -.8 -.2, Congo Square -.6 .7, Superdome @1975 -1.8 -.3, Union Passenger Terminal @1954 -1.8 -.9, St. Louis Cemetery No. 1 -.8 .6, Lafayette Cemetery -2.9 -2.7, Preservation Hall @1961 -.1 .2, Café du Monde .1 0",
  ],
  boston: [
    "coast",
    "E",
    "S",
    "Boston Common",
    "Beacon Hill -.2 .4, West End -.1 1, North End .9 1, Chinatown .3 -.4, Back Bay -1 -.5, South End -.6 -1.4, ~Charlestown .3 2.6, ~East Boston 2.6 2, South Boston 2 -2, Fenway -2.4 -1.1, Roxbury -1.7 -3.4, Allston -5 -.2, Brighton -7 -.7, Jamaica Plain -3.8 -5, Dorchester .4 -6, Roslindale -4.5 -7.8, Mattapan -2 -9.5, Hyde Park -4.6 -11",
    "+Old North Church .8 1.2, +Trinity Church -.9 -.6, =State House .1 .3, =Faneuil Hall .7 .5, Fenway Park @1912 -2.4 -.9, South Station .7 -.4, North Station @1928 .3 1.1, Bunker Hill Monument .3 2.4, Boston Public Library -1 -.6, Harvard Square -4.5 2, Logan Airport @1923 4 1.2, Custom House Tower @1915 .9 .4, Boston Harbor 1.8 .3",
  ],
  tokyo: [
    "coast",
    "S",
    "W",
    "Nihonbashi Crossing",
    "Nihonbashi 0 .1, Ginza -.7 -1.6, Marunouchi -.8 -.4, Tsukiji -.2 -2.1, Kanda -.7 1.1, Akihabara -.2 1.6, Shimbashi -1.5 -2.1, Ochanomizu -1 1.8, Hongo -1 2.6, Ueno .1 3.2, Asakusa 2 3.1, ~Honjo 2.5 1.8, ~Ryogoku 1.8 1.4, ~Fukagawa 2.2 -.8, Kagurazaka -3 1.9, Ichigaya -3.6 1, Yotsuya -4.2 .3, Akasaka -3.4 -1.2, Roppongi -3.9 -2.4, Azabu -3.7 -3.1, Yanaka -.5 4.5, Komagome -2.5 5.8, Sugamo -3.6 5.5, Shinjuku -6.6 .7, Shibuya -6.5 -2.8, Ebisu -6 -4, Ikebukuro -5.7 5.2, Meguro -6 -5.5, Shinagawa -3.2 -6.2, Nakano -9.8 2.4",
    "+Senso-ji 2 3.4, +Meiji Shrine @1920 -6.7 -.8, #Imperial Palace -2 .1, =Metropolitan Government Building @1991 -7.4 .6, Tokyo Station @1914 -.6 -.3, Ueno Station .3 3.1, Shinjuku Station -6.7 .7, Tokyo Tower @1958 -2.6 -2.8, Kabukicho @1948 -6.2 1.2, Yasukuni Shrine -2.8 1.1, Ryogoku Kokugikan @1909 1.8 1.5, Shibuya Crossing @1973 -6.6 -2.7, Tsukiji Market @1935-2018 -.3 -2.3, National Diet @1936 -2.7 -.8, Ueno Park -.1 3.5",
  ],
  kyoto: [
    "river",
    "E",
    "",
    "Shijo Crossing",
    "Nakagyo -.4 .7, Kawaramachi .6 0, Karasuma 0 .2, Shimogyo -.3 -.9, Pontocho .9 .2, ~Gion 1.5 0, ~Higashiyama 1.8 -.7, ~Kiyomizu 2.1 -1, Kamigyo -.8 2.6, ~Demachi 1.1 2.8, ~Okazaki 2.2 1.2, Nishijin -1.4 3, Kitano -2.2 2.8, Uzumasa -4.7 1.2, Fushimi .8 -7, ~Yamashina 5.6 -1.4, Sagano -7.4 1.8, Arashiyama -7.8 .8",
    "+Kiyomizu-dera 2.4 -.9, +Yasaka Shrine 1.8 0, +Kinkaku-ji -2.8 4, +Ginkaku-ji 3.7 2.6, +Fushimi Inari 1.3 -4, #Nijo Castle -1.2 1.2, =City Hall .7 .9, Kyoto Station 0 -2, Imperial Palace .1 2.4, Nishiki Market .3 .2, Toji -1 -2.6, Philosopher’s Path 3.4 2, Minami-za 1.2 0",
  ],
  osaka: [
    "coast",
    "W",
    "S",
    "Shinsaibashi",
    "Shinsaibashi 0 .1, Dotonbori .1 -.6, Senba .3 .9, Horie -.7 0, Namba 0 -1, Nipponbashi .5 -1.1, Kitahama .5 1.9, Nakanoshima .1 2.2, Temma 1.1 2.7, Umeda -.2 3.2, Shinsekai .5 -2.6, Tennoji 1.3 -3, Tsuruhashi 2.7 -1, Kyobashi 3 2.5, Fukushima -1.4 2.8, Taisho -2 -1, Juso -1.6 5.4, Sumiyoshi -.6 -6.5",
    "+Shitennoji 1.4 -2.2, +Sumiyoshi Shrine -.7 -6.7, #Osaka Castle 2.4 1.6, =City Hall .1 2.2, Osaka Station -.4 3.2, Tsutenkaku @1912 .5 -2.4, Kuromon Market .5 -.8, Midosuji 0 .5, Namba Station 0 -1.1, Kabukiza .1 -.7",
  ],
  shanghai: [
    "river",
    "E",
    "",
    "People’s Square",
    "Nanjing Road .5 .3, The Bund 1.6 .4, Old City 1.3 -1.3, Laoximen .5 -1.6, Nanshi 1.4 -2.4, French Concession -1.8 -1.5, Luwan -.4 -2.2, Suzhou Creek .7 1.5, Zhabei -.8 2.8, Hongkou 1.6 2.8, Jing’an -2.4 -.1, ~Pudong 3 .4, Putuo -5.4 2.4, Xujiahui -3.8 -4, Changning -5.6 -1, Yangpu 5 4, Longhua -2.4 -7, Wusong 1.6 17",
    "+Jade Buddha Temple -2.8 1.6, +Longhua Temple -2.4 -7.1, +City God Temple 1.8 -.9, +Jing’an Temple -2.6 -.3, =Customs House @1927 1.6 .3, Yu Garden 1.8 -.8, Peace Hotel @1929 1.6 .6, Shanghai North Station .4 2.8, Great World @1917 .4 -.4, Oriental Pearl Tower @1994 2.4 .7, Waibaidu Bridge @1907 1.6 1.2, Racecourse @1862-1951 -.2 .1",
  ],
  seoul: [
    "river",
    "S",
    "",
    "Gwanghwamun Square",
    "Jongno .8 -.1, Insadong .8 .3, Bukchon .8 1.2, Seochon -.5 .8, Euljiro 1 -.7, Myeongdong .7 -1, Namdaemun 0 -1.4, Dongdaemun 2.9 -.2, Sinchon -3.6 -1.8, Hongdae -4.7 -2.2, Mapo -2.7 -3, Yongsan -.7 -4.4, Itaewon 1.5 -4, Seongbuk 2 3, Wangsimni 5.2 -1.2, Cheongnyangni 6.2 .7, ~Yeouido -4.6 -5.6, ~Noryangjin -3 -6.8, ~Yeongdeungpo -6 -6.2, ~Gangnam 4.6 -8.6",
    "+Jogyesa .5 .2, +Myeongdong Cathedral .9 -1, #Gyeongbokgung 0 .8, =City Hall .1 -.8, Seoul Station -.5 -2, Namdaemun Gate 0 -1.3, Dongdaemun Gate 3 -.1, N Seoul Tower @1971 1 -2.6, Changdeokgung 1.3 .7, Gwangjang Market 2 -.2, Blue House @1948 -.1 1.6, Tapgol Park .9 -.2",
  ],
  rome: [
    "river",
    "W",
    "",
    "Piazza Venezia",
    "Pigna -.2 .2, Campitelli 0 -.4, Trevi .1 .7, Monti .8 0, Parione -.8 .3, Regola -.9 -.1, Campo Marzio -.4 1, Ripa -.2 -1.1, Celio .9 -1, ~Trastevere -1.1 -.8, ~Borgo -1.6 .8, Esquilino 1.8 -.1, Aventino 0 -1.6, ~Prati -1.7 1.4, Testaccio -.4 -2.2, San Lorenzo 2.7 .2, Salario 1.6 2, Flaminio -.6 2.8, Ostiense -.1 -3.4, Nomentano 2.5 2.2, Garbatella .4 -4, Pigneto 3.7 -.8",
    "+St. Peter’s Basilica -2.2 .7, +Pantheon -.4 .3, +Santa Maria Maggiore 1.3 .2, +San Giovanni in Laterano 1.9 -1, #Castel Sant’Angelo -1.3 .7, =Capitoline Hill 0 -.2, Colosseum .8 -.6, Roman Forum .3 -.4, Termini Station 1.6 .5, Trevi Fountain .1 .6, Spanish Steps 0 1.1, Piazza Navona -.7 .3, Circus Maximus .3 -1, Villa Borghese .5 1.9, Vatican -2.2 .7, Baths of Caracalla .8 -1.8",
  ],
  vienna: [
    "river",
    "E",
    "",
    "Stephansplatz",
    "Innere Stadt 0 .1, ~Leopoldstadt 1 1, Landstraße 1.6 -.8, Wieden -.2 -1.6, Mariahilf -1.5 -1.3, Neubau -1.8 -.6, Josefstadt -1.9 .2, Alsergrund -1 1.6, Margareten -1.1 -2.2, ~Prater 2.8 .8, ~Brigittenau .4 3, Favoriten .2 -4, Währing -2.8 1.8, Hernals -3.3 1.1, Ottakring -4.4 .4, Döbling -2 3.8, Meidling -3.4 -3.2, Simmering 4.2 -3.5, Hietzing -5.8 -2.6, ~Floridsdorf 2.2 5.4",
    "+St. Stephen’s Cathedral 0 0, +Karlskirche 0 -1.1, #Hofburg -.6 -.1, =Rathaus -1.2 .2, State Opera -.3 -.6, Belvedere .6 -1.8, Schönbrunn Palace -4.6 -2.6, Westbahnhof -2.7 -1.3, Südbahnhof @1873-2010 .6 -2.6, Giant Ferris Wheel 1.8 1, Naschmarkt -.7 -1.2, Parliament -1.2 0, Central Cemetery 5 -5.4, Danube Canal .5 .5",
  ],
  moscow: [
    "river",
    "S",
    "",
    "Red Square",
    "Kitay-gorod .5 .1, Tverskaya -1 1.3, ~Zamoskvorechye .4 -1.6, Khitrovka 1.6 0, Ostozhenka -1.4 -1.3, Arbat -1.8 0, Meshchansky .6 1.8, ~Yakimanka -.6 -2.2, Sretenka .8 1.6, Basmanny 2.8 1, Taganka 2.4 -1.3, Presnya -3.5 1, Khamovniki -3 -2.5, Marina Roshcha -.4 4.8, Lefortovo 5.2 1, Simonovo 2.4 -4.6, ~Dorogomilovo -5.2 -1, Sokolniki 4 4.2",
    "+St. Basil’s Cathedral .1 -.2, +Cathedral of Christ the Saviour @2000 -1.1 -1, #Kremlin -.2 -.2, =Duma -.4 .4, Bolshoi Theatre -.2 .7, GUM .1 .1, Lubyanka .4 .6, Kazan Station 2.4 2.2, Leningrad Station 2.4 2.4, Kiev Station @1918 -3.8 -1, Gorky Park @1928 -1.2 -2.8, Novodevichy Convent -4.2 -3.2, Moscow State University @1953 -6 -6, Tretyakov Gallery 0 -1.4, Pushkin Square -.9 1.3, Patriarch’s Ponds -1.7 1.2",
  ],
  istanbul: [
    "coast",
    "E",
    "S",
    "Sultanahmet Square",
    "Sultanahmet 0 .1, Eminönü -.6 1.3, Kumkapı -1.3 0, Aksaray -2.4 .6, Fatih -2.6 1.8, Samatya -4 -.6, ~Karaköy -.2 2, ~Galata -.3 2.4, ~Pera -.2 2.9, ~Beyoğlu 0 3.4, ~Cihangir .5 3, Fener -2.3 3, Balat -2.7 3.5, ~Eyüp -3.6 5, ~Beşiktaş 2.4 4.4, ~Şişli .8 6.2, ~Ortaköy 4.2 5.6, ~Bebek 5.5 8.2",
    "+Hagia Sophia .1 .3, +Blue Mosque 0 -.1, +Süleymaniye Mosque -1.2 1, +Fatih Mosque -2.4 1.6, #Topkapı Palace .5 .9, =Sublime Porte .1 .7, Grand Bazaar -.8 .5, Galata Tower -.3 2.2, Galata Bridge -.4 1.7, Sirkeci Station -.1 1, Spice Bazaar -.6 1.2, Basilica Cistern 0 .3, Taksim Square @1928 .7 3.6, Dolmabahçe Palace 1.8 3.8, Pera Palace Hotel -.3 2.9, Hippodrome -.1 -.1",
  ],
  dublin: [
    "coast",
    "E",
    "S",
    "College Green",
    "Temple Bar -.3 .1, The Liberties -1.5 -.4, ~Smithfield -1.2 .4, ~The Monto .6 .9, Merrion Square .8 -.5, Portobello -.4 -1.4, ~Stoneybatter -2 .9, Irishtown 2.4 -.6, Ringsend 2.1 -.3, ~Phibsborough -1 1.8, Kilmainham -3.2 -.4, ~Drumcondra .2 2.6, Ranelagh .3 -2.4, Ballsbridge 1.9 -1.6, ~Glasnevin -1 3.1, Rathmines -.5 -2.7, Inchicore -4 -.5, ~Clontarf 4.2 2",
    "+Christ Church Cathedral -.8 0, +St. Patrick’s Cathedral -.8 -.5, #Dublin Castle -.5 -.1, =City Hall -.5 0, Trinity College .2 0, General Post Office 0 .5, Four Courts -.9 .2, Kilmainham Gaol -3.4 -.3, Guinness Brewery -1.8 -.2, Connolly Station .7 .8, Heuston Station -2.2 .3, Abbey Theatre .2 .4, Custom House .4 .4, Ha’penny Bridge -.2 .2, St. Stephen’s Green .1 -.6, Phoenix Park -3.8 1.2",
  ],
  edinburgh: [
    "coast",
    "N",
    "",
    "Princes Street",
    "New Town -.3 .5, Old Town .3 -.4, Canongate .9 -.2, Grassmarket -.1 -.6, Haymarket -1.6 -.5, Dean Village -1.5 .3, Stockbridge -.9 1, Tollcross -.5 -1.3, Bruntsfield -.6 -2, Marchmont .4 -2, Dalry -1.9 -1, Gorgie -2.9 -1.5, Leith 1.9 2.6, Newhaven .2 3.2, Morningside -.9 -3, Duddingston 3.4 -1.4, Corstorphine -5.8 -.9, Portobello 5.4 .2",
    "+St Giles’ Cathedral .2 -.3, #Edinburgh Castle -.3 -.4, =City Chambers .3 -.3, Holyrood Palace 1.5 -.1, Waverley Station .3 -.1, Royal Mile .4 -.3, Arthur’s Seat 2 -.9, Greyfriars Kirkyard .2 -.6, Scott Monument .1 0, Calton Hill .8 .3, Haymarket Station -1.6 -.6, Leith Docks 1.8 3.1, Surgeons’ Hall .6 -.7",
  ],
  manchester: [
    "river",
    "W",
    "",
    "Albert Square",
    "Deansgate -.4 -.1, Piccadilly .7 .2, Castlefield -.8 -.5, Angel Meadow .5 1.1, Ancoats 1.3 .6, Hulme -.4 -1.6, Ardwick 1.6 -.8, Beswick 2.6 .3, Collyhurst 1.2 2.1, Cheetham Hill .4 3.2, Moss Side -.1 -2.7, Longsight 2.6 -2.4, Rusholme 1.3 -2.8, Gorton 4.4 -1.4, Harpurhey 1.8 3.6, Levenshulme 3.6 -4, Chorlton -2.4 -4.4, Didsbury .6 -7",
    "+Manchester Cathedral 0 .7, =Town Hall 0 0, Piccadilly Station 1.1 -.2, Victoria Station .2 .9, Central Station @1880-1969 -.1 -.3, Free Trade Hall @1856-1996 -.2 -.2, Royal Exchange 0 .4, John Rylands Library -.3 .1, Strangeways Prison 0 1.7, Old Trafford @1910 -3 -1.9, Shambles Square 0 .6, Salford Quays @1985 -3.2 -.9",
  ],
  amsterdam: [
    "coast",
    "N",
    "W",
    "Dam Square",
    "De Wallen .3 0, Nieuwmarkt .6 -.1, Grachtengordel -.6 -.4, Jordaan -1 .2, Rembrandtplein .3 -.8, Leidseplein -.8 -1.1, Plantage 1.4 -.7, De Pijp .1 -2.1, Vondelpark -1.6 -1.6, Oud-West -1.9 -.8, Kattenburg 1.9 0, Wittenburg 2.1 -.1, Westerpark -1.5 1.3, Oosterpark 1.9 -1.4, Rivierenbuurt .8 -3.3, Zeeburg 4 .1, Watergraafsmeer 3 -2.4, Noord .8 2.2",
    "+Oude Kerk .3 .1, +Westerkerk -.6 .1, +Nieuwe Kerk -.1 .1, #De Waag .5 0, =Royal Palace -.1 0, Centraal Station .4 .7, Rijksmuseum -.6 -1.4, Anne Frank House @1960 -.6 .2, Concertgebouw -.9 -1.8, Rembrandt House .6 -.3, Begijnhof -.2 -.4, Heineken Brewery -.1 -1.7, Flower Market 0 -.7",
  ],
  prague: [
    "river",
    "W",
    "",
    "Old Town Square",
    "Staré Město 0 -.1, Josefov -.1 .3, Nové Město .3 -1, ~Malá Strana -1.2 0, ~Hradčany -1.7 .3, ~Letná -.4 1.2, Karlín 1.9 .6, Vinohrady 1.6 -1.4, Žižkov 2.4 -.3, ~Holešovice 1 1.8, ~Smíchov -1.2 -1.9, Vyšehrad 0 -2.6, ~Bubeneč -1.4 2, Nusle 1 -3, Vršovice 2.4 -2.4, ~Dejvice -2.6 1.7, ~Břevnov -4 -.3, Libeň 3.7 2.2",
    "+Týn Church .1 0, +St. Vitus Cathedral -1.5 .3, +St. Nicholas Church -1.2 .1, #Prague Castle -1.5 .3, =Old Town Hall 0 0, Charles Bridge -.7 -.1, Astronomical Clock 0 0, Wenceslas Square .4 -.6, Main Railway Station 1 -.5, National Museum .7 -.9, National Theatre -.5 -.7, Old Jewish Cemetery -.3 .3, Powder Tower .5 0, Masaryk Station .8 .1, Olšany Cemetery 3 -.6",
  ],
};

const KINDS: Record<string, WorldCityMarkKind> = { "+": "church", "#": "castle", "=": "hall" };
const spots = (text: string): WorldCitySpot[] =>
  text.split(", ").map((each) => {
    const [, name, x, y] = /^(.+) (-?[\d.]+) (-?[\d.]+)$/u.exec(each)!;
    return { name: name!, x: Number(x), y: Number(y) };
  });

const read = new Map<string, WorldCityPlan>();

/** A real city's shore, river, quarters and landmarks (those standing in the year, when one is given), or undefined for
 *  one that is not listed. */
const OPPOSITE = { N: "S", S: "N", E: "W", W: "E" } as const;
/** The same city seen from one of its quarters, which becomes its middle: a game in Galata has the Golden Horn to its
 *  south, not to its north. */
function planFrom(plan: WorldCityPlan, quarter: string): WorldCityPlan | undefined {
  const at = plan.quarters.find((each) => worldEarthFold(each.name) === quarter);
  if (!at) return undefined;
  const moved = <T extends WorldCitySpot>(each: T): T => ({ ...each, x: each.x - at.x, y: each.y - at.y });
  // A quarter on the sea shore has the sea beyond it; one far from the middle has left the river behind (Hollywood
  // is no river town, 2027-01-01: every district of Los Angeles was drawn on the river).
  const away: WorldCitySide = Math.abs(at.x) >= Math.abs(at.y) ? (at.x < 0 ? "W" : "E") : at.y < 0 ? "S" : "N";
  const far = Math.hypot(at.x, at.y) > 4;
  const site: Partial<WorldCityPlan> = at.shore
    ? { site: "coast", side: away, bank: undefined }
    : far && plan.site === "river"
      ? { site: "plain" }
      : {};
  return {
    ...plan,
    ...(at.over && plan.site === "river" ? { side: OPPOSITE[plan.side] } : {}),
    ...site,
    ...(at.over && plan.bank ? { bank: OPPOSITE[plan.bank] } : {}),
    square: `${at.name} Square`,
    quarters: plan.quarters.map((each) => {
      const { over, ...spot } = moved(each);
      return !!over !== !!at.over ? { ...spot, over: true as const } : spot;
    }),
    // a landmark well away from the quarter is known by its way, but stands in another district
    marks: plan.marks.map((each) => { const at = moved(each); return Math.hypot(at.x, at.y) > 4 ? { ...at, far: true as const } : at; }),
    rails: plan.rails.map((line) => ({ ...line, stops: line.stops.map(moved) })),
  };
}

/** What people call a whole side of a city, and the quarter in the midst of it. */
const SIDES: Record<string, Record<string, string>> = {
  chicago: { "south side": "bronzeville", "west side": "garfield park", "north side": "lakeview" },
  london: { "east end": "whitechapel", "west end": "soho" },
};

/** The quarter of a listed city that words name first ("a room above a Galata coffeehouse"), folded; else the one round
 *  the landmark, street or station they name ("an office on 47th Street", Sonnet GURPS playtest, 2026-12-26: it stood in
 *  the Loop), else the one in the midst of the side of town they speak of; or undefined. */
export function worldCityQuarterIn(city: string, words: string): string | undefined {
  const plan = worldCityPlan(city);
  if (!plan) return undefined;
  const plain = (each: string) =>
    worldEarthFold(each)
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  const text = ` ${plain(words)} `;
  const first = <T extends { name: string }>(each: readonly T[], said: (name: string) => string = plain) =>
    each
      .map((one) => ({ one, at: one.name ? text.indexOf(` ${said(one.name)} `) : -1 }))
      .filter(({ at }) => at >= 0)
      .sort((a, b) => a.at - b.at)[0]?.one;
  const quarter = first(plan.quarters);
  if (quarter) return worldEarthFold(quarter.name);
  // A numbered street goes by its number alone ("47th and Prairie").
  const numbered = (name: string) => plain(name).replace(/^(\d+(?:st|nd|rd|th)) street$/u, "$1");
  const spot = first([...plan.marks, ...plan.rails.flatMap((line) => line.stops)], numbered);
  if (spot) {
    const far = (each: WorldCitySpot) => Math.hypot(each.x - spot.x, each.y - spot.y);
    const near = [...plan.quarters].sort((a, b) => far(a) - far(b))[0];
    return near && far(near) < 4 ? worldEarthFold(near.name) : undefined;
  }
  const sides = SIDES[worldEarthFold(city)] ?? {};
  return Object.keys(sides)
    .filter((side) => text.includes(` ${side} `))
    .map((side) => sides[side])[0];
}

/** A listed city's plan, by its name; "istanbul/galata" is the city from that quarter. */
export function worldCityPlan(asked: string, year?: number): WorldCityPlan | undefined {
  const [city = "", from] = asked.split("/");
  if (from !== undefined) {
    const plan = worldCityPlan(city, year);
    return plan && (planFrom(plan, worldEarthFold(from)) ?? plan);
  }
  const key = worldEarthFold(city);
  const row = Object.hasOwn(PLANS, key) ? PLANS[key] : undefined;
  if (!row) return undefined;
  if (!read.has(key)) {
    const [site, side, bank, square, quarters, marks] = row;
    read.set(key, {
      site,
      side,
      ...(bank ? { bank } : {}),
      square,
      rails: worldCityRails(key),
      ...(key === "new york" ? { isle: true as const } : {}),
      quarters: spots(quarters).map((each) =>
        each.name.startsWith("~")
          ? { ...each, name: each.name.slice(1), over: true as const }
          : each.name.startsWith("^")
            ? { ...each, name: each.name.slice(1), shore: true as const }
            : each,
      ),
      marks: spots(marks).map((each) => {
        const [, sign, name, from, to] = /^([+#=]?)(.+?)(?: @(\d+)(?:-(\d+))?)?$/u.exec(each.name)!;
        return {
          ...each,
          name: name!,
          kind: KINDS[sign!] ?? "place",
          ...(from ? { from: Number(from) } : {}),
          ...(to ? { to: Number(to) } : {}),
        };
      }),
    });
  }
  const plan = read.get(key)!;
  if (year === undefined) return plan;
  return {
    ...plan,
    marks: plan.marks.filter((each) => (each.from ?? year) <= year && (each.to ?? year) >= year),
    rails: worldCityRails(key, year),
  };
}

/** The countries whose modern cities were laid out on a street grid. */
const GRID_COUNTRIES = new Set([
  "United States of America",
  "Canada",
  "Australia",
  "New Zealand",
  "Argentina",
  "Chile",
  "Uruguay",
  "Mexico",
  "Cuba",
  "South Africa",
]);
/** Cities of those countries whose middle grew without one. */
const GROWN = new Set(["boston"]);
/** How a city of our own day (or later) was laid out: on a grid, or grown round an old middle. No country: an invented
 *  city, on a grid. */
export const worldCityLayout = (city: string, country?: string): "grid" | "grown" =>
  (!country || GRID_COUNTRIES.has(country)) && !GROWN.has(worldEarthFold(city)) ? "grid" : "grown";
