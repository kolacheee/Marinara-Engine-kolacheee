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

BUILDERS = {f.__name__: f for f in (meatcase,meatrail,serverrack,ripperchair,medpod,shelving,palletrack,forklift,keyrack,trolley,wcstall)}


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
                layout=json.loads(args.layout.read_text()); target=layout['loaded'][name]
                pts=[o.matrix_world@v.co for o in OBJECTS for v in o.data.vertices]
                lo=Vector(tuple(min(v[k] for v in pts) for k in range(3))); hi=Vector(tuple(max(v[k] for v in pts) for k in range(3)))
                sz=hi-lo; dims=target['size']; target_center=point([(a+b)/2 for a,b in zip(target['min'],target['max'])])
                transform=Matrix.Translation(target_center) @ Matrix.Diagonal((dims[0]/sz.x,dims[2]/sz.y,dims[1]/sz.z,1)) @ Matrix.Translation(-(lo+hi)/2)
                for o in OBJECTS: o.matrix_world=transform @ o.matrix_world
            overrides={'serverrack':{'kit_body':0x16181e},'keyrack':{'kit_body':0xb08860},'forklift':{'kit_body':0xe8b820},'meatcase':{'kit_accent':0xb8c0c4}}
            if args.layout: overrides[name]={slot:int(col,16) for slot,col in layout['variants'][name]['modern'].items() if slot in MATS}
            saved=[]
            for slot,col in overrides.get(name,{}).items():
                nodes=material(slot).node_tree.nodes; node=nodes.get('texture_tint') or nodes.get('ao_tint'); index=2 if node.name=='texture_tint' else 1
                saved.append((node,index,tuple(node.inputs[index].default_value))); node.inputs[index].default_value=(*rgb(col),1)
            render(name,args.proof)
            for node,index,col in saved: node.inputs[index].default_value=col
    statsfile=args.proof/'model-stats.json'
    previous=json.loads(statsfile.read_text()) if statsfile.exists() else {}; previous.update(stats); statsfile.write_text(json.dumps(previous,indent=2)+'\n')
    if not args.no_render:
        credits=args.proof/'CREDITS.md'
        lines=credits.read_text().splitlines() if credits.exists() else ['# Image credits','']
        for name in ([n+'-old' for n in args.only.split(',')] if args.legacy_only else stats):
            line=f'- `{name}.png`: generated by script `prototypes/hd2d/blender/props_kits.py` using Blender and the existing HD-2D pixel textures.'
            if line not in lines: lines.append(line)
        credits.write_text('\n'.join(lines)+'\n')

if __name__=='__main__': main()
