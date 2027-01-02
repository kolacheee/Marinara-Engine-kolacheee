/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
// Pictures of the Overworld's art lent to a world maker (capabilityProps.ui.openArtPreviews): what each built-in piece
// looks like, and what a model or a picture of the player's would look like in its place. One small renderer draws
// every picture onto the caller's own canvas.
import * as THREE from "three";
import {
  ASSET_KEY_NAMES,
  ASSET_KEY_STYLES,
  ASSET_PACK_KINDS,
  parseAssetPack,
  readAssetKey,
  worldPlainAnimal,
} from "@marinara-engine/shared";
import { builtIns, readAssetModel } from "./asset-packs.js";

const M_BASES = ["/hd2d/assets/m/", "/overworld3d/m/"];
const picture = (src) =>
  new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });

/** The Engine's own piece, or null when it has no picture to show (a building is only drawn on its street). */
async function builtIn(kind, name, style) {
  if (kind === "creature") {
    const { bodyOf, rolesFor } = await import("./board3d/casting.js");
    return builtIns(() => {
      const body = bodyOf(rolesFor({ creature: name, name: name.replaceAll("-", " "), kit: "high_fantasy" }), 0.5);
      if (!body) return null;
      body.update(0.4, 0);
      return {
        root: body.root,
        box:
          body.who.rig &&
          new THREE.Box3()
            .setFromBufferAttribute(body.g.attributes.position)
            .applyMatrix4(new THREE.Matrix4().makeScale(body.who.tall, body.who.tall, body.who.tall)),
        person: !body.who.rig,
        dispose: () => body.dispose(),
      };
    });
  }
  if (kind === "underground") {
    const { buildPiece } = await import("./dungeon3d/underground/index.js");
    const { styleOf, UNDERGROUND_STYLES } = await import("./dungeon3d/underground/styles.js");
    const root = builtIns(() => buildPiece(name, { style: styleOf(style ?? UNDERGROUND_STYLES[0].id) }));
    return root && { root };
  }
  if (kind !== "prop" && kind !== "furniture") return null;
  const models = await import("./hd2d/models.js");
  const kits = await import("./hd2d/kits.js");
  const kit = !style || style === "medieval" || style === "twenties" ? null : style;
  if (kind === "prop") {
    if (models.GLB_NAMES.includes(name) && !models.HASGLB(name)) await models.preloadGLB([name]);
    const root = builtIns(() => (models.HASGLB(name) ? models.cloneGLB(name) : models.build(name, 1)));
    return root && { root };
  }
  const [{ furniturePiece }] = await Promise.all([
    import("./hd2d/interior3d.js"),
    models.preloadGLB(
      [...(kit ? kits.kitModels(kit) : models.GLB_NAMES.filter((each) => !each.startsWith("kit_")))].filter(
        (each) => !models.HASGLB(each),
      ),
    ),
  ]);
  const root = builtIns(() => furniturePiece(kit, name, 2, /bed|table|counter|bar/u.test(name) ? 2 : 1));
  return root && { root };
}

