// Animals who are only animals: a dog who came along with the party, a horse in the yard. They go on four legs with the
// bodies the bestiary has (lib/hd2d/folk3d/creatures.js). A talking badger in a waistcoat is no such animal
// (shared animal-figures.ts), nor is one whose maker chose an upright figure.

/** The animal, by its figure's name -> its body as board3d/casting.js reads one, and how long it is next to a person of 1.78. */
export const PLAIN_BEASTS: Readonly<Record<string, readonly [body: string, long: number]>> = {
  badger: ["=badger", 0.85],
  rabbit: ["=hare", 0.5],
  hare: ["=hare", 0.6],
  squirrel: ["=squirrel", 0.45],
  otter: ["=weasel skin=#6a4a34 fur=#543a2a inner=#b89a78", 0.95],
  weasel: ["=weasel", 0.7],
  mouse: ["=rat skin=#9a8468 fur=#7e6a52 inner=#e0d0b8", 0.3],
  rat: ["=rat", 0.45],
  fox: ["=fox", 1],
  wolf: ["=wolf", 1.5],
  dog: ["=dog", 1.1],
  cat: ["=cat", 0.72],
  lion: ["=lion", 1.9],
  tiger: ["=tiger", 1.9],
  bear: ["=bear", 1.9],
  boar: ["=boar", 1.4],
  pig: ["=boar skin=#d8a898 fur=#c08c7c inner=#f0d0c4", 1.3],
  cow: ["=bull skin=#8a5a3c fur=#5a3826", 2.1],
  sheep: ["=ram", 1.2],
  goat: ["=goat", 1.2],
  deer: ["=deer", 1.7],
  horse: ["=horse", 2.2],
  donkey: ["=donkey", 1.8],
  elephant: ["=elephant", 3],
  goose: ["=goose", 0.85],
  duck: ["=goose skin=#8a7458 fur=#5a4a38", 0.6],
  owl: ["=owl", 0.6],
  crow: ["=raven", 0.55],
  hawk: ["=eagle", 0.7],
  frog: ["=frog", 0.4],
  turtle: ["=tortoise", 0.7],
  lizard: ["=lizard", 0.7],
  crocodile: ["=croc", 2.2],
};
/** The animal a walk sheet's wearer is, and the color its fur was told to have; null for a person. */
export function plainBeastOf(sheet: string | null | undefined): { beast: string; name: string; fur?: string } | null {
  const [, who = "", query] = /\?who=([^&#]+)&look=([^&#]+)/.exec(sheet ?? "") ?? [];
  if (!query) return null;
  try {
    const look = JSON.parse(decodeURIComponent(query)) as { beast?: unknown; furColor?: unknown };
    if (typeof look?.beast !== "string" || !Object.hasOwn(PLAIN_BEASTS, look.beast)) return null;
    return {
      beast: look.beast,
      name: decodeURIComponent(who),
      ...(typeof look.furColor === "string" ? { fur: look.furColor } : {}),
    };
  } catch {
    return null;
  }
}
