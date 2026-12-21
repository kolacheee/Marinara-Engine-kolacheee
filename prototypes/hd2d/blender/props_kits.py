"""Build kit props, ray-bake vertex AO, export embedded glTF JSON and render proofs.

Blender 5.x: blender -b --factory-startup -P prototypes/hd2d/blender/props_kits.py --
  --output packages/client/public/hd2d/assets/glb --proof /path/to/job
Optional: --only forklift,medpod --samples 24 --no-render
Coordinates in builders are (x, height, depth); fronts face +depth except the
forklift, whose forks retain the old builder's -depth direction. No downloads.
"""
import argparse
import base64
import json
import math
import struct
import sys
from collections import defaultdict
from pathlib import Path

import bpy
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

ROOT = Path(__file__).resolve().parents[3]
ASSETS = ROOT / 'packages/client/public/hd2d/assets'
# Same texture names/colours as prepGLB; kit_* are recoloured by kits.js.
PALETTE = {
    'kit_body': (0xe8e8e4, None), 'kit_frame': (0xc8ccd0, None),
    'kit_unit': (0x24262e, None), 'kit_pad': (0x2a2c34, None),
    'kit_accent': (0xe8b820, None), 'kit_partition': (0x8aa0a8, None),
    'kit_goods0': (0xc8b090, None), 'kit_goods1': (0xe8e4dc, None),
    'kit_goods2': (0x9ab0c8, None), 'kit_blue': (0x2a4a8a, None),
    'kit_orange': (0xe07a20, None), 'kit_fob': (0x8a2a2a, None),
    'kit_glass': (0xcfe6ee, None), 'kit_meat': (0xa83a32, None),
    'kit_fat': (0xe8b0a0, None), 'kit_white': (0xf2f2f0, None),
    'kit_led': (0x40d8ff, None), 'kit_green': (0x40ff90, None),
    'kit_pink': (0xff3fb0, None), 'kit_screen': (0x102c38, None),
    'kit_trim': (0xc8a040, None), 'kit_deck': (0x8a2a2a, None),
    'iron_dark': (0xffffff, 'iron_dark'), 'steel': (0x9a99a8, None),
    'wood': (0xffffff, 'wood'), 'wood_light': (0xd8c0a8, 'wood'), 'wood_dark': (0x806050, 'wood'),
    'cloth_teal': (0xffffff, 'cloth_teal'), 'linen': (0xffffff, 'cloth_linen'),
    'kit_timber': (0xb08860, None), 'kit_fabric': (0x4a6a8a, 'cloth_linen'),
    'kit_seam': (0x3c5874, None), 'kit_worktop': (0x6a6058, None), 'kit_mirror': (0xb8d8e8, None),
    'rope': (0xa08860, None), 'brass': (0xdba133, None),
}
MATS = {}
OBJECTS = []

def linear(v):
    v = v / 255
    return v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4

def rgb(hexval):
    return tuple(linear((hexval >> s) & 255) for s in (16, 8, 0))

def material(name):
    if name in MATS:
        return MATS[name]
    col, tex = PALETTE[name]
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*rgb(col), .28 if name == 'kit_glass' else 1)
    m.use_nodes = True
    n = m.node_tree.nodes
    p = n.get('Principled BSDF')
    p.inputs['Roughness'].default_value = .55
    p.inputs['Metallic'].default_value = .15 if name in ('steel', 'kit_frame', 'brass', 'kit_trim') else 0
    p.inputs['Base Color'].default_value = (*rgb(col), 1)
    color = n.new('ShaderNodeVertexColor'); color.layer_name = 'AO'
    mix = n.new('ShaderNodeMixRGB'); mix.name='ao_tint'; mix.blend_type = 'MULTIPLY'; mix.inputs[0].default_value = 1
    mix.inputs[1].default_value = (*rgb(col), 1)
    m.node_tree.links.new(color.outputs['Color'], mix.inputs[2])
    if tex:
        image = n.new('ShaderNodeTexImage'); image.image = bpy.data.images.load(str(ASSETS / 'm' / (tex + '.png')), check_existing=True)
        image.interpolation = 'Closest'; image.extension = 'REPEAT'
        tint = n.new('ShaderNodeMixRGB'); tint.name='texture_tint'; tint.blend_type = 'MULTIPLY'; tint.inputs[0].default_value = 1; tint.inputs[2].default_value = (*rgb(col), 1)
        m.node_tree.links.new(image.outputs['Color'], tint.inputs[1]); m.node_tree.links.new(tint.outputs[0], mix.inputs[1])
    m.node_tree.links.new(mix.outputs[0], p.inputs['Base Color'])
    if name == 'kit_glass':
        p.inputs['Alpha'].default_value = .28
        p.inputs['Roughness'].default_value = .15
        m.surface_render_method = 'BLENDED'
    if name in ('kit_led', 'kit_green', 'kit_pink'):
        p.inputs['Emission Color'].default_value = (*rgb(col), 1)
        p.inputs['Emission Strength'].default_value = 1.6
    MATS[name] = m
    return m

def point(p):
    return Vector((p[0], -p[2], p[1]))

def finish(o, label, mat, bevel=0):
    o.name = label
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel:
        b = o.modifiers.new('machined edges', 'BEVEL'); b.width = bevel; b.segments = 1
        bpy.ops.object.modifier_apply(modifier=b.name)
    o.data.materials.append(material(mat)); OBJECTS.append(o)
    return o

def box(label, size, pos, mat='kit_frame', bevel=.012, tilt=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=point(pos))
    o = bpy.context.object; o.dimensions = (size[0], size[2], size[1])
    finish(o, label, mat, min(bevel, min(size) * .24) if min(size) >= .02 else 0)
    o.rotation_euler.x = tilt
    return o

def rod(label, a, b, radius=.018, mat='kit_frame', vertices=10):
    a, b = point(a), point(b); delta = b - a
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius, depth=delta.length, location=(a + b) / 2)
    o = bpy.context.object; o.rotation_euler = delta.to_track_quat('Z', 'Y').to_euler()
    return finish(o, label, mat, radius * .16)

def path(label, pts, radius=.012, mat='kit_frame'):
    c = bpy.data.curves.new(label, 'CURVE'); c.dimensions = '3D'; c.resolution_u = 1
    c.bevel_depth = radius; c.bevel_resolution = 0; c.resolution_u = 1
    s = c.splines.new('POLY'); s.points.add(len(pts) - 1)
    for p, co in zip(s.points, pts): p.co = (*point(co), 1)
    o = bpy.data.objects.new(label, c); bpy.context.collection.objects.link(o)
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.convert(target='MESH')
    return finish(bpy.context.object, label, mat)

def ring(label, pos, r, tube, mat='kit_frame', plane='xy', scale=(1, 1, 1)):
    pts = []
    for i in range(25):
        a = i * math.tau / 24
        v = (r * math.cos(a), r * math.sin(a), 0) if plane == 'xy' else (r * math.cos(a), 0, r * math.sin(a)) if plane == 'xz' else (0, r * math.cos(a), r * math.sin(a))
        pts.append(tuple(pos[k] + v[k] * scale[k] for k in range(3)))
    return path(label, pts, tube, mat)

def ellipsoid(label, pos, size, mat):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=1, location=point(pos))
    o = bpy.context.object; o.scale = (size[0], size[2], size[1])
    return finish(o, label, mat)

def lathe(label, profile, pos, mat, sx=1, sz=1, segments=16):
    verts = []; faces = []
    for r, h in profile:
        for i in range(segments):
            a = i * math.tau / segments
            verts.append(point((pos[0] + r * math.cos(a) * sx, pos[1] + h, pos[2] + r * math.sin(a) * sz)))
    for j in range(len(profile) - 1):
        for i in range(segments):
            a = j * segments + i; b = j * segments + (i + 1) % segments
            faces.append((a + segments, b + segments, b, a))
    mesh = bpy.data.meshes.new(label); mesh.from_pydata(verts, [], faces); mesh.update()
    o = bpy.data.objects.new(label, mesh); bpy.context.collection.objects.link(o)
    return finish(o, label, mat)

def tray(x, y, z, w, d, mat='kit_white'):
    box('tray floor', (w, .018, d), (x, y, z), mat, .005)
    for s in (-1, 1):
        box('tray rim', (w, .035, .012), (x, y + .018, z + s * d / 2), mat, .004)
        box('tray end', (.012, .035, d), (x + s * w / 2, y + .018, z), mat, .004)

def wheel(x, y, z, r=.15, width=.1):
    rod('rubber tire', (x - width / 2, y, z), (x + width / 2, y, z), r, 'iron_dark', 16)
    rod('wheel hub', (x - width * .52, y, z), (x + width * .52, y, z), r * .48, 'steel', 12)
    rod('axle cap', (x - width * .55, y, z), (x + width * .55, y, z), r * .18, 'kit_unit', 8)

def parcel(pos, size, mat='kit_goods0'):
    x,y,z = pos; w,h,d = size
    box('carton', size, pos, mat, .022)
    box('packing tape', (.032, .007, d * .98), (x,y+h/2+.003,z), 'rope', .001)
    box('paper label', (w*.5,h*.24,.005), (x,y,z+d/2+.003), 'linen', .001)
    for i in range(3): box('label marks', (w*.035,h*.14,.006), (x-w*.15+i*w*.08,y,z+d/2+.007), 'kit_unit', .001)

def meatcase():
    box('refrigerator plinth', (1.85,.12,.72), (0,.06,0), 'iron_dark')
    box('enamel cabinet', (1.92,.56,.76), (0,.39,0), 'kit_body', .045)
    box('steel counter rim', (1.96,.045,.80), (0,.69,0), 'kit_frame')
    for i in range(13): box('vent slot', (.045,.12,.008), (-.75+i*.125,.32,.384), 'kit_unit', .003)
    box('front stripe', (1.78,.035,.012), (0,.58,.388), 'kit_accent')
    for i in range(4):
        x=-.70+i*.47; tray(x,.73,0,.41,.56)
        for j in range(2):
            ellipsoid('butcher cut', (x,.78,-.14+j*.25), (.15,.045,.095), 'kit_meat')
            ellipsoid('fat eye', (x+.03,.815,-.14+j*.25), (.045,.01,.035), 'kit_fat')
        box('price ticket', (.10,.07,.012), (x,.79,.31), 'kit_white', .002)
        box('price mark', (.055,.012,.014), (x,.80,.319), 'kit_unit', .001)
    for x in (-.97,.97):
        path('sloping glass frame', [(x,.72,.38),(x,.9,.37),(x,1.14,-.19),(x,1.14,-.36)], .018)
        rod('rear upright', (x,.70,-.36),(x,1.14,-.36))
    box('slanted glazing', (1.90,.012,.62), (0,1.02,.09), 'kit_glass', .001, tilt=.40)
    rod('top canopy bar',(-.98,1.15,-.20),(.98,1.15,-.20),.022)
    box('task light', (1.78,.015,.025),(0,1.12,-.22),'kit_led',.002)

def meatrail():
    for x in (-.90,.90):
        box('foot plate',(.22,.035,.34),(x,.018,0),'steel')
        rod('upright',(x,.035,0),(x,2.08,0),.032)
        rod('knee brace',(x,.12,.13),(x,.38,0),.018)
    rod('hanging rail',(-.94,2.08,0),(.94,2.08,0),.035)
    for i in range(4):
        x=-.65+i*.43
        path('S hook',[(x+.035,2.13,0),(x,2.14,0),(x-.035,2.10,0),(x,2.03,0),(x,1.91,0),(x+.045,1.87,0),(x+.07,1.91,0)],.012,'steel')
        if i%2:
            ellipsoid('hanging ham',(x,1.42,0),(.15,.29,.12),'kit_meat')
            rod('ham shank',(x,1.64,0),(x,1.90,0),.055,'kit_fat')
            ring('butcher twine',(x,1.67,0),.065,.008,'rope','xz')
        else:
            rod('hanging tendon',(x,1.76,0),(x,1.91,0),.025,'kit_fat')
            lathe('rib side',[(.015,0),(.11,.07),(.15,.24),(.13,.55),(.07,.72),(.025,.86)],(x,.93,0),'kit_meat',1,.65,12)
            for j in range(5):
                path('curved rib',[(x-.105,1.12+j*.105,.05),(x,1.15+j*.105,.09),(x+.10,1.14+j*.105,.05)],.018,'kit_fat')

def serverrack():
    box('cabinet base',(.88,.10,.58),(0,.05,0),'kit_body')
    box('cabinet cap',(.88,.08,.58),(0,1.91,0),'kit_body')
    for s in (-1,1):
        box('side panel',(.055,1.80,.58),(s*.413,.99,0),'kit_body')
        box('mounting rail',(.035,1.76,.035),(s*.36,.98,.255),'steel')
        for i in range(16): box('rail screw',(.012,.012,.012),(s*.36,.18+i*.10,.281),'kit_unit',.002)
    box('rear panel',(.8,1.8,.025),(0,.98,-.275),'kit_unit')
    for i in range(9):
        y=.20+i*.183
        box('rack server',(.65,.147,.45),(0,y,0),'kit_unit')
        for s in (-1,1): path('pull handle',[(s*.29,y-.04,.235),(s*.29,y-.04,.27),(s*.29,y+.04,.27),(s*.29,y+.04,.235)],.008,'steel')
        for j in range(6): box('vent grille',(.014,.065,.009),(-.21+j*.052,y,.231),'iron_dark',.002)
        box('status LED',(.022,.018,.012),(.23,y+.025,.238),['kit_green','kit_led','kit_pink'][i%3],.002)
        box('disk label',(.11,.026,.01),(.14,y-.029,.238),'linen',.002)
    for i in range(3):
        path('patch cable',[(.20-i*.06,1.80,.25),(.28,1.76-i*.03,.30),(.32,1.50-i*.14,.31),(.31,1.37-i*.14,.31),(.20-i*.06,1.32-i*.14,.25)],.010,['kit_blue','kit_orange','kit_led'][i])

