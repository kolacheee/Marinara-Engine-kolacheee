// @ts-nocheck
// The user's own songs for the town's musicians. A MIDI file is read note by note; a recording is listened to for its melody, bass,
// chords and beat. Either way the result is a song, { melody, second, bass, chords, drums, length, beat }, each a list of
// { t, d, m, v } (seconds, seconds, MIDI note, 0..1), which `arrange` shares out between the instruments of an act.

const LONGEST = 300, MOST = 9000;
const byTime = (a, b) => a.t - b.t || b.m - a.m;

/** One note at a time, the highest (or lowest) of those that sound together. */
const line = (notes, low = false) => {
  const out = [];
  for (const n of [...notes].sort(byTime)) {
    const last = out[out.length - 1];
    if (!last || n.t >= last.t + last.d - 0.03) out.push({ ...n });
    else if (n.t - last.t < 0.04) { if (low ? n.m < last.m : n.m > last.m) out[out.length - 1] = { ...n, t: last.t }; }
    else if (low ? n.m <= last.m + 2 : n.m >= last.m - 2) { last.d = n.t - last.t; out.push({ ...n }); }
  }
  return out.filter((n) => n.d > 0.03);
};

// ---------------------------------------------------------------- MIDI files
/** Reads a standard MIDI file; throws when it isn't one. */
export function readMidi(data) {
  const D = new DataView(data.buffer ?? data, data.byteOffset ?? 0, data.byteLength), text = (at, n) => { let s = ''; for (let i = 0; i < n; i++) s += String.fromCharCode(D.getUint8(at + i)); return s; };
  let head = 0;
  if (D.byteLength > 20 && text(0, 4) === 'RIFF') head = 20;   // .rmi: the same file in a wrapper
  if (D.byteLength < head + 14 || text(head, 4) !== 'MThd') throw new Error('not a MIDI file');
  const division = D.getUint16(head + 12), smpte = division & 0x8000, perBeat = smpte ? 0 : division || 480, perSecond = smpte ? (256 - (division >> 8)) * (division & 255) || 1000 : 0;
  const tempos = [{ tick: 0, us: 500000 }], tracks = new Map(); let at = head + 8 + D.getUint32(head + 4), number = 0, count = 0;
  while (at + 8 <= D.byteLength) {
    const kind = text(at, 4), end = Math.min(D.byteLength, at + 8 + D.getUint32(at + 4)); let i = at + 8; at = end; if (kind !== 'MTrk') continue;
    number++; let tick = 0, status = 0, name = ''; const open = new Map(), programs = new Array(16).fill(0), vari = () => { let v = 0, b; do { b = i < end ? D.getUint8(i++) : 0; v = (v << 7) | (b & 127); } while (b & 128); return v >>> 0; };
    while (i < end) {
      tick += vari(); if (i >= end) break; let b = D.getUint8(i); if (b & 128) { i++; if (b < 0xf0) status = b; } else b = status;
      if (b === 0xff) { const type = D.getUint8(i++), n = vari(); if (type === 0x51 && n === 3) tempos.push({ tick, us: (D.getUint8(i) << 16) | (D.getUint8(i + 1) << 8) | D.getUint8(i + 2) }); else if (type === 3 && i + n <= end) name = text(i, Math.min(n, 80)); i += n; continue; }
      if (b === 0xf0 || b === 0xf7) { i += vari(); continue; }
      const what = b >> 4, ch = b & 15; if (what < 8) break; if (i + (what === 12 || what === 13 ? 1 : 2) > end) break; const x = D.getUint8(i++), y = what === 12 || what === 13 ? 0 : D.getUint8(i++);
      if (what === 12) programs[ch] = x; else if (what === 9 || what === 8) {
        const id = ch * 128 + x, had = open.get(id); if (had) { had.end = tick; open.delete(id); }
        if (what === 9 && y > 0 && count < MOST * 4) { count++; const key = number + ':' + ch; let T = tracks.get(key); if (!T) tracks.set(key, (T = { name, ch, program: programs[ch], drum: ch === 9, notes: [] })); T.name = name || T.name; const n = { tick, end: null, m: x, v: y / 127 }; T.notes.push(n); open.set(id, n); } } }
    for (const n of open.values()) n.end = tick; }
  // ticks to seconds, through every change of tempo
  tempos.sort((a, b) => a.tick - b.tick); let t = 0; tempos.forEach((q, k) => { if (k) t += ((q.tick - tempos[k - 1].tick) * tempos[k - 1].us) / 1e6 / (perBeat || 1); q.t = t; });
  const when = (tick) => { if (smpte) return tick / perSecond; let k = tempos.length - 1; while (k > 0 && tempos[k].tick > tick) k--; return tempos[k].t + ((tick - tempos[k].tick) * tempos[k].us) / 1e6 / perBeat; };
  const all = [...tracks.values()]; for (const T of all) T.notes = T.notes.map((n) => { const a = when(n.tick); return { t: a, d: Math.max(0.05, when(n.end ?? n.tick) - a), m: n.m, v: n.v }; });
  if (!all.some((T) => !T.drum && T.notes.length)) throw new Error('no notes');
  const main = [...tempos].sort((a, b) => lasting(b, tempos, t) - lasting(a, tempos, t))[0];
  return partsOf(all, smpte ? 0.5 : main.us / 1e6); }
