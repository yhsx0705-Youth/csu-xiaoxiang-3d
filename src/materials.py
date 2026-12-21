import bpy,math,json
from pathlib import Path
def setup(root,scene):
 gains={'grass':1.35,'tile':7.28,'pavers':2.45,'granite':4.35,'road':1.11,'roof':3.47,'brick':3,'cement':1.47}
 for m in bpy.data.materials:
  if not m.node_tree:continue
  nodes=m.node_tree.nodes;link=m.node_tree.links.new
  bs=nodes.get("Principled BSDF")
  if not bs:continue
  base=bs.inputs['Base Color']
  if m.name in gains and base.is_linked:
   mult=nodes.new('ShaderNodeMixRGB');mult.blend_type='MULTIPLY';mult.inputs[0].default_value=1
   g=gains[m.name]
   mult.inputs[2].default_value=(g,g,g,1)
   link(base.links[0].from_socket,mult.inputs[1]);link(mult.outputs[0],base)
   mult.location=(bs.location.x-208,bs.location.y+148)
  if m.name=='lake':
   for l in list(base.links):m.node_tree.links.remove(l)
   base.default_value=(.017,.13,.114,1)
   bs.inputs['Roughness'].default_value=.135;bs.inputs['Metallic'].default_value=.41
   coord=nodes.new('ShaderNodeTexCoord');noise=nodes.new('ShaderNodeTexNoise');bump=nodes.new('ShaderNodeBump');scale=nodes.new('ShaderNodeVectorMath')
   scale.operation='MULTIPLY';scale.inputs[1].default_value=(.91,2.51,.33)
   coord.location=(-1100,0);scale.location=(-875,0);noise.location=(-650,0);bump.location=(-380,0)
   noise.inputs['Scale'].default_value=2.6;noise.inputs['Detail'].default_value=3
   bump.inputs['Distance'].default_value=.065;bump.inputs['Strength'].default_value=.35
   link(coord.outputs['Object'],scale.inputs[0]);link(scale.outputs[0],noise.inputs['Vector'])
   link(noise.outputs[0],bump.inputs['Height']);link(bump.outputs[0],bs.inputs['Normal'])
 world=scene.world;nodes=world.node_tree.nodes;env=nodes.new('ShaderNodeTexEnvironment')
 env.image=bpy.data.images.load(str(root/'assets/kloofendal_38d_partly_cloudy_puresky.hdr'));env.location=(-560,0)
 world.node_tree.links.new(env.outputs[0],nodes['Background'].inputs[0]);nodes['Background'].inputs['Strength'].default_value=.73
 bpy.ops.file.pack_all()
 for name,eye,target,lens in [('双干大树',(604,-215,2),(656,-212,14),26),('图书馆西阶',(643,-209,3.27),(655,-209,5.48),22),('数学与统计学院西面',(797,-589,2),(831,-589,12.71),23),('南门校训墙',(501,-618,2),(501,-610,3),24),('中南讲堂正面',(639,-273,2),(668,-282,8),23),('北一门',(1036,6,1.91),(1038,-14,2.6),21),('休闲广场',(687.76,-340.25,3.02),(696,-300,5.65),30),('麦当劳',(687,-310,2.25),(691,-300,3.5),20),('东门广场',(1344,-85,2.2),(1298,-85,4),23),('建艺院',(798,-352,2),(834,-340,7),22),('南门',(520,-640,2),(520,-609,3),23),('滨水小拱桥',(563,-393,2.25),(590,-367,2.8),26),('讲堂过廊',(654,-258,1.9),(690,-258,2.3),24),('体育馆前坪',(-116,244,1.9),(-111,274,9),21),('求真桥上',(863,-182.73,4.72),(704,-214,13),29),('湖畔倒影',(825,-254.4,2.12),(714,-204,5.9),26),('教学楼 A 座',(403,-92,1.95),(403,-114,9.1),27),('图书馆前坪',(604,-211,2),(675,-216,15),32)]:
  from mathutils import Vector
  bpy.ops.object.camera_add(location=eye)
  cam=bpy.context.object;cam.name=name;cam.data.lens=lens;cam.data.clip_end=6000;cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()

 # One camera per aerial take. All six clips can be rendered as a single reel.
 scene.render.fps=30
 first=1
 for title,points,aims,fov,duration in json.loads((root/'src/shots.json').read_text('utf8')):
  bpy.ops.object.camera_add()
  obj=bpy.context.object;obj.name='航拍 · '+title
  obj.rotation_mode='QUATERNION'
  obj.data.lens=36/(2*math.tan(math.radians(fov/2))*1.6)
  obj.data.clip_end=5500
  marker=scene.timeline_markers.new(title,frame=first);marker.camera=obj
  for k,((x,y,z),(u,v,w)) in enumerate(zip(points,aims)):
   frame=first+round((duration*30-1)*k/(len(points)-1))
   obj.location=(x,-z,y)
   obj.rotation_quaternion=(Vector((u,-w,v))-obj.location).to_track_quat('-Z','Y')
   obj.keyframe_insert(data_path="location",frame=frame)
   obj.keyframe_insert(data_path="rotation_quaternion",frame=frame)
  first+=duration*30
 scene.frame_end=first-1
 scene.frame_set(1)
 scene.camera=scene.timeline_markers[0].camera