def ripperchair():
    lathe('hydraulic pedestal',[(0,0),(.29,0),(.29,.05),(.20,.09),(.11,.16),(.11,.40),(.19,.45),(0,.45)],(0,0,0),'kit_frame')
    box('seat cushion',(.57,.12,.60),(0,.53,.06),'kit_pad',.045)
    box('reclining back',(.57,.13,.61),(0,.75,-.45),'kit_pad',.05,tilt=.50)
    box('head rest',(.35,.12,.24),(0,.94,-.75),'kit_pad',.045,tilt=.50)
    box('leg rest',(.48,.10,.40),(0,.43,.55),'kit_pad',.035,tilt=.18)
    for s in (-1,1):
        rod('seat hinge',(s*.29,.50,-.25),(s*.34,.50,-.25),.07,'steel')
        path('armrest support',[(s*.30,.45,-.15),(s*.40,.66,-.15),(s*.40,.66,.23)],.022)
        box('armrest',(.14,.07,.43),(s*.39,.70,.03),'kit_pad',.028)
        pts=[(s*.50,.06,-.28),(s*.50,1.07,-.28),(s*.48,1.48,-.12),(s*.25,1.40,.25),(s*.20,1.18,.28)]
        for j in range(len(pts)-1): rod('robot arm segment',pts[j],pts[j+1],.036)
        for p in pts[1:-1]: rod('rotary joint',(p[0]-.045,p[1],p[2]),(p[0]+.045,p[1],p[2]),.067,'kit_unit')
        rod('instrument tip',(s*.20,1.18,.28),(s*.20,1.09,.28),.012,'kit_pink')
        path('arm hydraulic line',[(s*.53,.3,-.31),(s*.55,1.05,-.31),(s*.52,1.51,-.13),(s*.26,1.44,.24)],.012,'iron_dark')
    path('lamp support',[(0,.08,-.65),(0,1.68,-.65),(0,1.85,-.44),(0,1.85,0)],.025)
    ring('surgical lamp housing',(0,1.85,0),.32,.035,'kit_frame','xz')
    ring('surgical light',(0,1.825,0),.30,.016,'kit_led','xz')

def medpod():
    box('capsule base',(.76,.16,1.78),(0,.08,0),'kit_unit',.06)
    box('capsule shell',(.84,.34,1.88),(0,.32,0),'kit_white',.10)
    box('mattress',(.68,.08,1.65),(0,.53,0),'linen',.05)
    box('pillow',(.43,.09,.29),(0,.60,-.57),'kit_white',.05)
    # A half-cylinder canopy with visible ribs and a raised hinge on one side.
    verts=[]; faces=[]
    for z in (-.82,.82):
        for i in range(17):
            a=i*math.pi/16
            verts.append(point((.42*math.cos(a),.57+.42*math.sin(a),z)))
    for i in range(16): faces.append((i,i+1,i+18,i+17))
    me=bpy.data.meshes.new('canopy'); me.from_pydata(verts,[],faces); me.update()
    o=bpy.data.objects.new('clear canopy',me); bpy.context.collection.objects.link(o); finish(o,'clear canopy','kit_glass')
    for z in (-.82,.82):
        path('canopy hoop',[(.42*math.cos(i*math.pi/16),.57+.42*math.sin(i*math.pi/16),z) for i in range(17)],.018)
    for s in (-1,1):
        rod('canopy sill',(s*.42,.57,-.82),(s*.42,.57,.82),.022)
        box('side light',(.014,.033,1.47),(s*.424,.34,0),'kit_led',.005)
    for z in (-.55,.55): rod('hinge barrel',(-.44,.57,z-.07),(-.44,.57,z+.07),.035,'steel')
    box('head control',(.50,.29,.07),(0,.78,-.93),'kit_body',.025)
    box('monitor',(.37,.17,.009),(0,.80,-.887),'kit_screen',.006)
    path('ECG trace',[(-.15,.80,-.879),(-.06,.80,-.879),(-.025,.84,-.879),(0,.76,-.879),(.03,.86,-.879),(.06,.80,-.879),(.15,.80,-.879)],.006,'kit_green')

def shelving():
    for x in (-.86,.86):
        for z in (-.23,.23):
            box('angle upright',(.045,1.9,.045),(x,.95,z),'kit_frame',.007)
            box('foot',(.09,.03,.09),(x,.015,z),'kit_frame')
    for i in range(5):
        y=.08+i*.44
        box('folded steel shelf',(1.76,.035,.50),(0,y,0),'kit_frame',.008)
        box('shelf front lip',(1.76,.05,.015),(0,y-.012,.25),'kit_frame',.004)
        if i==4: continue
        for j in range(4):
            if (i+j)%5==0: continue
            h=.22+((i+j)%3)*.045
            parcel((-.64+j*.42,y+.018+h/2,-.01),(.34,h,.35),'kit_goods'+str((i+j)%3))
    for s in (-1,1): rod('rear X brace',(-.84,.10,-.25),(.84,1.84,-.25),.011,'steel') if s==1 else rod('rear X brace',(.84,.10,-.25),(-.84,1.84,-.25),.011,'steel')

def palletrack():
    for x in (-1.15,0,1.15):
        for z in (-.36,.36):
            box('blue upright',(.07,2.60,.07),(x,1.30,z),'kit_blue')
            box('anchor plate',(.14,.025,.14),(x,.0125,z),'kit_blue')
            for y in (.30,.55,.80,1.05,1.30,1.55,1.80,2.05,2.30):
                box('upright slot',(.018,.045,.005),(x,y,z+.038),'kit_unit',.001)
        for y in (.15,.95,1.75):
            rod('diagonal side brace',(x,y,-.33),(x,y+.68,.33),.018,'kit_blue')
    for lv in range(3):
        y=.12+lv*.9
        for z in (-.36,.36): box('orange beam',(2.30,.09,.05),(0,y,z),'kit_orange')
        for bay in (-1,1):
            x=bay*.575
            for z in (-.25,.25): box('pallet runner',(.94,.065,.08),(x,y+.07,z),'wood_dark')
            for k in range(5): box('pallet slat',(.15,.035,.62),(x-.36+k*.18,y+.12,0),'wood')
            for j in range(2):
                parcel((x-.23+j*.46,y+.33,0),(.42,.36,.55),'kit_goods'+str((lv+j)%3))
            if lv!=1: parcel((x,y+.62,0),(.54,.22,.48),'kit_goods1')
            for dx in (-.29,.29): box('load strap',(.018,.012,.56),(x+dx,y+.52,0),'rope',.002)

def forklift():
    box('chassis',(.72,.18,1.02),(0,.28,.04),'kit_unit',.045)
    box('rear counterweight',(.79,.53,.42),(0,.49,.48),'kit_accent',.095)
    box('engine cowl',(.68,.25,.34),(0,.58,.36),'kit_accent',.05)
    for s in (-1,1):
        for z in (-.31,.45): wheel(s*.42,.18,z,.18,.14)
        box('fender',(.15,.055,.42),(s*.37,.39,-.30),'kit_accent',.02)
        box('step',(.16,.035,.27),(s*.43,.28,.04),'steel',.01)
        path('guard post',[(s*.35,.45,.46),(s*.35,1.72,.46),(s*.35,1.79,.38),(s*.35,1.79,-.27),(s*.35,.50,-.27)],.026,'kit_unit')
        box('mast channel',(.072,1.90,.10),(s*.30,.95,-.51),'kit_frame',.009)
        box('inner mast slide',(.025,1.65,.035),(s*.30,.92,-.45),'steel',.004)
        box('fork heel',(.095,.42,.055),(s*.20,.29,-.59),'steel',.012)
        box('fork blade',(.095,.04,.69),(s*.20,.08,-.87),'steel',.012)
        path('lift chain',[(s*.21,.22,-.47),(s*.21,1.79,-.47),(s*.18,1.82,-.47),(s*.18,.40,-.47)],.009,'iron_dark')
    for z in (-.25,-.08,.09,.26,.43): rod('overhead guard bar',(-.37,1.79,z),(.37,1.79,z),.020,'kit_unit')
    for y in (.36,.63): box('fork carriage',(.72,.07,.06),(0,y,-.57),'kit_unit')
    rod('lift ram',(0,.21,-.49),(0,1.65,-.49),.032,'steel')
    box('driver seat',(.40,.12,.34),(0,.76,.14),'kit_pad',.04)
    box('seat back',(.40,.34,.10),(0,.94,.29),'kit_pad',.045,tilt=-.10)
    rod('steering column',(0,.38,-.17),(0,.94,-.15),.025,'kit_unit')
    ring('steering wheel',(0,.97,-.15),.12,.015,'iron_dark','xz')
    for i in range(3):
        a=i*math.tau/3; rod('wheel spoke',(0,.97,-.15),(.11*math.cos(a),.97,-.15+.11*math.sin(a)),.008,'steel')
    for x in (.23,.29):
        rod('control lever',(x,.56,.03),(x,.84,-.02),.009,'steel'); ellipsoid('lever grip',(x,.84,-.02),(.02,.025,.02),'kit_unit')
    for x in (-.29,.29): box('rear light',(.10,.06,.01),(x,.55,.696),'kit_meat',.008)
    for i in range(5): box('counterweight vent',(.08,.014,.01),(-.24+i*.12,.40,.699),'kit_unit',.003)

def keyrack():
    box('backboard',(1.40,.90,.07),(0,.45,0),'kit_body',.025)
    for x in (-.70,.70): box('outer stile',(.045,.93,.14),(x,.45,.05),'kit_frame')
    for y in (0,.22,.44,.66,.90): box('pigeonhole shelf',(1.40,.025,.14),(0,y,.05),'kit_frame',.006)
    for c in range(6): box('divider',(.018,.90,.13),(-.70+c*.28,.45,.05),'kit_frame',.004)
    for r in range(4):
        for c in range(5):
            x=-.56+c*.28; y=.12+r*.22
            box('number plate',(.095,.030,.006),(x,y+.066,.13),'linen',.001)
            # Small geometric tally marks read at close range without font dependencies.
            for k in range(1+c%3): box('number glyph',(.007,.016,.005),(x-.025+k*.018,y+.066,.135),'kit_unit',.001)
            if (r*5+c)%4==1: continue
            path('key hook',[(x,y+.03,.04),(x,y+.03,.14),(x,y+.05,.14)],.007,'brass')
            ring('key bow',(x,y+.01,.15),.023,.006,'brass')
            rod('key shaft',(x,y-.01,.15),(x,y-.065,.15),.006,'brass',6)
            box('key tooth',(.024,.012,.014),(x+.008,y-.057,.15),'brass',.002)
            box('diamond fob',(.055,.06,.015),(x+.055,y-.045,.15),'kit_fob',.012)

def trolley():
    box('carpeted deck',(.70,.06,.50),(0,.16,0),'kit_deck',.025)
    for x in (-.30,.30):
        for z in (-.20,.20):
            wheel(x,.05,z,.05,.035)
            path('caster fork',[(x-.025,.05,z),(x-.025,.11,z),(x+.025,.11,z),(x+.025,.05,z)],.008,'steel')
    path('rounded brass frame',[(-.33,.18,0),(-.33,1.47,0),(-.31,1.57,0),(-.24,1.64,0),(.24,1.64,0),(.31,1.57,0),(.33,1.47,0),(.33,.18,0)],.020,'kit_trim')
    rod('hanging rail',(-.30,1.42,0),(.30,1.42,0),.014,'kit_trim')
    for x,y,w,h,mat in [(-.12,.41,.42,.44,'kit_goods2'),(.20,.34,.25,.30,'kit_goods0'),(.01,.74,.39,.19,'kit_goods1')]:
        box('suitcase',(w,h,.31),(x,y,0),mat,.04)
        for dx in (-w*.27,w*.27):
            box('case strap',(.018,h+.004,.008),(x+dx,y,.159),'rope',.003)
            box('top strap',(.018,.008,.31),(x+dx,y+h/2+.004,0),'rope',.003)
        path('suitcase handle',[(x-.05,y+h/2,0),(x-.05,y+h/2+.045,0),(x+.05,y+h/2+.045,0),(x+.05,y+h/2,0)],.010,'iron_dark')
        for dx in (-.07,.07): box('case latch',(.026,.027,.015),(x+dx,y+h*.25,.164),'brass',.004)

def wcstall():
    for s in (-1,1):
        box('partition',(.04,1.75,1.30),(s*.48,1.0,0),'kit_partition',.014)
        for z in (-.48,.48):
            rod('partition foot',(s*.48,0,z),(s*.48,.16,z),.020,'steel')
            box('foot shoe',(.08,.025,.08),(s*.48,.0125,z),'steel')
    # Front door rotates outward around its left hinge, matching the legacy sign.
    start=len(OBJECTS)
    box('door',(.80,1.75,.04),(.40,1,0),'kit_partition',.014)
    for y in (.38,1.58): rod('door hinge',(0,y-.04,0),(0,y+.04,0),.024,'steel')
    rod('latch spindle',(.70,1.03,-.035),(.70,1.03,.035),.024,'steel')
    rod('lever handle',(.70,1.03,.041),(.61,1.03,.041),.012,'steel')
    for o in OBJECTS[start:]:
        # Rotate world mesh around vertical; Blender Z positive equals three.js Y positive.
        o.matrix_world = Matrix.Translation(point((-.46,0,.61))) @ Matrix.Rotation(-.5,4,'Z') @ o.matrix_world
    lathe('toilet pedestal',[(0,0),(.13,0),(.14,.05),(.09,.20),(.13,.34),(.19,.39),(.20,.43),(.17,.46),(.13,.42),(.08,.34),(0,.33)],(0,0,-.12),'kit_white',1,1.22)
    ring('open toilet seat',(0,.46,-.12),.178,.025,'kit_white','xz',scale=(1,1,1.22))
    box('cistern',(.39,.41,.16),(0,.60,-.49),'kit_white',.045)
    box('cistern lid',(.41,.035,.18),(0,.815,-.49),'kit_white',.018)
    box('flush button',(.06,.013,.045),(.12,.84,-.49),'steel',.007)
    rod('paper holder',(.35,.70,-.03),(.45,.70,-.03),.014,'steel')
    rod('paper roll',(.34,.70,-.03),(.43,.70,-.03),.055,'linen',16)
    box('paper tail',(.085,.11,.008),(.385,.65,.024),'linen',.002)

# Batch 2: common household/civic furnishings. Semantic slots retain kit palettes.
def cushion(label, size, pos, mat='kit_fabric', radius=.06):
    o=box(label,size,pos,mat,0)
    b=o.modifiers.new('rounded upholstery','BEVEL'); b.width=min(radius,min(size)*.44); b.segments=3
    bpy.context.view_layer.objects.active=o; bpy.ops.object.modifier_apply(modifier=b.name)
    return o


