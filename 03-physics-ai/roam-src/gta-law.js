// 03-physics-ai: 校内保卫处保安（3D 巡逻/追击/罚款） + 校外市政主干道（麓山南路/清水路）红绿灯与交警查头盔
import * as T from 'three';

function buildGuardMesh() {
  const g = new T.Group();
  const navy = new T.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.7 });
  const vest = new T.MeshStandardMaterial({ color: 0xa3e635, emissive: 0x3f6212, emissiveIntensity: 0.35, roughness: 0.45 });
  const skin = new T.MeshStandardMaterial({ color: 0xf1c29b, roughness: 0.75 });
  const capMat = new T.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 });

  const legs = new T.Mesh(new T.CylinderGeometry(0.18, 0.2, 0.85, 8), navy);
  legs.position.y = 0.42;
  g.add(legs);

  const torso = new T.Mesh(new T.BoxGeometry(0.46, 0.58, 0.28), vest);
  torso.position.y = 1.12;
  torso.castShadow = true;
  g.add(torso);

  const head = new T.Mesh(new T.SphereGeometry(0.16, 12, 10), skin);
  head.position.y = 1.56;
  g.add(head);

  const cap = new T.Mesh(new T.CylinderGeometry(0.17, 0.17, 0.1, 12), capMat);
  cap.position.y = 1.71;
  g.add(cap);

  // 追击警示光环
  const ring = new T.Mesh(
    new T.RingGeometry(0.55, 0.75, 24),
    new T.MeshBasicMaterial({ color: 0xef4444, side: T.DoubleSide, transparent: true, opacity: 0.75 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.06;
  ring.visible = false;
  g.add(ring);
  g.userData.ring = ring;
  return g;
}

export function createGtaLaw(scene, s, gta, { toast, play, save }) {
  const group = new T.Group();
  scene.add(group);

  const guards = Array.from({ length: 3 }, () => {
    const mesh = buildGuardMesh();
    mesh.visible = false;
    group.add(mesh);
    return { mesh, x: 0, y: 0, z: 0, active: false };
  });

  let streetGrace = 0;        // 市政路未戴头盔反应宽限计时（3.5s）
  let fineCooldown = 0;
  let signalClock = 0;
  let redLightCooldown = 0;

  function applyFine(amount, reason) {
    s.coins = Math.max(0, (s.coins || 0) - amount);
    save?.();
    play('bell');
    toast(`${reason}：校园卡扣款 ¥${amount}（余额 ¥${s.coins}）`);
  }

  function onCollision({ kind, name, speed }) {
    if (s.gtaMode === 'gta') {
      gta.addWanted(kind === 'pedestrian' ? 2 : 1, kind === 'pedestrian' ? `撞倒${name || '行人'}` : '撞击校内车辆');
      spawnChasers();
    } else if (fineCooldown <= 0) {
      fineCooldown = 5;
      const desc = kind === 'pedestrian' ? `校内碰撞${name || '行人'}，保卫处现场处置` : '校内车辆刮蹭，保卫处现场处置';
      applyFine(20, desc);
      s.lawAlert = '保卫处已现场登记（¥20）';
    }
  }

  function spawnChasers() {
    const want = Math.min(3, Math.max(1, s.wanted));
    for (let i = 0; i < guards.length; i++) {
      const gd = guards[i];
      if (i < want && !gd.active) {
        const ang = s.yaw + (i - 1) * 0.9 + Math.PI;
        gd.x = s.x - Math.sin(ang) * (16 + i * 5);
        gd.z = s.z - Math.cos(ang) * (16 + i * 5);
        gd.y = s.y;
        gd.active = true;
        gd.mesh.visible = true;
      }
    }
  }

  function reset() {
    for (const gd of guards) {
      gd.active = false;
      gd.mesh.visible = false;
    }
    streetGrace = 0;
    s.lawAlert = '';
    s.signalState = null;
  }

  function update(dt, zone, indoor) {
    if (indoor || s.sky || !zone || dt <= 0) {
      group.visible = false;
      s.signalState = null;
      return;
    }
    group.visible = true;
    fineCooldown = Math.max(0, fineCooldown - dt);
    redLightCooldown = Math.max(0, redLightCooldown - dt);

    // 1. 校外市政主干道（麓山南路 / 清水路）红绿灯与交警查头盔（校内绝不查头盔！）
    if (s.street) {
      signalClock = (signalClock + dt) % 26;
      const color = signalClock < 14 ? 'green' : signalClock < 16 ? 'yellow' : 'red';
      const left = Math.ceil(color === 'green' ? 14 - signalClock : color === 'yellow' ? 16 - signalClock : 26 - signalClock);
      s.signalState = { color, left, street: s.street };

      // 闯红灯判定（红灯且在市政路上高速骑行）
      if (color === 'red' && s.ride && Math.abs(s.velocity) > 4.2 && redLightCooldown <= 0) {
        redLightCooldown = 8;
        if (s.gtaMode === 'gta') {
          gta.addWanted(1, `${s.street}闯红灯`);
          spawnChasers();
        } else {
          applyFine(20, `${s.street}路口闯红灯`);
        }
      }

      // 查头盔：仅校外市政路（麓山南路 / 清水路·后湖校外路线）+ 骑行 + 未戴头盔时生效，给予 3.5 秒停车戴盔缓冲；校内路线绝不查头盔
      if (s.ride && !s.helmet && Math.abs(s.velocity) > 1.2) {
        streetGrace += dt;
        const remain = Math.max(0, 3.5 - streetGrace);
        s.lawAlert = `校外路线交警查头盔：请按 U 戴盔（${remain.toFixed(1)}s）· 抓到罚 ¥20`;
        if (streetGrace >= 3.5 && fineCooldown <= 0) {
          streetGrace = 0;
          fineCooldown = 7;
          if (s.gtaMode === 'gta') {
            gta.addWanted(1, '校外路线未戴头盔逃逸');
            spawnChasers();
          } else {
            applyFine(20, `${s.street}未戴头盔被交警查获`);
          }
        }
      } else {
        streetGrace = 0;
        if (s.lawAlert.startsWith('校外路线交警')) s.lawAlert = '';
      }
    } else {
      s.signalState = null;
      streetGrace = 0;
      if (s.lawAlert.startsWith('校外路线交警')) s.lawAlert = '';
    }

    // 2. GTA 追击星级 & 保卫处保安实体追捕
    if (s.gtaMode === 'gta' && s.wanted > 0) {
      spawnChasers();
      let closest = Infinity;
      for (let i = 0; i < guards.length; i++) {
        const gd = guards[i];
        gd.active = i < s.wanted;
        gd.mesh.visible = gd.active;
        if (!gd.active) continue;
        const dx = s.x - gd.x;
        const dz = s.z - gd.z;
        const d = Math.hypot(dx, dz);
        closest = Math.min(closest, d);
        if (d > 58) {
          // 甩开太远则从侧后方重新封堵
          const ang = s.yaw + Math.PI + (i - 1) * 0.7;
          gd.x = s.x - Math.sin(ang) * 34;
          gd.z = s.z - Math.cos(ang) * 34;
        } else if (d > 1.35) {
          const chaseSpd = 4.6 + s.wanted * 0.75;
          gd.x += (dx / d) * chaseSpd * dt;
          gd.z += (dz / d) * chaseSpd * dt;
        }
        gd.y = zone.ground(gd.x, gd.z);
        gd.mesh.position.set(gd.x, gd.y, gd.z);
        gd.mesh.rotation.y = Math.atan2(dx, dz);
        gd.mesh.userData.ring.visible = true;

        // 被保安追上拦停
        if (d < 1.65 && Math.abs(s.velocity) < 5.5 && fineCooldown <= 0) {
          fineCooldown = 5;
          applyFine(20 * s.wanted, '被保卫处保安拦停');
          gta.clearWanted('已接受保卫处处理，通缉解除');
          break;
        }
      }

      if (s.wanted > 0) {
        if (closest > 24) {
          s.wantedEscape = Math.max(0, s.wantedEscape - dt);
          s.lawAlert = `脱逃倒计时 ${Math.ceil(s.wantedEscape)}s`;
          if (s.wantedEscape <= 0) {
            gta.clearWanted('已甩脱保卫处视线，通缉解除！');
          }
        } else {
          s.wantedEscape = 18;
          s.lawAlert = `保卫处追击中（最近 ${Math.round(closest)}m）`;
        }
      }
    } else {
      for (const gd of guards) {
        gd.active = false;
        gd.mesh.visible = false;
      }
    }
  }

  return { onCollision, update, reset };
}
