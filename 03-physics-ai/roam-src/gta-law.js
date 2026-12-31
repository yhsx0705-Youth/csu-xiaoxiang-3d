// 03 · 校内巡逻与市政路执勤。沿用 game.js 的 update/reset/onCollision 接口。
import * as T from 'three';
import { createEnforcement, defaultLinks } from './law-signals.js';
import { distance, standingHeight, sight, steer } from './law-nav.js';
import { officer } from './law-guards.js';

const ESCAPE_SECONDS = 18;
const RADIO_RANGE = 46;
const octant = Math.PI / 4;
const point = (x,y,z) => ({x,y,z});

function deploy(zone, anchor, yaw, index, others) {
  // Sample reachable ground behind the player or beside an existing patrol post.
  let fallback;
  for (let j = 0; j < 24; j++) {
    const a = yaw + index * .31 + (j%2 ? 1 : -1) * (.08 + (j%8) * .135);
    const r = (18 + index * 3.3) * (1 - Math.floor(j / 8) * .28);
    const x = anchor.x + Math.sin(a) * r, z = anchor.z + Math.cos(a) * r;
    const y = standingHeight(zone, x, z);
    if (y == null || Math.abs(y - anchor.y) > 4) continue;
    const post = point(x,y,z);
    if (others.some(g => g.active && distance(post,g) < 1.3)) continue;
    if (sight(zone, post, anchor)) return post;
    fallback ??= post;
  }
  return fallback;
}

function setPost(g, post, player) {
  Object.assign(g, post);
  g.home = post;
  g.yaw = Math.atan2(g.x - player.x, g.z - player.z);
  g.active = true;
  g.speed = 0;
  g.route = [];
  g.replan = 0;
  g.blocked = false;
  g.retry = 0;
  g.patrolStep = g.index;
  g.until = 0;
}

function patrol(g, zone, units, now, dt) {
  const arrived = distance(g,g.target) < .45;
  if (arrived && g.until > now) {
    g.speed = 0;
    g.yaw += .31 * dt * Math.sin(1.7*now);
    return;
  }
  if (arrived || g.until <= now) {
    const a = (++g.patrolStep) * 2.4;
    const x = g.home.x + 6 * Math.sin(a), z = g.home.z + 6 * Math.cos(a);
    const y = standingHeight(zone, x, z, g.home.y);
    g.target = y == null ? g.home : point(x,y,z);
    g.until = now + 9;
    g.route = [];
  }
  steer(zone,g,g.target,1.25,dt,units);
}

