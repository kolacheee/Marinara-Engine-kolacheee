import sys; from PIL import Image
a=Image.open(sys.argv[1]).convert('RGB'); n=int(sys.argv[3]); r=int(sys.argv[4]) if len(sys.argv)>4 else 0; s=int(sys.argv[5]) if len(sys.argv)>5 else 3
a.crop((0,r*216,a.size[0]*n//3 if n<9 else a.size[0],(r+1)*216)).resize(((a.size[0]*n//3 if n<9 else a.size[0])*s,216*s),0).save(sys.argv[2])
