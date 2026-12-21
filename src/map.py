import xml.etree.ElementTree as ET,sys,os
m=ET.parse('ref/full.osm')
nodes={n.get('id'):[round((float(n.get('lon'))-112.932)*98170,2),round((28.155-float(n.get('lat')))*110820,2)] for n in m.findall('node')}
def tags(w): return {n.get('k'):n.get('v') for n in w.findall('tag')}
ways=[(w.get('id'),tags(w),[nodes[n.get('ref')] for n in w.findall('nd')]) for w in m.findall('way')]
def center(p):return [(min(d)+max(d))/2 for d in zip(*p)]
def dims(p):return [max(d)-min(d) for d in zip(*p)]
if __name__=='__main__':
 for i,t,p in ways:
  if ('building' in t or 'university' in t.values() or 'water' in t.values()) and 'name' in t:print(t['name'],*map(round,center(p)+dims(p)),t.get('building:levels',''))
 for n in m.findall('node'):
  t=tags(n)
  if any(a in t.get('name','') for a in ['中南','图书','教学','体育','校门']):print(t['name'],nodes[n.get('id')])