def pull(x,y,z,w=.16,mat='kit_frame'):
    path('returning handle',[(x-w/2,y,z),(x-w/2,y,z+.025),(x+w/2,y,z+.025),(x+w/2,y,z)],.011,mat)


def feet(w,d,h=.12):
    for x in (-w/2,w/2):
        for z in (-d/2,d/2): rod('tapered foot',(x,0,z),(x*.96,h,z*.96),.025,'kit_unit',8)


def kit_chair():
    for x in (-.19,.19):
        for z in (-.18,.18):
            rod('splayed tubular leg',(x,.01,z),(x*.83,.45,z*.83),.016,'kit_frame')
            rod('rubber shoe',(x,0,z),(x,.028,z),.019,'kit_unit')
        rod('seat rail',(x*.83,.425,-.17),(x*.83,.425,.18),.018,'kit_frame')
        path('back support',[(x*.83,.42,-.17),(x*.9,.60,-.19),(x*.96,.88,-.22)],.015,'kit_frame')
    cushion('formed seat',(.44,.065,.42),(0,.465,0),'kit_timber',.03)
    # Bent plywood back: curved horizontal sections, with a shaped upper silhouette.
    verts=[]; faces=[]
    for zoff in (0,.025):
        for top in (False,True):
            for i in range(9):
                x=-.22+i*.055; u=x/.22
                verts.append(point((x,(.88-.025*u*u) if top else (.62+.015*u*u),-.21+.06*u*u+zoff)))
    for i in range(8):
        faces.extend([(i,i+1,i+10,i+9),(18+i,27+i,28+i,19+i),(i,18+i,19+i,i+1),(9+i,10+i,28+i,27+i)])
    faces.extend([(0,9,27,18),(8,26,35,17)])
    me=bpy.data.meshes.new('bent plywood'); me.from_pydata(verts,[],faces);me.update()
    o=bpy.data.objects.new('bent plywood',me);bpy.context.collection.objects.link(o);finish(o,'bent plywood','kit_timber')
    # Recalculate normals for the closed custom shell.
    bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT');o.select_set(False)
    for x in (-.17,.17): rod('back rivet',(x,.68,-.174),(x,.68,-.163),.009,'kit_frame',8)


def kit_bed():
    feet(.88,1.62,.18)
    for x in (-.48,.48):box('side rail',(.055,.19,1.8),(x,.23,0),'kit_timber',.015)
    for z in (-.87,.87):box('end rail',(.94,.19,.055),(0,.23,z),'kit_timber',.015)
    for i in range(12):box('mattress slat',(.92,.025,.075),(0,.30,-.80+i*.145),'kit_timber',.005)
    cushion('mattress',(1.0,.20,1.78),(0,.42,0),'linen',.08)
    cushion('duvet',(1.02,.10,1.12),(0,.55,.29),'kit_fabric',.05)
    # Fold-over band and hanging hem are geometry, not painted shadows.
    cushion('folded duvet edge',(1.02,.055,.17),(0,.595,-.20),'kit_fabric',.026)
    cushion('pillow',(.65,.12,.35),(0,.575,-.63),'linen',.055)
    for x in (-.48,.48):rod('headboard post',(x,.1,-.88),(x,.96,-.88),.03,'kit_timber')
    cushion('headboard',(1.04,.48,.07),(0,.72,-.88),'kit_timber',.025)
    for x in (-.3,0,.3):box('headboard seam',(.008,.32,.007),(x,.73,-.841),'kit_unit',0)


def kit_kingbed():
    kit_bed()
    for o in list(OBJECTS):
        if o.name.startswith('pillow'):
            OBJECTS.remove(o); bpy.data.objects.remove(o,do_unlink=True)
    for x in (-.25,.25): cushion('pillow',(.42,.12,.35),(x,.575,-.63),'linen',.055)


def kit_settle():
    feet(1.54,.50,.16)
    cushion('sofa base',(1.84,.26,.68),(0,.27,0),'kit_fabric',.09)
    for x in (-.83,.83):cushion('rolled square arm',(.19,.46,.71),(x,.48,0),'kit_fabric',.075)
    for x in (-.40,.40):
        cushion('separate seat cushion',(.77,.16,.55),(x,.46,.045),'kit_fabric',.065)
        o=cushion('sloped back cushion',(.79,.42,.17),(x,.65,-.26),'kit_fabric',.065);o.rotation_euler.x=.13
        path('seat piping',[(x-.34,.49,.29),(x+.34,.49,.29)],.006,'kit_seam')
    o=cushion('scatter cushion',(.27,.28,.11),(-.60,.66,.03),'linen',.045);o.rotation_euler.y=.2;o.rotation_euler.x=.18


def kit_cupboard():
    feet(.54,.46,.09)
    cushion('rounded refrigerator casing',(.70,1.68,.57),(0,.91,-.025),'kit_body',.045)
    box('door gasket',(.664,1.61,.018),(0,.925,.269),'kit_unit',.008)
    for y,h in ((.60,.99),(1.42,.61)):
        cushion('enamel door',(.66,h,.055),(0,y,.306),'kit_body',.025)
        path('vertical pull',[(.245,y-.12,.337),(.245,y-.12,.379),(.245,y+.12,.379),(.245,y+.12,.337)],.014)
    box('toe grille',(.58,.075,.02),(0,.085,.275),'kit_unit')
    for x in [-.24+i*.048 for i in range(11)]:box('grille fin',(.014,.06,.012),(x,.087,.291),'kit_frame',.002)
    box('maker plate',(.13,.026,.007),(-.20,1.62,.337),'kit_frame',.003)
    for z in (-.23,-.08,.07,.22):box('top seam',(.58,.004,.008),(0,1.752,z),'kit_body',0)


def toilet():
    lathe('hollow porcelain bowl',[(0,0),(.13,0),(.14,.05),(.10,.20),(.14,.33),(.19,.38),(.20,.43),(.175,.46),(.145,.42),(.085,.32),(0,.31)],(0,0,.05),'kit_white',1,1.25,20)
    ring('open seat',(0,.46,.05),.178,.021,'kit_white','xz',(1,1,1.25))
    # Separate seat hinges and closed cistern, with a visible flush button.
    for x in (-.10,.10):rod('seat hinge',(x-.02,.46,-.14),(x+.02,.46,-.14),.022,'kit_frame')
    cushion('cistern',(.40,.36,.16),(0,.59,-.20),'kit_white',.035)
    cushion('cistern lid',(.40,.035,.17),(0,.785,-.20),'kit_white',.014)
    rod('flush button',(.11,.805,-.20),(.11,.814,-.20),.025,'kit_frame')
    for x in (-.095,.095):rod('floor bolt',(x,.024,-.01),(x,.034,-.01),.014,'kit_frame')


def kit_closestool(): toilet()


def basin(x,y,z,w=.38,d=.29,kitchen=False):
    if kitchen:
        # Pressed rectangular steel bowl with rounded corners and a rolled rim.
        # Its rim fits the four-piece worktop cutout, leaving no dark corner gaps.
        profile=[(.01,.01,.004,0),(w-.08,d-.08,.045,0),(w,d,.045,.10),
                 (w,d,.045,.12),(w-.035,d-.035,.035,.12),
                 (w-.07,d-.07,.035,.03),(.01,.01,.004,.03)]
        verts=[];faces=[];n=32
        for ww,dd,r,h in profile:
            for i in range(n):
                quadrant=i//8; a=quadrant*math.pi/2+(i%8)/7*math.pi/2
                cx=(1 if quadrant in (0,3) else -1)*(ww/2-r)
                cz=(1 if quadrant in (0,1) else -1)*(dd/2-r)
                verts.append(point((x+cx+r*math.cos(a),y+h,z+cz+r*math.sin(a))))
        for j in range(len(profile)-1):
            for i in range(n):
                a=j*n+i;b=j*n+(i+1)%n;faces.append((a+n,b+n,b,a))
        me=bpy.data.meshes.new('pressed sink');me.from_pydata(verts,[],faces);me.update()
        o=bpy.data.objects.new('pressed sink',me);bpy.context.collection.objects.link(o);finish(o,'pressed sink','kit_frame')
    else:
        lathe('hollow basin',[(0,0),(.11,0),(.17,.06),(.20,.10),(.20,.12),(.175,.12),(.15,.065),(.07,.03),(0,.03)],(x,y,z),'kit_white',w/.4,d/.4,24)
    rod('drain',(x,y+.031,z),(x,y+.034,z),.021,'kit_frame',12)
    path('gooseneck tap',[(x,y+.02,z-d*.52),(x,y+.24,z-d*.52),(x,y+.27,z-d*.42),(x,y+.27,z),(x,y+.23,z)],.012,'kit_frame')
    rod('tap lever',(x+.025,y+.10,z-d*.52),(x+.075,y+.10,z-d*.52),.009,'kit_frame')


def kit_washstand():
    feet(.46,.32,.10)
    box('vanity carcass',(.54,.62,.39),(0,.40,-.04),'kit_body',.018)
    for x in (-.133,.133):
        box('recessed vanity door',(.252,.53,.025),(x,.41,.168),'kit_body',.01)
        pull(x,.59,.184,.11)
    # Narrow counter rails leave a real opening beneath the basin.
    for x in (-.24,.24):box('counter edge',(.08,.035,.42),(x,.735,-.05),'kit_white')
    for z in (-.235,.135):box('counter edge',(.40,.035,.05),(0,.735,z),'kit_white')
    basin(0,.72,-.04,.42,.32)
    box('mirror frame',(.46,.52,.035),(0,1.34,-.25),'kit_frame',.014)
    box('mirror',(.418,.478,.008),(0,1.34,-.228),'kit_mirror',.006)
    box('mirror lower ledge',(.45,.018,.08),(0,1.08,-.21),'kit_frame')


def cabinet_run(width=1.92):
    box('recessed toe kick',(width-.12,.11,.46),(0,.055,0),'kit_unit')
    box('carcass',(width,.72,.55),(0,.47,0),'kit_body',.02)
    for i in range(3):
        x=(i-1)*width/3
        box('individual cabinet door',(width/3-.025,.65,.026),(x,.47,.289),'kit_body',.012)
        pull(x,.72,.306,width*.075)
    # Four top pieces around the open sink, instead of a solid slab through it.
    x=width*.25; sw=.40
    left=-width/2; right=width/2; gapl=x-sw/2; gapr=x+sw/2
    for a,b in [(left,gapl),(gapr,right)]:box('stone counter',(b-a,.05,.64),((a+b)/2,.90,0),'kit_worktop',.012)
    for z in (-.255,.255):box('sink surround',(sw,.05,.13),(x,.90,z),'kit_worktop',.01)
    basin(x,.805,0,.42,.40,kitchen=True)
    box('backsplash',(width,.075,.025),(0,.945,-.30),'kit_worktop')


def kit_worktop(): cabinet_run()


def kit_dresser():
    cabinet_run()
    for i in range(3):
        x=(i-1)*.64
        box('wall cupboard carcass',(.62,.60,.30),(x,1.75,-.15),'kit_body',.018)
        box('wall cupboard door',(.59,.57,.027),(x,1.75,.015),'kit_body',.012)
        pull(x,1.54,.034,.14)
    rod('utensil rail',(-.84,1.23,-.22),(.06,1.23,-.22),.012)
    for x in (-.70,-.48,-.26):
        path('utensil hook',[(x,1.26,-.22),(x,1.27,-.19),(x,1.14,-.19)],.008)
        rod('utensil handle',(x,1.14,-.19),(x,.99,-.19),.009)
        ellipsoid('spoon bowl',(x,.965,-.19),(.022,.035,.008),'kit_frame')
    lathe('cup',[(0,0),(.07,0),(.07,.10),(.057,.10),(.057,.02),(0,.02)],(-.5,.927,.08),'kit_white')
    ring('cup handle',(-.57,.982,.08),.027,.008,'kit_white','xy')


def kit_counter():
    box('recessed plinth',(1.76,.10,.47),(0,.05,0),'kit_unit')
    box('counter carcass',(1.88,.78,.53),(0,.49,0),'kit_timber',.024)
    for x in (-.61,0,.61):
        box('recessed front panel',(.54,.59,.016),(x,.49,.274),'kit_timber',.008)
        for xx in (x-.275,x+.275):box('panel stile',(.025,.68,.025),(xx,.49,.285),'kit_timber',.006)
    box('countertop',(1.96,.06,.64),(0,.92,0),'kit_worktop',.022)
    box('till cash drawer',(.36,.075,.27),(.60,.99,0),'kit_unit')
    pull(.60,1.0,.145,.13)
    rod('display stand',(.60,1.02,-.07),(.60,1.10,-.07),.025,'kit_frame')
    o=box('angled till display',(.25,.14,.027),(.60,1.125,-.06),'kit_unit');o.rotation_euler.x=.20
    o=box('display inset',(.218,.104,.005),(.60,1.128,-.041),'kit_screen',0);o.rotation_euler.x=.20
    for i in range(3):box('display rows',(.15-i*.025,.006,.006),(.59,1.15-i*.022,-.032),'kit_green',0)
    for i in range(4):
        for j in range(3):box('till key',(.025,.013,.022),(.53+i*.042,1.035,.025+j*.034),'kit_frame',.003)


def kit_wardrobe():
    feet(1.03,.45,.10)
    box('bottom board',(1.20,.07,.59),(0,.115,0),'kit_timber')
    box('top cornice',(1.20,.065,.59),(0,1.867,0),'kit_timber')
    box('back panel',(1.14,1.70,.025),(0,.98,-.28),'kit_timber')
    for x in (-.57,.57):box('side stile',(.055,1.70,.55),(x,.98,0),'kit_timber')
    for x in (-.285,.285):
        box('door panel',(.54,1.67,.038),(x,.98,.277),'kit_timber',.012)
        box('recessed field',(.43,1.42,.012),(x,1.0,.299),'kit_timber',.008)
        for xx in (x-.235,x+.235):box('door moulding',(.018,1.50,.018),(xx,1.0,.307),'kit_timber',.004)
        for y in (.25,1.75):box('door moulding',(.48,.018,.018),(x,y,.307),'kit_timber',.004)
        pull(x*.19,1.03,.318,.07)
        for y in (.35,1.62):rod('hinge',(x*1.91,y-.035,.305),(x*1.91,y+.035,.305),.013,'kit_frame')
    for x in (-.285,.285):
        for i in range(4):box('louvre shadow',(.27,.012,.007),(x,.36+i*.04,.31),'kit_unit',.002)


