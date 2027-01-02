// @ts-nocheck
import { assetPacksReady } from '../../asset-packs.js';
// The workshop of the card's sprite creator: one small renderer that draws a made person live, as thumbnails, and as the
// walk sheet that goes on the card.
import * as THREE from 'three';
import './life.js';
import { LIFT } from './lift.js';
import { Solo } from './folk.js';
import { figureOf, writeRecipe } from './recipe.js';
import { POSES } from './poses.js';
import { standIn } from './stand-in.js';
import { atPlay, workOf } from './work.js';
import { petSize, splitPet } from './pet.js';
import { plainBeastOf } from '../../plain-beasts';

const CELL = [120, 240], TURNS = { down: 0, left: -Math.PI / 2, right: Math.PI / 2, up: Math.PI }, TALLEST = 2.3;
/** what a thumbnail looks at: the height of its middle and how much height it shows, in the person's own size; turn */
const VIEWS = { instrument: [.95, 1.9, .5], pose: [.93, 2.1, .42], whole: [.98, 2.2, .35], face: [1.52, .4, .16], feature: [1.505, .27, .12], head: [1.56, .74, .45], token: [1.51, .52, .42], badge: [1.49, .4, .3], back: [1.1, 1.7, 2.5], bust: [1.3, 1.02, .4], card: [1.24, 1.16, .32], legs: [.5, 1.16, .5], hands: [1, 1.9, .7] };

