set -e
python3 build.py "$@" | grep -c outward
python3 run.py | tail -1 && python3 sheet.py && python3 -c "
from PIL import Image
im=Image.open('out/sheet1.png'); im.crop((0,0,1440,640)).save('out/v1.png'); im.crop((1440,0,3360,640)).save('out/v2.png')
im.crop((0,640,1440,1920)).save('out/v3.png')"
