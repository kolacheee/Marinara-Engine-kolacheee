"""Palette-indexed townsfolk. Requires only Pillow. Run with --help for choices."""
from pathlib import Path
from functools import lru_cache
import argparse
import json
import random
from PIL import Image, ImageColor

ROOT=Path(__file__).resolve().parent
DIR=ROOT/'layers'
RAMPS=json.loads((DIR/'ramps.json').read_text())
ADULT=('duffle','harvest','post','vesper')
CHILD=('patch','petal')
STYLES=('quiff','page','coils','knot','ties','mane')
EYES=('keen','round')
FRAMES=('idle','breathe','blink','walk1','walk2','walk3','walk4')
VIEWS=('front','side','back')
W,H=96,128
GRAY=(133,130,133)

def options(material):
    return tuple(RAMPS[material]['ramps'])

@lru_cache(maxsize=None)
def layer(age,name):
    with Image.open(DIR/age/(name+'.png')) as im:
        if im.mode!='P' or im.size!=(W*7,H*3):
            raise ValueError(f'Bad layer sheet: {age}/{name}')
        return im.copy()

def palette(choices):
    rgb=[0]*768
    for name,group in RAMPS.items():
        ramp=choices.get(name,'fixed')
        try: colors=group['ramps'][ramp]
        except KeyError:
            raise ValueError(f'Choose a {name} ramp from {options(name)}') from None
        for slot,hex_color in enumerate(colors,group['start']):
            rgb[3*slot:3*slot+3]=ImageColor.getrgb(hex_color)
    return rgb

def compose(age='adult', style='quiff', eyes='keen', outfit=None, skin='honey',
            hair='walnut', iris='sea', coat='pond', trim='saffron',
            trousers='slate', leather='cacao'):
    """Build the complete 7 by 3 RGBA sheet in art pixels from saved layers."""
    if age not in ('child','adult'):raise ValueError('age must be child or adult')
    wardrobe=CHILD if age=='child' else ADULT
    if outfit is None:outfit=wardrobe[0]
    if outfit not in wardrobe:raise ValueError(f'Choose an outfit from {wardrobe}')
    if style not in STYLES or eyes not in EYES:raise ValueError('Unknown style or eyes')
    if age=='child' and hair=='pearl':raise ValueError('Pearl is an adult hair colour')
    rgb=palette(dict(skin=skin,hair=hair,iris=iris,coat=coat,trim=trim,
                     trousers=trousers,leather=leather))
    result=Image.new('RGBA',(7*W,3*H))
    names=['body','outfit_'+outfit,'eyes_'+eyes,'hair_'+style]
    if style in ('mane','ties'):names.insert(0,'under_'+style)
    for name in names:
        im=layer(age,name).copy()
        im.putpalette(rgb)
        im.info['transparency']=0
        result.alpha_composite(im.convert('RGBA'))
    return result

def cell(sheet,view,frame):
    """Return one 96 by 128 pose. 'left' mirrors the right-facing profile."""
    x=FRAMES.index(frame)*W
    y=VIEWS.index('side' if view=='left' else view)*H
    pose=sheet.crop((x,y,x+W,y+H))
    return pose.transpose(Image.Transpose.FLIP_LEFT_RIGHT) if view=='left' else pose

def scaled(im,scale):
    return im.resize((im.width*scale,im.height*scale),Image.Resampling.NEAREST)

# Shuffle balanced pools. Draw coordinated pairs of dye colours without replacement.
DYES=[s.split() for s in (
    'madder saffron','pond cranberry','iris parchment','saffron lake','moss plum',
    'cornflower copper','cranberry pond','lake oat','copper storm','plum saffron',
    'lichen parchment','oat madder','storm lake','parchment iris','pond copper',
    'lake saffron','copper lichen','madder parchment','cranberry storm','lichen saffron')]
