import * as T from 'three';
import { makeHuman } from './actors.js';

// Use the student rig's gait, breathing, head tracking and ground contact.
// Clone the shared surface once. Never recolor students sharing the template.
const uniforms = new WeakMap();
const signal = new T.RingGeometry(.46,.53,32);
const alert = new T.MeshBasicMaterial({ color:0xef5539, depthWrite:false, transparent:true, opacity:.82 });
const search = new T.MeshBasicMaterial({ color:0xf9ba53, depthWrite:false, transparent:true, opacity:.74 });

function uniform(skin) {
  if (uniforms.has(skin.geometry)) return uniforms.get(skin.geometry);
  const geo = skin.geometry.clone();
  const { position, color, skinIndex, finish } = geo.attributes;
  const navy = new T.Color(0x203954), yellow = new T.Color(0xb9d654), silver = new T.Color(0xdce9e2);
  const black = new T.Color(0x192736), badge = new T.Color(0xf4cf65);
  for (let i = 0; i < color.count; i++) {
    const bone = skin.skeleton.bones[skinIndex.getX(i)].name;
    const x = Math.abs(position.getX(i)), y = position.getY(i);
    let c;
    if (bone === '肩背' && y < .52) {
      c = y < .055 ? black : y > .46 ? navy : yellow;
      if ((y > .145 && y < .225) || (x > .102 && x < .145 && y > .27)) c = silver;
    } else if (bone === '颈' && y > .726) {
      c = (position.getZ(i) < -.135 && y > .75 && x < .026) ? badge : navy;
    } else if (bone.endsWith('肘') || bone.endsWith('肩')) {
      c = y > .295 && y < .355 ? silver : navy;
    } else if (bone.endsWith('膝') || bone.endsWith('髋') || bone.endsWith('足')) {
      c = bone.endsWith('足') ? black : navy;
    }
    if (c) {
      color.setXYZ(i,c.r,c.g,c.b);
      if (c === yellow || c === silver) finish.setZ(i,.16);
    }
  }
  uniforms.set(skin.geometry,geo);
  return geo;
}

export function officer(index) {
  const actor = makeHuman(10 + 12*index,{uniform:true});
  actor.name = '保卫处 · 巡逻员 ' + (index + 1);
  const skin = actor.getObjectByProperty('isSkinnedMesh',true);
  if (skin?.geometry.attributes.finish && skin.skeleton.bones.some(b=>b.name==='肩背')) skin.geometry = uniform(skin);
  const ring = new T.Mesh(signal,alert);
  ring.rotation.x = -Math.PI/2;
  ring.position.y = .044;
  actor.add(ring);
  actor.visible = ring.visible = false;
  function present(unit,time,dt) {
    actor.visible = unit.active;
    actor.userData.duty = unit.active ? unit.state : 'off';
    if (!actor.visible) return;
    actor.position.set(unit.x,unit.y,unit.z);
    actor.rotation.y = unit.yaw;
    const pursuing = unit.state === 'chase';
    ring.visible = pursuing || unit.state === 'search';
    if (ring.visible) {
      ring.material = pursuing ? alert : search;
      ring.scale.setScalar(1 + .067*Math.sin(time*7));
    }
    actor.userData.animate({time,dt,speed:unit.speed,run:unit.speed>3.2,chat:pursuing && unit.speed<1});
  }
  return { actor, present };
}