const lasting = (q, list, end) => (list[list.indexOf(q) + 1]?.t ?? Math.max(end, q.t) + 30) - q.t;

const KICKS = new Set([35, 36, 41, 43, 45, 47, 61, 64, 66]), SOFT = new Set([42, 44, 46, 51, 53, 59, 69, 70, 82]);
/** which track sings, which carries the bass, and what the rest is */
function partsOf(tracks, beat) {
  const tuned = tracks.filter((T) => !T.drum && T.notes.length), end = Math.max(...tuned.map((T) => Math.max(...T.notes.slice(-40).map((n) => n.t + n.d)))) || 1;
  for (const T of tuned) { T.notes.sort(byTime); const N = T.notes, top = line(N); T.mean = N.reduce((a, n) => a + n.m, 0) / N.length; T.cover = Math.min(1, top.reduce((a, n) => a + n.d, 0) / end); T.alone = top.length / N.length; T.loud = N.reduce((a, n) => a + n.v, 0) / N.length; T.turns = Math.min(1, new Set(N.map((n) => n.m)).size / 12);
    T.sings = (/melod|vocal|voice|lead|sing|tune|solo/i.test(T.name) ? 3 : 0) - (/bass|drum|perc|chord|pad|accomp|rhythm|left/i.test(T.name) ? 1.5 : 0) + Math.min(T.cover, 0.7) * 1.6 + T.alone * 0.9 + T.turns * 0.6 + T.loud * 0.8 - Math.abs(T.mean - 72) / 16 + ((T.program >= 52 && T.program <= 54) || (T.program >= 72 && T.program <= 87) ? 0.3 : 0) - (T.program >= 32 && T.program <= 39 ? 1.5 : 0); }
  const ranked = [...tuned].sort((a, b) => b.sings - a.sings), lead = ranked[0], rest = ranked.slice(1); let melody = line(lead.notes), left = lead.notes.filter((n) => !melody.some((q) => q.m === n.m && Math.abs(q.t - n.t) < 0.05));
  const deep = rest.filter((T) => T.mean < 52 || /bass/i.test(T.name)).sort((a, b) => (/bass/i.test(b.name) ? 1 : 0) - (/bass/i.test(a.name) ? 1 : 0) || a.mean - b.mean)[0], others = rest.filter((T) => T !== deep), pair = others.find((T) => T.alone > 0.75 && T.cover > 0.2 && T.mean > 54);
  // a piano piece in one track keeps its left hand in what the melody leaves over
  const pool = [...left, ...others.filter((T) => T !== pair).flatMap((T) => T.notes)].sort(byTime), bass = deep ? line(deep.notes, true) : line(pool.filter((n) => n.m < 55), true), chords = pool.filter((n) => deep || n.m >= 55);
  const drums = tracks.filter((T) => T.drum).flatMap((T) => T.notes).sort(byTime).map((n) => ({ t: n.t, hit: KICKS.has(n.m) ? 'o' : 'x', v: n.v * (SOFT.has(n.m) ? 0.45 : 1), soft: SOFT.has(n.m) }));
  return trimmed({ melody, second: pair ? line(pair.notes) : [], bass, chords, drums, beat }); }

