from architecture import *
from inscriptions import typeface
def shops_front():
 group('中南讲堂 · 西侧石柱')
 f=face(668.6,281.5,pi/2);pt,B,F,R,T=f
 B(0,1.08,43.5,3.18,11.36,15.22,'d7d6d3')
 B(0,1.03,43.71,3.41,15.23,15.56,'e9e8e4')
 B(0,1.06,43.49,3.17,11.28,11.49,'cdc9bf')
 for j in range(9):
  u=(j-4)*5.14
  B(u,1.53,1.56,2.55,.065,11.57,'d7d6d3')
  B(u,1.51,1.63,2.64,.068,.58,'b2aa9b')
  for sign in [-1,1]:
   B(u+sign*.72,2.83,.102,.28,.58,14.1,'e9e8e4')
   B(u+sign*.585,2.843,.055,.12,.6,14.1,'a09d98')
  for i in range(16):F(u,2.819,1.51,.71+i*.705,.732+i*.705,'a6a39e')
  for i in [4.95,9.13]:B(u,2.93,.16,.14,i,i+.46,'8e8a81')
  if j==8:break
  v=u+2.57
  B(v,.27,3.73,.51,.09,11.32,'c8c4bd')
  for k in (0,1,2):
   F(v,.555,3.61,7.12+k*1.31,8.39+k*1.31,['48635f','4a6763','506661'][k])
  for k in (-1,0,1):B(v+k*.92,.57,.054,.11,7.1,11.3,'708079')
  B(v,.57,3.68,.18,4.29,7.04,'d7d6d3')
  for k in range(4):
   F(v,.68,3.65,4.31+k*.67,4.34+k*.67,'a8a7a2')
   F(v+(k-1.5)*.901,.54,.867,.18,4.22,'3c5663')
   B(v+(k-1.5)*.901,.61,.88,.09,1.37,1.49,'416c92')
  for k in range(5):B(v+(k-2)*.901,.56,.054,.14,.16,4.23,'858988')
  for k in [-1,1]:B(v+k*.143,.73,.043,.1,.91,2.13,'c7c4b8')
 for i in range(6):F(0,2.676,43.4,11.6+i*.676,11.62+i*.676,'b2afa9')
 for u,ch in zip((-7.71,-2.57,2.57,7.71),'中南讲堂'):
  typeface(f,ch,u,2.688,13.31,2.37,2.35,'d6aa54',.175,'kai',side='765229')
 add(rect(665.45,260.5,668.18,302.21),'中南讲堂 · 正面',15.5)
 top(rect(627,261,668,302.22).intersection(land).difference(road),.184,'ede1c7')
 for i in range(13):block(657.5,262+i*3.18,17,.055,.185,.192,'a9a8a1')
 from waterfront import frontage
 frontage(arches)
def arches(f,u,d,y,w):
 pt,B,F,R,T=f
 for side in [-1,1]:
  def p(i):
   a=i*pi/27
   return u+w*side*(.233+.23*cos(a)),y+w*(.731*sin(a)+.194*(1-cos(a))*.5)
  for j in range(27):R(*p(j),*p(j+1),d,w*.081,'ffbf14')
