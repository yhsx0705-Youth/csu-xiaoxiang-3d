import assert from 'node:assert/strict';
import test from 'node:test';
import { ShaderLib } from 'three';
import { buildCarMesh, updateCarMesh, disposeCarMesh } from '../roam-src/traffic-cars.js';

function getUniforms(root) {
  const [car] = root.children;
  const shader = { ...ShaderLib.standard, uniforms: {} };
  car.material.onBeforeCompile(shader);
  assert.match(shader.vertexShader, /transformed = orientWheel/);
  assert.match(shader.fragmentShader, /outgoingLight\+=.*lamps/);
  return shader.uniforms;
}

test('three body profiles fit the collision envelope at both detail levels', () => {
  const heights = new Set();
  for (let variant = 0; variant < 3; variant++) {
    const root = buildCarMesh(0x439875, variant);
    assert.equal(root.children.length, 2);
    const [car, spill] = root.children;
    heights.add(car.geometry.boundingBox.max.y);
    for (const distance of [1, 80]) {
      updateCarMesh(root, { distance });
      const geo = car.geometry;
      const { position, normal, color, carPart } = geo.attributes;
      const { min, max } = geo.boundingBox;
      assert.ok(min.z >= -2 && max.z <= 2 && min.x >= -1 && max.x <= 1);
      assert.ok(min.y === 0 && max.y >= 1.4 && max.y < 1.7);
      assert.equal(car.castShadow, distance < 57);
      assert.equal(spill.visible, distance < 57);
      assert.equal(geo.groups.length, 0);
      assert.ok(geo.index.count / 3 < (distance < 57 ? 5500 : 1400));
      for (const attr of [normal, position, color, carPart]) {
        assert.equal(attr.count, position.count);
        assert.ok(attr.array.every(Number.isFinite));
      }
      assert.ok(geo.index.array.every(i => i < position.count));
      const wheels = new Set();
      let front = 0, rear = 0;
      for (let i=0;i<carPart.count;i++) {
        if (carPart.getY(i)) wheels.add(Math.sign(position.getX(i)) + ':' + carPart.getY(i));
        if (carPart.getX(i) === 4) front += position.getZ(i);
        if (carPart.getX(i) === 5) rear += position.getZ(i);
      }
      assert.equal(wheels.size, 4);
      assert.ok(front > 0 && rear < 0);
    }
    disposeCarMesh(root);
  }
  assert.equal(heights.size, 3);
});

test('geometry is cached by silhouette while lamp, steering and paint state stay local', () => {
  const a = buildCarMesh(0xdedede, 0);
  const b = buildCarMesh(0x467abb, 3);
  const A = getUniforms(a), B = getUniforms(b);
  assert.equal(a.children[0].geometry, b.children[0].geometry);
  assert.equal(a.children[1].geometry, b.children[1].geometry);
  assert.notEqual(A.paint.value.getHex(), B.paint.value.getHex());
  assert.equal(A.lamps.value, a.children[1].material.uniforms.lamps.value);
  updateCarMesh(a, { speed: 1, dt: .1, steer: .3, braking: true, night: true });
  const lights = A.lamps.value;
  assert.equal(lights.x, 1);
  assert.ok(lights.y > .95 && lights.z === 1 && lights.w === 0);
  assert.ok(A.wheelAngles.value.y > 0);
  assert.deepEqual(B.lamps.value.toArray(), [0,0,0,0]);
  assert.deepEqual(B.wheelAngles.value.toArray(), [0,0]);
  updateCarMesh(a, { dt: .36, steer: .3 });
  assert.equal(lights.z, 0); // off part of the blink
  updateCarMesh(a, { dt: .05 });
  updateCarMesh(a, { dt: .05, steer: -.35 });
  assert.equal(lights.w, 1);
  assert.ok(lights.y < .02);
  const near = a.children[0].geometry;
  updateCarMesh(a, { distance: 60 });
  assert.notEqual(a.children[0].geometry, near);
  updateCarMesh(a, { distance: 50 });
  assert.notEqual(a.children[0].geometry, near);
  updateCarMesh(a, { distance: 46 });
  assert.equal(a.children[0].geometry, near);
  updateCarMesh(a, { distance: 50 });
  assert.equal(a.children[0].geometry, near);
  let releases=0;
  for (const part of a.children) part.material.addEventListener('dispose',()=>releases++);
  disposeCarMesh(a);
  disposeCarMesh(a);
  assert.equal(releases, 2);
  disposeCarMesh(b);
});

test('wheel animation integrates metres and steering with a stable time constant', () => {
  const simulate=fps=>{
    const car=buildCarMesh(0x7092bb,1);
    const uniforms=getUniforms(car);
    for(let i=0;i<fps;i++) updateCarMesh(car,{dt:1/fps,speed:3,steer:.32});
    disposeCarMesh(car);
    return uniforms.wheelAngles.value;
  };
  const low=simulate(15), high=simulate(144);
  assert.ok(Math.abs(low.x-3/.315%(Math.PI*2))<1e-8);
  assert.ok(low.distanceTo(high)<1e-8);
});
