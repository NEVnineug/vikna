import sys
from PIL import Image
p=sys.argv[1]; h=int(sys.argv[2]) if len(sys.argv)>2 else 1800
im=Image.open(p); W,H=im.size
for i,y in enumerate(range(0,H,h)):
    im.crop((0,y,W,min(H,y+h))).save(p.replace('.png',f'_{i}.png'))
print((H+h-1)//h)
