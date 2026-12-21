from siteplan import *
from surfaces import photo
import mesh
def fine():
 name='图书馆 · 东立面细部'
 group(name)
 for i in range(9):
  a=193.2+i*31.3/9
  for j in range(6):
   h=3.05+j*4.32
   photo(name,'bay' if j in [0,5] else 'screen',(726.19,a+3.47),(726.19,a),h,h+3.8)
   block(726.4,a+1.74,.72,3.49,h+3.78,h+4.26,'e4d7bf')
   block(726.48,a+1.73,.34,.09,h,h+3.86,'b7aa95')
 for y in (3.23,7.5,11.8,16.11,20.4,24.69,28.92):
  block(726.38,233,.41,15.6,y,y+.24,'6f7c79')
 for i in range(8):
  z=225+i*2
  block(726.38,z,.46,.13,3,29.4,'757e78')
 for z in (245,248,251,180,183,186):
  for y in np.arange(.8,35,1.44):block(728.62,z,.035,3.01,y,y+.03,'858371')
 for z in (189,226,240):
  block(727.3,z,1.55,.64,0,29.4,'e4d7bf')
 # Arch ribs and the gilded roof lantern above the reading room
 group('图书馆 · 屋顶采光罩')
 for i in range(36):
  def sp(k,j):
   a=pi*k/18;r=cos(j*pi/16)
   return (694+r*11.8*cos(a),37.45+3.92*sin(j*pi/16),216+7.65*r*sin(a))
  for j in range(8):
   quad(sp(i,j),sp(i,j+1),sp(i+1,j+1),sp(i+1,j),'c2985e')
   rod(sp(i,j),sp(i,j+1),.095,'edd393')
 for j in range(1,8):
  for i in range(36):rod(sp(i,j),sp(i+1,j),.072,'dec38d')
 for x in (387,423):
  for z in np.arange(219,262,2):
   for X in (x-2.29,x+2.29):
    photo('教学楼 · 连廊玻璃','bay',(X,z),(X,z+2),6.92,10.41)
    block(X,z,.13,.11,6.92,10.5,'243c40')
 for x in [206,289,449,516,537,605]:
  for z in (226,254):
   group('中轴 · 灯杆与道旗')
   block(x,z,.18,.18,.12,6.3,'394d4b')
   block(x,z,.64,.55,6.2,6.71,'e9dcb1')
   block(x,z,.68,.64,6.7,6.79,'46514b')
   block(x,z-.58,.055,1.01,2.1,5.8,'0e5261')
   from architecture import face
   from inscriptions import typeface
   for side in [-1,1]:
    f=face(x,z-.58,side*pi/2)
    for i,ch in enumerate('知行合一' if (z==226)==(side==1) else '经世致用'):
     typeface(f,ch,0,.031,5.17-i*.815,.76,.77,'ffedbc',.008,'kai')
   for h in (2.1,5.8):block(x,z-.58,.11,1.32,h,h+.06,'98856c')
 # Roadside drains, curb stones and repeating courses along the library forecourt
 group('图书馆 · 铺装')
 for x in [630,633,636,639,642,645,648]:
  for z in (186,249):
   block(x,z,2.72,.33,.172,.221,'384043')
   for i in range(17):block(x-1.3+i*.16,z,.053,.33,.221,.24,'828b8c')
 for x in [628,631,634,637]:
  block(x,216,.12,30,.071,.088,'928575')
 for z in (201,205,227,231):
  block(638,z,21,.11,.072,.09,'928575')
