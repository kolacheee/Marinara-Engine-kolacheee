// @ts-nocheck
// The town plans a 3D map needs (one town plan: townplan.js), made in a worker the first time and kept in the
// browser (IndexedDB, keyed by plan version and spec), so the next visit builds at once.
import { PLAN_VERSION } from './townplan.js';
import { townWishes } from '../hd2d/town-index.js';

const idb = () => new Promise((res) => { try { const q = indexedDB.open('ow3d-plans', 1); q.onupgradeneeded = () => q.result.createObjectStore('p'); q.onsuccess = () => res(q.result); q.onerror = () => res(null); } catch { res(null); } });
const get = (db, key) => new Promise((res) => { try { const q = db.transaction('p').objectStore('p').get(key); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); } catch { res(null); } });
const put = (db, key, v) => { try { db.transaction('p', 'readwrite').objectStore('p').put(v, key); } catch { /* full or closed: made again next time */ } };

/** Plans by place id for every settlement with a town spec (ruined ones keep the map's own shells). */
export async function loadTownPlans(places) {
  // a town with a building the story placed beside another is planned with that wish, as the walked town is (fork)
  const want = (places || []).filter((p) => p.town && !p.ruined).map((p) => { const wish = p.placed ? townWishes({ buildings: p.placed }) : [];
    return wish.length ? { ...p, town: { ...p.town, wish } } : p; }), out = {};
  if (!want.length) return out;
  const keyOf = (p) => PLAN_VERSION + '|' + JSON.stringify(p.town), db = await idb(), missing = [];
  for (const p of want) { const v = db ? await get(db, keyOf(p)) : null; if (v) out[p.id] = v; else missing.push(p); }
  if (!missing.length || typeof Worker === 'undefined') return out;
  const byId = new Map(missing.map((p) => [p.id, p]));
  await new Promise((res) => {
    const w = new Worker(new URL('./planworker.js', import.meta.url), { type: 'module' });
    w.onmessage = (e) => { const m = e.data; if (m.done) { w.terminate(); res(); return; }
      if (m.plan) { out[m.id] = m.plan; if (db) put(db, keyOf(byId.get(m.id)), m.plan); } else console.warn('[overworld3d] town plan', m.id, m.error); };
    w.onerror = (err) => { console.warn('[overworld3d] town plans', err.message); w.terminate(); res(); };
    w.postMessage(missing.map((p) => ({ id: p.id, spec: p.town })));
  });
  return out;
}
