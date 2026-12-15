#!/usr/bin/env python3
"""Set C pixel textures. Run with the art-tools Python; --check never writes.

All drawing happens at delivery resolution. Analytic fields select flat palette
entries, never interpolated colours. No blur, dithering or texture lighting.
Only preview spheres use lighting, and previews are clearly named review_*.
"""

import argparse
import hashlib
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "codex" / "space"
NEAREST = Image.Resampling.NEAREST
TAU = np.pi * 2


def palette(*colours):
    return np.array([tuple(bytes.fromhex(c)) for c in colours], dtype=np.uint8)


def globe_grid():
    """Duplicate longitude endpoints; identical solid pole rows avoid pinching."""
    lon, lat = np.meshgrid(np.linspace(-np.pi, np.pi, 128),
                           np.linspace(np.pi / 2, -np.pi / 2, 64))
    xyz = np.stack((np.cos(lat) * np.cos(lon), np.sin(lat),
                    np.cos(lat) * np.sin(lon)), axis=-1)
    return lon, lat, xyz


LON, LAT, XYZ = globe_grid()


def relief(seed, detail=1.0):
    """Spherical, low-frequency landforms; no independent random pixel noise."""
    rng = np.random.default_rng(seed)
    result = np.zeros(LON.shape)
    for frequency, amplitude, count in [(2.8, 1, 5), (7, .31, 4), (17, .08 * detail, 3)]:
        for _ in range(count):
            direction = rng.normal(size=3)
            direction /= np.linalg.norm(direction)
            result += amplitude * np.sin(XYZ @ direction * frequency + rng.uniform(0, TAU))
    return (result - result.mean()) / result.std()


def angular_distance(longitude, latitude):
    a, b = np.radians([longitude, latitude])
    centre = [np.cos(b) * np.cos(a), np.sin(b), np.cos(b) * np.sin(a)]
    return np.arccos(np.clip(XYZ @ centre, -1, 1))


def plate_edges(seed, count):
    """Distance to spherical plate boundaries, independent of plate spacing."""
    rng = np.random.default_rng(seed)
    centres = rng.normal(size=(count, 3))
    centres /= np.linalg.norm(centres, axis=1)[:, None]
    scores = XYZ @ centres.T
    nearest = np.argsort(scores, axis=-1)[..., -2:]
    best = np.take_along_axis(scores, nearest, axis=-1)
    separation = np.linalg.norm(centres[nearest[..., 1]] - centres[nearest[..., 0]], axis=-1)
    return (best[..., 1] - best[..., 0]) / separation


def finish_planet(indices, colours, pole):
    indices[np.abs(LAT) > 1.48] = pole
    result = colours[indices]
    result[:, -1] = result[:, 0]
    return Image.fromarray(result)


