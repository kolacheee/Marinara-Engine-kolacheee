// Names for townsfolk in a world whose brief gave a culture none (the writer failed, or was never asked): short
// pools in the setting's own sound, so nobody goes by "sailor 4". The brief's names always win.
import { worldKitArtFamily, worldKitVariant } from "./art-family.js";

interface NamePool {
  given: string[];
  family: string[];
  order: "given-family" | "family-given" | "given";
  women?: string[];
  men?: string[];
}

const words = (text: string): string[] => text.split(" ");

const POOLS: Record<string, NamePool> = {
  fantasy: {
    given: words(
      "Aldren Brisa Corin Dela Edric Faye Garran Hesta Ivo Jessa Kellan Lyra Maren Nolan Orsa Perrin Quilla Rowan Senna Tobren Una Varric Wynne Yorin Zella Halden Mirelle Tamsin",
    ),
    family: words(
      "Ashdown Barrow Coldwell Dunmere Fairholt Greaves Hartwood Kestrel Lockridge Marsh Oakes Penhallow Reeve Stonebrook Thorne Underhill Vale Wainwright Yarrow Fenwick",
    ),
    order: "given-family",
  },
  wuxia: {
    given: words(
      "Anran Boyu Chenxi Daiyu Fengyi Guang Haoran Jinhai Kexin Lihua Meilin Ning Peizhi Qiao Ruoxi Songbai Tingting Wenshu Xinyi Yichen Zemin Zhilan Jiayi Muyang",
    ),
    family: words("Bai Cao Deng Fan Gao Han Jiang Kong Liang Meng Ouyang Pan Qin Song Tan Wen Xu Ye Zheng Zhuo"),
    order: "family-given",
  },
  modern: {
    given: words(
      "Adriana Ben Carmen Dmitri Elena Farid Grace Hassan Ines Jamal Keiko Leon Mariam Nadia Omar Priya Rafael Sofia Tomas Uma Victor Wei Yasmin Zoe Hugo Amara",
    ),
    family: words(
      "Alvarez Bauer Costa Dubois Eriksen Fischer Gupta Haddad Ito Jensen Kowalski Lindgren Moreau Nakamura Okafor Petrov Quinn Rossi Silva Tran",
    ),
    order: "given-family",
  },
  jazz_age: {
    given: words(
      "Agnes Albert Beatrice Clarence Cora Edgar Eleanor Ernest Florence Frank Gladys Harold Hazel Irving Josephine Leo Mabel Otto Pearl Ruth Stanley Theodore Vera Walter",
    ),
    family: words(
      "Abbott Bianchi Calloway Donovan Ellery Finch Gallagher Hartmann Ivers Jankowski Keane Lombardi Malone Novak Pruitt Rosen Sullivan Tate Whitlock Yates",
    ),
    order: "given-family",
  },
  scifi: {
    given: words(
      "Ansa Brann Cato Dessa Enzo Fennic Halima Ilya Juno Kael Livia Mikko Nyx Oren Pax Rhea Soren Tavi Ulla Vance Wren Xan Yara Zev Imani Lucan",
    ),
    family: words(
      "Achterberg Bayo Cresswell Darzi Emeka Falk Gorin Hoshino Ivanek Jovic Kaur Lund Mbeki Navarro Osei Pell Rask Sato Tull Voss",
    ),
    order: "given-family",
  },
  // people go by what others call them
  wasteland: {
    given: words(
      "Ash Birdie Cinder Dutch Ember Finch Grit Hatch Ivy Jinx Knox Lucky Mags Needle Oakley Patch Quill Rusty Scout Tally Vesper Wick Copper Flint Sparrow Gauge Marrow Pike Sable Thistle Brass Juniper Lark Moth Nickel Otter Rook Solder Tinder Wren",
    ),
    family: [],
    order: "given",
  },
};

/** A sub-setting's own sound, before its art family's: an Arabian port was peopled by Wainwrights and Fenwicks (Sonnet
 *  builder playtest, 2027-01-01). */