export function createGtaLaw(scene, s, gta, { toast, play, save, links = defaultLinks }) {
  const group = new T.Group();
  group.name = '保卫处巡逻队';
  scene.add(group);
  const guards = Array.from({length:3}, (_,index) => {
    const {actor,present}=officer(index);
    group.add(actor);
    return {index,present,active:false,state:'patrol'};
  });
  let time = 0, collisionReady = 0, fineReady = 0, memo = '', until = 0;
  let previous, landmarkZone, seen, heading, dispatch, chasing = 0;

  function fine(reason, amount) {
    const balance = Math.max(0,Number(s.coins) || 0);
    s.coins = Math.max(0,balance-amount);
    save?.();
    play('bell');
    memo = reason + ' · 扣款 ¥' + Math.round((balance-s.coins)*100)/100;
    until = time + 3;
    toast(memo + '（余额 ¥' + s.coins + '）');
    s.lawAlert = memo;
    fineReady = time + 2;
  }

  function report(reason, stars = 1) {
    if (s.gtaMode === 'gta') {
      gta.addWanted(stars,reason);
      seen = point(s.x, s.y, s.z);
      heading = s.yaw;
    } else if (time >= fineReady) fine(reason,20);
  }

  const enforcement = createEnforcement(s,report,links);

  function onCollision({kind,name,speed}) {
    if (s.room || s.sky || s.lap || s.rush || time < collisionReady || !Number.isFinite(speed) || speed < 1) return;
    collisionReady = time + 1.9;
    if (kind === 'pedestrian') report('碰撞' + (name || '行人'), 2);
    else report('碰撞车辆');
  }

  // Called by travel() for explicit teleports only. A campusAt() change does
  // not move the player, responders, last sighting or road checkpoints.
  function reset() {
    group.visible = false;
    for (const g of guards) {
      g.active = false;
      g.retry = 0;
      g.state = 'patrol';
      g.route = [];
    }
    seen = previous = landmarkZone = null;
    chasing = 0;
    memo = s.lawAlert = '';
    until = 0;
    enforcement.reset();
    if (s.wanted) gta.clearWanted();
    collisionReady = fineReady = 0;
  }

  function openPosts(zone) {
    const places = s.campuses?.find(c=>c.id===s.id)?.places || [];
    const hubs = places.filter(p=>p.type==='gate'||p.type==='library'||p.to);
    const posts = hubs.length ? hubs : places;
    for (const g of guards) {
      const base = posts[g.index];
      // Only reassign off-screen patrols. Responders and nearby officers keep
      // their current route even where campus ownership alternates rapidly.
      if (!base || g.state !== 'patrol' || (g.active && distance(g,s)<82)) continue;
      const anchor = point(base.x,zone.ground(base.x,base.z),base.z);
      if (anchor.y < -200) continue;
      const post = deploy(zone,anchor,base.yaw || 0,g.index,guards);
      if (!post) continue;
      setPost(g,post,s);
      g.target=anchor;
      g.until=time+15;
    }
    landmarkZone = s.id;
  }

  function activate(zone) {
    if (!seen) { seen = point(s.x,s.y,s.z); heading = s.yaw; }
    if (!chasing) {
      dispatch = time;
      guards.sort((a,b)=>(a.active ? distance(a,seen) : Infinity) - (b.active ? distance(b,seen) : Infinity));
    }
    chasing = s.wanted;
    for (let i=0;i<chasing;i++) {
      const g = guards[i];
      if (g.state !== 'patrol') continue;
      if (!g.active || distance(g,seen) > RADIO_RANGE) {
        if (time < dispatch + .6 + i*.65 || time < (g.retry || 0)) continue;
        const post = deploy(zone,seen,heading || 0,i,guards);
        if (!post) { g.retry = time+1; continue; }
        setPost(g,post,seen);
      }
      g.state = 'search';
      g.route = [];
      g.replan = 0;
      g.target = seen;
      g.until = time + 6;
    }
  }

  function standDown() {
    for (const g of guards) if (g.active && g.state !== 'patrol') {
      g.state = 'patrol';
      g.route = [];
      g.until = time + 2;
      g.home = g.target = point(g.x,g.y,g.z);
    }
    chasing = 0;
    seen = null;
  }

  function chase(zone,dt) {
    activate(zone);
    let nearest = Infinity, caught = false;
    const level = s.wanted;
    for (let i=0;i<level;i++) {
      const g=guards[i];
      if (!g.active || g.state === 'patrol') continue;
      const d=distance(s,g);
      const front = (g.x-s.x)*Math.sin(g.yaw) + (g.z-s.z)*Math.cos(g.yaw);
      const observes = d < 20 + level*4 && (d<4 || front>d*.22) && sight(zone,g,s);
      if (observes) {
        nearest = Math.min(nearest,d);
        seen = point(s.x,s.y,s.z);
        if (d<1.52 && Math.abs(s.y-g.y)<.65 && Math.abs(s.velocity)<5.5 &&
            time > dispatch + .75 && time >= fineReady) {
          caught=true;
          break;
        }
      }
    }
    if (caught) {
      if (s.ride) { s.velocity = s.speed = 0; gta.motion?.sync(); }
      fine('保卫处拦停',20*level);
      gta.clearWanted();
      standDown();
      return memo;
    }
    const tracking = Number.isFinite(nearest);
    if (tracking) s.wantedEscape = ESCAPE_SECONDS;
    else {
      s.wantedEscape = Math.max(0, s.wantedEscape-dt);
      if (s.wantedEscape < 1e-7) {
        gta.clearWanted('已离开保卫处视线，追击结束');
        standDown();
        return '';
      }
    }
    for(let i=0;i<level;i++) {
      const g=guards[i];
      if (!g.active || g.state==='patrol') continue;
      const next = tracking ? 'chase' : 'search';
      if (g.state !== next) {
        g.route=[];
        g.state=next;
        g.target=seen;
        g.until=time+6;
        g.replan=0;
      }
      if (tracking) {
        // Stagger the extra responders on both sides of the last reported heading.
        const offset = i===0 ? 0 : (i===1 ? 1 : -1)*Math.min(1.35, distance(g,seen)*.11);
        const yaw=(s.ride ? s.drive : s.yaw) || 0;
        g.target=point(seen.x+Math.cos(yaw)*offset,seen.y,seen.z-Math.sin(yaw)*offset);
      } else if (distance(g,g.target)<.5 || time>=g.until) {
        const a = octant * (++g.patrolStep*3+2*i);
        const x=seen.x+Math.sin(a)*5,z=seen.z+Math.cos(a)*5;
        const y=standingHeight(zone,x,z);
        g.target = y==null ? seen : point(x,y,z);
        g.until=time+3;
        g.route=[];
      }
      steer(zone,g,g.target,tracking ? 4.36+level*.71 : 3.2,dt,guards);
    }
    if (tracking) return '保卫处追击中 · 最近 ' + Math.round(nearest) + ' m';
    return time<dispatch+.6 ? '保卫处已接报' : '保卫处搜索中 · 脱离还需 ' + Math.ceil(s.wantedEscape) + 's';
  }

  function update(dt,zone,indoor) {
    if (!zone || indoor || s.room || s.sky || s.rush || s.lap) {
      // Pause the exterior agents in place; never let the room's local origin
      // become their last sighting, or the first sample of a traffic offence.
      if (group.visible) {
        group.visible = false;
        s.lawAlert = '';
        enforcement.reset();
      }
      return;
    }
    if (!(dt>0) || !Number.isFinite(dt)) return;
    if (previous && distance(s,previous)>Math.max(5,dt*22)) reset();
    previous = {x:s.x,z:s.z};
    group.visible=true;
    if (landmarkZone !== s.id) openPosts(zone);
    time+=dt;
    const warning=enforcement.update(dt);
    let status='';
    const active=s.gtaMode==='gta' && s.wanted>0;
    if (!active && chasing) standDown();
    // Limit movement per substep, including when the rendering frame rate drops.
    const live = Math.min(.25,dt);
    const steps=Math.ceil(live*40),step=live/steps;
    for (let i=0;i<steps;i++) {
      if (s.gtaMode==='gta' && s.wanted>0) status=chase(zone,step);
      else for(const g of guards) if(g.active && distance(g,s)<82) patrol(g,zone,guards,time,step);
    }
    for (const g of guards) {
      g.present(g,time,live);
    }
    s.lawAlert = warning || (time<until && memo) || status;
  }

  return { onCollision, update, reset };
}
