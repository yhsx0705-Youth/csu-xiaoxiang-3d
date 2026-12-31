import { CatmullRomCurve3, Vector3 } from 'three';
import { ROUTE_SPECS } from '../../01-world-modeling/roam-src/links.js';

// game.js passes its rendered links directly. The original entry point and
// offline simulations only need the centreline, not another scene or canvas.
// Keep the sampling and stop indices in lockstep with links.js (see law.mjs).
function samplePath(spec) {
  const curve = new CatmullRomCurve3(spec.points.map(p => new Vector3(...p)));
  const len = curve.getLength(), n = Math.max(18, Math.ceil(len / 2));
  const points = curve.getSpacedPoints(n);
  const S = points.map((c,i) => {
    const dir = points[Math.min(n,i+1)].clone().sub(points[Math.max(0,i-1)]).normalize();
    return {c,dir,side:new Vector3(dir.z,0,-dir.x).normalize(),t:i/n};
  });
  const stops = spec.mode !== 'municipal' ? [] : spec.id === 'qingshui_outer' ? [.34,.78] : [.48];
  const bars = stops.map(t => {
    const {c,dir} = S[Math.round(n*t)], scale = Math.hypot(dir.x,dir.z);
    return {x:c.x,z:c.z,dx:dir.x/scale,dz:dir.z/scale};
  });
  function at(x,z) {
    let best = Infinity, t = 0, h = 0;
    for (let i=0;i<n;i++) {
      const p = points[i], q = points[i+1], dx = x-p.x, dz = z-p.z;
      if (Math.abs(dx)>32 || Math.abs(dz)>32) continue;
      const u = q.x-p.x, v = q.z-p.z;
      const f = Math.max(0,Math.min(1,(u*dx+v*dz)/(u*u+v*v)));
      const d = (dx-u*f)**2 + (dz-v*f)**2;
      if (d < best) { best=d; t=(i+f)/n; h=p.y+(q.y-p.y)*f; }
    }
    return {d:Math.sqrt(best),t,h,w:spec.halfWidth};
  }
  return {...spec,S,n,len,at,bars,width:spec.halfWidth};
}

let sampled;
export const defaultLinks = { get paths() { return sampled ??= ROUTE_SPECS.map(samplePath); } };
const mounted = new WeakMap();
const PERIOD = 26;

export function phaseAt(time) {
  const t = time % PERIOD;
  const color = t < 14 ? 'green' : t < 16 ? 'yellow' : 'red';
  return { color, left: Math.ceil((t < 14 ? 14 : t < 16 ? 16 : PERIOD) - t) };
}

// Match live gantries by their lamps' material identity, never by child order.
export function gates(path) {
  if (!path.group) return path.bars || [];
  const cached = mounted.get(path.group);
  if (cached) return cached;
  const stops = [];
  for (const child of path.group.children) {
    if (!child.isGroup || !child.children.some(mesh =>
      mesh.material && path.lights.some(l => l.red === mesh.material))) continue;
    const { x, z } = child.position;
    stops.push({ x, z, dx: Math.sin(child.rotation.y), dz: Math.cos(child.rotation.y) });
  }
  mounted.set(path.group, stops);
  return stops;
}

function municipal(point, links) {
  // links.update() refreshes street names *after* law.update(). Project the
  // current world position, giving the shared Y junction to the campus road.
  let road;
  for (const path of links.paths) {
    const a = path.at(point.x, point.z);
    if (a.t <= .012 || a.t >= .988 || a.d >= path.width + .35) continue;
    if (path.mode === 'campus') return;
    if (path.mode === 'municipal') road = path;
  }
  return road;
}

const longitudinal = (pos, gate) => (pos.x - gate.x) * gate.dx + (pos.z - gate.z) * gate.dz;

export function createEnforcement(s, report, links = defaultLinks) {
  let clock = 0, previous, bareTime = 0, helmetBooked = false;
  const crossed = new Set(), sides = new Map();

  function reset() {
    previous = undefined;
    s.signalState = null;
    bareTime = 0;
    helmetBooked = false;
    crossed.clear();
    sides.clear();
  }

  function update(dt) {
    const point = { x:s.x, z:s.z };
    const path = municipal(point, links);
    if (!path) {
      if (previous || s.signalState) reset();
      return '';
    }
    const riding = !!s.ride;
    if (previous && previous.path !== path) reset();
    const phaseStart = clock;
    clock = (clock + dt) % PERIOD;
    const phase = phaseAt(clock);
    s.signalState = { ...phase, street: path.name };
    let approach = Infinity;
    for (const gate of gates(path)) {
      const distance = longitudinal(point, gate);
      if (Math.abs(distance) > 9) crossed.delete(gate);
      const oldSide = sides.get(gate);
      const side = Math.abs(distance) <= .005 ? 0 : Math.sign(distance);
      if (side) sides.set(gate, side);
      if (!riding) sides.delete(gate);
      if (!previous || !previous.riding || !riding || crossed.has(gate)) continue;
      const before = longitudinal(previous, gate);
      const travel = distance - before;
      if (distance * travel < 0) approach = Math.min(approach, Math.abs(distance));
      // Swept crossing, both ways. Don't punish merely going fast elsewhere,
      // stopping on the line, being nudged by an NPC, or a light changing behind you.
      if (!oldSide || !side || oldSide === side || !travel || Math.abs(s.velocity) < .1) continue;
      const f = Math.max(0,Math.min(1,-before / travel));
      const x = previous.x + (point.x - previous.x) * f;
      const z = previous.z + (point.z - previous.z) * f;
      if (Math.abs((x - gate.x) * gate.dz - (z - gate.z) * gate.dx) > path.width) continue;
      crossed.add(gate);
      if (phaseAt(phaseStart + dt * f).color === 'red') report(path.name + '路口闯红灯');
    }
    previous = { ...point, path, riding };

    // One notice per continuous offence. A stop is safe, and U or a dismount
    // ends the episode. Keeping the timer separate avoids repeat fines.
    if (!riding || s.helmet) {
      bareTime = 0;
      helmetBooked = false;
    } else if (Math.abs(s.velocity) <= 1.2) {
      bareTime = 0;
    } else if (!helmetBooked) {
      bareTime += dt;
      if (bareTime + 1e-8 >= 3.5) {
        report(path.name + '骑行未戴头盔');
        helmetBooked = true;
      } else {
        const remaining = Math.ceil((3.5 - bareTime) * 10) / 10;
        return '校外查盔 · 请按 U 戴盔或停车　' + remaining.toFixed(1) + 's';
      }
    }
    if (phase.color !== 'green' && approach < 44) {
      return (phase.color === 'red' ? '前方红灯 · 停车等候' : '前方黄灯 · 提前减速') + '　' + Math.ceil(approach) + ' m';
    }
    return '';
  }
  return { update, reset };
}
