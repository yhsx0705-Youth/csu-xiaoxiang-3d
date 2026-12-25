// 03-physics-ai: 三校区真实物理闭环车流（IDM 防追尾、无空刷、无骤掉头）+ 车/人碰撞动量反馈
import * as T from 'three';

const CAR_COLORS = [0xe2e8f0, 0x3b82f6, 0x10b981, 0xf59e0b, 0x64748b, 0xef4444];

// 按三大核心校区真实地标围合形成的闭环车行环线（坐标来源于 places-3campus.js 主干道）
const CAMPUS_LOOPS = {
  yuelu: [
    [280, 680], [260, 405], [220, 200], [255, 16], [52, -120],
    [15, 28], [130, 210], [235, 420],
  ],
  xiaoxiang: [
    [735, -165], [420, -88], [210, -48], [18, -108], [-110, -28],
    [4, 126], [115, 118], [350, 92], [360, 225], [430, -40],
  ],
  lunan: [
    [168, -162], [100, -146], [92, -296], [154, -282], [198, -48],
    [12, 330], [-165, 60], [38, -220],
  ],
};

function buildCarMesh(colorHex) {
  const g = new T.Group();
  const bodyMat = new T.MeshStandardMaterial({ color: colorHex, roughness: 0.45, metalness: 0.18 });
  const darkMat = new T.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
  const glassMat = new T.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.2, metalness: 0.3 });
  const headMat = new T.MeshBasicMaterial({ color: 0xfef08a });
  const tailMat = new T.MeshBasicMaterial({ color: 0xf43f5e });

  const chassis = new T.Mesh(new T.BoxGeometry(1.78, 0.62, 3.85), bodyMat);
  chassis.position.y = 0.52;
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  g.add(chassis);

  const cabin = new T.Mesh(new T.BoxGeometry(1.52, 0.56, 1.95), glassMat);
  cabin.position.set(0, 1.05, -0.15);
  cabin.castShadow = true;
  g.add(cabin);

  const wheelGeo = new T.CylinderGeometry(0.32, 0.32, 0.22, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  for (const [wx, wz] of [[-0.86, 1.18], [0.86, 1.18], [-0.86, -1.18], [0.86, -1.18]]) {
    const w = new T.Mesh(wheelGeo, darkMat);
    w.position.set(wx, 0.32, wz);
    g.add(w);
  }

  for (const lx of [-0.58, 0.58]) {
    const hl = new T.Mesh(new T.BoxGeometry(0.28, 0.14, 0.08), headMat);
    hl.position.set(lx, 0.56, 1.94);
    g.add(hl);
    const tl = new T.Mesh(new T.BoxGeometry(0.30, 0.14, 0.08), tailMat);
    tl.position.set(lx, 0.56, -1.94);
    g.add(tl);
  }
  return g;
}

