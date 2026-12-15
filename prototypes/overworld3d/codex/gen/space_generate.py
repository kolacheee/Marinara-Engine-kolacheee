#!/usr/bin/env python3
"""Set C pixel textures. Run with the art-tools Python; --check never writes.

All drawing happens at delivery resolution. Analytic fields select flat palette
entries, never interpolated colours. No blur, dithering or texture lighting.
Only preview spheres/boxes use lighting; every preview is named review_*.
"""

import argparse
import hashlib
import io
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


def plate_edges(seed, count, warp=0.):
    """Distance to spherical plate boundaries, independent of plate spacing."""
    rng = np.random.default_rng(seed)
    centres = rng.normal(size=(count, 3))
    centres /= np.linalg.norm(centres, axis=1)[:, None]
    # Smooth deformation bends the geology without independent pixel noise.
    points = XYZ.copy()
    if warp:
        points += warp * np.stack((relief(seed + 1), relief(seed + 2), relief(seed + 3)), axis=-1)
        points /= np.linalg.norm(points, axis=-1)[..., None]
    scores = points @ centres.T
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
    crack = plate_edges(72, 11, .13)
    colours = palette("496978", "6b919b", "9ebcbd", "c8d8cf", "e9e3cb")
    idx = np.full(LON.shape, 3, dtype=np.uint8)
    idx[ice < -.7] = 2
    idx[ice > .65] = 4
    frost_gap = relief(66) < .75
    idx[(crack < .045) & frost_gap & (np.abs(LAT) < 1.3)] = 2
    idx[(crack < .025) & frost_gap & (ice < .35) & (np.abs(LAT) < 1.3)] = 1
    idx[(crack < .012) & frost_gap & (ice < -.8) & (np.abs(LAT) < 1.1)] = 0
    result["planet_ice"] = finish_planet(idx, colours, 4)

    # Geodesic plates make connected, irregular lava rifts, with broad cooled seas.
    gap = plate_edges(83, 14, .10)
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
    idx[sea > 1.87] = 4
    idx[np.abs(LAT) > 1.36 + .03 * sea] = 5
    result["planet_ocean"] = finish_planet(idx, colours, 5)
    return result


# Window decks are independent of the much larger structural hull plates.
# Five decks in 32 texels: cyclic pitch 6, 7, 6, 6, 7 (average 6.4).
WINDOW_ROWS = (4, 10, 17, 23, 29)
WINDOW_COLUMNS = tuple(range(2, 30, 3))


def hull(dark=False, windows=False):
    # Blue recesses, cool metal midtones and warmer silver highlights.
    colours = palette("43556b", "859bae", "bacbd4", "d5dedc", "a5baca", "d5af68")
    if dark:
        colours = palette("202e43", "3c5166", "5a7082", "a3b6b9", "4d6379", "d5af68")
    if windows:
        colours[5] = [234, 197, 140]
    idx = np.full((32, 32), 2, dtype=np.uint8)
    # Fixed orthogonal axes; smaller plates subdivide the service bays.
    # No row-wise offsets or shallow courses: the main plate is 17x17.
    right = (np.arange(32) > 20) | (np.arange(32) < 2)
    bottom = (np.arange(32) > 20) | (np.arange(32) < 2)
    idx[3:20, right] = 4
    idx[np.ix_(bottom, np.arange(32) < 11)] = 4
    idx[:, (2, 20)] = 1
    idx[(2, 20), :] = 1
    idx[11, right] = 1
    idx[bottom, 11] = 1
    # Sparse fastener rows and short, one-texel metal edge highlights.
    idx[4, (4, 10, 16)] = 3
    idx[(15, 18, 24, 28), 22] = 3
    idx[3, 6:10] = 3
    idx[21, 13:17] = 3
    plating = idx.copy()

    # Recessed access hatch, clipped corners, hinge blocks and latch.
    idx[7:16, 6:16] = 1
    idx[8:15, 7:15] = 4
    idx[7, 6] = idx[7, 15] = idx[15, 6] = idx[15, 15] = 2
    idx[7, 8:14] = 3
    idx[9:11, 6] = idx[13:15, 6] = 0
    idx[11:13, 13] = 0
    idx[11, 14] = 3

    # Small vent grille in the service bay; two tiny fittings below it.
    idx[5:10, 24:29] = 0
    idx[5:10:2, 24:29] = 1
    idx[5, 24:29] = 3
    idx[14:18, 26:29] = 0
    idx[14:17, 26:28] = 3
    idx[26:29, 15:18] = 0
    idx[26:28, 15:17] = 1
    idx[26, 15:17] = 3

    # One short diagonal hazard tab and a small identification stencil.
    for y in (17, 18):
        for x in range(7, 14):
            idx[y, x] = 5 if (x + y) % 4 < 2 else 0
    idx[24:27, 5] = 3
    idx[24, 6:8] = 3
    idx[26, 7:9] = 3
    if windows:
        # Close-set panes form an uninterrupted illuminated ribbon, with
        # one-texel interior mullions and a wider frame at the repeat joint.
        idx = plating
        for y in WINDOW_ROWS:
            idx[y - 1, :] = 1
            idx[y:y + 2, :] = 0
            for x in WINDOW_COLUMNS:
                idx[y:y + 2, x:x + 2] = 5
        # Machinery stays between the ribbons, not across the glazing.
        idx[13:16, 5:13] = 1
        idx[14, 6:12] = 4
        idx[13, 6:9] = 3
        idx[14, 11] = 0
        idx[13:16, 24:29] = 0
        idx[13:16:2, 24:29] = 3
        idx[7, 5:8] = 3
        idx[26:28, 15:18] = 0
        idx[26, 15:17] = 3
    idx[:, -1] = idx[:, 0]
    idx[-1] = idx[0]
    return Image.fromarray(colours[idx])