/** starts with its first note, and ends after five minutes at the latest */
function trimmed(S) { const lists = ['melody', 'second', 'bass', 'chords', 'drums'], first = Math.min(...lists.map((k) => S[k][0]?.t ?? Infinity)), out = { beat: Math.max(0.25, Math.min(1.5, S.beat || 0.5)), length: 0 };
  for (const k of lists) { out[k] = S[k].slice(0, MOST).map((n) => ({ ...n, t: n.t - first })).filter((n) => n.t < LONGEST); for (const n of out[k]) out.length = Math.max(out.length, n.t + Math.min(n.d ?? 0.2, 4)); }
  out.length += 0.4; return out; }

// ---------------------------------------------------------------- recordings
/** the sample rate `listen` wants */
export const LISTEN_RATE = 11025;
const SIZE = 2048, HOP = 256, STEP = HOP / LISTEN_RATE;
function fft(re, im) { const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (let len = 2; len <= n; len <<= 1) { const half = len >> 1, a = (-2 * Math.PI) / len, step = n / len; if (!fft.cos || fft.n !== n) { fft.n = n; fft.cos = Float64Array.from({ length: n / 2 }, (_, i) => Math.cos((-2 * Math.PI * i) / n)); fft.sin = Float64Array.from({ length: n / 2 }, (_, i) => Math.sin((-2 * Math.PI * i) / n)); } void a;
    for (let i = 0; i < n; i += len) for (let k = 0; k < half; k++) { const c = fft.cos[k * step], s = fft.sin[k * step], p = i + k, q = p + half, x = re[q] * c - im[q] * s, y = re[q] * s + im[q] * c; re[q] = re[p] - x; im[q] = im[p] - y; re[p] += x; im[p] += y; } } }

/** The likeliest row of notes through a picture of how strongly each note sounds: staying is free, moving costs. */
function follow(rows, from, to, rest, move) {
  const n = to - from + 1, T = rows.length, back = new Uint8Array(T * (n + 1)); let cost = new Float64Array(n + 1);
  for (let t = 0; t < T; t++) { const row = rows[t], next = new Float64Array(n + 1); let top = 0; for (let j = 1; j <= n; j++) if (cost[j] > cost[top]) top = j;
    for (let j = 0; j <= n; j++) { let best = cost[j], k = j; const jump = cost[top] - move; if (jump > best) { best = jump; k = top; } if (j < n) for (const o of [-2, -1, 1, 2, 3, -3, 4, -4, 5, -5, 7, -7]) { const i = j + o; if (i >= 0 && i < n) { const v = cost[i] - move * 0.8; if (v > best) { best = v; k = i; } } } back[t * (n + 1) + j] = k; next[j] = best + (j === n ? rest[t] : row[from + j - ROW0]); }
    cost = next; }
  let j = 0; for (let k = 1; k <= n; k++) if (cost[k] > cost[j]) j = k; const path = new Int16Array(T); for (let t = T - 1; t >= 0; t--) { path[t] = j === n ? -1 : from + j; j = back[t * (n + 1) + j]; } return path; }
const ROW0 = 24, ROWS = 76;