def planets():
    result = {}
    land = relief(17)
    # Two water depths, three land biomes, one ice colour; no baked clouds.
    colours = palette("244b60", "397780", "46694f", "82905a", "baae79", "e2d6bc")
    idx = np.zeros(LON.shape, dtype=np.uint8)
    idx[land > -.48] = 1
    idx[land > -.13] = 2
    idx[(land > .22) & (relief(29) > -.35)] = 3
    idx[(land > .7) & (np.abs(LAT) < .48)] = 4
    idx[np.abs(LAT) > 1.27 + .06 * land] = 5
    result["planet_terran"] = finish_planet(idx, colours, 5)

    # Sand seas and mesa provinces. Contours describe geology, not illumination.
    dunes = np.sin(20 * XYZ[..., 1] + 4 * XYZ[..., 0] + 1.8 * relief(41))
    terrain = relief(44)
    colours = palette("68535c", "965f4e", "b78258", "c99c69", "ddba86", "e2d6bc")
    idx = np.full(LON.shape, 3, dtype=np.uint8)
    idx[terrain < -.6] = 2
    idx[terrain < -1.14] = 1
    idx[terrain < -1.65] = 0
    idx[(terrain > -.4) & (dunes > .66)] = 4
    idx[(terrain > .9) & (dunes < -.6)] = 2
    idx[np.abs(LAT) > 1.3 + .05 * terrain] = 5
    result["planet_desert"] = finish_planet(idx, colours, 5)

    ice = relief(68)
    crack = plate_edges(72, 15)
    colours = palette("496978", "6b919b", "9ebcbd", "c8d8cf", "e9e3cb")
    idx = np.full(LON.shape, 3, dtype=np.uint8)
    idx[ice < -.7] = 2
    idx[ice > .65] = 4
    idx[(crack < .037) & (np.abs(LAT) < 1.3)] = 2
    idx[(crack < .017) & (np.abs(LAT) < 1.3)] = 1
    idx[(crack < .017) & (ice < -.6) & (np.abs(LAT) < 1.1)] = 0
    result["planet_ice"] = finish_planet(idx, colours, 4)

    # Geodesic plates make connected, irregular lava rifts, with broad cooled seas.
    gap = plate_edges(83, 17)
    rock = relief(87)
    colours = palette("302e3c", "49404a", "665052", "a65442", "d4814c", "ecc17e")
    idx = np.zeros(LON.shape, dtype=np.uint8)
    idx[rock > -.25] = 1
    idx[rock > .75] = 2
    hot = (gap < .065) & (rock > -.8)
    idx[hot] = 3
    idx[hot & (gap < .033)] = 4
    idx[hot & (gap < .010)] = 5
    result["planet_lava"] = finish_planet(idx, colours, 1)

    colours = palette("57535e", "757079", "918a88", "aaa394", "c1b6a1", "d3c7ac")
    stone = relief(105)
    idx = np.full(LON.shape, 3, dtype=np.uint8)
    idx[stone < -.25] = 2
    idx[stone < -1.05] = 1
    # Angular radii retain circular craters on a sphere, even at high latitude.
    for lon, lat, radius in [(-164, 24, .20), (-124, -35, .13), (-98, 12, .29),
                             (-60, 53, .16), (-42, -20, .22), (2, 17, .16),
                             (29, -44, .26), (58, 38, .32), (100, -8, .14),
                             (128, -43, .18), (155, 44, .13), (168, -4, .31)]:
        d = angular_distance(lon, lat)
        idx[(d < radius + .035) & (d >= radius)] = 4
        idx[d < radius] = 1
        idx[d < radius - .055] = 2
        if radius > .25:
            idx[d < .045] = 3
    result["planet_barren"] = finish_planet(idx, colours, 3)

    for name, shift, colours in [
        ("planet_gas_a", 0., palette("765762", "a57467", "c39477", "d7b48b", "e2d6bc", "895a53")),
        ("planet_gas_b", 1.3, palette("4b586e", "69778c", "8caaa9", "b8c5b6", "dfdbc4", "796e92")),
    ]:
        warp = LAT + .04 * np.cos(LAT) ** 2 * (
            np.sin(4 * LON + 7 * LAT + shift) + .5 * np.sin(9 * LON - 5 * LAT))
        # Latitude belts are material regions, not a continuous colour ramp.
        bands = np.floor((warp + np.pi / 2) * 11).astype(int)
        pattern = np.array([2, 3, 3, 4, 2, 1, 1, 2, 3, 4, 3, 2, 0, 1, 2, 3, 2])
        idx = pattern[bands % len(pattern)].astype(np.uint8)
        for cx, cy, rx, ry in [(35, -17, .40, .14), (-113, 28, .23, .10)]:
            if shift:
                cx += 36
                cy *= -1
            dx = (LON - np.radians(cx) + np.pi) % TAU - np.pi
            dy = LAT - np.radians(cy)
            ellipse = (dx / rx) ** 2 + (dy / ry) ** 2
            idx[ellipse < 1.3] = 3
            idx[ellipse < .95] = 1 if not shift else 5
            idx[ellipse < .52] = 2
            idx[(ellipse < .18) & (dy > -.02)] = 3
        idx[np.abs(LAT) > 1.35] = 2
        result[name] = finish_planet(idx, colours, 2)

    colours = palette("263d58", "315d73", "49898f", "80b0aa", "bdb68a", "e2d6bc")
    sea = relief(133)
    idx = np.zeros(LON.shape, dtype=np.uint8)
    idx[sea > -.6] = 1
    idx[sea > .55] = 2
    idx[sea > 1.4] = 3
    idx[sea > 2.12] = 4
    idx[np.abs(LAT) > 1.36 + .03 * sea] = 5
    result["planet_ocean"] = finish_planet(idx, colours, 5)
    return result


