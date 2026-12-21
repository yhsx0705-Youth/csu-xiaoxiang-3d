from pathlib import Path
import bpy, math,json,mathutils
from mathutils import Vector
root=Path(__file__).resolve().parent.parent
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(root/'campus.glb'),merge_vertices=True)
scene=bpy.context.scene
scene.unit_settings.system='METRIC'
vehicles=bpy.data.collections.new('交通 · 停车区')
scene.collection.children.link(vehicles)
for obj in list(scene.objects):
 if obj.name.startswith(('汽车','电动车')):
  for collection in list(obj.users_collection):collection.objects.unlink(obj)
  vehicles.objects.link(obj)
 if obj.type!='MESH' or obj.name.startswith(('汽车','电动车')):continue
 center=sum((Vector(c) for c in obj.bound_box),Vector())/8
 obj.data.transform(mathutils.Matrix.Translation(-center))
 obj.location+=center
 for m in obj.data.materials:
  if m:
   m.use_backface_culling=False
   printmat=m
print('material',[n.name for n in printmat.node_tree.nodes])
data=json.loads((root/'src'/'area.json').read_text(encoding='utf8'))
forest=bpy.data.collections.new('植物 · 实例')
scene.collection.children.link(forest)
def paint(mat):
 mat.use_nodes=True
 bs=mat.node_tree.nodes.get('Principled BSDF')
 bs.inputs['Base Color'].default_value=mat.diffuse_color
 bs.inputs['Roughness'].default_value=.86
models=[]
for color in ['64964f','84aa5c','578451','90b553','418069','b3bd5a','84613f']:
 m=bpy.data.materials.new('树木 '+color);m.diffuse_color=tuple((v/255)**2.2 for v in bytes.fromhex(color))+(1,)
 paint(m)
 if color=='84613f':bpy.ops.mesh.primitive_cylinder_add(vertices=6)
 else:bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2)
 obj=bpy.context.object;obj.data.materials.append(m)
 colorAttr=obj.data.color_attributes.new(name='Color',type='FLOAT_COLOR',domain='POINT')
 for col in colorAttr.data:col.color=m.diffuse_color
 models.append(obj.data);bpy.data.objects.remove(obj,do_unlink=True)
for j,(x,z,h,r,k,tall) in enumerate(data['trees']+[[x,z,h,h*.35,1,0] for x,z,h in data['willows']]):
 for ix,ht,sc in [(k,.65*h,(r*.88,r*.86,.33*h)),(6,.23*h,(.2,.2,.23*h))]:
  o=bpy.data.objects.new('林木' if ix!=6 else '树干',models[ix]);o.location=(x,-z,ht);o.scale=sc;o.rotation_euler.z=j;forest.objects.link(o)
import os
font=bpy.data.fonts.load(str(Path(os.getenv('CSU_FONTS','C:/Windows/Fonts'))/'simkai.ttf'))
labels=json.loads((root/'src/titles.json').read_text('utf8'))
for content,x,y,z,w,h,rad,hexcode in labels:
 loc=(x,-z,y);angle=math.degrees(rad);size=h*.89
 bpy.ops.object.text_add(location=loc,rotation=(math.pi/2,0,math.radians(angle)))
 obj=bpy.context.object;obj.name='题字 · '+content;obj.data.body=content;obj.data.font=font;obj.data.align_x='CENTER';obj.data.align_y='CENTER';obj.data.size=size;obj.data.extrude=.035;obj.data.space_character=1.14
 ink=bpy.data.materials.new('题字');ink.diffuse_color=tuple((n/255)**2.2 for n in bytes.fromhex(hexcode[1:]))+(1,);obj.data.materials.append(ink)
 paint(ink)
 bpy.ops.object.convert(target='MESH')
 colors=obj.data.color_attributes.new(name='Color',type='FLOAT_COLOR',domain='POINT')
 for c in colors.data:c.color=ink.diffuse_color
bpy.data.fonts.remove(font)
bpy.ops.object.camera_add(location=(85,-905,532))
cam=bpy.context.object;cam.rotation_euler=(Vector((433,-253,0))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.lens=44;cam.data.clip_end=6500;cam.data.clip_start=.5;scene.camera=cam
bpy.ops.object.light_add(type='SUN',location=(620,-840,500));sun=bpy.context.object
sun.rotation_euler=(.45,-.54,-.23);sun.data.energy=2.4;sun.data.angle=.1
world=bpy.data.worlds.new('天空');scene.world=world;world.color=(.62,.76,.84)
world.use_nodes=True
world.node_tree.nodes.get('Background').inputs[0].default_value=(.64,.79,.89,1)
world.node_tree.nodes.get('Background').inputs[1].default_value=.86
import sys
sys.path.insert(0,str(root/'src'))
from materials import setup
setup(root,scene)
for img in bpy.data.images:
 if img.packed_file:
  img.filepath="//assets/"+Path(img.filepath).name
  for packed in img.packed_files: packed.filepath=img.filepath
scene.render.filepath="//renders/"
scene.render.resolution_x=1600;scene.render.resolution_y=1000;scene.render.engine='CYCLES';scene.cycles.samples=14
scene.view_settings.view_transform='Khronos PBR Neutral'
for a in bpy.context.screen.areas:
 if a.type=='VIEW_3D':
  v=a.spaces.active;v.clip_end=8000;v.clip_start=.4;v.overlay.show_overlays=False
  v.shading.type='MATERIAL';v.shading.color_type='TEXTURE';v.shading.show_cavity=True;v.shading.cavity_type='WORLD';v.shading.show_shadows=True
  v.region_3d.view_location=(367,-180,0);v.region_3d.view_distance=1000;v.region_3d.view_rotation=cam.rotation_euler.to_quaternion()
bpy.ops.object.select_all(action='DESELECT')
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'潇湘校区-V10.blend'),compress=True)