export function studio() {
  const canvas = document.createElement('canvas'), R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'low-power' }); R.setPixelRatio(1); R.setClearColor(0, 0); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.02;
  const S = new THREE.Scene(), sun = new THREE.DirectionalLight('#ffeed8', 2.5); sun.position.set(-3, 5, 6); S.add(sun, new THREE.HemisphereLight('#dfe8fa', '#8a7668', 1.6), new THREE.AmbientLight('#8a8480', .4));
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 40); let size = [0, 0], gone = false; const lost = (e) => { e.preventDefault(); gone = true; }; canvas.addEventListener('webglcontextlost', lost);
  const sized = (w, h) => { if (size[0] !== w || size[1] !== h) { R.setSize(w, h, false); size = [w, h]; } };
  /** mid: height looked at; tall: metres of height shown; tilt: how far the camera looks down */
  const aim = (mid, tall, w, h, tilt = .13) => { cam.top = tall / 2; cam.bottom = -tall / 2; cam.right = tall * w / h / 2; cam.left = -cam.right; cam.position.set(0, mid + Math.sin(tilt) * 10, Math.cos(tilt) * 10); cam.lookAt(0, mid, 0); cam.updateProjectionMatrix(); };
  /** a picture has its own light, whatever the hour of the fight around it */
  const draw = () => { if (R.getContext().isContextLost()) gone = true; const lift = LIFT.value; LIFT.value = 0; R.render(S, cam); LIFT.value = lift; };
  const shoot = (fig, turn, to, w, h, dx = 0, dy = 0) => { fig.root.rotation.y = turn; S.add(fig.root); draw(); S.remove(fig.root); to.clearRect(dx, dy, w, h); to.drawImage(canvas, 0, 0, w, h, dx, dy, w, h); };
  /** headK and tall move the face about: where the camera has to look for this person */
  const frameOf = (who, view) => { const [mid, span, turn] = VIEWS[view] ?? VIEWS.whole, k = who.headK ?? 1, high = view === 'face' || view === 'feature' || view === 'head' || view === 'token' || view === 'badge'; return [(high ? 1.44 + (mid - 1.44) * k : mid) * who.tall, span * who.tall * (high ? k : 1), turn]; };
  return {
    get lost() { return gone; },
    /** a live person: draw(ctx, w, h, { dt, turn, speed, zoom 0..1 }) */
    live(recipe, { plays = false } = {}) { const tune = plays && recipe.plays, who = tune ? atPlay(figureOf(recipe), recipe.plays) : figureOf(recipe), fig = new Solo(who, { q: .7 }); let shut = false; if (tune) fig.mover.keep(workOf('play:' + recipe.plays).doing);
      return { who, draw(to, w, h, { dt = 0, turn = 0, speed = 0, zoom = 0 } = {}) { if (shut || gone) return; const [m0, s0] = [1.02, TALLEST], [m1, s1] = frameOf(who, 'head'), k = zoom * zoom * (3 - 2 * zoom); fig.update(dt, speed); sized(w, h); aim(m0 + (m1 - m0) * k, s0 + (s1 - s0) * k, w, h, .13 - .06 * k); shoot(fig, turn, to, w, h); }, drop() { shut = true; fig.dispose(); } }; },
    thumb(recipe, view, to, w, h) { if (gone) return; const tune = view === 'instrument' && recipe.plays, who = tune ? atPlay(figureOf(recipe), recipe.plays) : figureOf(recipe), fig = new Solo(who, { q: .42 }), [mid, span, turn] = frameOf(who, view); if (view === 'pose') { fig.mover.t = POSES[recipe.pose]?.look ?? 0; fig.mover.fade = 1; } else fig.mover.pose = null; if (tune) { fig.mover.keep(workOf('play:' + recipe.plays).doing); fig.update(.6); } fig.update(0); sized(w, h); aim(mid, span, w, h, .08); shoot(fig, turn, to, w, h); fig.dispose(); },
    /** a party member's picture from their walk sheet, whoever they are made by, with their beast where all of them is seen; false for somebody's own drawing */
    async figure(sheet, view, to, w, h) { if (plainBeastOf(sheet)) return this.foe({ png: sheet }, to, w, h); const [png, name] = splitPet(sheet), cast = name && view === 'whole' ? await import('../../board3d/casting.js') : null; if (gone) return false; if (cast && name.startsWith('=')) return this.foe({ name: name.slice(1), id: name }, to, w, h); const f = standIn(png); if (!f) return false;
      const role = cast?.rolesFor({ pet: name }), pet = role && cast.bodyOf(role, .6); if (pet) { const s = petSize(pet, Math.min(1.5, role.long)); pet.root.scale.setScalar(s.k); f.root.position.x = -.16; pet.root.position.set(.36, 0, .35); pet.root.rotation.y = -.35; pet.update(.4, 0); S.add(pet.root); }
      const [mid, span, turn] = frameOf({ headK: 1, tall: 1, ...f.figure.who }, view); f.step(.4, 0, 0); f.root.rotation.y = turn; sized(w, h); aim(mid, span, w, h, .06); S.add(f.root); draw(); S.remove(f.root); if (pet) { S.remove(pet.root); pet.dispose(); } if (gone) { f.drop(); return false; } to.clearRect(0, 0, w, h); to.drawImage(canvas, 0, 0, w, h); f.drop(); return true; },
    /** a foe's picture, drawn as the fight draws them (who: see rolesFor): a person's head, all of a creature. False when there is no 3D body for it. */
    async foe(who, to, w, h) { const [{ rolesFor, bodyOf }] = await Promise.all([import('../../board3d/casting.js'), assetPacksReady()]); if (gone) return false; const role = rolesFor(who); if (!role) return false; if (role.party) return this.figure(role.party, 'token', to, w, h);
      const fig = bodyOf(role, .4); if (!fig) return false; fig.update(.4, 0); let turn = .6; sized(w, h);
      // a beast fills the picture: drawn small in a wide view first, to see where it ends once it stands
      if (role.beast) { const s = new THREE.Box3().setFromBufferAttribute(fig.g.attributes.position).getSize(new THREE.Vector3()).multiplyScalar(fig.who.tall), n = 96, wide = Math.max(s.x, s.y, s.z) * 3.2, probe = document.createElement('canvas'); probe.width = probe.height = n; const p = probe.getContext('2d', { willReadFrequently: true });
        sized(n, n); aim(0, wide, n, n, .16); shoot(fig, turn, p, n, n); const d = p.getImageData(0, 0, n, n).data; let [l, r, t, b] = [n, 0, n, 0]; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (d[(y * n + x) * 4 + 3] > 40) { l = Math.min(l, x); r = Math.max(r, x + 1); t = Math.min(t, y); b = Math.max(b, y + 1); }
        const m = wide / n, span = Math.max((b - t) * 1.1, (r - l) * 1.06 * h / w) * m; sized(w, h); aim((n / 2 - (t + b) / 2) * m, span, w, h, .16); const mx = ((l + r) / 2 - n / 2) * m; cam.left += mx; cam.right += mx; cam.updateProjectionMatrix(); }
      else { const [mid, span, t] = frameOf(fig.who, 'token'); turn = t; aim(mid, span, w, h, .06); }
      shoot(fig, turn, to, w, h); fig.dispose(); return !gone; },
    /** The walk sheet as a PNG data URL with the recipe inside: rows down, left, right, up; step, stand, step. */
    sheet(recipe) { const who = { ...figureOf(recipe), still: 'still0', pose: undefined }, fig = new Solo(who, { q: .7 }), out = document.createElement('canvas'), [w, h] = CELL; out.width = w * 3; out.height = h * 4; const to = out.getContext('2d', { willReadFrequently: true });
      const row = () => Object.values(TURNS).forEach((turn, y) => [.12, null, .62].forEach((t, x) => { t === null ? fig.update(0) : fig.at('walk', t); shoot(fig, turn, to, w, h, x * w, y * h); }));
      sized(w, h); let tall = TALLEST, mid = TALLEST / 2 - .08; aim(mid, tall, w, h); row();
      // wings, horns and long weapons that would be cut off: step back far enough for all twelve pictures
      const cut = () => { for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) { const d = to.getImageData(x * w, y * h, w, h).data; for (let i = 0; i < h; i++) if (d[(i * w + 0) * 4 + 3] || d[(i * w + w - 1) * 4 + 3]) return true; for (let i = 0; i < w; i++) if (d[i * 4 + 3]) return true; } return false; };
      for (let n = 0; n < 9 && cut(); n++) { tall *= 1.12; mid = tall / 2 - .08; aim(mid, tall, w, h); row(); }
      fig.dispose(); return writeRecipe(out.toDataURL('image/png'), recipe); },
    dispose() { canvas.removeEventListener('webglcontextlost', lost); R.dispose(); R.forceContextLoss(); },
  };
}