def solar():
    # Square photovoltaic cells, with internal fine conductors rather than
    # stepped shingle lips. Every row uses the same fixed column grid.
    colours = palette("17263f", "293f69", "365683", "597d9d", "9aaeb9")
    yy, xx = np.indices((16, 32))
    x, y = (xx - 3) % 8, (yy - 3) % 8
    cell = (x < 7) & (y < 7)
    corner = ((x == 0) | (x == 6)) & ((y == 0) | (y == 6))
    idx = np.where(cell & ~corner, 1, 0).astype(np.uint8)
    # Two fine fingers and one bus line inside each clipped-corner cell.
    idx[cell & ((y == 2) | (y == 4))] = 2
    idx[cell & (x == 3)] = 3
    idx[10, :] = 3
    idx[10, (6, 22)] = 4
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
    # A warped cloud field with branching voids, not identical sine ribbons.
    u = x + .65 * np.sin(y + phase) + .28 * np.sin(2 * y - x)
    v = y + .55 * np.sin(x - phase) - .22 * np.cos(2 * x + y)
    body = (.56 * np.sin(2 * u + v + phase) + .38 * np.cos(3 * u - 2 * v + .7)
            + .24 * np.sin(u - 5 * v + phase) + .12 * np.cos(6 * u + 2 * v)
            + .045 * np.sin(9 * u - 5 * v))
    idx = np.zeros(x.shape, dtype=np.uint8)
    for level, threshold in enumerate(np.quantile(body, [.58, .81, .95]), 1):
        idx[body > threshold] = level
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
    return {f"{name}.png": im for name, im in result.items()}


def validate(textures, disk=False):
    specs = {f"planet_{name}.png": ((128, 64), "RGB") for name in
             ["terran", "desert", "ice", "lava", "barren", "gas_a", "gas_b", "ocean"]}
    specs.update({f"hull_{name}.png": ((32, 32), "RGB") for name in ["light", "dark", "lights"]})
    specs.update({"solar.png": ((32, 16), "RGB"), "ring.png": ((128, 8), "RGBA"),
                  "starfield.png": ((128, 128), "RGB"),
                  "nebula_a.png": ((128, 128), "RGBA"), "nebula_b.png": ((128, 128), "RGBA")})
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


