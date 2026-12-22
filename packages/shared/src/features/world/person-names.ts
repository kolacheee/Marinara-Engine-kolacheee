// Names for townsfolk in a world whose brief gave a culture none (the writer failed, or was never asked): short
// pools in the setting's own sound, so nobody goes by "sailor 4". The brief's names always win.
import { worldKitArtFamily } from "./art-family.js";

interface NamePool {
  given: string[];
  family: string[];
  order: "given-family" | "family-given" | "given";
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

export function worldSpareNames(kit: { id: string; family?: string }): NamePool {
  return POOLS[worldKitArtFamily(kit) ?? "modern"] ?? POOLS.modern!;
}