const pool = (women: string, men: string, family: string, order: NamePool["order"] = "given-family"): NamePool => ({
  given: [...words(women), ...words(men)],
  women: words(women),
  men: words(men),
  family: words(family),
  order,
});
const VARIANT_POOLS: Record<string, NamePool> = {
  norse: pool(
    "Astrid Gudrun Freydis Ingrid Sigrid Thora Helga Ragnhild Solveig Yrsa Aud Hallgerd",
    "Arne Bjorn Eirik Gunnar Halfdan Ivar Ketil Leif Olaf Ragnar Sigurd Torstein Ulf Hakon",
    "Arnesson Bjornsson Eiriksson Gunnarsson Ketilsson Olafsson Sigurdsson Ulfsson Grimsson Haraldsson Strand Skarde Langnes Hvitbein Kraka Stormoy",
  ),
  arabian: pool(
    "Aisha Amina Dalila Fatima Hind Jamila Layla Maryam Nadira Safiya Salma Zahra Zubayda",
    "Bilal Dawud Faris Farouk Hakim Ibrahim Idris Jabir Karim Mahmud Rashid Salim Tariq Yusuf Zayd",
    "al-Baghdadi al-Basri al-Dimashqi al-Hakim al-Najjar al-Attar al-Bahri al-Sayigh al-Khayyat al-Warraq al-Haddad al-Masri al-Qurashi al-Tajir al-Rashidi al-Farsi",
  ),
  pirate: pool(
    "Anne Bonnie Catalina Esme Grace Isabela Jacquotte Mary Nell Rosa Tamsin Zara",
    "Bartholomew Diego Edward Finn Henry Israel Jack Kofi Mateo Nathaniel Pierre Samuel Tobias",
    "Blackwood Bones Carver Drake Flint Gale Hawkins Kidd Marlowe Ortega Pike Rackham Santos Teach Vane Whitlock",
  ),
  western: pool(
    "Abigail Adelaide Belle Clementine Constance Dolores Etta Hattie Josephine Lillian Martha Rosa Sadie",
    "Amos Boone Caleb Clay Elijah Ezra Jebediah Jesse Josiah Luke Mateo Silas Virgil Wyatt",
    "Boone Carver Cobb Dawson Garrett Holloway Mercer Mcgraw Ortega Pruitt Rawlins Sutter Tanner Vega Whitaker Yates",
  ),
  victorian: pool(
    "Adelaide Agatha Charlotte Constance Edith Emmeline Florence Harriet Henrietta Louisa Mabel Rosalind Violet",
    "Algernon Ambrose Archibald Barnaby Cornelius Edmund Frederick Horace Jasper Montague Percival Reginald Silas Thaddeus",
    "Ashworth Blackwell Crabtree Davenport Fairfax Grimshaw Hargreaves Inglewood Kettering Lockwood Merriweather Pembroke Quill Ravenscroft Thistlewood Wetherby",
  ),
  japanese: pool(
    "Akane Aya Chiyo Hana Haruko Kiku Mei Natsu Sayuri Tomoe Ume Yuki",
    "Daichi Goro Hiroshi Isamu Jiro Kenji Masaru Noboru Ryo Saburo Takeshi Yasuo",
    "Arai Fujita Hayashi Ishida Kuroda Matsuda Mori Nakamura Ogawa Saito Shimizu Takeda Ueda Yamamoto",
    "family-given",
  ),
};