/** Listens to a recording (one channel at LISTEN_RATE) and writes down what it makes out. `breathe`: awaited now and then, so the game
 *  goes on meanwhile. */
export async function listen(samples, breathe = () => Promise.resolve()) {
  const N = Math.min(samples.length, LONGEST * LISTEN_RATE), T = Math.max(0, Math.floor((N - SIZE) / HOP) + 1); if (T < 20) throw new Error('too short');
  const win = Float64Array.from({ length: SIZE }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / SIZE)), frames = [], loud = new Float64Array(T), high = new Float64Array(T), deep = new Float64Array(T), flux = new Float64Array(T); let was = null, off = [0, 0], clock = Date.now();
  for (let t = 0; t < T; t++) {
    const re = new Float64Array(SIZE), im = new Float64Array(SIZE), mag = new Float64Array(SIZE / 2); for (let i = 0; i < SIZE; i++) re[i] = samples[t * HOP + i] * win[i]; fft(re, im); let e = 0; for (let i = 1; i < SIZE / 2; i++) { mag[i] = Math.hypot(re[i], im[i]); e += mag[i] * mag[i]; } loud[t] = Math.sqrt(e);
    const peaks = []; for (let i = 8; i < SIZE / 2 - 2; i++) if (mag[i] > mag[i - 1] && mag[i] >= mag[i + 1] && mag[i] * mag[i] > e * 2e-5) { const a = Math.log(mag[i - 1] + 1e-9), b = Math.log(mag[i] + 1e-9), c = Math.log(mag[i + 1] + 1e-9), p = i + (0.5 * (a - c)) / (a - 2 * b + c || -1), m = 69 + 12 * Math.log2((p * LISTEN_RATE) / SIZE / 440); peaks.push([m, mag[i]]); if (m > 48) { const w = 2 * Math.PI * m; off[0] += Math.cos(w) * mag[i]; off[1] += Math.sin(w) * mag[i]; } }
    frames.push(peaks); if (was) for (let i = 4; i < SIZE / 2; i++) { const up = Math.sqrt(mag[i]) - Math.sqrt(was[i]); if (up > 0) { flux[t] += up; if (i > 560) high[t] += up; if (i < 26) deep[t] += up; } } was = mag;
    if (Date.now() - clock > 10) { await breathe(); clock = Date.now(); } }
  const tuned = Math.atan2(off[1], off[0]) / (2 * Math.PI), sorted = [...loud].sort((a, b) => a - b), full = sorted[Math.floor(T * 0.9)] || 1;
  // how strongly each note sounds: every partial speaks for the notes it could belong to
  const rows = frames.map((peaks, t) => { const row = new Float32Array(ROWS), top = Math.max(1e-9, ...peaks.map((q) => q[1])); for (const [m, a] of peaks) { const w = (a / top) ** 0.5; for (let h = 1; h <= 8; h++) { const at = m - tuned - 12 * Math.log2(h), k = Math.round(at), miss = Math.abs(at - k); if (k < ROW0 || k >= ROW0 + ROWS || miss > 0.42) continue; row[k - ROW0] += w * 0.78 ** (h - 1) * (1 - miss); } } const q = Math.min(1, loud[t] / full / 0.35); for (let i = 0; i < ROWS; i++) row[i] *= 0.35 + 0.65 * q; return row; });
  // a note an octave under the true one collects only its even partials: take away what the octave above explains
  for (const row of rows) for (let i = 0; i + 12 < ROWS; i++) if (row[i] < row[i + 12] * 1.12) row[i] *= 0.72;
  const quiet = loud.map((v) => (v < full * 0.05 ? 3 : 0.62)), path = follow(rows, 50, 88, quiet, 2.2); await breathe();
  const lows = rows.map((row) => row.map((v, i) => (i + 12 < ROWS && row[i + 12] > v * 1.25 ? v * 0.6 : v))), ground = follow(lows, 30, 52, loud.map((v) => (v < full * 0.06 ? 3 : 0.7)), 2.6); await breathe();
  const mid = (x, t, r) => { const l = []; for (let i = Math.max(0, t - r); i <= Math.min(T - 1, t + r); i++) l.push(x[i]); l.sort((a, b) => a - b); return l[l.length >> 1]; };
  const strikes = (x, k, apart) => { const out = [], all = [...x].sort((a, b) => a - b)[Math.floor(T * 0.5)]; for (let t = 2; t < T - 2; t++) if (x[t] >= x[t - 1] && x[t] > x[t + 1] && x[t] > mid(x, t, 12) * k + all * 0.5 && t - (out[out.length - 1]?.[0] ?? -99) >= apart) out.push([t, x[t]]); return out; };
  const starts = new Set(strikes(flux, 1.5, 5).flatMap(([t]) => [t, t + 1])), at = (t) => t * STEP + SIZE / 2 / LISTEN_RATE - 0.06;
  const notesOf = (P, short, split) => { const out = []; let a = 0; for (let t = 1; t <= T; t++) { const same = t < T && P[t] === P[a]; if (same && !(split && t - a > 5 && starts.has(t) && !starts.has(t - 1))) continue; if (P[a] >= 0 && t - a >= short) { let e = 0; for (let i = a; i < t; i++) e = Math.max(e, loud[i]); out.push({ t: at(a), d: (t - a) * STEP, m: P[a], v: 0.55 + 0.45 * Math.min(1, e / full) }); } a = t; } return out; };
  const melody = notesOf(path, 4, true), bass = notesOf(ground, 6, false); if (melody.length < 4) throw new Error('no melody');
  // the beat: how far apart the strokes come back
  let beat = 0.5, top = 0; const mean = flux.reduce((a, b) => a + b, 0) / T; for (let lag = Math.round(0.33 / STEP); lag <= Math.round(0.95 / STEP); lag++) { let s = 0; for (let t = lag; t < T; t++) s += (flux[t] - mean) * (flux[t - lag] - mean); s *= Math.exp(-0.5 * (Math.log2((lag * STEP) / 0.52) / 0.7) ** 2); if (s > top) { top = s; beat = lag * STEP; } }
  // the chords: for every two beats the triad that fits best, and rather the same as before
  const chords = [], span = Math.max(1, Math.round((beat * 2) / STEP)); let held = -1; for (let a = Math.max(0, Math.round((melody[0].t - at(0)) / STEP)); a < T; a += span) { const C = new Float64Array(12); for (let t = a; t < Math.min(T, a + span); t++) for (const [m, v] of frames[t]) if (m > 40 && m < 84) C[((Math.round(m - tuned) % 12) + 12) % 12] += Math.sqrt(v); let best = -1, bs = 0; for (let k = 0; k < 24; k++) { const r = k % 12, s = C[r] * 1.1 + C[(r + (k < 12 ? 4 : 3)) % 12] + C[(r + 7) % 12] + (k === held ? 0.12 * (C[0] + C[2] + C[4] + C[5] + C[7] + C[9] + C[11]) * 0.4 : 0); if (s > bs) { bs = s; best = k; } } if (best < 0) continue; held = best; const r = best % 12; for (const o of [0, best < 12 ? 4 : 3, 7]) chords.push({ t: at(a), d: span * STEP * 0.95, m: 55 + ((r + o - 7 + 24) % 12), v: 0.6 }); }
  // drums only where strokes stand well out of the music
  const tops = strikes(high, 2.2, 5), bottoms = strikes(deep, 2.2, 7), drums = tops.length > (T * STEP) * 0.8 ? [...bottoms.map(([t]) => ({ t: at(t), hit: 'o', v: 0.9 })), ...tops.filter(([t]) => !bottoms.some(([q]) => Math.abs(q - t) < 3)).map(([t]) => ({ t: at(t), hit: 'x', v: 0.65 }))].sort((a, b) => a.t - b.t) : [];
  return trimmed({ melody, second: [], bass, chords, drums, beat }); }