def cast(seed):
    rng=random.Random(seed)
    def deal(pool,n):
        values=list(pool)*(n//len(pool))+rng.sample(list(pool),n%len(pool))
        rng.shuffle(values)
        return values
    dyes=deal(DYES,20)
    looks=[]
    for age,n,wardrobe in [('adult',15,ADULT),('child',5,CHILD)]:
        hair=[c for c in options('hair') if c!='pearl']
        colors=deal(hair,n-1)+['pearl'] if age=='adult' else deal(hair,n)
        rng.shuffle(colors)
        pools=[deal(wardrobe,n),deal(STYLES,n),deal(EYES,n),deal(options('skin'),n),
               colors,deal(options('iris'),n),deal(options('trousers'),n),deal(options('leather'),n)]
        for dress,cut,eyes,skin,tone,iris,trousers,leather in zip(*pools):
            coat,trim=dyes.pop()
            looks.append(dict(age=age,outfit=dress,style=cut,eyes=eyes,skin=skin,
                              hair=tone,iris=iris,coat=coat,trim=trim,trousers=trousers,leather=leather))
    return looks

SEED=10325
SHOW=[0,7,6,1,16,19]
def display(sheets):
    roster=Image.new('RGB',(1200,222),GRAY)
    def paste(pose,cx,cy):
        roster.paste(pose,(cx-48,cy-26-28),pose)
    for i,im in enumerate(sheets):
        paste(cell(im,'front','idle'),30+60*i,56)
    for j,k in enumerate([SHOW[0],SHOW[-1]]):
        for v,view in enumerate(VIEWS):
            for f,frame in enumerate(FRAMES[3:]):
                paste(cell(sheets[k],view,frame),28+(j*3+v)*200+48*f,166)
    scaled(roster,3).save(ROOT/'roster.png')
    frames=[]
    for frame in FRAMES[3:]:
        img=Image.new('RGB',(len(SHOW)*62,312),GRAY)
        for i,k in enumerate(SHOW):
            for j,view in enumerate(VIEWS):
                pose=cell(sheets[k],view,frame)
                img.paste(pose,(62*i-17,j*104-23),pose)
        frames.append(img)
    # One shared, exact GIF colour table. No per-frame adaptive quantization.
    table=sorted({rgb for im in frames for _,rgb in im.getcolors(256)})
    assert len(table)<=256
    lut={color:idx for idx,color in enumerate(table)}
    rgb=[x for color in table for x in color]+[0]*(768-len(table)*3)
    indexed=[]
    for im in frames:
        native=Image.new('P',im.size)
        native.putpalette(rgb)
        native.putdata([lut[pixel] for pixel in (im.get_flattened_data() if hasattr(im,'get_flattened_data') else im.getdata())])
        indexed.append(scaled(native,3))
    indexed[0].save(ROOT/'walk.gif',save_all=True,append_images=indexed[1:],loop=0,
                    duration=[160,140,160,140],disposal=1,optimize=False)

def build(seed=SEED):
    looks=cast(seed)
    sheets=[compose(**look) for look in looks]
    atlas=Image.new('RGBA',(6720,3072))
    for i,im in enumerate(sheets):
        atlas.paste(scaled(im,2),((i%5)*1344,(i//5)*768))
    atlas.save(ROOT/'folk.png')
    display(sheets)
    (ROOT/'looks.json').write_text(json.dumps(looks,indent=2)+'\n')

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--build',action='store_true',help='Rebuild the atlas, roster, walk GIF and looks.json')
    parser.add_argument('--seed',type=int,default=SEED,help='Cast seed for --build')
    parser.add_argument('--look',type=int,choices=range(1,21),help='Start from a 1-based entry in looks.json')
    parser.add_argument('--age',choices=('adult','child'))
    parser.add_argument('--style',choices=STYLES)
    parser.add_argument('--eyes',choices=EYES)
    parser.add_argument('--outfit',choices=ADULT+CHILD)
    for key in ('skin','hair','iris','coat','trim','trousers','leather'):
        parser.add_argument('--'+key,choices=options(key))
    parser.add_argument('--view',choices=VIEWS+('left',),help='Extract a pose instead of the full sheet')
    parser.add_argument('--frame',choices=FRAMES,default='idle')
    parser.add_argument('--scale',type=int,choices=range(1,9),default=1)
    parser.add_argument('-o','--output',type=Path,default=ROOT/'character.png')
    args=vars(parser.parse_args())
    if args.pop('build'):
        build(args['seed'])
        return
    args.pop('seed')
    selected=args.pop('look')
    opts=json.loads((ROOT/'looks.json').read_text())[selected-1] if selected else {}
    output,scale,view,frame=[args.pop(k) for k in ('output','scale','view','frame')]
    opts.update({k:v for k,v in args.items() if v is not None})
    try:im=compose(**opts)
    except ValueError as exc:parser.error(str(exc))
    if view:im=cell(im,view,frame)
    scaled(im,scale).save(output)
if __name__=='__main__':main()