export async function openArtPreviews() {
  globalThis.HD2D_ASSETS ??= "/hd2d/assets/";
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.setPixelRatio(1);
  const scene = new THREE.Scene(),
    camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 100),
    sun = new THREE.DirectionalLight(0xfff1dc, 2.6);
  sun.position.set(2, 4, 3);
  scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x8a7a66, 1.7), sun);
  let closed = false;
  // one picture at a time, since they share the renderer: the maker's own first, then in the order asked for
  const asked = [];
  let drawing = false;
  const loose = new Map(); // a model file read once, by its data

  const shoot = (canvas, { root, box: given, person }, angle) => {
    const turned = new THREE.Group();
    turned.add(root);
    scene.add(turned);
    turned.updateMatrixWorld(true);
    const box = person
      ? new THREE.Box3(new THREE.Vector3(-0.6, 0, -0.4), new THREE.Vector3(0.6, 2.05, 0.4))
      : given || new THREE.Box3().setFromObject(root);
    const ball = box.getBoundingSphere(new THREE.Sphere()),
      r = Math.max(0.05, ball.radius);
    root.position.x -= ball.center.x;
    root.position.z -= ball.center.z;
    turned.rotation.y = angle;
    const { width: w, height: h } = canvas,
      half = r * 0.98,
      wide = (half * w) / h;
    Object.assign(camera, { left: -wide, right: wide, top: half, bottom: -half, near: 0.01, far: r * 8 });
    camera.position.set(0, ball.center.y + r * 1.6, r * 3.4);
    camera.lookAt(0, ball.center.y, 0);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    renderer.render(scene, camera);
    scene.remove(turned);
    const to = canvas.getContext("2d");
    to.clearRect(0, 0, w, h);
    to.drawImage(renderer.domElement, 0, 0);
  };
  const flat = (canvas, image) => {
    const to = canvas.getContext("2d"),
      { width: w, height: h } = canvas,
      k = Math.min(w / image.width, h / image.height);
    to.clearRect(0, 0, w, h);
    to.imageSmoothingEnabled = k < 1;
    to.drawImage(image, (w - image.width * k) / 2, (h - image.height * k) / 2, image.width * k, image.height * k);
  };

  const eye = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
  /** A building's rooms as its maker drew them, seen from over the street with the near walls cut low. */
  const drawRooms = async (canvas, { rooms, kit, angle = 0 }) => {
    const [{ buildInterior }, { planByHand }, kits, models] = await Promise.all([
      import("./hd2d/interior3d.js"),
      import("./hd2d/rooms-by-hand.js"),
      import("./hd2d/kits.js"),
      import("./hd2d/models.js"),
      (await import("./asset-packs.js")).assetPacksReady(),
    ]);
    const set = kits.interiorKitFor(kit?.family ?? undefined, kit?.id);
    const wanted = [...(set ? kits.kitModels(set) : models.GLB_NAMES.filter((each) => !each.startsWith("kit_")))];
    await models.preloadGLB(wanted.filter((each) => !models.HASGLB(each)));
    if (closed) return false;
    const plan = planByHand(rooms),
      built = buildInterior(plan, { kit: set, day: true, shadows: true });
    for (const [, level] of built.levels) {
      level.g.visible = true;
      // the back wall stands, unless it is looked at from behind
      for (const each of level.cut)
        if (each.low && (each.over || each.z > 0.01 || Math.cos(angle) < 0.6))
          [each.full.visible, each.low.visible] = [false, true];
    }
    const { width: w, height: h } = canvas,
      mid = new THREE.Vector3(plan.Wi / 2, 0.4, plan.Di / 2);
    eye.aspect = w / h;
    const reach =
      Math.max(plan.Di * 0.8 + 1.6, (plan.Wi + 1.4) / 2 / eye.aspect) / Math.tan((eye.fov * Math.PI) / 360) +
      plan.Di * 0.25;
    eye.position.set(
      mid.x + Math.sin(angle) * reach * 0.55,
      mid.y + reach * 0.83,
      mid.z + Math.cos(angle) * reach * 0.55,
    );
    eye.lookAt(mid);
    eye.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    for (const wait of [0, 300]) {
      if (wait) await new Promise((resolve) => setTimeout(resolve, wait));
      if (closed) break;
      renderer.render(built.scene, eye);
      const to = canvas.getContext("2d");
      to.clearRect(0, 0, w, h);
      to.drawImage(renderer.domElement, 0, 0);
    }
    built.scene.traverse((each) => each.geometry?.dispose?.());
    return !closed;
  };

  let people = null;
  /** Somebody of the world as they walk its towns: made from their name and what is said of how they look. */
  const drawPerson = async (canvas, { person: { name, words = "", sex, figure, told, people: others }, kit }) => {
    const [{ studio }, { personSheet }, { figureLook, withFigure }, { figureKit }] = await Promise.all([
      import("./hd2d/folk3d/studio.js"),
      import("./person-sheet.js"),
      import("./figure-look.js"),
      import("./party-sprite-member.js"),
    ]);
    const fem = sex === "woman" ? true : sex === "man" ? false : undefined;
    const game = { brief: { premise: "", peoples: [] }, edits: { addedPeople: others ?? [] } };
    const plain = told && !figure ? worldPlainAnimal(game, told) : undefined;
    const about = { ...withFigure(figureLook(words, fem), figure, plain), ...(fem === undefined ? {} : { fem }) };
    const sheet = personSheet(figureKit(kit?.id, kit?.family), name, about);
    if (closed || !sheet) return false;
    people ??= studio();
    const to = canvas.getContext("2d");
    to.clearRect(0, 0, canvas.width, canvas.height);
    return people.figure(sheet, "whole", to, canvas.width, canvas.height);
  };

  const draw = async (canvas, { key, data, angle = 0.6, ...piece }) => {
    const read = readAssetKey(key);
    if (!read || closed) return false;
    if (ASSET_PACK_KINDS[read.kind] === "image") {
      let image = data ? await picture(data) : null;
      if (!data) for (const base of M_BASES) image ??= await picture(base + read.name + ".png");
      if (!image || closed) return false;
      flat(canvas, image);
      return true;
    }
    let made;
    if (data) {
      const id = data + "\n" + (piece.turn ?? 0);
      if (!loose.has(id)) {
        if (loose.size > 8) loose.delete(loose.keys().next().value);
        loose.set(id, await readAssetModel(data, { turn: piece.turn }));
      }
      made = { root: loose.get(id).root };
      made.root.position.set(0, 0, 0);
    } else made = await builtIn(read.kind, read.name, read.style);
    if (!made || closed) return false;
    // textures of the built-ins come in after the model: a second look once they have
    shoot(canvas, made, angle);
    if (!data) {
      await new Promise((resolve) => setTimeout(resolve, 250));
      if (closed) return false;
      made.root.position.set(0, 0, 0);
      shoot(canvas, made, angle);
    }
    made.dispose?.();
    return true;
  };

  const work = async () => {
    if (drawing) return;
    drawing = true;
    await Promise.resolve();
    while (asked.length) {
      const own = asked.findIndex(({ piece }) => piece.data || piece.rooms || piece.person);
      const [{ canvas, piece, done }] = asked.splice(Math.max(0, own), 1);
      // (a picture scrolled or clicked away before its turn is never drawn)
      done(
        canvas.isConnected === false
          ? false
          : await (piece.rooms ? drawRooms : piece.person ? drawPerson : draw)(canvas, piece).catch((error) => {
              console.warn("[art preview]", piece?.key, error);
              return false;
            }),
      );
    }
    drawing = false;
  };

  return {
    kinds: Object.fromEntries(
      Object.keys(ASSET_PACK_KINDS).map((kind) => [
        kind,
        { takes: ASSET_PACK_KINDS[kind], names: [...ASSET_KEY_NAMES[kind]], styles: [...ASSET_KEY_STYLES[kind]] },
      ]),
    ),
    draw: (canvas, piece) =>
      new Promise((done) => {
        asked.push({ canvas, piece, done });
        void work();
      }),
    drawRooms: (canvas, look) =>
      new Promise((done) => {
        asked.push({ canvas, piece: look, done });
        void work();
      }),
    drawPerson: (canvas, { kit, ...person }) =>
      new Promise((done) => {
        asked.push({ canvas, piece: { person, kit }, done });
        void work();
      }),
    check: (pack) => {
      const read = parseAssetPack(pack);
      return read.ok ? { ok: true, notes: read.notes } : { ok: false, issues: read.issues };
    },
    async refresh() {
      await (await import("./asset-packs.js")).assetPacksChanged();
    },
    close() {
      closed = true;
      loose.clear();
      people?.dispose();
      renderer.dispose();
      renderer.forceContextLoss?.();
    },
  };
}
