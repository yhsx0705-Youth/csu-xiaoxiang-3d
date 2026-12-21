"""Facade material atlas. Drawn from geometric primitives, no photo inputs."""
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
import os
keys='mathHall ac bsLogo artsPanel artsTall artsWarm artslab chemPane chemShade chemSide redbay gymwall hallglass hallstrip lecture screen lecture2 bay lattice libraryWing teachdoor curtain wing reflect libfrieze gatewall mainhall libraryEast lab west gymwest'.split()
def draw_panels():
 atlas=Image.new('RGB',(1536,1536),'#b9bab4')
 for i,k in enumerate(keys):
  patch=Image.new('RGB',(256,256),'#ded4bf')
  d=ImageDraw.Draw(patch)
  if k in ['gymwest','bsLogo','gatewall','libfrieze','ac','gymwall']:
   ink='#ddd8cb' if k!='gymwest' else '#a3acaf'
   d.rectangle((0,0,255,255),fill=ink)
   for y in range(0,256,14 if k=='ac' else 62):
    d.line((0,y,256,y),'#807f7b',3)
    for x in range(0,256,72):d.line((x,y,x,y+62),'#96948c',1)
   if k in ['gymwest','bsLogo']:
    font=ImageFont.truetype(str(Path(os.getenv('CSU_FONTS','C:/Windows/Fonts'))/'msyhbd.ttc'),32)
    words='中南大学体育馆' if k=='gymwest' else '商学院'
    label=Image.new('RGBA',(230,50))
    ImageDraw.Draw(label).text((115,24),words,anchor='mm',font=font,fill='#1c4562')
    label=label.resize((230,125 if k=='gymwest' else 78))
    patch.paste(label,(13,60 if k=='gymwest' else 89),label)
  else:
   warm=k in ['artsWarm','redbay','mainhall','mathHall']
   for y in range(256):
    t=y/255
    rgb=tuple(int(a+(b-a)*t) for a,b in zip((171,165,147) if warm else (145,179,191),(86,81,75) if warm else (54,78,91)))
    d.line((0,y,255,y),rgb)
   for x in range(0,256,40):d.rectangle((x,137+(x*7)%41,x+39,230),fill='#546877' if not warm else '#7d7467')
   cols=8 if k in ['mainhall','lattice','libraryWing'] else 2 if k in ['bay','lab','artsTall'] else 4
   rows=6 if k in ['mainhall','screen'] else 2 if k in ['chemPane','libraryEast','wing','curtain'] else 1
   for j in range(cols+1):
    x=10+j*236/cols
    d.line((x,0,x,256),'#303e49',7);d.line((x,0,x,256),'#c7cbca',3)
   for j in range(rows+1):
    y=10+j*236/rows
    d.line((0,y,255,y),'#303f45',7);d.line((0,y,255,y),'#bcc2bf',3)
   d.rectangle((8,8,248,248),outline='#d8d4c5',width=7)
  atlas.paste(patch,(i%6*256,i//6*256))
 atlas.save('assets/panels.png')
