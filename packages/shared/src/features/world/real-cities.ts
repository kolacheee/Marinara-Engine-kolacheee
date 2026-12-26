// The quarters of real cities, for a game on the real Earth: a London of "Tenement Row" and "Union Square" was nobody's
// London (Sonnet 1920s playtest, 2026-12-26). The streets of the 3D town stay the planner's own; its parishes take these
// names, the best known first. Only names already in use a hundred years ago, so they fit a game of any time since.

/** A place's name as real places are looked up by. */
export const worldEarthFold = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/^the\s+/, "")
    .trim();

const QUARTERS: Record<string, string> = {
  london:
    "Westminster, Soho, Covent Garden, Holborn, Bloomsbury, Clerkenwell, Whitechapel, Spitalfields, Southwark, Lambeth, Mayfair, Marylebone, Shoreditch, Bethnal Green, Limehouse, Wapping, Poplar, Bermondsey, Chelsea, Kensington, Islington, Camden Town, Paddington, Battersea, Hackney, Greenwich, Hampstead, Pimlico, Stepney, Deptford",
  paris:
    "Le Marais, Montmartre, Saint-Germain-des-Prés, Quartier Latin, Belleville, Les Halles, Bastille, Montparnasse, Pigalle, Ménilmontant, Batignolles, Passy, Auteuil, Bercy, Grenelle, La Villette, Opéra, Champs-Élysées, Invalides, Gobelins, Clignancourt, Charonne, Vaugirard, Ternes, République, Odéon, Madeleine, Monceau, Picpus, Butte-aux-Cailles",
  berlin:
    "Mitte, Kreuzberg, Prenzlauer Berg, Wedding, Moabit, Charlottenburg, Schöneberg, Neukölln, Friedrichshain, Tiergarten, Wilmersdorf, Scheunenviertel, Gesundbrunnen, Alexanderplatz, Nikolaiviertel, Friedrichstadt, Tempelhof, Treptow, Pankow, Weißensee, Lichtenberg, Spandau, Steglitz, Grunewald, Köpenick, Dahlem, Reinickendorf, Friedenau, Westend, Rummelsburg",
  "new york":
    "Greenwich Village, Lower East Side, Harlem, Chinatown, Little Italy, Chelsea, Hell’s Kitchen, Upper East Side, Upper West Side, Midtown, Financial District, Bowery, Murray Hill, Gramercy, Yorkville, Morningside Heights, Washington Heights, Brooklyn Heights, Williamsburg, Red Hook, Greenpoint, Bushwick, Flatbush, Park Slope, Astoria, Long Island City, Inwood, Mott Haven, Coney Island, Times Square",
  chicago:
    "The Loop, Bronzeville, Pilsen, Little Italy, Back of the Yards, Bridgeport, Old Town, Lincoln Park, Wicker Park, Hyde Park, Uptown, Near North Side, Gold Coast, Greektown, Chinatown, Logan Square, Humboldt Park, Lakeview, Rogers Park, Cicero, Englewood, Woodlawn, South Shore, Pullman, Garfield Park, Streeterville, Canaryville, Edgewater, Ravenswood, Austin",
  "los angeles":
    "Bunker Hill, Hollywood, Boyle Heights, Echo Park, Silver Lake, Chinatown, Little Tokyo, Venice, Santa Monica, Westlake, Highland Park, Lincoln Heights, Watts, San Pedro, Los Feliz, Eagle Rock, Mid-Wilshire, West Adams, Angelino Heights",
  "san francisco":
    "North Beach, Chinatown, Nob Hill, Mission District, Russian Hill, Tenderloin, Haight-Ashbury, Castro, Marina, Pacific Heights, Telegraph Hill, South of Market, Potrero Hill, Fillmore, Richmond, Sunset, Noe Valley, Embarcadero, Bernal Heights, Dogpatch",
  "new orleans":
    "French Quarter, Tremé, Garden District, Faubourg Marigny, Bywater, Algiers, Storyville, Irish Channel, Uptown, Mid-City, Carrollton, Gentilly, Lakeview, Central City, Warehouse District, Lower Garden District, Holy Cross, Bayou St. John",
  boston:
    "Beacon Hill, North End, Back Bay, South End, Charlestown, South Boston, Fenway, Dorchester, Roxbury, Jamaica Plain, East Boston, West End, Chinatown, Brighton, Allston, Roslindale, Mattapan, Hyde Park",
  tokyo:
    "Asakusa, Ginza, Ueno, Shinjuku, Shibuya, Nihonbashi, Kanda, Akihabara, Tsukiji, Yanaka, Ikebukuro, Akasaka, Azabu, Fukagawa, Honjo, Ryogoku, Marunouchi, Roppongi, Shinagawa, Meguro, Ebisu, Nakano, Hongo, Yotsuya, Ichigaya, Sugamo, Komagome, Kagurazaka, Shimbashi, Ochanomizu",
  kyoto:
    "Gion, Pontocho, Higashiyama, Nishijin, Arashiyama, Fushimi, Shimogyo, Nakagyo, Kamigyo, Kawaramachi, Karasuma, Okazaki, Kiyomizu, Demachi, Kitano, Sagano, Uzumasa, Yamashina",
  osaka:
    "Umeda, Namba, Shinsekai, Dotonbori, Tennoji, Nakanoshima, Shinsaibashi, Kitahama, Tsuruhashi, Temma, Horie, Nipponbashi, Sumiyoshi, Taisho, Kyobashi, Juso, Fukushima, Senba",
  shanghai:
    "The Bund, Hongkou, Zhabei, Jing’an, Xujiahui, Nanshi, Pudong, Yangpu, Putuo, Luwan, Changning, Old City, French Concession, Nanjing Road, Laoximen, Suzhou Creek, Longhua, Wusong",
  seoul:
    "Jongno, Myeongdong, Insadong, Bukchon, Itaewon, Dongdaemun, Namdaemun, Mapo, Yongsan, Hongdae, Gangnam, Seongbuk, Sinchon, Yeouido, Euljiro, Seochon, Wangsimni, Cheongnyangni, Yeongdeungpo, Noryangjin",
  rome: "Trastevere, Testaccio, Monti, Campo Marzio, Borgo, Prati, San Lorenzo, Esquilino, Trevi, Parione, Regola, Ripa, Campitelli, Pigna, Celio, Aventino, Garbatella, Ostiense, Flaminio, Nomentano, Salario, Pigneto",
  vienna:
    "Innere Stadt, Leopoldstadt, Landstraße, Wieden, Margareten, Mariahilf, Neubau, Josefstadt, Alsergrund, Favoriten, Simmering, Meidling, Hietzing, Ottakring, Hernals, Währing, Döbling, Brigittenau, Floridsdorf, Prater",
  moscow:
    "Kitay-gorod, Arbat, Zamoskvorechye, Presnya, Tverskaya, Taganka, Basmanny, Lefortovo, Sokolniki, Khamovniki, Marina Roshcha, Khitrovka, Ostozhenka, Yakimanka, Meshchansky, Sretenka, Simonovo, Dorogomilovo",
  istanbul:
    "Sultanahmet, Galata, Beyoğlu, Fatih, Balat, Fener, Eminönü, Karaköy, Üsküdar, Kadıköy, Beşiktaş, Ortaköy, Eyüp, Aksaray, Cihangir, Pera, Şişli, Bebek, Kumkapı, Samatya",
  dublin:
    "Temple Bar, The Liberties, Smithfield, Stoneybatter, Ballsbridge, Rathmines, Ranelagh, Portobello, Phibsborough, Drumcondra, Clontarf, Ringsend, Irishtown, Kilmainham, Inchicore, Glasnevin, The Monto, Merrion Square",
  edinburgh:
    "Old Town, New Town, Leith, Grassmarket, Canongate, Stockbridge, Morningside, Marchmont, Bruntsfield, Newhaven, Portobello, Dalry, Gorgie, Tollcross, Haymarket, Dean Village, Duddingston, Corstorphine",
  manchester:
    "Ancoats, Castlefield, Ardwick, Hulme, Moss Side, Chorlton, Didsbury, Cheetham Hill, Angel Meadow, Deansgate, Piccadilly, Beswick, Collyhurst, Longsight, Rusholme, Levenshulme, Gorton, Harpurhey",
  amsterdam:
    "Jordaan, De Pijp, De Wallen, Plantage, Oud-West, Kattenburg, Wittenburg, Oosterpark, Vondelpark, Leidseplein, Rembrandtplein, Nieuwmarkt, Grachtengordel, Zeeburg, Westerpark, Noord, Watergraafsmeer, Rivierenbuurt",
  prague:
    "Staré Město, Malá Strana, Nové Město, Josefov, Hradčany, Vinohrady, Žižkov, Smíchov, Holešovice, Karlín, Vyšehrad, Libeň, Letná, Dejvice, Nusle, Vršovice, Břevnov, Bubeneč",
};
/** The best-known quarters of a real city, or undefined for one without a list. */
export const worldCityQuarters = (city: string): string[] | undefined => QUARTERS[worldEarthFold(city)]?.split(", ");

/** The cities with such a list, by the name they are looked up by. */
export const worldCityNames = (): string[] => Object.keys(QUARTERS);

/** Whether a name is one of a real city's quarters. */
export function worldCityQuarter(city: string, name: string): boolean {
  const key = worldEarthFold(name);
  return !!worldCityQuarters(city)?.some((each) => worldEarthFold(each) === key);
}

/** A street, not a town. */
const STREET = /\s(?:Street|Avenue|Square|Lane|Road|Boulevard|Circus|Row)$/u;

/** Whether a name is a part of a real city: one of its quarters, or a street of it. */
export function worldCityPart(city: string, name: string): boolean {
  return worldCityQuarter(city, name) || (!!worldCityQuarters(city) && STREET.test(name));
}
