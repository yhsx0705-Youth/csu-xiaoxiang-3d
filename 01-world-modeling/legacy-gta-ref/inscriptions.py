"""Raised lettering shared by glTF, Blender and WebGL. Dimensions in metres."""
from mesh import *
from fontTools.pens.basePen import BasePen
from fontTools.ttLib import TTFont
from pathlib import Path
import os
@lru_cache(None)
def font(name):
 path=Path(os.getenv("CSU_FONTS","C:/Windows/Fonts"))/name
 return TTFont(path,fontNumber=0)
class Pen(BasePen):
 def __init__(self,gs):
  super().__init__(gs); self.loops=[]
 def _moveTo(self,p):self.r=[p]
 def _lineTo(self,p):self.r.append(p)
 def _qCurveToOne(self,b,c):
  a=self.r[-1]
  for t in (.25,.5,.75,1):
   self.r.append(tuple(x*(1-t)**2+2*t*(1-t)*y+t*t*z for x,y,z in zip(a,b,c)))
 def _closePath(self):
  if len(self.r)>=3:self.loops.append(P(self.r).buffer(0))
@lru_cache(None)
def glyph(name,ch):
 f=font(name); gs=f.getGlyphSet(); g=f.getBestCmap()[ord(ch)]
 pen=Pen(gs);gs[g].draw(pen)
 p=s.symmetric_difference_all(pen.loops).simplify(f['head'].unitsPerEm*.002)
 return p,gs[g].width,f['head'].unitsPerEm
def typeface(f,txt,u,d,y,width,h,c,depth=.06,style='hei',vertical=False,side='4a4139'):
 name={'hei':'msyhbd.ttc','kai':'simkai.ttf','en':'arialbd.ttf','script':'segoescb.ttf'}[style]
 pt=f[0]
 glyphs=[glyph(name,ch) for ch in txt]
 advances=[w/em for p,w,em in glyphs]
 scale=min(width/sum(advances),h*(1.34 if style=='en' else 1))
 cursor=-width*.5
 for (p,w,em),advance in zip(glyphs,advances):
  k=scale/em;offset=cursor+(width/sum(advances)-scale)*advance*.5;cursor+=advance*width/sum(advances)
  def point(a,b,z):
   i=offset+a*k;j=(b-em*(.35 if style=='en' else .38))*k
   X,Z=pt(u+(j if vertical else i),d+z)
   return X,y+(-i if vertical else j),Z
  for t in s.constrained_delaunay_triangles(p).geoms:
   a,b,g=list(t.exterior.coords)[:3]
   if not t.exterior.is_ccw:b,g=g,b
   tri(*[point(*v,depth) for v in [a,b,g]],c)
   tri(*[point(*v,0) for v in [g,b,a]],side)
  for a,b in edges(p):
   quad(point(*a,0),point(*b,0),point(*b,depth),point(*a,depth),side)
