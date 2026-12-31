import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { hasPacks, makeLinks, loadWorld } from './law-world.mjs';
import { campuses } from '../../02-story-gameplay/roam-src/places-3campus.js';
import { createGtaMode } from '../roam-src/gta-mode.js';
import { createGtaLaw } from '../roam-src/gta-law.js';
import { phaseAt, defaultLinks, gates as stopBars } from '../roam-src/law-signals.js';
import { sight, steer } from '../roam-src/law-nav.js';

const links=makeLinks();
const flat={ground:()=>0};
const municipal=links.paths.filter(p=>p.mode==='municipal');
const gates=municipal.flatMap(p=>p.group.children
  .filter(g=>g.isGroup && g.children.some(c=>p.lights.some(l=>c.material===l.green)))
  .map(g=>({p,x:g.position.x,z:g.position.z,dx:Math.sin(g.rotation.y),dz:Math.cos(g.rotation.y)})));

function setup(controller=links) {
  const scene=new T.Scene(), messages=[];
  const s={id:'lunan',x:0,y:0,z:0,speed:0,velocity:0,yaw:0,coins:120};
  const callbacks={toast:m=>messages.push(m),play(){},save(){},links:controller};
  const gta=createGtaMode(s,callbacks);
  const law=createGtaLaw(scene,s,gta,callbacks);
  const guards=scene.getObjectByName('保卫处巡逻队');
  function place(gate,d) {
    s.x=gate.x+gate.dx*d;s.z=gate.z+gate.dz*d;
    s.street=gate.p.name;
  }
  function ride(gate,d) {
    s.ride=true;s.helmet=true;s.velocity=5;place(gate,d);
  }
  function tick(seconds,hz=60,zone=flat) {
    for(let j=0;j<Math.round(seconds*hz);j++)law.update(1/hz,zone,false);
  }
  return {gta,law,s,guards,place,ride,tick,messages};
}

test('offline paths and stop lines match the live renderer',()=>{
  for (const path of links.paths) {
    const sampled=defaultLinks.paths.find(p=>p.id===path.id);
    assert.equal(sampled.width,path.width);
    assert.equal(sampled.len,path.len);
    assert.deepEqual(sampled.S,path.S);
    const rendered=stopBars(path),bars=stopBars(sampled);
    assert.equal(bars.length,rendered.length);
    for (const [i,gate] of rendered.entries()) {
      for (const key of ['x','z','dx','dz']) assert.ok(Math.abs(gate[key]-bars[i][key])<1e-9);
    }
  }
});

test('cycle boundaries and all three municipal gantries, in both directions',()=>{
  assert.equal(gates.length,3);
  assert.deepEqual([0,13,14,15,16,25,26].map(phaseAt),[
    {color:'green',left:14},{color:'green',left:1},{color:'yellow',left:2},{color:'yellow',left:1},
    {color:'red',left:10},{color:'red',left:1},{color:'green',left:14}
  ]);
  for(const controller of [links,defaultLinks])for(const gate of gates)for(const side of [-1,1]){
    const {s,law,ride,place}=setup(controller);
    s.id=gate.p.a;
    ride(gate,-side*.12);
    s.street=null; // game.js updates the street label only after enforcement.
    law.update(17,flat,false);
    assert.equal(s.signalState.color,'red');
    assert.equal(s.coins,120,'moving elsewhere on red is legal');
    place(gate,0);law.update(.03,flat,false);
    assert.equal(s.coins,120,'touching the line is not crossing');
    s.velocity=0;law.update(.6,flat,false);
    s.id=gate.p.b;
    s.velocity=4;place(gate,.12*side);law.update(.03,flat,false);
    assert.equal(s.coins,100,'only the actual crossing is an offence');
    law.update(3,flat,false);
    place(gate,-side*.12);law.update(.06,flat,false);
    assert.equal(s.coins,100,'jitter in the same intersection does not reissue a ticket');
  }
});

