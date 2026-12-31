// Local navigation uses the same walkable height field as the player. The value
// -999 marks a wall or water. No extra collision map has to be kept in sync.
const RADIUS = .22;
const STEP = .45;
const valid = h => Number.isFinite(h) && h > -200;

export function standingHeight(zone, x, z, from) {
  const y = zone.ground(x, z);
  if (!valid(y) || (from !== undefined && Math.abs(y - from) > STEP)) return null;
  const overlaps = (a, b) => Math.abs(zone.ground(a, b) - y) <= STEP;
  return overlaps(x + RADIUS, z) && overlaps(x - RADIUS, z) &&
    overlaps(x, z + RADIUS) && overlaps(x, z - RADIUS) ? y : null;
}

export const distance = (a, b) => Math.hypot(b.x - a.x, b.z - a.z);

export function sight(zone, from, to) {
  const steps = Math.max(1, Math.ceil(distance(from, to) / .32));
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const y = zone.ground(from.x + (to.x - from.x) * t, from.z + (to.z - from.z) * t);
    if (!valid(y) || y > from.y + 1.45 + (to.y - from.y) * t) return false;
  }
  return true;
}

function walkLine(zone, from, to) {
  const n = Math.max(1, Math.ceil(distance(from, to) / .28));
  let y = from.y;
  for (let i = 1; i <= n; i++) {
    y = standingHeight(zone, from.x + (to.x - from.x) * i / n, from.z + (to.z - from.z) * i / n, y);
    if (y == null) return false;
  }
  return true;
}

// A bounded A* detour is attempted only after a blocked direct step. Reuse the
// path for several frames, and never jump to a node when planning fails.
const DIRS = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
const CELL = 1.2;
function detour(zone, start, goal) {
  const first = { x:start.x, y:start.y, z:start.z, i:0, j:0, cost:0, score:0 };
  const open = [first], costs = new Map([[0,0]]);
  let best = first, left = distance(first, goal);
  for (let budget = 0; budget < 68 && open.length; budget++) {
    let k = 0;
    for (let i = 1; i < open.length; i++) if (open[i].score < open[k].score) k = i;
    const p = open[k];
    open[k] = open[open.length - 1];
    open.pop();
    const travel = distance(p, goal);
    if (travel < left) { best = p; left = travel; }
    if (travel < CELL || (travel < 6 && walkLine(zone, p, goal))) { best = p; break; }
    for (const [di, dj] of DIRS) {
      const i = p.i + di, j = p.j + dj;
      if (Math.abs(i) > 13 || Math.abs(j) > 13) continue;
      const key = i * 64 + j, cost = p.cost + (di && dj ? CELL * Math.SQRT2 : CELL);
      if (cost >= (costs.get(key) ?? Infinity)) continue;
      const x = start.x + i * CELL, z = start.z + j * CELL;
      const y = zone.ground(x, z);
      if (!valid(y) || Math.abs(y - p.y) > 1.3 || !walkLine(zone, p, {x,z})) continue;
      costs.set(key, cost);
      open.push({i,j,x,y,z,cost,score:cost + 1.14 * Math.hypot(goal.x-x,goal.z-z),parent:p});
    }
  }
  if (best === first) return [];
  const result = [];
  while (best.parent) { result.push(best); best = best.parent; }
  return result;
}

export function steer(zone, guard, goal, maxSpeed, dt, others) {
  const d = distance(guard, goal);
  if (d < .24) { guard.speed = 0; return; }
  guard.replan -= dt;
  while (guard.route.length && distance(guard, guard.route.at(-1)) < .27) guard.route.pop();
  if (guard.replan <= 0) {
    const f = Math.min(1, 1.45 / d);
    const ahead = {x:guard.x + (goal.x-guard.x)*f,z:guard.z + (goal.z-guard.z)*f};
    if (guard.route.length && distance(guard.destination, goal) > 4) guard.route = [];
    if (!guard.route.length && (guard.blocked || !walkLine(zone, guard, ahead))) {
      guard.blocked = false;
      guard.route = detour(zone, guard, goal);
      guard.destination = {x:goal.x, z:goal.z};
      guard.replan = .72 + guard.index * .09;
    } else guard.replan = .18;
  }
  const waypoint = guard.route.at(-1) || goal;
  let dx = waypoint.x - guard.x, dz = waypoint.z - guard.z;
  // Gentle shoulder separation when several responders converge.
  for (const unit of others) if (unit !== guard && unit.active) {
    const sep = distance(guard, unit);
    if (sep > 0 && sep < 1.15) {
      const weight = (1.15 - sep) * Math.min(4, d) / sep;
      dx += (guard.x - unit.x) * weight;
      dz += (guard.z - unit.z) * weight;
    }
  }
  const delta = Math.atan2(-dx, -dz) - guard.yaw;
  const turn = Math.atan2(Math.sin(delta), Math.cos(delta));
  guard.yaw += Math.max(-5.6*dt,Math.min(5.6*dt,turn));
  const target = Math.min(maxSpeed, d * 3) * Math.max(.08, Math.cos(turn));
  guard.speed += (target - guard.speed) * (1 - Math.exp(-9*dt));
  const length = Math.min(guard.speed * dt, d);
  const x = guard.x - Math.sin(guard.yaw) * length;
  const z = guard.z - Math.cos(guard.yaw) * length;
  const y = standingHeight(zone, x, z, guard.y);
  if (y == null) {
    guard.speed = 0;
    // Slide parallel to a curb or post instead of binding a shoulder on it.
    // When a shallow obstacle was missed by the coarse lookahead, invalidate
    // the waypoint once, then bound the retry rate.
    const yx = standingHeight(zone, x, guard.z, guard.y);
    if (yx != null && Math.abs(x - guard.x) > length * .25) {
      guard.x = x; guard.y = yx;
    } else {
      const yz = standingHeight(zone, guard.x, z, guard.y);
      if (yz != null && Math.abs(z - guard.z) > length * .25) {
        guard.z = z; guard.y = yz;
      } else {
        guard.route = [];
        guard.blocked = true;
      }
    }
    return;
  }
  guard.x = x; guard.y = y; guard.z = z;
}
