// @ts-nocheck
// The day of everyone in a town: who sleeps, opens the shop, eats, minds a child, keeps the watch or sits in the tavern,
// and where. A day is a row of blocks; a block holds the places it goes round. The hour says which block it is, and the
// seconds that pass on screen move a person along its places, so a town lives on while the party (and its clock) stands still.

const mix = (i, k) => { let a = (Math.imul(i + 1, 0x9e3779b1) ^ Math.imul(k + 7, 0x85ebca6b)) | 0; a = Math.imul(a ^ (a >>> 15), a | 1); a ^= a + Math.imul(a ^ (a >>> 7), a | 61); return ((a ^ (a >>> 14)) >>> 0) / 4294967296; };

/** What each job is called in a list of a town's people. */
export const JOBS = ['keeper', 'worker', 'clerk', 'tavern', 'market', 'watch', 'carer', 'old', 'child', 'scavenge', 'grow'];

// how long a stop lasts, in seconds on screen: at a door, on the square, in a shop, at work, at home
const DOOR = [8, 20], PAUSE = [14, 40], SHOPPING = [22, 60], POST = [150, 420], HOME = [90, 300], LONG = [1e6, 1e6];

/**
 * One person's day.
 * who: { job, home, work } (places by number; work -1 when they have none).
 * near(kind, k): a place of that kind near their home, the k-th choice of theirs, or -1.
 * opt: { late: when the evening's last ones go home (may pass 24), rest: a day without work, day: the day's number, lit: the
 *   setting's nights are lit, so more go out, ruined: after the fall, with no day of rest and no one out after dark,
 *   trouble: this scavenger is caught out today (pinned by the dead, or hurt and stranded), stranded: hurt, not pinned }.
 * Returns blocks from hour 0 to 24 in order: { from, to, doing, stops: [{ p, stay }] }.
 */