def box(side, roof, width=24, depth=18, height=13, offset=(0, 0)):
    """Orthographic isometric box, nearest UVs at 24 texels per world unit.

    One output pixel per vertical texel. Exactly three lighting values (one per
    face); no shadows are written into the delivery textures.
    """
    result = np.zeros((height + (width + depth) // 2 + 3, width + depth + 3, 4), dtype=np.uint8)
    yy, xx = np.indices(result.shape[:2])
    # Top, left and right parallelograms in screen coordinates.
    faces = [((depth + 1, 1), (width, width / 2), (-depth, depth / 2), roof, width, depth, 1.),
             ((1, depth / 2 + 1), (width, width / 2), (0, height), side, width, height, .80),
             ((width + 1, (width + depth) / 2 + 1), (depth, -depth / 2), (0, height), side, depth, height, .60)]
    for origin, u_axis, v_axis, texture, tw, th, light in faces:
        inverse = np.linalg.inv(np.array([u_axis, v_axis]).T)
        u, v = inverse @ np.stack((xx.ravel() + .5 - origin[0], yy.ravel() + .5 - origin[1]))
        u, v = u.reshape(xx.shape), v.reshape(xx.shape)
        inside = (u >= 0) & (u < 1) & (v >= 0) & (v < 1)
        tx = (np.floor(u * tw).astype(int) + offset[0]) % texture.width
        ty = (np.floor(v * th).astype(int) + offset[1]) % texture.height
        rgb = (np.array(texture.convert("RGB"))[ty, tx] * light).astype(np.uint8)
        result[inside, :3] = rgb[inside]
        result[inside, 3] = 255
    return Image.fromarray(result)


def box_review(textures):
    sheet = canvas((1120, 760), "SET C / ISOMETRIC BOXES / nearest sampling / face light 1.00, 0.80, 0.60")
    plaster = Image.open(ROOT / "assets/m/plaster_cream.png").convert("RGB")
    roof = Image.open(ROOT / "assets/m/roof_terra.png").convert("RGB")
    entries = [("REFERENCE plaster + terra roof", plaster, roof),
               ("hull_light / solar roof", textures["hull_light.png"], textures["solar.png"]),
               ("hull_dark / solar roof", textures["hull_dark.png"], textures["solar.png"]),
               ("hull_lights / dark hull roof", textures["hull_lights.png"], textures["hull_dark.png"])]
    label(sheet, (20, 50), "Top: approx. screenshot scale. Below: same pixels x4. 24 texels/unit; 13 texels = two storeys.")
    for i, (name, side, top) in enumerate(entries):
        x = 20 + i * 275
        label(sheet, (x, 85), name)
        small = box(side, top)
        sheet.paste(small, (x + 80, 118), small)
        large = small.resize((small.width * 4, small.height * 4), NEAREST)
        sheet.paste(large, (x + 35, 185), large)
        label(sheet, (x, 360), "32 x 32 texel repeat / x3")
        repeat = box(side, top, 32, 24, 32, (0, 0))
        repeat = repeat.resize((repeat.width * 3, repeat.height * 3), NEAREST)
        sheet.paste(repeat, (x + 30, 390), repeat)
        label(sheet, (x, 615), "Offset UV / 2 storeys / x3")
        shifted = box(side, top, offset=(13, 13))
        shifted = shifted.resize((shifted.width * 3, shifted.height * 3), NEAREST)
        sheet.paste(shifted, (x + 50, 640), shifted)
    return sheet


def reviews(textures):
    sheets = {}
    refs = [("REF plaster_cream / 32px crop", Image.open(ROOT / "assets/m/plaster_cream.png").crop((0, 0, 32, 32))),
            ("REF roof_terra / 32px crop", Image.open(ROOT / "assets/m/roof_terra.png").crop((0, 0, 32, 32)))]
    for name, im in textures.items():
        short = Path(name).stem
        width = max(im.width * 8 + 600, 900)
        sheet = canvas((width, max(im.height * 8, 256) + 115), f"{name} / x8 / unlit / nearest pixels")
        paste_texture(sheet, im, (20, 70))
        for i, (title, ref) in enumerate(refs):
            px = im.width * 8 + 45 + i * 280
            label(sheet, (px, 45), title)
            paste_texture(sheet, ref, (px, 70))
        sheets[f"review_{short}.png"] = sheet
        tiled = Image.fromarray(np.tile(np.array(im), (3, 3, 1)))
        sheet = canvas((max(720, tiled.width * 4 + 40), tiled.height * 4 + 100),
                       f"{name} / 3 x 3 repeat / x4 / no seam guides")
        paste_texture(sheet, tiled, (20, 70), 4)
        sheets[f"review_tiled_{short}.png"] = sheet

    names = [name for name in textures if "planet_" in name]
    sheet = canvas((1180, 950), "SET C / SPHERES / four longitudes / preview-only three-step lighting")
    for i, name in enumerate(names):
        px, py = 20 + i % 2 * 580, 76 + i // 2 * 215
        label(sheet, (px, py - 25), name)
        for j in range(4):
            globe = sphere(textures[name], j * np.pi / 2, 64).resize((128, 128), NEAREST)
            sheet.paste(globe, (px + 140 * j, py), globe)
    sheets["review_spheres.png"] = sheet
    sheets["review_on_box.png"] = box_review(textures)
    sheet = canvas((1100, 665), "SET C / ALPHA COMPOSITE / nebulae over starfield / x4")
    for i, name in enumerate(("nebula_a.png", "nebula_b.png")):
        x = 20 + i * 550
        label(sheet, (x, 50), name + " / straight RGBA")
        composite = Image.alpha_composite(textures["starfield.png"].convert("RGBA"), textures[name])
        paste_texture(sheet, composite.convert("RGB"), (x, 78), 4)
    label(sheet, (20, 615), "Three visible alpha levels: 56 / 100 / 140. Checkerboard exists only in inspection sheets.")
    sheets["review_sky.png"] = sheet
    return sheets


def validate_scale(textures):
    """Measure large grid plates and continuous, correctly scaled window rows."""
    plates = {}
    for name in ("hull_light.png", "hull_dark.png"):
        a = np.array(textures[name])
        seam = np.all(a == a[2, 2], axis=-1)
        columns = np.flatnonzero(seam.all(axis=0))
        rows = np.flatnonzero(seam.all(axis=1))
        for axes in (columns, rows):
            assert len(axes) == 2, f"{name}: two continuous, one-texel plate seams per axis"
            pitch = np.diff(np.r_[axes, axes[0] + 32])
            assert pitch.min() >= 12, f"{name}: large plates, not shallow masonry courses"
        plates[name] = dict(seam_columns=columns.tolist(), seam_rows=rows.tolist())
    warm = np.all(np.array(textures["hull_lights.png"]) == [234, 197, 140], axis=-1)
    rows = np.flatnonzero(warm.any(axis=1))
    row_groups = np.split(rows, np.flatnonzero(np.diff(rows) > 1) + 1)
    assert len(row_groups) == 5, "Five decks must fit in the 32-texel hull"
    assert all(len(group) == 2 for group in row_groups), "Window height must be two texels"
    starts = np.array([group[0] for group in row_groups])
    pitches = np.diff(np.r_[starts, starts[0] + 32])
    assert set(pitches) == {6, 7}, "Deck pitch must stay 6-7 texels across the repeat"
    for y in starts:
        assert np.array_equal(warm[y], warm[y + 1]), "Window height must be two texels"
        xs = np.flatnonzero(warm[y])
        groups = np.split(xs, np.flatnonzero(np.diff(xs) > 1) + 1)
        assert all(len(group) == 2 for group in groups), "Window width must be two texels"
        assert len(groups) == 10, "Each continuous strip must have ten illuminated panes"
        gaps = np.diff([group[0] for group in groups]) - 2
        assert np.all(gaps == 1), "Interior window frames must stay one texel wide"
    return dict(texels_per_world_unit=24, deck_pitch_texels=pitches.tolist(),
                window_dimensions=[2, 2], lit_windows=int(warm.sum() // 4),
                plating=plates)


def png_bytes(im):
    buffer = io.BytesIO()
    im.save(buffer, format="PNG", optimize=False)
    return buffer.getvalue()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--check", action="store_true", help="Check pixels, full PNG/JSON bytes and exact inventory; write nothing")
    mode.add_argument("--box-only", action="store_true", help="Regenerate only review_on_box.png")
    args = parser.parse_args()
    textures = build()
    records = validate(textures)
    scale = validate_scale(textures)
    if args.box_only:
        OUT.mkdir(parents=True, exist_ok=True)
        box_review(textures).save(OUT / "review_on_box.png", optimize=False)
        print("Wrote review_on_box.png")
        return
    images = {**textures, **reviews(textures)}
    outputs = {name: png_bytes(im) for name, im in images.items()}
    manifest = {
        "generator": "../gen/space_generate.py", "pixel_checks": "passed", "textures": records,
        "hull_scale": scale,
        "generated_pngs": [dict(file=name, dimensions=list(images[name].size),
                                bytes=len(data), sha256=hashlib.sha256(data).hexdigest(),
                                role="texture" if name in textures else "review")
                           for name, data in outputs.items()],
        "scope": "Exact dimensions, modes, palettes, U/V edges, poles, alpha, hull plating and window scale. "
                 "--check also compares every PNG and this JSON byte-for-byte to fresh generation. "
                 "Previews do not replace in-engine validation."
    }
    outputs["space_validation.json"] = (json.dumps(manifest, indent=2) + "\n").encode("utf-8")
    if not args.check:
        OUT.mkdir(parents=True, exist_ok=True)
        for name, data in outputs.items():
            (OUT / name).write_bytes(data)
    actual = {p.name for p in OUT.iterdir() if p.suffix in (".png", ".json")}
    assert actual == outputs.keys(), f"Output inventory mismatch: {actual ^ outputs.keys()}"
    validate(textures, disk=True)
    for name, data in outputs.items():
        assert (OUT / name).read_bytes() == data, f"{name}: byte regeneration mismatch"
    print(f"PASS: {len(textures)} textures; {len(images) - len(textures)} reviews; "
          "sizes, modes, palettes, U/V seams, poles, alpha, plate grid, deck/window scale; "
          f"{len(outputs)} generated files byte-identical.")


if __name__ == "__main__":
    main()
