/** A coin's name for more than one of it: "20 dollars", "3 taels of silver". A metal or a scrip counts as it is
 *  ("5 gold"), and so does a currency this doesn't know. */
export function coinsNamed(name: string): string {
  return name
    .replace(
      /^(.*?\b)?(dollar|cent|credit|coin|crown|pound|euro|franc|ruble|token|tael|ducat|florin|shilling|mark|centime|rupee|anna|peso|centavo|guilder|escudo|piastre|kopek|button|acorn|bead|shell|cap|chip|bit|feather|pearl|seed|piece|note|bill|pin|ring|disc|gem|scale|nut|stamp|plate|crystal|thaler|denier|obol|sovereign|farthing|nickel|dime|quarter)(?= of |$)/iu,
      "$&s",
    )
    .replace(/\bpenny$/iu, "pence");
}