def hull(dark=False, windows=False):
    # Asymmetric panel lengths break the grid; bevels are one pixel only.
    colours = palette("59616a", "90968f", "b4b6a7", "d1cbb6", "e2d6bc", "eac58c")
    if dark:
        colours = palette("2d3543", "424c59", "5b6870", "7b8586", "a5a89a", "eac58c")
    idx = np.full((32, 32), 2, dtype=np.uint8)
    for y, cuts in [(2, [-5, 12, 27, 38]), (10, [-10, 5, 24, 39]),
                    (18, [-5, 16, 29, 40]), (26, [-9, 8, 24, 39])]:
        idx[y] = 0
        idx[y + 1] = 3
        for x in cuts:
            if 0 <= x < 32:
                idx[np.arange(y + 1, y + 8) % 32, x] = 0
                if x + 1 < 32:
                    idx[np.arange(y + 2, y + 8) % 32, x + 1] = 1
                if x + 3 < 31:
                    idx[y + 3, x + 3] = 4
    # A recessed access hatch and a quiet service marking, without perspective.
    idx[13:17, 9:19] = 1
    idx[13, 9:19] = 0
    idx[13:17, 9] = 0
    idx[16, 10:19] = 3
    idx[14:16, 17] = 4
    idx[22, 20:24] = 3
    if windows:
        # 2 x 2 windows and 7-pixel pitch suit 24 texels/world-unit hulls.
        for y in (5, 21):
            idx[y - 1:y + 3, :] = 0
            idx[y + 3, :] = 3
            for x in (3, 10, 17, 24):
                idx[y:y + 2, x:x + 2] = 5
    idx[:, -1] = idx[:, 0]
    idx[-1] = idx[0]
    return Image.fromarray(colours[idx])


def solar():
    colours = palette("343c56", "485574", "617691", "869aa5", "b4b6a7")
    idx = np.full((16, 32), 1, dtype=np.uint8)
    idx[1::4, :] = 0
    idx[:, 1::8] = 4
    idx[2::4, :] = 2
    idx[:, 2::8] = 3
    idx[:, -1] = idx[:, 0]
    idx[-1] = idx[0]
    return Image.fromarray(colours[idx])


def ring():
    # U = angle around the ring; V = inner to outer radius. Clear edge rows.
    colours = palette("00000000", "776d7548", "b4a59080", "dfccaaa8")
    idx = np.zeros((8, 128), dtype=np.uint8)
    idx[1] = 1
    idx[2] = 3
    idx[3] = 2
    idx[5] = 2
    idx[6] = 1
    return Image.fromarray(colours[idx])


def torus_grid():
    return np.meshgrid(np.linspace(0, TAU, 128), np.linspace(0, TAU, 128))


def starfield():
    colours = palette("080e1a", "0a111d", "0d1521", "566475", "99acb3", "e2d6bc")
    x, y = torus_grid()
    dust = np.sin(x + .75 * np.sin(y)) + .45 * np.cos(2 * y - x)
    idx = np.zeros((128, 128), dtype=np.uint8)
    idx[dust > 1.12] = 1
    idx[dust > 1.35] = 2
    rng = np.random.default_rng(209)
    occupied = np.zeros(idx.shape, dtype=bool)
    # Sparse, separated stars; randomness places objects, never noise dithering.
    for colour, count in [(5, 4), (3, 112), (4, 33), (5, 12)]:
        placed = 0
        while placed < count:
            px, py = rng.integers(3, 124, 2)
            if occupied[py - 3:py + 4, px - 3:px + 4].any():
                continue
            size = 2 if colour == 5 and count == 4 else 1
            idx[py:py + size, px:px + size] = colour
            occupied[py:py + size, px:px + size] = True
            placed += 1
    idx[:, -1] = idx[:, 0]
    idx[-1] = idx[0]
    return Image.fromarray(colours[idx])


def nebula(violet=False):
    x, y = torus_grid()
    phase = 1.7 if violet else 0.
    # Two winding ribbons, eaten into by large periodic voids. Three ink steps.
    distance = np.abs(np.sin(y - x + .9 * np.sin(x + phase) + .65 * np.sin(2 * y)
                             + .18 * np.sin(3 * x - y)))
    body = 1 - distance
    body += .13 * np.sin(3 * x + 2 * y + phase) + .06 * np.cos(8 * x - 5 * y)
    body -= .12 * (1 + np.cos(x + y + phase))
    idx = np.zeros(x.shape, dtype=np.uint8)
    idx[body > .48] = 1
    idx[body > .70] = 2
    idx[body > .92] = 3
    colours = palette("00000000", "34475638", "537d8464", "9db2a88c")
    if violet:
        colours = palette("00000000", "493e5b38", "84627c64", "c3a2978c")
    idx[:, -1] = idx[:, 0]
    idx[-1] = idx[0]
    return Image.fromarray(colours[idx])