def kit_desk():
    box('desktop',(1.72,.055,.60),(0,.76,0),'kit_timber',.018)
    for z in (-.23,.23):
        rod('splayed desk leg',(-.76,0,z),(-.70,.73,z*.9),.022,'kit_frame')
    rod('rear brace',(-.70,.55,-.22),(.52,.55,-.22),.016,'kit_frame')
    for x in (.35,.63):
        for z in (-.20,.20):rod('cabinet foot',(x,0,z),(x,.09,z),.022,'kit_unit')
    box('drawer pedestal',(.36,.64,.51),(.50,.40,0),'kit_body',.015)
    for y in (.23,.45,.64):
        box('drawer front',(.33,.17,.026),(.50,y,.269),'kit_body',.01);pull(.50,y+.025,.285,.16)
    box('monitor foot',(.27,.018,.15),(0,.80,-.12),'kit_unit')
    rod('monitor stem',(0,.80,-.16),(0,.94,-.16),.021,'kit_unit')
    box('monitor bezel',(.46,.30,.035),(0,1.0,-.16),'kit_unit',.013)
    box('screen',(.415,.252,.005),(0,1.0,-.139),'kit_screen',.004)
    for i in range(6):box('screen text',(.13+(i%3)*.07,.007,.003),(-.04,1.08-i*.029,-.135),'kit_led',0)
    box('keyboard',(.36,.018,.12),(0,.801,.12),'kit_unit',.007)
    for i in range(10):
        for j in range(3):box('keycap',(.025,.009,.025),(-.153+i*.034,.815,.082+j*.034),'kit_frame',.002)
    cushion('mouse',(.06,.027,.09),(.27,.805,.11),'kit_unit',.01)
    rod('lamp base',(-.60,.79,-.10),(-.60,.81,-.10),.07,'kit_frame',16)
    path('jointed lamp arm',[(-.60,.81,-.10),(-.63,.98,-.16),(-.57,1.10,-.12)],.012,'kit_frame')
    lathe('lamp shade',[(.065,0),(.075,.015),(.045,.075),(.025,.08)],(-.57,1.05,-.10),'kit_body',1,1,12)


def kit_stove():
    box('toe plinth',(1.18,.09,.45),(0,.045,0),'kit_unit')
    box('range casing',(1.30,.74,.55),(0,.47,0),'kit_body',.025)
    box('hob',(1.37,.05,.60),(0,.89,0),'kit_unit',.014)
    for x in (-.45,-.12):
        for z in (-.15,.15):
            rod('burner',(x,.917,z),(x,.926,z),.073,'kit_frame',16)
            ring('burner ring',(x,.935,z),.055,.008,'iron_dark','xz')
            for a in (0,math.pi/2):
                rod('pan support',(x-.10*math.cos(a),.95,z-.10*math.sin(a)),(x+.10*math.cos(a),.95,z+.10*math.sin(a)),.009,'kit_unit',6)
    box('oven door seal',(.73,.47,.016),(-.25,.45,.283),'kit_unit')
    box('oven door frame',(.69,.44,.035),(-.25,.45,.307),'kit_frame',.014)
    box('oven glazing',(.57,.28,.009),(-.25,.44,.330),'kit_screen',.012)
    pull(-.25,.66,.335,.48)
    for x in (-.51,-.32,-.13,.06):rod('control knob',(x,.79,.278),(x,.79,.31),.027,'kit_frame',12)
    for y in (.29,.59):
        box('side drawer',(.43,.26,.027),(.42,y,.289),'kit_body',.012);pull(.42,y+.075,.309,.18)
    lathe('saucepan',[(0,0),(.11,0),(.135,.025),(.14,.11),(.125,.115),(.12,.025),(0,.02)],(.30,.923,0),'kit_frame',1,1,20)
    rod('pan handle',(.42,1.0,0),(.62,1.0,0),.018,'kit_unit')
    # Tapered extraction canopy, with open filters underneath.
    verts=[point((x,y,z)) for y,w,d in [(1.71,.94,.37),(1.95,.42,.26)] for x,z in [(-w/2,-.05-d/2),(w/2,-.05-d/2),(w/2,-.05+d/2),(-w/2,-.05+d/2)]]
    me=bpy.data.meshes.new('tapered extractor');me.from_pydata(verts,[],[(4,5,1,0),(5,6,2,1),(6,7,3,2),(7,4,0,3),(7,6,5,4),(0,1,2,3)]);me.update()
    o=bpy.data.objects.new('tapered extractor',me);bpy.context.collection.objects.link(o);finish(o,'tapered extractor','kit_frame')
    box('hood fascia',(.98,.07,.40),(0,1.68,-.05),'kit_frame')
    for i in range(8):box('hood filter',(.065,.01,.27),(-.33+i*.095,1.635,-.05),'kit_unit',.002)
    box('chimney',(.42,.60,.26),(0,2.20,-.10),'kit_frame',.015)


# Batch 3: open washroom forms, sleeping pods, civic furniture and trade machines.
def kit_bathtub():
    # A continuous rolled rim, sloping inner walls and a recessed basin floor.
    lathe('enamel tub',[(0,0),(.66,0),(.78,.06),(.97,.43),(1,.50),(.98,.55),(.92,.56),(.87,.52),(.82,.42),(.65,.12),(0,.12)],(0,0,0),'kit_white',.80,.30,32)
    rod('drain',( .48,.12,0),(.48,.125,0),.035,'kit_frame',12)
    path('swan neck tap',[(-.65,.48,0),(-.65,.72,0),(-.60,.76,0),(-.52,.76,0),(-.49,.72,0)],.021,'kit_frame')
    for z in (-.12,.12):
        rod('tap stem',(-.65,.5,z),(-.65,.57,z),.018)
        rod('cross tap',(-.70,.57,z),(-.60,.57,z),.012)
    for i in range(5):box('drain slot',(.035,.003,.004),(.48,.128,-.012+i*.006),'kit_unit',0)


def kit_shower():
    box('recessed shower floor',(1.68,.04,.82),(0,.02,0),'kit_white')
    for x in (-.86,.86):
        box('tray curb',(.08,.10,.90),(x,.05,0),'kit_white')
        box('privacy partition',(.035,1.83,.85),(x,.99,0),'kit_partition')
        for z in (-.43,.43):rod('corner extrusion',(x,.08,z),(x,1.95,z),.016)
    for z in (-.43,.43):box('tray threshold',(1.72,.10,.07),(0,.05,z),'kit_white')
    box('rear tiled panel',(1.69,1.83,.025),(0,.99,-.43),'kit_partition')
    # Sliding glass leaves: visible framing, transparent glass, usable opening.
    for x in (-.40,.27):
        z = .40 if x < 0 else .38
        box('glass leaf',(.72,1.63,.012),(x,.96,z),'kit_glass',0)
        for xx in (x-.36,x+.36):rod('glass stile',(xx,.15,z+.01),(xx,1.78,z+.01),.009)
        for y in (.15,1.78):rod('glass rail',(x-.36,y,z+.01),(x+.36,y,z+.01),.009)
    path('door pull',[(.57,.85,.40),(.57,.85,.435),(.57,1.10,.435),(.57,1.10,.40)],.012)
    path('riser pipe',[(0,.95,-.38),(0,1.86,-.38),(0,1.96,-.28),(0,1.96,-.15)],.014)
    rod('rain rose',(0,1.92,-.15),(0,1.95,-.15),.09,'kit_frame',16)
    for x in (-.12,.12):rod('mixer control',(x,.99,-.39),(x,.99,-.34),.035)
    rod('mixer bar',(-.14,.99,-.37),(.14,.99,-.37),.025)
    box('drain grate',(.20,.008,.10),(.50,.044,-.25),'kit_frame',.006)
    for i in range(6):box('grate slot',(.012,.002,.075),(.43+i*.027,.049,-.25),'kit_unit',0)


def kit_privy():
    box('moulded base',(.96,.12,.94),(0,.06,0),'kit_unit',.035)
    for x in (-.44,.44):box('moulded side',(.065,1.85,.86),(x,1.03,0),'kit_body',.026)
    box('rear wall',(.84,1.85,.055),(0,1.03,-.415),'kit_body',.025)
    for x in (-.46,.46):
        for z in (-.40,.40):rod('corner rib',(x,.16,z),(x,1.93,z),.025,'kit_body')
        for z in (-.28,-.08,.12,.30):box('side moulding',(.025,1.43,.025),(x*1.0435,1.01,z),'kit_body',.01)
    box('door jamb',(.83,1.81,.035),(0,1.01,.424),'kit_unit',.016)
    box('inset door',(.72,1.71,.045),(0,1.01,.445),'kit_body',.028)
    box('door recessed panel',(.53,1.13,.02),(0,.99,.472),'kit_body',.025)
    for x in (-.30,.30):box('door stiffener',(.026,1.49,.023),(x,.99,.48),'kit_body',.009)
    for y in (.42,1.56):rod('hinge',(-.37,y-.055,.47),(-.37,y+.055,.47),.018,'kit_frame')
    pull(.24,1.04,.48,.085,'kit_unit')
    box('occupied indicator',(.045,.035,.012),(.24,1.17,.483),'kit_meat',.003)
    box('vent recess',(.53,.13,.016),(0,1.76,.47),'kit_unit')
    for y in (1.72,1.76,1.80):box('vent louvre',(.55,.018,.027),(0,y,.482),'kit_body',.004)
    cushion('domed roof',(.98,.16,1.0),(0,2.02,0),'kit_white',.075)


def kit_capsule():
    for y in (0,1.08):
        box('pod floor',(1.58,.11,.94),(0,y+.055,0),'kit_body',.035)
        box('pod ceiling',(1.58,.10,.94),(0,y+.95,0),'kit_body',.035)
        for x in (-.73,.73):box('pod side',(.12,.88,.94),(x,y+.50,0),'kit_body',.035)
        box('recessed back',(1.35,.82,.055),(0,y+.51,-.442),'kit_unit')
        cushion('pod mattress',(1.29,.12,.77),(0,y+.19,0),'linen',.05)
        cushion('pod duvet',(1.30,.07,.45),(0,y+.28,.16),'kit_fabric',.03)
        cushion('pod pillow',(.67,.10,.22),(0,y+.29,-.25),'linen',.045)
        box('reading strip',(1.18,.025,.025),(0,y+.88,.40),'kit_led',.006)
        box('bedside console',(.17,.12,.025),(.55,y+.50,-.40),'kit_frame')
    for x in (.51,.70):rod('ladder upright',(x,.12,.50),(x,1.28,.50),.014)
    for y in (.35,.70,1.05):box('ladder tread',(.22,.035,.12),(.605,y,.49),'kit_frame')
    box('roof vent recess',(.65,.015,.20),(-.15,2.086,-.14),'kit_unit')
    for i in range(7):box('roof vent fin',(.025,.024,.19),(-.42+i*.09,2.095,-.14),'kit_body',.003)


def kit_bunk():
    for x in (-.45,.45):
        for z in (-.87,.87):rod('bedpost',(x,.02,z),(x,1.70,z),.024)
    for y in (.25,1.10):
        for x in (-.44,.44):box('bed rail',(.04,.07,1.75),(x,y,0),'kit_frame')
        for z in (-.85,.85):box('bed end',(.88,.07,.04),(0,y,z),'kit_frame')
        for i in range(9):box('support slat',(.86,.025,.09),(0,y,-.76+i*.19),'kit_frame',.003)
        cushion('mattress',(.87,.14,1.69),(0,y+.10,0),'linen',.06)
        cushion('blanket',(.89,.065,1.04),(0,y+.20,.30),'kit_fabric',.03)
        cushion('folded hem',(.89,.04,.14),(0,y+.235,-.18),'kit_fabric',.019)
        cushion('pillow',(.57,.10,.29),(0,y+.22,-.60),'linen',.045)
    for y in (1.48,1.64):
        rod('rear guard',(-.45,y,-.87),(.45,y,-.87),.017)
        for x in (-.45,.45):rod('side guard',(x,y,-.87),(x,y,.87),.017)
    for x in (-.19,.19):rod('ladder rail',(x,.06,.92),(x,1.45,.92),.018)
    for y in (.28,.56,.84,1.12):rod('ladder rung',(-.19,y,.92),(.19,y,.92),.017)


def kit_lathe():
    for x in (-.69,.69):
        box('pedestal foot',(.42,.06,.52),(x,.03,0),'kit_unit')
        box('cast pedestal',(.34,.73,.43),(x,.42,0),'kit_body',.035)
        box('access panel',(.25,.45,.015),(x,.41,.223),'kit_body')
        pull(x,.61,.236,.12)
    tray(0,.80,0,1.80,.52,'kit_frame')
    for z in (-.11,.11):box('precision bed way',(1.70,.08,.065),(0,.89,z),'kit_frame')
    box('headstock',(.36,.43,.40),(-.63,1.09,0),'kit_body',.045)
    rod('chuck',(-.45,1.12,0),(-.31,1.12,0),.13,'kit_frame',16)
    for a in (0,math.tau/3,2*math.tau/3):
        y=1.12+.075*math.cos(a);z=.075*math.sin(a)
        box('chuck jaw',(.05,.045,.045),(-.30,y,z),'kit_unit',.004)
    rod('workpiece',(-.30,1.12,0),(.50,1.12,0),.035,'kit_frame',12)
    box('tailstock saddle',(.29,.07,.30),(.57,.95,0),'kit_frame')
    box('tailstock casting',(.22,.21,.21),(.62,1.08,0),'kit_body',.035)
    rod('quill',(.43,1.12,0),(.62,1.12,0),.06,'kit_frame')
    box('cross slide',(.29,.08,.38),(.08,.97,.02),'kit_frame')
    box('apron',(.30,.22,.07),(.08,.84,.24),'kit_body')
    box('tool post',(.11,.15,.12),(.08,1.08,.10),'kit_unit')
    box('cutting tool',(.19,.025,.035),(.025,1.14,.045),'kit_frame',.003)
    rod('leadscrew',(-.77,.80,.23),(.77,.80,.23),.018,'kit_frame')
    for x,y,z in [(.08,.84,.30),(-.64,1.08,.24),(.67,1.12,.15)]:
        ring('handwheel',(x,y,z),.075,.012,'kit_frame')
        for a in range(3):rod('handwheel spoke',(x,y,z),(x+.07*math.cos(a*math.tau/3),y+.07*math.sin(a*math.tau/3),z),.006)
    for y in (1.05,1.16):box('control button',(.035,.03,.017),(-.74,y,.21),'kit_unit',.004)