/** Names nearly everybody takes for a woman's, or a man's, and the endings that mostly say so. */
const WOMEN = new Set(
  words(
    "Marcy Salma Nadira Layla Fatima Aisha Zahra Hind Sigrid Gudrun Yrsa Helga Josie Rhonda Marge Maggie Annie Katie Sophie Ellie Millie Rosie Nellie Bessie Hattie Sadie Julie Jackie Debbie Connie Betty Peggy Molly Polly Dolly Sally Emily Abby Ruby Daisy April June Ann Jill Judy Nancy Karen Sharon Megan Carol Meg Peg Bea Dot Jen Kim Pam Sue Doris Iris Phyllis Lois Janet Harriet Rachel Brisa Dela Faye Hesta Jessa Lyra Maren Orsa Quilla Senna Una Wynne Zella Mirelle Tamsin Daiyu Kexin Lihua Meilin Ruoxi Tingting Xinyi Zhilan Jiayi Adriana Carmen Elena Grace Ines Keiko Mariam Nadia Priya Sofia Uma Yasmin Zoe Amara Agnes Beatrice Cora Eleanor Florence Gladys Hazel Josephine Mabel Pearl Ruth Vera Ansa Dessa Halima Juno Livia Rhea Ulla Yara Imani Ivy Mags Ember Juniper Ada Alice Anna Anne Astrid Bridget Clara Edith Edda Ella Elsbeth Elsie Emma Esther Eva Freya Gwen Hannah Hedwig Helen Hild Ida Ingrid Irene Isabel Jane Joan Judith Karin Kate Lena Liv Louise Lucy Margaret Margot Maria Marie Marta Mary Mei Miriam Mira Moira Nell Nora Olga Petra Rosalind Rose Sarah Sigrid Signe Solveig Susan Sybil Tess Yuki Aiko Hana Sakura Fatima Aisha Leila Zainab Ngozi Adaeze Bryn Ama Wren".toLowerCase(),
  ),
);
const MEN = new Set(
  words(
    "Vinnie Vinny Vincent Sal Gus Lou Louie Moe Frankie Mickey Rocco Carmine Enzo Lenny Benny Manny Sonny Otto Hugo Walt Wally Hal Farouk Tariq Karim Salim Rashid Yusuf Ivar Gunnar Leif Bjorn Clem Cletus Pete Charlie Eddie Archie Freddie Ronnie Donnie Jimmy Johnny Billy Bobby Tommy Danny Joe Jim Tom Tim Bob Bill Will Dan Sam Mike Steve Dave Dale Hank Earl Chuck Gus Gabe Jake Zeke Abe Ike Gene Wayne Dwayne Cole Kyle Ned Ted Ed Fred Greg Doug Ken Ray Roy Lou Cal Vern Vince Lance Bruce Keith Scott Kurt Curt Mark Matt Josh Seth Ethan Aaron Brian Kevin Jason Justin Austin Calvin Bruno Aldren Corin Edric Garran Ivo Kellan Nolan Perrin Tobren Varric Yorin Halden Boyu Guang Haoran Jinhai Peizhi Songbai Yichen Zemin Ben Dmitri Farid Hassan Jamal Leon Omar Rafael Tomas Victor Hugo Albert Clarence Edgar Ernest Frank Harold Irving Leo Otto Stanley Theodore Walter Cato Enzo Ilya Kael Mikko Oren Soren Vance Zev Lucan Dutch Knox Rusty Adam Alaric Anders Arthur Bram Carl Cedric Conrad David Edmund Edward Elias Emil Erik Felix Garrick George Gregor Hal Hans Harald Henry Hugh Ivan Jack Jacob James Jan Johan John Jonas Karl Klaus Lars Luke Magnus Marcus Martin Matthias Michael Nils Oskar Oswin Paul Peter Piotr Ralph Richard Robert Roland Rolf Rurik Samuel Sebastian Simon Stefan Sven Teodor Theo Thomas Tobin Ulrich Viktor Wilhelm William Wulf Kenji Hiroshi Takeshi Ahmed Ali Yusuf Ibrahim Kwame Chidi Nnamdi Emeka".toLowerCase(),
  ),
);
/** Whether a given name is a woman's or a man's; undefined where it does not say. */
export function worldNameSex(given: string): "woman" | "man" | undefined {
  const name = given.trim().toLowerCase();
  if (WOMEN.has(name)) return "woman";
  if (MEN.has(name)) return "man";
  if (name.length < 4 || !/^[a-z\u00c0-\u024f'-]+$/.test(name)) return undefined;
  if (/(?:a|elle|ette|ine|wyn|wen|lynn?|ild|gard|beth|trude)$/.test(name)) return "woman";
  if (/(?:us|or|ric|rick|ard|ert|olf|ulf|win|mund|ert|ald|old|gar|bert|mir|slav|ov|io|ko|er)$/.test(name)) return "man";
  return undefined;
}

const HIS_TITLE =
  /^(?:sir|lord|mr|mister|brother|father|padre|uncle|grandfather|grandpa|king|prince|duke|baron|count|monsieur|señor|herr|don|abu|ibn|sheikh)$/iu;
const HER_TITLE =
  /^(?:lady|dame|mrs|ms|miss|madam|madame|mistress|sister|mother|aunt|auntie|grandmother|grandma|granny|queen|princess|duchess|baroness|countess|señora|señorita|frau|doña|umm|bint|sheikha)$/iu;
/** What a title before a name says: Father Halloran is a man and Mrs Pike a woman, whoever else the story speaks of. */
export function worldTitleSex(name: string): "woman" | "man" | undefined {
  const [title = "", ...rest] = name
    .trim()
    .split(/[\s.]+/u)
    .filter(Boolean);
  if (!rest.length) return undefined;
  return HIS_TITLE.test(title) ? "man" : HER_TITLE.test(title) ? "woman" : undefined;
}

export function worldSpareNames(kit: { id: string; family?: string; variant?: string }): NamePool {
  return VARIANT_POOLS[worldKitVariant(kit) ?? ""] ?? POOLS[worldKitArtFamily(kit) ?? "modern"] ?? POOLS.modern!;
}