def build():
    result = planets()
    result.update(ring=ring(), hull_light=hull(), hull_dark=hull(dark=True),
                  hull_lights=hull(dark=True, windows=True), solar=solar(),
                  starfield=starfield(), nebula_a=nebula(), nebula_b=nebula(True))
    return {f"space_{name}.png": im for name, im in result.items()}


def validate(textures, disk=False):
    specs = {f"space_planet_{name}.png": ((128, 64), "RGB") for name in
             ["terran", "desert", "ice", "lava", "barren", "gas_a", "gas_b", "ocean"]}
    specs.update({f"space_hull_{name}.png": ((32, 32), "RGB") for name in ["light", "dark", "lights"]})
    specs.update({"space_solar.png": ((32, 16), "RGB"), "space_ring.png": ((128, 8), "RGBA"),
                  "space_starfield.png": ((128, 128), "RGB"),
                  "space_nebula_a.png": ((128, 128), "RGBA"), "space_nebula_b.png": ((128, 128), "RGBA")})
    records = []
    assert textures.keys() == specs.keys(), "Set C inventory"
    for name, expected in textures.items():
        im = Image.open(OUT / name) if disk else expected
        a = np.array(im)
        assert (im.size, im.mode) == specs[name], name
        assert np.array_equal(a[:, 0], a[:, -1]), f"{name}: longitude/U seam"
        assert np.array_equal(a[0], a[-1]), f"{name}: latitude/V seam"
        colours = np.unique(a.reshape(-1, a.shape[-1]), axis=0)
        assert 3 <= len(colours) <= 6, f"{name}: palette size {len(colours)}"
        if "planet_" in name:
            assert im.size == (128, 64) and im.mode == "RGB"
            assert np.all(a[0] == a[0, 0]) and np.all(a[-1] == a[-1, 0]), name
        if im.mode == "RGBA":
            assert np.all(a[a[..., 3] == 0, :3] == 0), name
            alphas = np.unique(a[..., 3])
            assert len(alphas) == 4 and alphas[0] == 0 and alphas[-1] < 255, name
        if disk:
            assert np.array_equal(a, np.array(expected)), f"{name}: regeneration mismatch"
        records.append(dict(file=name, dimensions=list(im.size), mode=im.mode,
                            colours=len(colours), edge_match="U and V",
                            sha256=hashlib.sha256(a.tobytes()).hexdigest()))
    return records


def canvas(size, title):
    im = Image.new("RGB", size, "#202832")
    ImageDraw.Draw(im).text((20, 14), title, fill="#e2d6bc", font=ImageFont.load_default(size=20))
    return im


def label(im, xy, text):
    ImageDraw.Draw(im).text(xy, text, fill="#e2d6bc", font=ImageFont.load_default(size=14))


