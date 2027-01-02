// Names for build mode's catalogue pieces in settings that aren't medieval (playtest 2027-01-02: a modern sofa was a
// "Settle", a toilet a "Close-stool", a floor lamp a "Candle stand"). Keyed by the 3D kit; a piece not named here keeps
// its plan label.
const MODERN = {
  pallet: 'Mattress', bed: 'Single bed', bunk: 'Bunk bed', greatbed: 'Double bed', kingbed: 'King-size bed', cradle: 'Crib',
  settle: 'Sofa', form: 'Bench', longtable: 'Dining table', sideboard: 'Sideboard', counter: 'Counter',
  chest: 'Trunk', coffer: 'Safe', cupboard: 'Fridge', shelf: 'Shelves', dresser: 'Chest of drawers', barrel: 'Barrel', stillage: 'Keg rack', crate: 'Crate', clothshelf: 'Clothes rack',
  candlestand: 'Floor lamp', brazier: 'Standing lamp', washstand: 'Sink', closestool: 'Toilet', washtub: 'Bathtub',
  flairrug: 'Rug', flairplant: 'House plant', flairbooks: 'Books', hanging: 'Wall hanging', stove: 'Kitchen stove', oven: 'Oven',
};
const SPACE = {
  ...MODERN,
  pallet: 'Sleep mat', bed: 'Bunk', bunk: 'Stacked bunks', greatbed: 'Double berth', kingbed: 'Large berth', cradle: 'Infant pod',
  settle: 'Couch', longtable: 'Mess table', desk: 'Console desk', sideboard: 'Cabinet', chest: 'Footlocker', coffer: 'Strongbox', cupboard: 'Locker',
  shelf: 'Shelving', dresser: 'Storage unit', barrel: 'Drum', stillage: 'Drum rack', crate: 'Cargo crate', clothshelf: 'Gear rack',
  brazier: 'Heat lamp', washstand: 'Wash basin', washtub: 'Wash tub', hanging: 'Wall banner', stove: 'Galley stove',
};
const BY_KIT = { modern: MODERN, cyber: { ...MODERN, cupboard: 'Fridge', coffer: 'Strongbox' }, space: SPACE };
/** Pieces some kits place whose plan entry has no label (playtest: "pooltable", "arcade" shown raw). */
const PLAIN = { pooltable: 'Pool table', planter: 'Planter', arcade: 'Arcade cabinet', stage: 'Stage', stillage: 'Cask rack', oven: 'Bread oven', counter: 'Counter' };

/** A piece's name in build mode for the 3D kit, else null (the caller falls back to its plan label). */
export const kitPieceLabel = (kit, type) => BY_KIT[kit]?.[type] ?? null;
/** A name for a piece that has no label anywhere: a known one, else its type with a capital. */
export const plainPieceLabel = (type) => PLAIN[type] ?? type.charAt(0).toUpperCase() + type.slice(1).replace(/_/g, ' ');
