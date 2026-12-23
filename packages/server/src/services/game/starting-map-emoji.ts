/** The picture of a place on the starting story map. A building is known by its name first: a hospital and a railway
 *  station both wore the same temple front. */
const BY_TYPE: Record<string, string> = {
  town: "🏘️",
  wilderness: "🌲",
  dungeon: "🏰",
  building: "🏛️",
  camp: "⛺",
};

const BY_NAME: ReadonlyArray<readonly [RegExp, string]> = [
  [/\b(hospital|clinic|infirmary|medical|morgue|ambulance)\b/iu, "🏥"],
  [/\b(police|precinct|sheriff)\b/iu, "🚓"],
  [/\b(fire ?house|fire station|firehouse)\b/iu, "🚒"],
  [/\b(space ?port|star ?port|air ?port|airfield)\b/iu, "🛫"],
  [/\b(bus (station|depot|terminal))\b/iu, "🚌"],
  [/\b(gas|petrol|service|filling) station\b/iu, "⛽"],
  [/\b(power|radio|space|weather) station\b/iu, "📡"],
  [/\b(station|depot|railway|rail ?yard|train ?yard|metro|subway)\b/iu, "🚉"],
  [/\b(school|university|college|academy)\b/iu, "🏫"],
  [/\b(library|archives?|bookshop|bookstore)\b/iu, "📚"],
  [/\b(church|cathedral|chapel)\b/iu, "⛪"],
  [/\b(caf[eé]|coffee|tea ?house|diner)(?![\p{L}])/iu, "☕"],
  [/\b(bar|pub|tavern|inn|saloon|speakeasy|alehouse|nightclub)\b/iu, "🍺"],
  [/\b(hotel|motel|hostel|boarding ?house)\b/iu, "🏨"],
  [/\b(bank)\b/iu, "🏦"],
  [/\b(factory|mill|works|foundry|plant)\b/iu, "🏭"],
  [/\b(warehouse|storehouse|storage)\b/iu, "📦"],
  [/\b(garage|repair shop)\b/iu, "🔧"],
  [/\b(theat(?:er|re)|cinema|playhouse|opera)\b/iu, "🎭"],
  [/\b(docks?|harbou?r|wharf|pier|marina)\b/iu, "⚓"],
  [/\b(shop|store|market|deli|bodega|pharmacy|mall)\b/iu, "🏪"],
  [/\b(offices?|tower|headquarters|apartments?|flats?|tenement)\b/iu, "🏢"],
  [/\b(house|home|cottage|residence|farmhouse)\b/iu, "🏠"],
];

export function startingMapEmoji(type: unknown, name: unknown): string {
  const kind = typeof type === "string" ? type : "";
  if (kind === "building" && typeof name === "string") {
    const named = BY_NAME.find(([words]) => words.test(name));
    if (named) return named[1];
  }
  return BY_TYPE[kind] ?? "📍";
}