// ---------------------------------------------------------------- for a band
const snap = (d) => (d < 0.5 ? Math.max(0.1, Math.round(d * 20) / 20) : d < 1.5 ? Math.round(d * 10) / 10 : Math.min(4, Math.round(d * 4) / 4));
/** A song shared out between players: parts as in band-tunes.js ({ role, lo, hi, long, full, rare }). Gives { notes, length }. */
export function arrange(song, parts) {
  const notes = [], tuneful = parts.map((P, i) => i).filter((i) => parts[i].role !== 'drum'), leads = tuneful.filter((i) => parts[i].role === 'lead'), first = leads[0] ?? tuneful.find((i) => parts[i].role === 'chords') ?? tuneful[0], alone = tuneful.length === 1;
  const give = (p, list, v, o = {}) => { const P = parts[p]; if (!list.length) return; let shift = 0, best = -1; for (const k of [0, 12, -12, 24, -24, 36, -36]) { let fit = 0; for (const n of list) if (n.m + k >= P.lo && n.m + k <= (o.hi ?? P.hi)) fit++; if (fit > best) { best = fit; shift = k; } } const hi = o.hi ?? P.hi;
    for (const n of list) { let m = n.m + shift; while (m < P.lo) m += 12; while (m > hi) m -= 12; if (m < P.lo) m += 12; notes.push({ t: n.t, d: snap(n.d * (P.long ? 0.96 : 1)), p, m, v: v * (0.6 + 0.4 * n.v) }); } };
  /** at most so many notes struck together */
  const thin = (list, most) => { const out = []; let t = -1, k = 0; for (const n of list) { if (n.t - t > 0.05) { t = n.t; k = 0; } if (k++ < most) out.push(n); } return out; };
  const held = song.chords.length ? song.chords : song.bass, tops = line(held);
  if (first !== undefined) { give(first, song.melody, 1); if (alone && (parts[first].role === 'chords' || parts[first].full)) give(first, song.bass.length ? song.bass : line(song.chords, true), 0.5, { hi: Math.max(parts[first].lo + 14, 60) }); }
  let chordal = 0, sung = 0;
  for (const p of tuneful) { if (p === first) continue; const role = parts[p].role;
    if (role === 'bass') give(p, song.bass.length ? song.bass : line(held, true), 0.9);
    else if (role === 'lead') { if (!sung++ && song.second.length) give(p, song.second, 0.75); else if (sung % 2) give(p, tops, 0.5); else give(p, song.melody.filter((n) => n.d > song.beat * 0.7), 0.45); }
    else if (!chordal++) give(p, thin(held, 4), 0.5); else give(p, tops, 0.45); }
  parts.forEach((P, p) => { if (P.role !== 'drum') return; let hits = song.drums;
    if (!hits.length) { hits = []; for (let k = 0, t = song.melody[0]?.t ?? 0; t < song.length - 0.4; t += song.beat / 2, k++) if (k % 2 === 0 || k % 8 === 7) hits.push({ t, hit: k % 4 === 0 ? 'o' : 'x', v: k % 8 === 0 ? 0.9 : k % 2 ? 0.4 : 0.6 }); }
    if (P.rare && parts.length > 1) { let t = -99; hits = hits.filter((h) => h.hit === 'o' && h.t - t >= song.beat * 7.5 && ((t = h.t), true)); }
    let last = -1; for (const h of hits) { if (h.t - last < (P.rare ? 0 : 0.07)) continue; last = h.t; notes.push({ t: h.t, d: 0.2, p, m: null, v: 0.45 + 0.5 * h.v, hit: h.hit }); } });
  notes.sort((a, b) => a.t - b.t); return { notes, length: song.length }; }