export function roundOf(i, who, near, opt = {}) {
  const { job, home, work } = who, late = opt.ruined ? Math.min(opt.late ?? 21, 21) : opt.late ?? 21, day = opt.day ?? 0, rest = !opt.ruined && !!opt.rest && job !== 'tavern' && job !== 'watch';
  const jit = (mix(i, 1) - .5) * 1.1, r = (k) => mix(i, k), today = (k) => mix(i * 31 + day, k), out = [];
  const at = (kind, k, stay) => { const p = near(kind, k); return p < 0 ? null : { p, stay }; };
  const block = (from, to, doing, ...stops) => { const list = stops.filter(Boolean); if (to > from + .02) out.push({ from, to, doing, stops: list.length ? list : [{ p: home, stay: LONG }] }); };
  const inside = (stay = LONG) => ({ p: home, stay }), post = (stay = POST) => ({ p: work >= 0 ? work : home, stay });
  // an evening is spent one of three ways; a person has a leaning, not a rule
  const evening = (from, bed) => { const u = today(3) * .55 + r(4) * .45, kinds = opt.lit ? .62 : .52;
    if (u < .3 && near('inn', 0) >= 0) block(from, bed, 'tavern', { p: near('inn', Math.floor(today(5) * 2)), stay: LONG });
    else if (u < kinds) block(from, bed, 'stroll', at('square', 0, PAUSE), at('square', 1, PAUSE), at('home', 0, HOME), at('square', 2, PAUSE), inside(PAUSE));
    else block(from, bed, 'family', inside(HOME), at('square', 3, DOOR), inside(HOME)); };
  const nights = (bed, up) => { const past = late > 24 && bed > 23.8 ? late - 24 : 0;   // where the night market runs past midnight, its last guests go home then
    out.unshift(...(past ? [{ from: 0, to: past, doing: 'stroll', stops: [at('square', 0, PAUSE), at('square', 1, PAUSE), at('inn', 0, HOME) ?? inside(PAUSE)].filter(Boolean) }] : []), { from: past, to: up, doing: 'sleep', stops: [{ p: home, stay: LONG }] }); if (bed < 24) block(bed, 24, 'sleep', inside()); };

  if (job === 'child') { const up = 7 + jit * .4, lesson = near('school', 0) >= 0 ? near('school', 0) : r(6) < .5 ? near('temple', 0) : -1;
    block(up, 8.2 + jit * .3, 'meal', inside());
    if (lesson >= 0 && !opt.rest) block(8.2 + jit * .3, 12, 'lessons', { p: lesson, stay: LONG }); else block(8.2 + jit * .3, 12, 'chores', inside(HOME), at('square', 0, PAUSE), at('shop', 0, SHOPPING));
    block(12, 13, 'meal', inside());
    block(13, 18 + jit * .5, 'play', at('square', 0, PAUSE), at('square', 1, PAUSE), at('home', 1, DOOR), at('square', 2, PAUSE), inside(PAUSE));
    block(18 + jit * .5, 20.5, 'family', inside()); nights(20.5, up); return out; }

  // after the fall (zombie, wasteland, long winter, flood): whoever can goes out into the ruins by day for what is left
  // there, in a group from one house, and is back inside the walls before dark; some tend what grows within (owner 2027-01-02)
  if (job === 'scavenge') { const up = 5.6 + jit * .4, go = 6.8 + jit * .4, back = 15.6 + jit * .6, bed = 21 + jit * .4;
    block(up, go, 'meal', inside());
    if (opt.trouble) block(go, 19.5, opt.stranded ? 'stranded' : 'pinned', at('ruin', 0, LONG));
    else block(go, back, 'scavenge', at('ruin', 0, POST), at('ruin', 1, POST), at('ruin', 2, POST));
    const home2 = opt.trouble ? 19.5 : back; block(home2, Math.max(home2, 17.2 + jit * .3), 'sort', at('square', 0, PAUSE), inside(HOME), at('square', 1, PAUSE));
    block(out[out.length - 1].to, 18.6, 'meal', inside()); evening(Math.max(out[out.length - 1].to, 18.6), bed); nights(bed, up); return out; }
  if (job === 'grow') { const up = 5.8 + jit * .4, bed = 21 + jit * .4;
    block(up, 6.8, 'meal', inside()); block(6.8, 12, 'tend', at('plot', 0, POST), at('plot', 1, POST)); block(12, 13, 'meal', inside());
    block(13, 17.6 + jit * .4, 'tend', at('plot', 1, POST), at('plot', 0, POST)); block(17.6 + jit * .4, 18.6, 'meal', inside()); evening(18.6, bed); nights(bed, up); return out; }

  if (job === 'watch') { const day2 = r(7) < .4;   // two shifts: the day's, and the night's
    if (day2) { block(5.5, 6.5, 'meal', inside()); block(6.5, 18.5, 'beat', at('gate', 0, PAUSE), at('square', 0, PAUSE), at('square', 4, DOOR), at('gate', 1, PAUSE), at('civic', 0, SHOPPING)); evening(18.5, 21.5); nights(21.5, 5.5); return out; }
    out.push({ from: 0, to: 6, doing: 'beat', stops: beat() }); block(6, 14, 'sleep', inside()); block(14, 15, 'meal', inside()); block(15, 18.5, 'chores', inside(HOME), at('shop', 0, SHOPPING), at('square', 0, PAUSE)); out.push({ from: 18.5, to: 24, doing: 'beat', stops: beat() }); return out; }
  function beat() { const s = [at('gate', 0, PAUSE), at('square', 0, DOOR), at('home', 2, DOOR), at('square', 3, DOOR), at('gate', 1, PAUSE), at('home', 3, DOOR), at('square', 5, DOOR)].filter(Boolean); return s.length ? s : [{ p: home, stay: PAUSE }]; }

  if (job === 'tavern') { const opens = 10.5 + jit * .5, shuts = Math.max(24, late);
    if (shuts > 24) out.push({ from: 0, to: shuts - 24, doing: 'serve', stops: [post(LONG)] });
    block(Math.max(0, shuts - 24), 8, 'sleep', inside()); block(8, opens, 'chores', inside(HOME), at('shop', 0, SHOPPING), at('square', 0, PAUSE)); block(opens, 24, 'serve', post(LONG)); return out; }

  if (job === 'old') { const up = 6.2 + jit, bed = 20.5 + jit * .5; block(up, 9, 'meal', inside(HOME));
    if (today(8) < .35 && near('temple', 0) >= 0) block(9, 10.5, 'pray', { p: near('temple', 0), stay: LONG });
    block(out[out.length - 1].to, 12.3, 'sit', at('seat', 0, [90, 240]), at('square', 0, PAUSE), at('shop', 0, SHOPPING), inside(HOME));
    block(12.3, 14.2, 'meal', inside()); block(14.2, 17.5, 'sit', at('seat', 1, [90, 240]), at('home', 0, HOME), at('seat', 0, [90, 240]), inside(HOME));
    if (today(9) < .25 && near('inn', 0) >= 0) block(17.5, bed, 'tavern', { p: near('inn', 0), stay: LONG }); else block(17.5, bed, 'family', inside()); nights(bed, up); return out; }

  const up = (job === 'keeper' ? 6 : 6.4) + jit * .6, bed = Math.min(23.9, (today(10) < .16 ? late : 21.6) + jit * .7);
  if (rest) { block(up, 9 + jit * .3, 'meal', inside()); if (near('temple', 0) >= 0 && r(11) < .7) block(9 + jit * .3, 11, 'pray', { p: near('temple', 0), stay: LONG });
    block(out[out.length - 1].to, 14, 'visit', at('square', 0, PAUSE), at('square', 1, PAUSE), at('home', 0, HOME), inside(HOME)); block(14, 18, 'visit', at('home', 1, HOME), at('square', 2, PAUSE), at('seat', 0, [60, 160]), inside(HOME)); evening(18, bed); nights(bed, up); return out; }

  if (job === 'carer') { block(up, 8.6 + jit * .4, 'meal', inside()); block(8.6 + jit * .4, 11.4, 'shopping', at('shop', 0, SHOPPING), at('square', 0, PAUSE), at('shop', 1, SHOPPING), inside(HOME), at('square', 1, PAUSE), inside(HOME));
    block(11.4, 13.4, 'cook', inside()); block(13.4, 16.8, 'chores', inside(HOME), at('home', 0, HOME), at('square', 2, PAUSE), inside(HOME), at('shop', 2, SHOPPING)); block(16.8, 19, 'cook', inside()); evening(19, bed); nights(bed, up); return out; }

  // those who work: the shop's own keeper, hands at someone else's, clerks, and who sells on the square
  const from = (job === 'market' ? 7 : 7.4) + jit * .5, to = (job === 'market' ? 17 : 18) + jit * .5, noon = 12 + r(12) * 1.2;
  block(up, from, 'meal', inside());
  const task = () => (job === 'market' ? [post([60, 200]), at('square', 0, DOOR), post([60, 200])] : job === 'keeper' ? [post(), post(), at('square', 0, DOOR)] : [post(), at('shop', 3, SHOPPING), post(), at('square', 1, PAUSE)]).filter(Boolean);
  block(from, noon, 'work', ...task());
  block(noon, noon + .8, 'meal', r(13) < .3 && near('inn', 0) >= 0 ? { p: near('inn', 0), stay: LONG } : r(13) < .5 && near('seat', 0) >= 0 ? { p: near('seat', 0), stay: LONG } : inside());
  block(noon + .8, to, 'work', ...task()); block(to, 18.6 + jit * .5, 'meal', inside()); evening(Math.max(to, 18.6 + jit * .5), bed); nights(bed, up); return out;
}

/** The block of a day an hour (0 to 24) falls in. */
export function blockAt(day, hour) { const h = ((hour % 24) + 24) % 24; for (const b of day) if (h >= b.from && h < b.to) return b; return day[0]; }
/** How long someone stays at a stop, in seconds on screen. */
export const stayAt = (stop, u) => stop.stay[0] + (stop.stay[1] - stop.stay[0]) * u;
