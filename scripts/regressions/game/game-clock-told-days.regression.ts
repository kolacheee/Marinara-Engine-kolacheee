/**
 * The game clock after a reply tells days passing: a night slept (a new day begun) wakes in the morning; other days
 * pass hour for hour.
 */
import assert from "node:assert/strict";

import { toldDaysMinutes, toldTripMinutes } from "../../../packages/server/src/services/game/time.service.js";

const afternoon = { day: 9, hour: 16, minute: 26 };
// a night at the herbalist's, told as one day with a new day begun: the clock wakes on day 10 at 08:00
assert.equal(toldDaysMinutes(afternoon, 1, true), (24 - 16) * 60 - 26 + 8 * 60);
// one day told without a new day: 24 hours on
assert.equal(toldDaysMinutes(afternoon, 1, false), 24 * 60);
// three days of travel ending in a new day: the third morning after
assert.equal(toldDaysMinutes({ day: 2, hour: 9, minute: 0 }, 3, true), 3 * 24 * 60 - 60);
// never backwards or nothing: at least an hour passes
assert.equal(toldDaysMinutes({ day: 1, hour: 23, minute: 0 }, 0, true), 0);
assert.ok(toldDaysMinutes({ day: 1, hour: 7, minute: 30 }, 1, true) >= 60);

// two days told of a way the map makes 1.99 days: the map's time, so an afternoon's start is an afternoon's arrival
assert.equal(toldTripMinutes(2, 1.99), 2866);
assert.equal(toldTripMinutes(2, 5), null, "another trip than the map's");
assert.equal(toldTripMinutes(0, 1), null, "no days told");
assert.equal(toldTripMinutes(2, undefined), null);