def paste_texture(sheet, im, xy, scale=8):
    if im.mode == "RGBA":
        # Native-grid checker; nearest enlargement preserves each source pixel.
        yy, xx = np.indices((im.height, im.width))
        board = np.where(((xx // 4 + yy // 4) % 2)[..., None],
                         [33, 42, 53, 255], [53, 61, 71, 255]).astype(np.uint8)
        im = Image.alpha_composite(Image.fromarray(board), im).convert("RGB")
    sheet.paste(im.resize((im.width * scale, im.height * scale), NEAREST), xy)


def sphere(texture, yaw, size=96):
    """Inspection only: nearest UV sampling and three-step external lighting."""
    y, x = np.mgrid[:size, :size]
    x = (x + .5 - size / 2) / (size / 2 - 1)
    y = -(y + .5 - size / 2) / (size / 2 - 1)
    valid = x * x + y * y <= 1
    z = np.sqrt(np.maximum(0, 1 - x * x - y * y))
    # 18-degree axial tilt shows polar UV behaviour.
    tilt = np.radians(18)
    sy = y * np.cos(tilt) + z * np.sin(tilt)
    sz = z * np.cos(tilt) - y * np.sin(tilt)
    lon = np.arctan2(x, sz) + yaw
    lat = np.arcsin(np.clip(sy, -1, 1))
    u = np.rint(((lon + np.pi) % TAU) / TAU * 127).astype(int)
    v = np.rint((np.pi / 2 - lat) / np.pi * 63).astype(int)
    rgb = np.array(texture)[v, u].astype(float)
    lighting = -.4 * x + .55 * y + .72 * z
    factor = np.where(lighting > .55, 1, np.where(lighting > .05, .77, .52))
    rgb *= factor[..., None]
    rgba = np.dstack((rgb.astype(np.uint8), valid.astype(np.uint8) * 255))
    return Image.fromarray(rgba)


def reviews(textures):
    sheets = {}
    names = [name for name in textures if "planet_" in name]
    for page in range(2):
        sheet = canvas((2108, 1140), "SET C / PLANET MAPS / native pixels x8 / unlit albedo")
        for i, name in enumerate(names[page * 4:page * 4 + 4]):
            px, py = 20 + i % 2 * 1044, 65 + i // 2 * 540
            label(sheet, (px, py - 22), name)
            paste_texture(sheet, textures[name], (px, py))
        sheets[f"space_review_planets_{page + 1}.png"] = sheet

    sheet = canvas((1220, 1110), "SET C / MATERIALS / x8 / reference crops at identical pixel scale")
    entries = [("REF plaster_cream / 32px crop", Image.open(ROOT / "assets/m/plaster_cream.png").crop((0, 0, 32, 32))),
               ("REF roof_terra / 32px crop", Image.open(ROOT / "assets/m/roof_terra.png").crop((0, 0, 32, 32))),
               ("space_hull_light.png", textures["space_hull_light.png"]),
               ("space_hull_dark.png", textures["space_hull_dark.png"])]
    for i, (name, im) in enumerate(entries):
        px = 20 + i * 300
        label(sheet, (px, 52), name)
        paste_texture(sheet, im, (px, 80))
    for i, name in enumerate(["hull_lights", "solar"]):
        px = 20 + i * 300
        label(sheet, (px, 370), f"space_{name}.png")
        paste_texture(sheet, textures[f"space_{name}.png"], (px, 398))
    label(sheet, (620, 370), "Hull repeat 2 x 2 / x8")
    tiled = Image.fromarray(np.tile(np.array(textures["space_hull_light.png"]), (2, 2, 1)))
    paste_texture(sheet, tiled, (620, 398))
    label(sheet, (20, 940), "space_ring.png / U = angle, V = radius / alpha over checker")
    paste_texture(sheet, textures["space_ring.png"], (20, 968))
    label(sheet, (20, 1060), "2 x 2 windows / 1px bevels / all texture edges match exactly")
    sheets["space_review_materials.png"] = sheet

    sheet = canvas((1180, 950), "SET C / SPHERES / four longitudes / preview-only three-step lighting")
    for i, name in enumerate(names):
        px, py = 20 + i % 2 * 580, 76 + i // 2 * 215
        label(sheet, (px, py - 25), name)
        for j in range(4):
            globe = sphere(textures[name], j * np.pi / 2, 64).resize((128, 128), NEAREST)
            sheet.paste(globe, (px + 140 * j, py), globe)
    sheets["space_review_spheres.png"] = sheet

    # Full x8 sky details plus 2x2 repeats (x2) and alpha on two backgrounds.
    for short in ["starfield", "nebula_a", "nebula_b"]:
        im = textures[f"space_{short}.png"]
        sheet = canvas((1596, 1160), f"SET C / {short.upper()} / x8 left / 2 x 2 repeat at x2 right")
        paste_texture(sheet, im, (20, 60))
        tiled = Image.fromarray(np.tile(np.array(im), (2, 2, 1)))
        paste_texture(sheet, tiled, (1064, 60), 2)
        if im.mode == "RGBA":
            base = textures["space_starfield.png"].convert("RGBA")
            paste_texture(sheet, Image.alpha_composite(base, im).convert("RGB"), (1064, 620), 4)
            label(sheet, (1064, 594), "Alpha over starfield / x4")
        sheets[f"space_review_{short}.png"] = sheet
    return sheets


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Validate saved textures against a fresh in-memory build; write nothing")
    args = parser.parse_args()
    textures = build()
    records = validate(textures, disk=args.check)
    if args.check:
        print("PASS: 16 textures; exact dimensions, modes, 3-6 colours, U/V seams, poles, alpha and deterministic pixels.")
        return
    OUT.mkdir(parents=True, exist_ok=True)
    for name, im in {**textures, **reviews(textures)}.items():
        im.save(OUT / name, optimize=False)
    validate(textures, disk=True)
    (OUT / "space_validation.json").write_text(json.dumps({
        "generator": "../gen/space_generate.py", "pixel_checks": "passed", "textures": records,
        "scope": "Texture pixels only; preview spheres do not replace in-engine validation."
    }, indent=2) + "\n")
    print(f"Wrote {len(textures)} textures, 7 review sheets and space_validation.json to {OUT}")


if __name__ == "__main__":
    main()