def kit_loom():
    for x in (-.83,.83):
        for z in (-.33,.33):box('cast foot',(.20,.06,.20),(x,.03,z),'kit_unit')
        for z in (-.30,.30):box('loom upright',(.09,1.28,.09),(x,.65,z),'kit_body')
        for y in (.30,1.27):box('side tie',(.09,.08,.66),(x,y,0),'kit_body')
    box('creel beam',(1.72,.08,.08),(0,1.31,-.31),'kit_body')
    for y in (.99,1.19):
        rod('bobbin rack',(-.79,y-.07,-.28),(.79,y-.07,-.28),.017)
        for i in range(10):
            x=-.70+i*.155
            rod('spindle',(x,y-.07,-.28),(x,y+.075,-.28),.009)
            rod('thread cone',(x,y-.05,-.28),(x,y+.05,-.28),.035,['kit_fabric','linen'][i%2],8)
    for i in range(28):
        x=-.72+i*.053
        path('warp thread',[(x,1.07,-.24),(x,.94,-.04),(x,.90,.25)],.003,'linen')
    for y in (.86,1.12):box('heddle bar',(1.56,.025,.025),(0,y,-.04),'kit_frame',.004)
    for i in range(20):rod('heddle',(-.70+i*.074,.86,-.04),(-.70+i*.074,1.12,-.04),.003,'kit_frame',6)
    rod('cloth roll',(-.78,.79,.27),(.78,.79,.27),.095,'kit_fabric',16)
    box('woven cloth',(1.46,.012,.21),(0,.89,.17),'kit_fabric',0)
    box('beater',(1.56,.055,.035),(0,.98,.10),'kit_frame')
    for x in (-.77,.77):rod('beater arm',(x,.45,.29),(x,1.02,.10),.018,'kit_body')
    ring('drive pulley',(.89,.53,0),.21,.025,'kit_unit','yz')
    for i in range(4):rod('pulley spoke',(.89,.53,0),(.89,.53+.19*math.cos(i*math.pi/2),.19*math.sin(i*math.pi/2)),.014,'kit_frame')
    box('control housing',(.22,.30,.12),(.69,1.03,.34),'kit_body')
    for y in (.98,1.09):rod('control button',(.69,y,.40),(.69,y,.42),.022,'kit_unit',8)


def kit_forge():
    for x in (-.70,.70):
        for z in (-.25,.25):box('bench leg',(.07,.77,.07),(x,.385,z),'kit_body')
    tray(0,.77,0,1.58,.64,'kit_frame')
    box('lower shelf',(1.43,.035,.48),(0,.19,0),'kit_body')
    box('refractory floor',(.77,.07,.46),(-.20,.85,0),'kit_goods0')
    for x in (-.61,.21):box('forge wall',(.12,.30,.46),(x,1.02,0),'kit_frame',.035)
    box('arched chamber roof',(.88,.10,.46),(-.20,1.20,0),'kit_frame',.035)
    box('deep chamber back',(.71,.28,.025),(-.20,1.02,-.215),'kit_unit')
    box('hot refractory',(.65,.035,.28),(-.20,.90,-.03),'kit_orange')
    for x in (-.41,.01):
        rod('burner',(x,1.24,0),(x,1.42,0),.045,'kit_unit')
        path('gas pipe',[(x,1.42,0),(x,1.46,-.17),(.55,1.46,-.17),(.55,1.10,-.17)],.012,'kit_frame')
    lathe('gas bottle',[(0,0),(.095,0),(.11,.04),(.11,.40),(.08,.46),(.03,.48),(.03,.53),(0,.53)],(.58,.80,-.06),'kit_meat',1,1,16)
    # Four-sided tapered extraction hood, open underneath.
    verts=[point((x,y,z)) for y,w,d in [(1.95,1.36,.55),(2.35,.28,.22)] for x,z in [(-w/2,-.25-d/2),(w/2,-.25-d/2),(w/2,-.25+d/2),(-w/2,-.25+d/2)]]
    faces=[(i,(i+1)%4,(i+1)%4+4,i+4) for i in range(4)]
    me=bpy.data.meshes.new('hood');me.from_pydata(verts,[],faces);me.update()
    o=bpy.data.objects.new('tapered hood',me);bpy.context.collection.objects.link(o);finish(o,'tapered hood','kit_frame')
    # Thickness makes the underside readable without double-sided rendering.
    mod=o.modifiers.new('hood sheet','SOLIDIFY');mod.thickness=.015;bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier=mod.name)
    rod('exhaust flue',(0,2.33,-.25),(0,2.85,-.25),.105,'kit_frame',12)


def kit_oven():
    feet(1.45,.42,.10)
    box('oven case',(1.60,.96,.55),(0,.61,0),'kit_body',.035)
    for y in (.35,.80):
        box('door gasket',(1.30,.35,.018),(-.08,y,.28),'kit_unit')
        box('door frame',(1.25,.32,.035),(-.08,y,.30),'kit_frame')
        box('oven window',(1.05,.20,.014),(-.08,y,.323),'kit_screen',.014)
        box('warm chamber line',(.99,.017,.008),(-.08,y-.066,.333),'kit_orange',.003)
        pull(-.08,y+.14,.33,.86)
        for dy in (-.08,.08):rod('temperature dial',(.68,y+dy,.28),(.68,y+dy,.32),.030,'kit_unit',12)
    for i in range(12):box('top vent',(.055,.003,.10),(-.64+i*.115,1.09,-.10),'kit_unit',.004)
    box('lower plinth',(1.52,.10,.52),(0,.12,0),'kit_frame')


def kit_sideboard():
    feet(1.58,.32,.10)
    box('cabinet base',(1.77,.05,.49),(0,.13,0),'kit_timber')
    box('cabinet top',(1.80,.05,.51),(0,.48,0),'kit_timber',.015)
    for x in (-.86,-.31,.31,.86):box('carcass stile',(.04,.31,.46),(x,.30,0),'kit_timber')
    box('cabinet back',(1.72,.31,.025),(0,.30,-.225),'kit_timber')
    for x in (-.58,.58):
        box('recessed door',(.49,.28,.025),(x,.30,.218),'kit_timber')
        pull(x,.39,.239,.17)
    box('open media shelf',(.58,.025,.42),(0,.29,0),'kit_timber')
    box('receiver',(.42,.065,.28),(0,.345,.04),'kit_unit')
    for x in (-.14,.14):rod('receiver knob',(x,.345,.18),(x,.345,.19),.014,'kit_frame',8)
    box('screen pedestal',(.34,.018,.19),(0,.52,-.10),'kit_unit')
    rod('screen stalk',(0,.52,-.10),(0,.64,-.10),.026,'kit_unit')
    cushion('thin display bezel',(1.20,.43,.035),(0,.77,-.10),'kit_unit',.014)
    box('display glass',(1.13,.36,.008),(0,.78,-.078),'kit_screen',.005)


def kit_shelf():
    for x in (-.83,.83):box('bookcase side',(.045,1.80,.40),(x,.90,0),'kit_timber')
    box('back panel',(1.65,1.71,.022),(0,.92,-.19),'kit_timber')
    for y in (.10,.52,.94,1.36,1.78):box('shelf board',(1.69,.035,.40),(0,y,0),'kit_timber')
    for row,y in enumerate((.12,.54,.96,1.38)):
        x=-.76
        for i in range(15):
            if i in (5,11): x+=.09;continue
            w=[.055,.075,.065,.09][(i+row)%4];h=[.25,.29,.23,.32,.27][(i+2*row)%5]
            m=['kit_fabric','kit_goods0','kit_goods2'][ (i+row)%3]
            box('book pages',(w-.012,h-.014,.26),(x+w/2,y+h/2,-.015),'linen',.003)
            for xx in (x,x+w):box('book cover',(.006,h,.28),(xx,y+h/2,-.01),m,.002)
            box('book spine',(w,h,.012),(x+w/2,y+h/2,.13),m,.004)
            for yy in (y+.035,y+h-.035):box('spine band',(w*.75,.008,.003),(x+w/2,yy,.138),'linen',0)
            x+=w+.013
        # Low horizontal stack leaves deliberate negative space above it.
        for j in range(2):box('stacked folio',(.24,.035,.26),(.62,y+.025+j*.04,0),'kit_goods0',.005)


def kit_pew():
    # Solid shaped pew ends carry the seat and rise into the tall back.
    profile=[(-.30,0),(.22,0),(.22,.48),(.16,.58),(.04,.64),
             (-.12,1.0),(-.18,1.06),(-.30,1.06)]
    for x in (-.88,.88):
        verts=[point((xx,y,z)) for xx in (x-.045,x+.045) for z,y in profile]
        n=len(profile)
        faces=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]
        faces += [(i,n+i,n+(i+1)%n,(i+1)%n) for i in range(n)]
        me=bpy.data.meshes.new('solid pew end');me.from_pydata(verts,[],faces);me.update()
        o=bpy.data.objects.new('shaped solid end panel',me);bpy.context.collection.objects.link(o)
        finish(o,'shaped solid end panel','kit_timber',.008)
    box('plank seat',(1.76,.065,.43),(0,.46,-.015),'kit_timber',.01)
    box('lower stretcher',(1.76,.08,.06),(0,.20,-.08),'kit_timber')
    box('solid back panel',(1.76,.57,.045),(0,.755,-.245),'kit_timber',.006)
    for y in (.51,1.025):
        box('back panel rail',(1.76,.055,.065),(0,y,-.229),'kit_timber',.007)
    for x in (-.83,-.28,.28,.83):
        box('back panel stile',(.045,.49,.065),(x,.77,-.229),'kit_timber',.006)
    box('back crown',(1.76,.045,.08),(0,1.05,-.245),'kit_timber',.009)
    box('rear book ledge',(1.67,.035,.12),(0,.75,-.31),'kit_timber',.006)
    box('book ledge lip',(1.67,.055,.018),(0,.77,-.361),'kit_timber',.004)

# Batch 4: remaining high-blockiness audit candidates, including period furniture.
def kit_rack():
    # Three separate pressed-steel lockers, with recessed doors and louvres.
    for x in (-.59,0,.59):
        box('locker plinth',(.55,.07,.46),(x,.035,0),'kit_unit')
        box('locker shell',(.57,1.78,.49),(x,.96,0),'kit_body',.018)
        box('door recess',(.512,1.69,.012),(x,.96,.250),'kit_unit',.004)
        box('inset steel door',(.488,1.66,.024),(x,.96,.266),'kit_body',.012)
        for y in (.30,.36,.42,1.42,1.48):
            box('louvre opening',(.34,.019,.007),(x,y,.281),'kit_unit',.002)
            box('louvre lip',(.34,.012,.014),(x,y+.013,.285),'kit_frame',.003)
        box('label holder',(.24,.055,.012),(x,1.62,.284),'kit_frame',.003)
        box('locker label',(.20,.033,.005),(x,1.62,.292),'kit_blue' if x else 'kit_orange',.002)
        pull(x+.16,.95,.283,.055)
        rod('key barrel',(x+.16,.86,.28),(x+.16,.86,.294),.016,'kit_unit',8)
        for y in (.27,1.54):box('door hinge',(.025,.08,.03),(x-.24,y,.279),'kit_frame',.004)


def kit_chest():
    feet(1.36,.43,.07)
    box('trunk body',(1.6,.37,.55),(0,.24,0),'kit_body',.025)
    box('lid gasket',(1.61,.018,.56),(0,.432,0),'kit_unit',.004)
    box('overlapping lid',(1.64,.06,.58),(0,.468,0),'kit_body',.018)
    for x in (-.55,.55):
        box('lid strap',(.045,.012,.58),(x,.503,0),'kit_frame',.003)
        box('strap front',(.045,.28,.012),(x,.32,.282),'kit_frame',.003)
        box('latch plate',(.08,.10,.022),(x,.407,.299),'kit_frame',.006)
        box('latch tongue',(.029,.066,.014),(x,.407,.316),'kit_unit',.003)
        box('rear hinge',(.13,.045,.027),(x,.447,-.294),'kit_frame',.005)
    pull(0,.27,.282,.28)
    for sx in (-1,1):
        path('side carrying handle',[(sx*.806,.30,-.10),(sx*.845,.30,-.10),(sx*.845,.30,.10),(sx*.806,.30,.10)],.014)
        for z in (-.25,.25):box('corner shoe',(.065,.065,.055),(sx*.785,.10,z),'kit_frame',.006)


def kit_sickbed():
    first = len(OBJECTS)
    # Hospital bed, not the salvage camp cot. Open rails, four castors, IV and monitor.
    for x in (-.25,.25):
        for z in (-.70,.70):
            wheel(x,.065,z,.06,.034)
            rod('castor fork',(x,.10,z),(x,.43,z),.022)
        rod('mattress frame',(x,.46,-.80),(x,.46,.80),.024)
        path('safety rail',[(x*1.18,.47,-.5),(x*1.18,.85,-.5),(x*1.18,.85,.32),(x*1.18,.47,.32)],.018)
        for z in (-.32,.12):rod('rail upright',(x*1.18,.52,z),(x*1.18,.85,z),.012)
    box('articulated mattress deck',(.59,.055,1.65),(0,.48,0),'kit_frame')
    cushion('hospital mattress',(.58,.14,1.60),(0,.58,0),'linen',.05)
    cushion('folded blanket',(.59,.06,.83),(0,.68,.36),'kit_fabric',.026)
    cushion('blanket fold',(.59,.04,.14),(0,.72,.01),'kit_fabric',.018)
    cushion('pillow',(.40,.09,.26),(0,.69,-.57),'linen',.038)
    for z in (-.80,.80):
        for x in (-.28,.28):rod('endboard post',(x,.35,z),(x,.94 if z<0 else .70,z),.022)
        cushion('endboard',(.55,.26,.045),(0,.81 if z<0 else .57,z),'kit_body',.018)
        box('endboard hand slot',(.26,.038,.049),(0,.88 if z<0 else .64,z),'kit_unit',.012)
    for x in (-.47,.47):
        rod('equipment stand',(x,.035,-.68),(x,1.53,-.68),.012)
        for a in range(4):
            dx=.10*math.cos(a*math.pi/2);dz=.10*math.sin(a*math.pi/2)
            rod('stand foot',(x,.07,-.68),(x+dx,.02,-.68+dz),.012)
    box('monitor bezel',(.30,.22,.055),(-.47,1.29,-.68),'kit_unit',.014)
    box('monitor glass',(.264,.183,.008),(-.47,1.29,-.648),'kit_screen',.003)
    path('pulse trace',[(-.58,1.28,-.642),(-.54,1.28,-.642),(-.52,1.32,-.642),(-.50,1.24,-.642),(-.48,1.28,-.642),(-.36,1.28,-.642)],.003,'kit_green')
    path('IV hook',[(.47,1.50,-.68),(.47,1.59,-.68),(.54,1.59,-.68),(.54,1.54,-.68)],.008)
    cushion('IV bag',(.12,.18,.035),(.54,1.42,-.68),'kit_glass',.012)
    path('IV tubing',[(.54,1.32,-.68),(.55,1.10,-.66),(.48,.87,-.34),(.29,.76,-.2)],.004,'kit_white')


    for o in OBJECTS[first:]:
        slot = o.data.materials[0].name
        o.data.materials[0] = material({'iron_dark': 'kit_unit', 'steel': 'kit_frame', 'linen': 'kit_white', 'kit_body': 'kit_frame', 'kit_screen': 'kit_unit'}.get(slot, slot))