test('a signal changing during a frame uses the actual crossing time',()=>{
  for (const [before,after,expected] of [[-.05,.25,120],[-.25,.05,100]]) {
    const {s,law,ride,place}=setup();
    ride(gates[0],before);law.update(15.98,flat,false);
    place(gates[0],after);law.update(.04,flat,false);
    assert.equal(s.coins,expected);
  }
});

test('GTA registers a single report per crossing and continuous helmet violation',()=>{
  const {s,gta,law,ride,place,tick}=setup();
  const gate=gates[2];
  gta.toggleMode();
  ride(gate,-.2);s.velocity=6;
  law.update(17,flat,false);
  place(gate,.2);law.update(.05,flat,false);
  assert.equal(s.wanted,1);
  s.helmet=false;
  for (let i=0;i<8;i++) {
    s.id=i%2 ? gate.p.a : gate.p.b;
    place(gate,i%2 ? -.2 : .2);
    tick(1);
    assert.equal(s.wanted,i<3 ? 1 : 2);
  }
  assert.equal(s.coins,120);
});

test('3.5 s warning on municipal streets; compliant or stopped riders, campus shortcuts and jumps are exempt',()=>{
  const {s,law,ride,tick,gta}=setup();
  ride(gates[0],-10);s.helmet=false;
  tick(3.4);assert.match(s.lawAlert,/查盔/);assert.equal(s.coins,120);
  gta.toggleHelmet();tick(.3);assert.equal(s.lawAlert,'');
  gta.toggleHelmet();tick(2);
  s.velocity=0;tick(2);assert.equal(s.coins,120);
  s.velocity=6;tick(3.5);assert.equal(s.coins,100);
  tick(14);assert.equal(s.coins,100,'one ticket per continuous offence');
  const shortcut=links.paths.find(p=>p.mode==='campus');
  s.x=shortcut.S[6].c.x;s.z=shortcut.S[6].c.z;s.campusRouteText=shortcut.name;
  s.street=null;tick(4);
  assert.equal(s.coins,100);assert.equal(s.signalState,null);assert.equal(s.lawAlert,'');
  s.campusRouteText='';ride(gates[0],-15);law.reset();law.update(17,flat,false);
  ride(gates[0],15);law.update(.03,flat,false);
  assert.equal(s.coins,100,'teleport does not sweep across a gate');
});

test('The same rider crossing a campus boundary keeps the grace clock',()=>{
  const {s,tick}=setup();
  const path=municipal.find(p=>p.id==='qingshui_outer');
  const point=path.S[Math.round(path.S.length/2)].c;
  s.id=path.a;s.street=path.name;s.ride=true;s.velocity=5;
  s.x=point.x;s.z=point.z;
  tick(3);
  s.id=path.b;tick(.5);assert.equal(s.coins,100);
  s.id=path.a;tick(5);assert.equal(s.coins,100);
});

test('crossing a district boundary does not relocate a pursuing officer or erase the report',()=>{
  const {s,guards,gta,tick,law}=setup();
  s.campuses=campuses;
  const path=municipal[0],point=path.S[Math.floor(path.n/2)].c;
  s.id=path.a;s.x=point.x;s.z=point.z;
  gta.toggleMode();law.onCollision({kind:'car',speed:5});
  tick(1);
  const unit=guards.children.find(g=>g.userData.duty==='chase');
  assert.ok(unit);
  const last=unit.position.clone();
  s.id=path.b;tick(1/60);
  assert.equal(s.wanted,1);
  assert.equal(unit.userData.duty,'chase');
  assert.ok(last.distanceTo(unit.position)<.2);
  tick(6);assert.equal(s.wanted,0);assert.equal(s.coins,100);
});

