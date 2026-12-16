// @ts-nocheck
// The town plans of a world's settlements (townplan.js planOf), made off the page's thread: a capital's plan takes
// a few seconds. Answers one message per plan, then { done: true }.
import { planOf } from './townplan.js';
self.onmessage = (e) => {
  for (const { id, spec } of e.data) {
    try { self.postMessage({ id, plan: planOf(spec) }); } catch (err) { self.postMessage({ id, error: String(err) }); }
  }
  self.postMessage({ done: true });
};