export function createGtaTraffic(scene, s, { onCollision }) {
  const group = new T.Group();
  scene.add(group);
  let cars = [];
  let activeCampus = '';
  let pedHitCooldown = 0;
  let carHitCooldown = 0;

  function sampleLoop(pts) {
    const dense = [];
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % n];
      const segLen = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const steps = Math.max(4, Math.ceil(segLen / 18));
      for (let k = 0; k < steps; k++) {
        const t = k / steps;
        dense.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
    }
    return dense;
  }

  function reset(campusId, zone) {
    for (const c of cars) group.remove(c.mesh);
    cars = [];
    activeCampus = campusId;
    const rawLoop = CAMPUS_LOOPS[campusId];
    if (!rawLoop || !zone) return;
    const path = sampleLoop(rawLoop);
    const count = 6;
    for (let i = 0; i < count; i++) {
      const idx = Math.floor((i / count) * path.length);
      const [px, pz] = path[idx];
      const [nx, nz] = path[(idx + 1) % path.length];
      const mesh = buildCarMesh(CAR_COLORS[i % CAR_COLORS.length]);
      const py = zone.ground(px, pz);
      const yaw = Math.atan2(nx - px, nz - pz);
      mesh.position.set(px, py, pz);
      mesh.rotation.y = yaw;
      group.add(mesh);
      cars.push({
        mesh,
        path,
        idx,
        t: 0,
        x: px,
        y: py,
        z: pz,
        yaw,
        maxSpeed: 8.6 + (i % 3) * 0.9, // ~31~37 km/h 真实校内慢行车流
        speed: 5.5,
      });
    }
  }

  function update(dt, zone, indoor, crowd) {
    group.visible = !indoor && !s.sky;
    if (indoor || s.sky || !zone || dt <= 0) return;
    if (s.id !== activeCampus) reset(s.id, zone);

    pedHitCooldown = Math.max(0, pedHitCooldown - dt);
    carHitCooldown = Math.max(0, carHitCooldown - dt);

    // 1. 闭环车流 IDM 跟车 + 主动礼让玩家与行人
    for (let i = 0; i < cars.length; i++) {
      const c = cars[i];
      const a = c.path[c.idx];
      const b = c.path[(c.idx + 1) % c.path.length];
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const segLen = Math.max(1, Math.hypot(dx, dz));
      const dirX = dx / segLen;
      const dirZ = dz / segLen;

      // 前方障碍检测（前车或玩家）
      let targetSpeed = c.maxSpeed;
      for (let j = 0; j < cars.length; j++) {
        if (i === j) continue;
        const o = cars[j];
        const rx = o.x - c.x;
        const rz = o.z - c.z;
        const ahead = rx * dirX + rz * dirZ;
        const side = Math.abs(rx * dirZ - rz * dirX);
        if (ahead > 0 && ahead < 13 && side < 2.2) {
          targetSpeed = Math.min(targetSpeed, ahead < 6.5 ? 0 : c.maxSpeed * ((ahead - 6.5) / 6.5));
        }
      }
      // 礼让前方玩家
      const prx = s.x - c.x;
      const prz = s.z - c.z;
      const pAhead = prx * dirX + prz * dirZ;
      const pSide = Math.abs(prx * dirZ - prz * dirX);
      if (pAhead > 0.5 && pAhead < 11.5 && pSide < 2.3) {
        targetSpeed = Math.min(targetSpeed, pAhead < 5.2 ? 0 : targetSpeed * 0.35);
      }

      const accel = targetSpeed < c.speed ? 12 : 3.2;
      c.speed += (targetSpeed - c.speed) * Math.min(1, dt * accel);
      c.t += (c.speed * dt) / segLen;
      while (c.t >= 1) {
        c.t -= 1;
        c.idx = (c.idx + 1) % c.path.length;
      }

      const pa = c.path[c.idx];
      const pb = c.path[(c.idx + 1) % c.path.length];
      c.x = pa[0] + (pb[0] - pa[0]) * c.t;
      c.z = pa[1] + (pb[1] - pa[1]) * c.t;
      const gy = zone.ground(c.x, c.z);
      c.y += (gy - c.y) * Math.min(1, dt * 10);
      const wantYaw = Math.atan2(pb[0] - pa[0], pb[1] - pa[1]);
      const diff = Math.atan2(Math.sin(wantYaw - c.yaw), Math.cos(wantYaw - c.yaw));
      c.yaw += diff * Math.min(1, dt * 6);
      c.mesh.position.set(c.x, c.y, c.z);
      c.mesh.rotation.y = c.yaw;

      // 玩家与汽车真实碰撞动量推开
      const cdx = s.x - c.x;
      const cdz = s.z - c.z;
      const cd = Math.hypot(cdx, cdz);
      if (cd < 2.05 && cd > 0.01) {
        const push = 2.08 - cd;
        const nx = cdx / cd;
        const nz = cdz / cd;
        s.x += nx * push;
        s.z += nz * push;
        if (s.ride) s.velocity *= -0.32;
        if (carHitCooldown <= 0 && (s.speed > 2.2 || c.speed > 2.2)) {
          carHitCooldown = 2.2;
          onCollision?.({ kind: 'car', speed: Math.max(s.speed, c.speed) });
        }
      }
    }

    // 2. 玩家与校园行人真实物理碰撞（杜绝车穿人！）
    if (crowd?.list && (s.ride || s.speed > 2.8)) {
      for (const p of crowd.list) {
        if (!p.active) continue;
        const dx = s.x - p.x;
        const dz = s.z - p.z;
        const d = Math.hypot(dx, dz);
        const minR = s.ride ? 1.05 : 0.72;
        if (d > 0.01 && d < minR) {
          const nx = dx / d;
          const nz = dz / d;
          const overlap = minR - d;
          s.x += nx * overlap * 0.55;
          s.z += nz * overlap * 0.55;
          p.x -= nx * overlap * 0.9;
          p.z -= nz * overlap * 0.9;
          p.wait = Math.max(p.wait || 0, 1.8);
          if (s.ride) {
            const impactSpeed = Math.abs(s.velocity);
            s.velocity *= 0.25;
            if (pedHitCooldown <= 0 && impactSpeed > 3.5) {
              pedHitCooldown = 2.6;
              onCollision?.({ kind: 'pedestrian', name: p.name, speed: impactSpeed });
            }
          }
        }
      }
    }
  }

  return { reset, update, group };
}