def kit_sbench():
    # Public stone bench with a timber seat; stone piers leave legroom below.
    for x in (-.70,.70):
        box('stone pier',(.22,.40,.43),(x,.20,0),'kit_body',.025)
        box('pier foot',(.29,.06,.47),(x,.03,0),'kit_body',.012)
    for z in (-.19,-.063,.063,.19):
        box('seat plank',(1.96,.07,.116),(0,.455,z),'kit_timber',.012)
    for x in (-.70,.70):
        for z in (-.19,.19):rod('seat bolt',(x,.489,z),(x,.492,z),.009,'kit_frame',8)


def kit_wheel():
    # Domestic sewing machine: an open throat between needle and right pillar.
    box('sewing tabletop',(.80,.045,.45),(0,.72,0),'kit_timber',.012)
    for x in (-.34,.34):
        for z in (-.17,.17):rod('table leg',(x,0,z),(x,.70,z),.014)
        rod('foot stretcher',(x,.15,-.17),(x,.15,.17),.012)
    rod('table crossbar',(-.34,.16,-.15),(.34,.16,-.15),.012)
    box('foot controller',(.12,.028,.12),(.08,.025,.03),'kit_unit',.009)
    path('power lead',[(.11,.03,.01),(.26,.03,-.10),(.29,.65,-.15),(.16,.76,-.08)],.004,'kit_unit')
    cushion('machine bed',(.42,.032,.18),(0,.758,0),'kit_white',.014)
    cushion('motor pillar',(.10,.20,.15),(.15,.865,0),'kit_white',.034)
    cushion('overhanging arm',(.35,.07,.14),(.025,.978,0),'kit_white',.028)
    cushion('needle head',(.078,.13,.12),(-.12,.923,0),'kit_white',.025)
    rod('needle bar',(-.12,.776,.008),(-.12,.867,.008),.004,'kit_frame',8)
    box('presser foot',(.04,.007,.035),(-.12,.783,.02),'kit_frame',.001)
    box('needle plate',(.11,.004,.105),(-.10,.777,0),'kit_frame',.002)
    rod('handwheel',(.19,.925,0),(.225,.925,0),.046,'kit_unit',16)
    rod('wheel center',(.224,.925,0),(.228,.925,0),.023,'kit_frame',12)
    rod('thread spindle',(.12,.998,0),(.12,1.03,0),.004,'kit_frame',8)
    rod('thread spool',(.12,1.002,0),(.12,1.026,0),.015,'kit_fabric',10)
    path('top thread',[(.12,1.026,0),(-.09,1.016,.03),(-.13,.92,.061),(-.12,.80,.01)],.0018,'linen')
    rod('stitch selector',(.14,.86,.072),(.14,.86,.081),.020,'kit_frame',12)


def kit_mortar():
    box('cabinet plinth',(.80,.08,.44),(0,.04,0),'kit_unit')
    box('dispensary carcass',(.86,.74,.50),(0,.45,0),'kit_body')
    for x in (-.275,0,.275):
        for y,h in ((.25,.34),(.56,.23),(.73,.08)):
            box('drawer front',(.255,h,.025),(x,y,.263),'kit_body',.008)
            pull(x,y+h*.2,.280,.15)
    box('chemical resistant top',(.90,.05,.55),(0,.845,0),'kit_unit',.012)
    for x,mat in ((-.31,'kit_goods2'),(-.20,'kit_goods2'),(-.09,'kit_goods2')):
        lathe('reagent flask',[(0,0),(.045,0),(.055,.015),(.055,.07),(.022,.115),(.022,.18),(.016,.18),(.016,.115),(.045,.06),(0,.012)],(x,.87,-.12),'kit_glass',segments=12)
        rod('reagent',(x,.884,-.12),(x,.916,-.12),.044,mat,12)
        rod('flask stopper',(x,1.041,-.12),(x,1.058,-.12),.024,'kit_unit',10)
    box('digital balance',(.17,.04,.15),(-.04,.895,.12),'kit_white',.009)
    rod('weighing pan',(-.04,.916,.12),(-.04,.923,.12),.058,'kit_frame',16)
    box('balance readout',(.06,.012,.007),(-.04,.895,.199),'kit_unit',.002)
    cushion('microscope foot',(.17,.035,.19),(.27,.889,0),'kit_unit',.012)
    path('microscope curved arm',[(.30,.90,-.06),(.34,.97,-.065),(.34,1.08,-.05),(.28,1.14,0)],.025,'kit_unit')
    box('specimen stage',(.12,.017,.10),(.25,1.001,.018),'kit_unit',.003)
    box('slide',(.07,.005,.022),(.25,1.013,.026),'kit_frame',.001)
    rod('objective',(.25,1.026,.02),(.27,1.09,.008),.014,'kit_frame',10)
    rod('eyepiece',(.28,1.11,0),(.25,1.19,-.025),.021,'kit_unit',12)
    rod('focus knob',(.32,1.04,-.05),(.38,1.04,-.05),.024,'kit_frame',12)


def kit_laver():
    # Open steel basin, sloped inner walls and a drain. No cap at rim height.
    for x in (-.83,.83):
        for z in (-.16,.16):rod('trough leg',(x,0,z),(x,.69,z),.022)
        rod('leg brace',(x,.22,-.16),(x,.22,.16),.016)
    rod('long brace',(-.83,.25,-.16),(.83,.25,-.16),.016)
    box('basin floor',(1.81,.026,.365),(0,.69,0),'kit_frame',.012)
    for z in (-.197,.197):box('basin wall',(1.84,.20,.027),(0,.79,z),'kit_frame',.012,tilt=.20 if z<0 else -.20)
    for x in (-.905,.905):box('basin end',(.03,.20,.40),(x,.79,0),'kit_frame',.012)
    for z in (-.22,.22):rod('rolled long rim',(-.91,.89,z),(.91,.89,z),.013)
    for x in (-.915,.915):rod('rolled end rim',(x,.89,-.22),(x,.89,.22),.013)
    rod('drain',(0,.704,0),(0,.707,0),.036,'kit_unit',16)
    for x in (-.46,.46):
        path('curved spout',[(x,.88,-.19),(x,1.11,-.19),(x,1.16,-.17),(x,1.16,-.10),(x,1.12,-.08)],.013)
        rod('tap valve',(x,.94,-.19),(x,.98,-.19),.022,'kit_frame',12)
        rod('tap crossbar',(x-.04,.99,-.19),(x+.04,.99,-.19),.008,'kit_frame',8)