test('bounded local detour avoids blocked cells; guard has animated joints and no wall vision',()=>{
  const zone={ground:(x,z)=>Math.abs(z)<.45 && Math.abs(x)<2 ? -999 : 0};
  const guard={index:0,x:0,y:0,z:3,yaw:0,route:[],replan:0,speed:0};
  const goal={x:0,y:0,z:-3};
  assert.equal(sight(zone,guard,goal),false);
  let maxX=0;
  for(let n=0;n<360;n++){
    steer(zone,guard,goal,3.3,1/60,[]);
    assert.notEqual(zone.ground(guard.x,guard.z),-999);
    maxX=Math.max(maxX,Math.abs(guard.x));
  }
  assert.ok(maxX>2);
  assert.ok(Math.hypot(guard.x,guard.z+3)<.4);
  const {s,guards,tick}=setup();
  s.campuses=campuses;
  const gate=campuses.find(c=>c.id===s.id).places[0];
  s.x=gate.x;s.z=gate.z;tick(.25);
  const actor=guards.children.find(g=>g.visible);
  assert.ok(actor?.getObjectByProperty('isSkinnedMesh',true));
});

test('fair capture, no double fines or stale alert and a clean return to campus mode',()=>{
  const {s,gta,law,tick,guards}=setup();
  gta.toggleMode();
  law.onCollision({kind:'pedestrian',name:'同学',speed:5});
  assert.equal(s.wanted,2);
  tick(.5);assert.equal(s.coins,120);
  tick(6);assert.equal(s.wanted,0);assert.equal(s.coins,80);
  tick(5);assert.equal(s.coins,80);assert.equal(s.lawAlert,'');
  gta.addWanted(1);tick(1);gta.toggleMode();tick(.2);
  assert.equal(s.wanted,0);
  assert.equal(s.lawAlert,'');
  assert.ok(!guards.children.some(g=>g.children.some(o=>o.geometry?.type==='RingGeometry'&&o.visible)));
});

test('no rubber-banding on escape and no phantom pursuit across room, sky or teleport',()=>{
  for(const hz of [30,60,120]){
    const {s,law,gta,tick,guards}=setup();
    gta.toggleMode();gta.addWanted(1);tick(1,hz);
    const patrol=guards.children.find(g=>g.visible);assert.ok(patrol);
    let last=patrol.position.clone();
    for(let f=0;f<hz*22;f++){
      s.z-=12/hz;
      law.update(1/hz,flat,false);
      assert.ok(last.distanceTo(patrol.position)<.5,'a guard must never warp back near player');
      last.copy(patrol.position);
    }
    assert.equal(s.wanted,0);assert.equal(s.coins,120);
    gta.addWanted(1);tick(1,hz);
    law.update(5,flat,true);assert.equal(guards.visible,false);assert.equal(s.lawAlert,'');
    s.sky=true;law.update(0,flat,false);assert.equal(guards.visible,false);
    s.sky=false;s.x=500;law.reset();tick(.1,hz);
    assert.equal(s.wanted,0);
  }
});

test('all release landmarks support an unobstructed response and ground contact', {
  skip: hasPacks ? false : 'Install the campus data pack first'
},async t=>{
  const {zone}=await loadWorld(links);
  t.after(()=>zone.dispose());
  for (const row of campuses) {
    const {law,s,gta,guards}=setup();
    s.id=row.id;s.campuses=campuses;gta.toggleMode();
    for (const p of row.places) {
      s.x=p.x;s.z=p.z;s.y=zone.ground(p.x,p.z);s.yaw=p.yaw;s.coins=120;
      law.reset();law.update(1/60,zone,false);law.onCollision({kind:'car',speed:4});
      assert.equal(s.wanted,1,p.name+' · report was lost');
      for(let j=0;j<600&&s.wanted;j++){
        law.update(1/60,zone,false);
        for(const guard of guards.children){
          if(!guard.visible)continue;
          const {x,y,z}=guard.position;
          assert.ok(y>-200 && Math.abs(y-zone.ground(x,z))<.01,p.name+' · guard left ground');
        }
      }
      assert.equal(s.wanted,0,p.name+' · no interception after 10 s');
      assert.equal(s.coins,100,p.name+' · wrong number of fines');
    }
  }
});