def kit_saunabench():
    # Two open slatted tiers and a guarded heater with irregular stones.
    for y,z in ((.45,.18),(.90,-.24)):
        width, center = (1.42, -.25) if y < .5 else (1.92, 0)
        for x in (center-width/2+.08, center+width/2-.08):
            for zz in (z-.16,z+.16):box('tier leg',(.05,y-.03,.05),(x,(y-.03)/2,zz),'kit_timber',.006)
            box('seat bearer',(.06,.07,.40),(x,y-.07,z),'kit_timber',.005)
        for i in range(5):box('sauna slat',(width,.06,.074),(center,y,z-.16+i*.08),'kit_timber',.008)
        for yy in (y-.16,y-.29):box('front apron slat',(width,.075,.025),(center,yy,z+.17),'kit_timber',.005)
    box('heater shell',(.32,.43,.32),(.72,.245,.38),'kit_unit',.018)
    for x in (.54,.90):
        for z in (.20,.56):box('heater guard post',(.025,.51,.025),(x,.255,z),'kit_timber',.004)
    for y in (.22,.43):
        box('heater guard front',(.38,.035,.025),(.72,y,.56),'kit_timber',.004)
        for x in (.54,.90):box('heater guard side',(.025,.035,.36),(x,y,.38),'kit_timber',.004)
    # Explicit latitude rings give the stones stable face order on each export.
    profile = [(.053*math.cos(-math.pi/2+j*math.pi/8), .037*math.sin(-math.pi/2+j*math.pi/8)) for j in range(9)]
    for i in range(8):
        lathe('sauna stone',profile,(.62+(i%3)*.09,.485+(i//5)*.025,.29+(i//3)*.085),'kit_body',1,.047/.053,12)
    for i in range(5):box('heater vent',(.23,.013,.008),(.72,.13+i*.045,.544),'kit_frame',.002)


def kit_eastern_bed():
    # Tatami and futon on the floor, not a western bedframe.
    box('woven sleeping mat',(.96,.045,1.72),(0,.0225,0),'kit_goods0',.005)
    for x in (-.46,.46):box('mat cloth border',(.04,.004,1.72),(x,.047,0),'kit_timber',.001)
    for i in range(36):box('mat weave',(.86,.002,.009),(0,.047,-.83+i*.047),'kit_goods1',0)
    cushion('floor mattress',(.89,.10,1.40),(0,.11,.02),'linen',.043)
    cushion('futon quilt',(.85,.055,.90),(0,.183,.24),'kit_fabric',.023)
    cushion('turned quilt edge',(.85,.032,.14),(0,.215,-.14),'kit_fabric',.014)
    cushion('small pillow',(.47,.07,.25),(0,.191,-.48),'linen',.029)
    for x in (-.28,0,.28):
        for z in (.03,.30,.57):box('quilt tie',(.012,.003,.012),(x,.212,z),'kit_seam',0)


def kit_eastern_settle():
    # Luohan couch: waisted daybed, open rail panels, loose cushions and tea table.
    for x in (-.85,.85):
        for z in (-.29,.29):
            box('square couch foot',(.09,.30,.09),(x,.15,z),'kit_timber',.01)
            box('foot return',(.13,.06,.11),(x,.03,z),'kit_timber',.008)
    box('waisted apron',(1.79,.13,.63),(0,.30,0),'kit_timber',.012)
    box('seat frame',(1.88,.07,.70),(0,.40,0),'kit_timber',.014)
    for x in (-.46,.46):cushion('silk seat cushion',(.85,.065,.59),(x,.465,.015),'kit_fabric',.028)
    for x in (-.91,.91):
        for z in (-.32,.32):box('rail post',(.045,.39,.045),(x,.60,z),'kit_timber',.008)
        box('side top rail',(.06,.055,.70),(x,.76,0),'kit_timber',.009)
        box('side lower rail',(.035,.035,.64),(x,.54,0),'kit_timber',.004)
        for z in (-.20,0,.20):box('side lattice',(.025,.19,.025),(x,.64,z),'kit_timber',.004)
    for y in (.55,.79):box('back rail',(1.88,.055,.05),(0,y,-.32),'kit_timber',.008)
    for x in (-.60,-.30,0,.30,.60):
        box('back lattice stile',(.028,.21,.035),(x,.67,-.32),'kit_timber',.003)
        box('back lattice return',(.16,.025,.035),(x+.065,.69,-.32),'kit_timber',.003)
    for x in (-.15,.15):
        for z in (-.10,.10):box('tea table leg',(.03,.105,.03),(x,.545,z),'kit_body',.004)
    box('tea table top',(.40,.035,.30),(0,.605,0),'kit_body',.008)
    lathe('tea bowl',[(0,0),(.025,0),(.04,.035),(.035,.038),(.028,.008),(0,.008)],(.07,.624,0),'kit_goods2',segments=12)


def kit_eastern_cupboard():
    # Round-corner cabinet with projecting cap, recessed panels and split brass plate.
    for x in (-.71,.71):
        for z in (-.22,.22):box('cabinet leg',(.075,.18,.075),(x,.09,z),'kit_timber',.014)
    cushion('round corner carcass',(1.64,1.48,.56),(0,.94,0),'kit_body',.065)
    box('door shadow',(1.49,1.36,.012),(0,.95,.286),'kit_timber',.005)
    for x in (-.375,.375):
        box('floating door panel',(.65,1.24,.025),(x,.95,.302),'kit_body',.015)
        for xx in (x-.343,x+.343):box('door stile',(.035,1.37,.040),(xx,.95,.319),'kit_body',.007)
        for y in (.28,1.62):box('door rail',(.72,.035,.040),(x,y,.319),'kit_body',.007)
    cushion('overhanging cap',(1.72,.075,.60),(0,1.765,0),'kit_timber',.025)
    box('lower apron',(1.50,.085,.55),(0,.19,0),'kit_body',.012)
    for x in (-.055,.055):
        box('brass lock plate',(.10,.23,.012),(x,1.03,.348),'kit_trim',.016)
        ring('pendant pull',(x,1.025,.370),.026,.005,'kit_trim','xy')
    for x in (-.73,.73):
        for y in (.42,1.48):box('brass hinge',(.10,.04,.012),(x,y,.346),'kit_trim',.004)


def kit_eastern_medchest():
    # Apothecary drawers sit inside a frame, with finger pulls and label pockets.
    box('cabinet base',(1.88,.10,.46),(0,.05,0),'kit_timber',.016)
    box('cabinet back',(1.80,1.74,.03),(0,.94,-.205),'kit_timber',.005)
    for x in (-.91,.91):box('cabinet side',(.06,1.80,.45),(x,.99,0),'kit_timber',.009)
    for r in range(8):
        y=.22+r*.205
        box('drawer shelf',(1.80,.018,.42),(0,y-.09,0),'kit_timber',.003)
        for c in range(8):
            x=-.7875+c*.225
            box('drawer box',(.211,.184,.38),(x,y,.005),'kit_body',.006)
            box('raised drawer lip',(.198,.170,.018),(x,y,.207),'kit_body',.004)
            box('label pocket',(.095,.038,.006),(x,y+.038,.220),'kit_trim',.001)
            box('paper label',(.083,.027,.004),(x,y+.038,.225),'linen',.001)
            pull(x,y-.035,.221,.055,'kit_trim')
    box('cabinet cornice',(1.90,.065,.49),(0,1.90,0),'kit_timber',.014)
    for i,x in enumerate((-.65,-.22,.22,.65)):
        lathe('medicine jar',[(0,0),(.06,0),(.078,.025),(.075,.135),(.052,.16),(.052,.18),(0,.18)],(x,1.935,0),['kit_goods2','linen','kit_body','kit_goods2'][i],segments=12)
        rod('jar lid',(x,2.115,0),(x,2.13,0),.058,'kit_trim',12)


BATCH4 = {f.__name__: f for f in (kit_rack,kit_sickbed,kit_chest,kit_sbench,kit_wheel,kit_mortar,kit_laver,kit_saunabench,kit_eastern_bed,kit_eastern_settle,kit_eastern_cupboard,kit_eastern_medchest)}

BATCH3 = {f.__name__: f for f in (kit_bathtub,kit_shower,kit_privy,kit_capsule,kit_bunk,kit_forge,kit_lathe,kit_oven,kit_sideboard,kit_shelf,kit_pew,kit_loom)}

BATCH2 = {f.__name__: f for f in (kit_chair,kit_desk,kit_bed,kit_kingbed,kit_washstand,kit_settle,kit_cupboard,kit_closestool,kit_counter,kit_wardrobe,kit_dresser,kit_worktop,kit_stove)}

# Batch 5: storage, shared tables and the remaining eastern furniture.
def kit_crate():
    for pos,size in [((0,.2,0),(.55,.4,.45)),((.04,.56,-.02),(.42,.32,.36))]:
        parcel(pos,size)
        x,y,z=pos; w,h,d=size
        for s in (-1,1):
            box('fold seam',(w*.42,.004,.005),(x+s*w*.26,y+h/2+.002,z),'kit_unit',0)
            box('tape return',(.032,h*.25,.005),(x,y+h*.375,z+s*d/2),'rope',0)
        # Recessed hand grip, with a folded cardboard lip.
        box('carry slot',(.12,.025,.006),(x+w/2+.002,y+h*.18,z),'kit_unit',.005).rotation_euler.z=math.pi/2


def kit_stillage():
    for x in (-.88,.88):
        for z in (-.3,.3):
            box('angle upright',(.045,1.6,.045),(x,.8,z),'kit_frame',.007)
            box('rack shoe',(.11,.035,.12),(x,.0175,z),'kit_frame')
            for y in [.3,.65,1,1.35]:box('adjustment slot',(.012,.025,.003),(x,y,z+.024),'kit_unit',.002)
    for y in [.1,.58,1.06,1.54]:
        box('folded shelf',(1.8,.025,.62),(0,y,0),'kit_frame',.006)
        for z in (-.3,.3):box('shelf stiffener',(1.78,.045,.018),(0,y-.025,z),'kit_frame',.005)
    for a,b in [((-.86,.15,-.3),(.86,1.5,-.3)),((.86,.15,-.3),(-.86,1.5,-.3))]:rod('rear diagonal',a,b,.012,'kit_frame',6)
    for row in range(3):
        for col in range(3):
            if (row,col)==(1,1):continue
            parcel((-.58+col*.58,.255+row*.48,-.025),(.40 if col==0 else .32,.28,.39),'kit_goods0')


def kit_eastern_chair():
    box('seat frame',(.46,.055,.42),(0,.46,0),'kit_timber',.014)
    box('woven seat insert',(.37,.012,.33),(0,.493,0),'linen',.005)
    for x in (-.2,.2):
        for z in (-.18,.18):
            rod('splayed leg',(x*1.05,.02,z*1.08),(x,.45,z),.023,'kit_timber',8)
        path('back upright',[(x,.46,-.18),(x,.73,-.205),(x,.99,-.19)],.022,'kit_timber')
        path('shaped arm',[(x,.69,.19),(x,.71,.07),(x,.73,-.12),(x,.75,-.19)],.022,'kit_timber')
        rod('arm support',(x,.48,.14),(x,.69,.14),.014,'kit_timber',8)
        rod('side stretcher',(x,.18,-.18),(x,.18,.18),.015,'kit_timber',8)
    path('yoke crest',[(-.28,.97,-.18),(-.23,.995,-.19),(-.12,.98,-.205),(0,.97,-.21),(.12,.98,-.205),(.23,.995,-.19),(.28,.97,-.18)],.026,'kit_timber')
    path('curved back splat',[(0,.49,-.18),(0,.66,-.23),(0,.83,-.23),(0,.96,-.21)],.035,'kit_timber')
    rod('front stretcher',(-.2,.16,.18),(.2,.16,.18),.017,'kit_timber',8)


def kit_stall():
    # Reading rail only; kits.js retains its variable-length row of batch-2 chairs.
    for x in (-.9,0,.9):
        box('reading rail post',(.065,.8,.065),(x,.4,0),'kit_timber',.01)
        box('post foot',(.14,.04,.24),(x,.02,-.045),'kit_timber')
    for y in (.16,.65):box('panel rail',(1.8,.065,.045),(0,y,0),'kit_timber')
    for x in (-.45,.45):
        box('recessed panel',(.79,.42,.02),(x,.4,0),'kit_timber',.006)
        for dx in (-.35,.35):box('panel stile',(.035,.43,.025),(x+dx,.4,.022),'kit_timber',.004)
    box('sloped book rest',(1.92,.04,.3),(0,.82,-.08),'kit_timber',.014,tilt=-.2)
    box('book stop',(1.87,.025,.025),(0,.802,.063),'kit_timber',.005)


def kit_table():
    box('bevel table top',(1.8,.05,.7),(0,.74,0),'kit_timber',.02)
    for z in (-.29,.29):box('apron',(1.58,.09,.035),(0,.675,z),'kit_timber',.009)
    for x in (-.82,.82):
        box('end apron',(.035,.09,.58),(x,.675,0),'kit_timber',.009)
        for z in (-.27,.27):
            rod('taper leg',(x,.018,z),(x,.71,z),.029,'kit_frame',8)
            box('foot glide',(.05,.025,.05),(x,.0125,z),'kit_unit',.006)


def kit_form():
    for z in (-.15,-.05,.05,.15):box('seat slat',(1.72,.05,.087),(0,.44,z),'kit_timber',.012)
    for x in (-.7,.7):
        path('bent trestle',[(x,.02,-.15),(x,.37,-.11),(x,.4,0),(x,.37,.11),(x,.02,.15)],.028,'kit_frame')
        for z in (-.15,.15):box('foot',(.09,.025,.08),(x,.0125,z),'kit_frame',.008)
    rod('underseat stretcher',(-.7,.2,0),(.7,.2,0),.02,'kit_frame',8)


def kit_eastern_counter():
    for x in (-.88,.88):
        for z in (-.22,.22):box('cabinet leg',(.075,.92,.075),(x,.46,z),'kit_timber',.018)
    box('lower rail',(1.81,.08,.48),(0,.16,0),'kit_timber')
    box('carcase',(1.76,.65,.43),(0,.53,0),'kit_timber',.012)
    for x in (-.46,.46):
        box('recessed front',(.8,.56,.025),(x,.54,.225),'kit_body',.012)
        for dx in (-.4,.4):box('joinery stile',(.04,.62,.045),(x+dx,.54,.24),'kit_timber',.006)
        for y in (.23,.85):box('joinery rail',(.84,.035,.045),(x,y,.24),'kit_timber',.006)
        rod('brass door plate',(x,.57,.24),(x,.57,.25),.035,'kit_trim',12)
        ring('drop pull',(x,.53,.265),.021,.006,'kit_trim')
    box('lacquer counter top',(1.96,.06,.6),(0,.93,0),'kit_body',.018)
    for z in (-.11,.11):box('abacus rail',(.44,.032,.025),(.5,.978,z),'kit_timber',.005)
    for x in (.28,.72):box('abacus end',(.025,.032,.22),(x,.978,0),'kit_timber',.005)
    box('abacus divider',(.42,.022,.016),(.5,.982,-.045),'kit_timber',.003)
    for i in range(7):
        x=.32+i*.06;rod('abacus wire',(x,.978,-.10),(x,.978,.10),.003,'kit_trim',6)
        for z in [-.078,-.012,.018,.047,.076]:lathe('abacus bead',[(0,-.012),(.016,-.008),(.022,0),(.016,.008),(0,.012)],(x,.983,z),'kit_unit',1,.55,8)


def kit_hightable():
    # Bare conference table; papers, glasses and setting-specific screens stay live.
    box('conference top',(2.82,.06,.9),(0,.76,0),'kit_timber',.025)
    box('underside apron',(2.56,.065,.68),(0,.7,0),'kit_timber',.012)
    for x in (-.9,.9):
        box('pedestal foot',(.30,.05,.52),(x,.025,0),'kit_frame',.02)
        box('tapered pedestal',(.14,.62,.27),(x,.36,0),'kit_frame',.024)
        box('pedestal saddle',(.34,.05,.52),(x,.695,0),'kit_frame',.012)
    box('cable channel',(1.8,.07,.1),(0,.6,0),'kit_unit',.012)


def kit_eastern_cradle():
    # Open slatted bassinet with two segmented, curved wooden rockers.
    for x in (-.31,.31):
        pts=[(x,.025+.48*z*z,z) for z in [-.25,-.20,-.12,0,.12,.20,.25]]
        path('curved rocker',pts,.025,'kit_timber')
        for z in (-.16,.16):rod('end support',(x,.055,z),(x*1.095,.51,z*1.2),.022,'kit_timber',8)
    box('woven mattress',(.61,.06,.35),(0,.23,0),'linen',.022)
    for z in (-.21,.21):
        path('swept rim',[(-.35,.5,z),(-.29,.47,z),(-.16,.44,z),(0,.43,z),(.16,.44,z),(.29,.47,z),(.35,.5,z)],.023,'kit_goods0')
        rod('bottom rail',(-.30,.2,z*.8),(.30,.2,z*.8),.018,'kit_goods0',8)
        for i in range(11):
            x=-.29+i*.058;rod('basket spindle',(x,.22,z*.8),(x,.435+.4*x*x,z),.008,'kit_goods0',6)
    for x in (-.34,.34):
        path('end bow',[(x,.50,-.21),(x,.52,-.16),(x,.55,0),(x,.52,.16),(x,.50,.21)],.022,'kit_timber')
        for z in (-.12,0,.12):rod('end spindle',(x*.9,.22,z),(x,.54,z),.01,'kit_goods0',6)
    box('folded quilt',(.29,.035,.32),(.13,.277,0),'kit_fabric',.014)


def kit_board():
    box('board backing',(1.88,1,.04),(0,.5,0),'kit_frame',.012)
    box('writing surface',(1.78,.90,.012),(0,.5,.026),'kit_white',.005)
    for x in (-.91,.91):box('edge extrusion',(.04,.96,.025),(x,.5,.031),'kit_frame',.008)
    for y in (.02,.98):box('edge extrusion',(1.84,.04,.025),(0,y,.031),'kit_frame',.008)
    tray(0,.035,.073,1.6,.085,'kit_frame')
    for i in range(3):rod('marker barrel',(-.48+i*.13,.056,.073),(-.40+i*.13,.056,.073),.009,['kit_blue','kit_unit','kit_fob'][i],8)
    box('eraser',(.14,.025,.055),(.42,.061,.073),'kit_unit',.007)


def kit_bikerack():
    box('floor stand',(.57,.035,1.35),(0,.0175,0),'kit_frame')
    for x in (-.17,.17):
        for z in (-.36,.36):
            path('parking hoop',[(x-.045,.035,z-.10),(x-.045,.20,z),(x+.045,.20,z),(x+.045,.035,z+.10)],.012,'kit_frame')
    for x,mat in [(-.17,'kit_blue'),(.17,'kit_fob')]:
        rear=(x,.32,-.44);front=(x,.32,.44);crank=(x,.29,-.04);seat=(x,.65,-.16);head=(x,.63,.30)
        for z in (-.44,.44):
            ring('tire',(x,.32,z),.29,.023,'kit_unit','yz')
            ring('wheel rim',(x,.32,z),.265,.009,'kit_frame','yz')
            rod('hub',(x-.035,.32,z),(x+.035,.32,z),.023,'kit_frame',8)
            for i in range(12):
                a=i*math.tau/12;rod('spoke',(x,.32,z),(x,.32+.26*math.cos(a),z+.26*math.sin(a)),.0025,'kit_frame',6)
        for a,b in [(rear,seat),(rear,crank),(crank,seat),(seat,head),(head,crank),(head,front)]:rod('diamond frame',a,b,.014,mat,8)
        rod('seatpost',seat,(x,.72,-.18),.012,'kit_frame',8)
        box('saddle',(.095,.035,.16),(x,.73,-.19),'kit_unit',.016)
        path('handlebar',[(x-.13,.78,.35),(x-.13,.76,.31),(x,.75,.31),(x+.13,.76,.31),(x+.13,.78,.35)],.012,'kit_frame')
        rod('stem',head,(x,.75,.31),.012,'kit_frame',8)
        ring('chainwheel', (x+.023,.29,-.04),.065,.008,'kit_frame','yz')
        path('chain',[(x+.026,.29,-.43),(x+.026,.355,-.04),(x+.026,.225,-.04),(x+.026,.29,-.43)],.005,'kit_unit')
        rod('pedal axle',(x-.06,.29,-.04),(x+.06,.29,-.04),.009,'kit_frame',8)
        for s in (-1,1):box('pedal',(.05,.02,.065),(x+s*.07,.29,-.04),'kit_unit',.004)


def kit_cradle():
    box('cot mattress deck',(.7,.06,.5),(0,.45,0),'kit_timber',.018)
    box('cot mattress',(.61,.10,.42),(0,.53,0),'linen',.03)
    for x in (-.33,.33):
        for z in (-.23,.23):rod('rounded corner post',(x,.0,z),(x,.85,z),.023,'kit_timber',10)
        for y in (.6,.82):rod('end rail',(x,y,-.23),(x,y,.23),.022,'kit_timber',10)
        for z in (-.12,0,.12):rod('end spindle',(x,.58,z),(x,.81,z),.009,'kit_timber',8)
    for z in (-.23,.23):
        rod('top safety rail',(-.33,.83,z),(.33,.83,z),.022,'kit_timber',10)
        for i in range(7):rod('side spindle',(-.28+i*.093,.49,z),(-.28+i*.093,.82,z),.009,'kit_timber',8)
    box('folded blanket',(.26,.028,.38),(.16,.592,0),'kit_fabric',.012)

BATCH5 = {f.__name__: f for f in (kit_crate,kit_stillage,kit_eastern_chair,kit_stall,kit_table,kit_form,kit_eastern_counter,kit_hightable,kit_eastern_cradle,kit_board,kit_bikerack,kit_cradle)}


BUILDERS = {f.__name__: f for f in (meatcase,meatrail,serverrack,ripperchair,medpod,shelving,palletrack,forklift,keyrack,trolley,wcstall)}

BUILDERS.update(BATCH2)
BUILDERS.update(BATCH3)
BUILDERS.update(BATCH4)
BUILDERS.update(BATCH5)

def bake(samples):
    """Deterministic cosine hemisphere AO, evaluated against all opaque prop parts.

    Bake onto mesh corners after bevels. Rays use physical units before footprint
    normalization. No stochastic texture/dither; colour stores only occlusion.
    """
    vertices=[]; polygons=[]
    bpy.context.view_layer.update()
    for o in OBJECTS:
        if o.data.materials[0].name == 'kit_glass': continue
        offset=len(vertices); vertices.extend(o.matrix_world @ v.co for v in o.data.vertices)
        polygons.extend(tuple(offset+i for i in p.vertices) for p in o.data.polygons)
    bvh=BVHTree.FromPolygons(vertices,polygons)
    rays=[]
    for i in range(samples):
        r=math.sqrt((i+.5)/samples); a=i*2.399963229728653
        rays.append(Vector((r*math.cos(a),r*math.sin(a),math.sqrt(1-r*r))))
    for o in OBJECTS:
        me=o.data; uv=me.uv_layers.new(name='UVMap') if not me.uv_layers else me.uv_layers.active
        ao=me.color_attributes.new(name='AO',type='FLOAT_COLOR',domain='CORNER')
        me.color_attributes.active_color=ao
        mat=o.data.materials[0].name
        cached={}
        for p in me.polygons:
            n=(o.matrix_world.to_3x3() @ p.normal).normalized()
            tangent=n.cross(Vector((0,0,1)) if abs(n.z)<.9 else Vector((0,1,0))).normalized(); bitangent=n.cross(tangent)
            axis=max(range(3),key=lambda k:abs(n[k])); axes=[k for k in range(3) if k!=axis]
            for li in p.loop_indices:
                pos=o.matrix_world @ me.vertices[me.loops[li].vertex_index].co
                uv.data[li].uv=(pos[axes[0]]*(2 if mat=='iron_dark' else 1),pos[axes[1]]*(2 if mat=='iron_dark' else 1))
                # The sideboard's existing kit screen is a single face image.
                if o.name.startswith('display glass'):
                    uv.data[li].uv=((pos.x+.565)/1.13,(pos.z-.60)/.36)
                key=tuple(round(v,5) for v in (*pos,*n))
                if key not in cached:
                    occ=0
                    if mat!='kit_glass':
                        for ray in rays:
                            direction=tangent*ray.x+bitangent*ray.y+n*ray.z
                            hit,_,_,dist=bvh.ray_cast(pos+n*.0015,direction,.32)
                            if hit is not None: occ+=1-dist/.32
                    cached[key]=max(.35,1-.72*occ/samples)
                shade=cached[key]; ao.data[li].color=(shade,shade,shade,1)


def export_json(name, output):
    # Flatten by material: one draw call per material, no embedded image copies.
    bpy.context.view_layer.update()
    bounds=[o.matrix_world @ v.co for o in OBJECTS for v in o.data.vertices]
    lo=Vector(tuple(min(v[k] for v in bounds) for k in range(3)))
    hi=Vector(tuple(max(v[k] for v in bounds) for k in range(3)))
    size=hi-lo; center=(hi+lo)/2
    data=defaultdict(lambda: {'p':[],'n':[],'uv':[],'c':[],'i':[], 'lookup':{}})
    for o in OBJECTS:
        me=o.data; me.calc_loop_triangles(); group=data[o.data.materials[0].name]
        for tri in me.loop_triangles:
            n=(o.matrix_world.to_3x3() @ me.polygons[tri.polygon_index].normal).normalized()
            for li in tri.loops:
                v=o.matrix_world @ me.vertices[me.loops[li].vertex_index].co
                p=((v.x-center.x)/size.x,(v.z-lo.z)/size.z,-(v.y-center.y)/size.y)
                normalized_normal=Vector((n.x*size.x,n.z*size.z,-n.y*size.y)).normalized()
                normal=tuple(normalized_normal); uv=tuple(me.uv_layers.active.data[li].uv); col=tuple(me.color_attributes['AO'].data[li].color)
                key=tuple(round(x,6) for x in (*p,*normal,*uv,*col))
                if key not in group['lookup']:
                    group['lookup'][key]=len(group['p']); group['p'].append(p); group['n'].append(normal); group['uv'].append(uv); group['c'].append(col)
                group['i'].append(group['lookup'][key])
    blob=bytearray(); views=[]; acc=[]
    def accessor(values, typ, component=5126):
        while len(blob)%4: blob.append(0)
        flat=[v for row in values for v in row] if typ!='SCALAR' else values
        packed=struct.pack('<'+{5126:'f',5125:'I',5123:'H',5121:'B'}[component]*len(flat),*flat)
        views.append({'buffer':0,'byteOffset':len(blob),'byteLength':len(packed)}); blob.extend(packed)
        a={'bufferView':len(views)-1,'componentType':component,'count':len(values),'type':typ}
        if component==5121: a['normalized']=True
        if typ=='VEC3': a.update(min=[min(v[k] for v in values) for k in range(3)],max=[max(v[k] for v in values) for k in range(3)])
        acc.append(a); return len(acc)-1
    prim=[]; mats=[]
    for mat,g in data.items():
        mats.append({'name':mat,'pbrMetallicRoughness':{'baseColorFactor':[1,1,1,1],'metallicFactor':0,'roughnessFactor':.85}})
        prim.append({'attributes':{'POSITION':accessor(g['p'],'VEC3'),'NORMAL':accessor(g['n'],'VEC3'),'TEXCOORD_0':accessor(g['uv'],'VEC2'),'COLOR_0':accessor([tuple(round(v*255) for v in c) for c in g['c']],'VEC4',5121)},'indices':accessor(g['i'],'SCALAR',5123 if len(g['p'])<65536 else 5125),'material':len(mats)-1})
    doc={'asset':{'version':'2.0','generator':'props_kits.py / Blender '+bpy.app.version_string},'scene':0,'scenes':[{'nodes':[0]}],'nodes':[{'name':name,'mesh':0}],'meshes':[{'name':name,'primitives':prim}],'materials':mats,'accessors':acc,'bufferViews':views,'buffers':[{'byteLength':len(blob),'uri':'data:application/octet-stream;base64,'+base64.b64encode(blob).decode()}]}
    output.mkdir(parents=True,exist_ok=True); dest=output/(name+'.json'); dest.write_text(json.dumps(doc,separators=(',',':'))+'\n')
    return {'triangles':sum(len(g['i'])//3 for g in data.values()),'materials':list(data),'bytes':dest.stat().st_size,'authored_size':[round(size.x,4),round(size.z,4),round(size.y,4)],'normalized_bounds':[[-.5,0,-.5],[.5,1,.5]],'parts':len(OBJECTS)}


def render(name, proof):
    scene=bpy.context.scene; scene.render.engine='BLENDER_EEVEE'; scene.render.film_transparent=False
    scene.render.threads_mode='FIXED'; scene.render.threads=8
    scene.render.image_settings.file_format='PNG'; scene.render.dither_intensity=0
    scene.render.resolution_x=scene.render.resolution_y=512; scene.render.resolution_percentage=100
    scene.world.color=(.18,.18,.18); scene.view_settings.view_transform='Standard'
    bpy.context.view_layer.update(); pts=[o.matrix_world@Vector(p) for o in OBJECTS for p in o.bound_box]
    lo=Vector(tuple(min(p[k] for p in pts) for k in range(3))); hi=Vector(tuple(max(p[k] for p in pts) for k in range(3)))
    center=(lo+hi)/2; radius=(hi-lo).length
    bpy.ops.object.camera_add(location=center+Vector((1.35,-1.8,1.2)).normalized()*radius*2)
    camera=bpy.context.object; camera.rotation_euler=(center-camera.location).to_track_quat('-Z','Y').to_euler(); camera.data.type='ORTHO'; camera.data.ortho_scale=max(hi.z-lo.z,hi.x-lo.x,hi.y-lo.y)*1.48; scene.camera=camera
    bpy.ops.mesh.primitive_plane_add(size=200, location=(0,0,-.02)); ground=bpy.context.object
    gm=bpy.data.materials.new('proof ground'); gm.diffuse_color=(.12,.15,.18,1); gm.use_nodes=True; gm.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=(.12,.15,.18,1); ground.data.materials.append(gm)
    for pos,power,area in [((3,-4,6),400,5),((-3,-1,3),180,4),((1,4,5),300,3)]:
        bpy.ops.object.light_add(type='AREA',location=pos); light=bpy.context.object; light.data.energy=power; light.data.shape='DISK'; light.data.size=area; light.rotation_euler=(center-light.location).to_track_quat('-Z','Y').to_euler()
    scene.render.filepath=str(proof/(name+'.png')); bpy.ops.render.render(write_still=True)


def load_legacy(entry):
    for i, part in enumerate(entry['parts']):
        verts=[point(v) for v in part['vertices']]
        me=bpy.data.meshes.new('legacy'); me.from_pydata(verts,[],[tuple(range(k,k+3)) for k in range(0,len(verts),3)]); me.update()
        o=bpy.data.objects.new('procedural part '+str(i),me); bpy.context.collection.objects.link(o); OBJECTS.append(o)
        m=bpy.data.materials.new('legacy material'); m.use_nodes=True; p=m.node_tree.nodes.get('Principled BSDF')
        p.inputs['Base Color'].default_value=(*part['color'],1); p.inputs['Roughness'].default_value=.7
        p.inputs['Emission Color'].default_value=(*part['emissive'],1); p.inputs['Emission Strength'].default_value=part['emissiveIntensity']
        if part['alpha']<1: p.inputs['Alpha'].default_value=part['alpha']; m.surface_render_method='BLENDED'
        me.materials.append(m)


def main():
    p=argparse.ArgumentParser(); p.add_argument('--output',type=Path,default=ASSETS/'glb'); p.add_argument('--proof',type=Path,required=True); p.add_argument('--only',default=','.join(BUILDERS)); p.add_argument('--samples',type=int,default=24); p.add_argument('--no-render',action='store_true'); p.add_argument('--legacy',type=Path); p.add_argument('--legacy-only',action='store_true'); p.add_argument('--layout',type=Path)
    args=p.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
    args.proof.mkdir(parents=True,exist_ok=True); stats={}
    for name in args.only.split(','):
        bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False); OBJECTS.clear()
        if args.legacy_only:
            if not args.legacy: p.error('--legacy-only requires --legacy')
            load_legacy(json.loads(args.legacy.read_text())[name]); render(name+'-old',args.proof); continue
        BUILDERS[name](); bake(args.samples); stats[name]=export_json(name,args.output)
        print('PROP',name,json.dumps(stats[name]),flush=True)
        if not args.no_render:
            # Match modern kit role colours in proofs (the JSON keeps semantic slots).
            if args.layout:
                layout=json.loads(args.layout.read_text()); target=layout['loaded'][name.removeprefix('kit_')]
                if target.get('turn'):
                    for o in OBJECTS: o.matrix_world = Matrix.Rotation(math.pi/2,4,'Z') @ o.matrix_world
                pts=[o.matrix_world@v.co for o in OBJECTS for v in o.data.vertices]
                lo=Vector(tuple(min(v[k] for v in pts) for k in range(3))); hi=Vector(tuple(max(v[k] for v in pts) for k in range(3)))
                sz=hi-lo; dims=target['size']; target_center=point([(a+b)/2 for a,b in zip(target['min'],target['max'])])
                transform=Matrix.Translation(target_center) @ Matrix.Diagonal((dims[0]/sz.x,dims[2]/sz.y,dims[1]/sz.z,1)) @ Matrix.Translation(-(lo+hi)/2)
                for o in OBJECTS: o.matrix_world=transform @ o.matrix_world
            overrides={'serverrack':{'kit_body':0x16181e},'keyrack':{'kit_body':0xb08860},'forklift':{'kit_body':0xe8b820},'meatcase':{'kit_accent':0xb8c0c4}}
            if args.layout: overrides[name]={slot:int(col,16) for slot,col in layout['variants'][name.removeprefix('kit_')]['modern'].items() if slot in MATS and not (name=='kit_sideboard' and slot=='kit_screen')}
            # Canvas screens are omitted in geometry proofs; retain dark glass.
            saved=[]
            for slot,col in overrides.get(name,{}).items():
                nodes=material(slot).node_tree.nodes; node=nodes.get('texture_tint') or nodes.get('ao_tint'); index=2 if node.name=='texture_tint' else 1
                saved.append((node,index,tuple(node.inputs[index].default_value))); node.inputs[index].default_value=(*rgb(col),1)
            if args.layout and target.get('extras'): load_legacy(target['extras'])
            render(name.removeprefix('kit_'),args.proof)
            for node,index,col in saved: node.inputs[index].default_value=col
    statsfile=args.proof/'model-stats.json'
    previous=json.loads(statsfile.read_text()) if statsfile.exists() else {}; previous.update(stats); statsfile.write_text(json.dumps(previous,indent=2)+'\n')
    if not args.no_render:
        credits=args.proof/'CREDITS.md'
        lines=credits.read_text().splitlines() if credits.exists() else ['# Image credits','']
        for name in ([n+'-old' for n in args.only.split(',')] if args.legacy_only else stats):
            line=f'- `{name.removeprefix("kit_")}.png`: generated by script `prototypes/hd2d/blender/props_kits.py` using Blender and the existing HD-2D pixel textures.'
            if line not in lines: lines.append(line)
        credits.write_text('\n'.join(lines)+'\n')

if __name__=='__main__': main()
