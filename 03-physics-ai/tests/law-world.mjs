import { existsSync, readFileSync } from 'node:fs';
import * as T from 'three';
import { roads } from '../../01-world-modeling/roam-src/links.js';
import { CAMPUS_IDS, openUnifiedWorld } from '../../01-world-modeling/roam-src/world.js';
import { campuses } from '../../02-story-gameplay/roam-src/places-3campus.js';

const pack = id => new URL('../../runtime/data/' + id + '.js',import.meta.url);
export const hasPacks = CAMPUS_IDS.every(id => existsSync(pack(id)));

// Provide just canvas drawing and the script transport used by zone.js. Keep
// real map unpacking, terrain selection, road overrides and signal meshes.
const noop = () => {};
const context = {
  fillRect:noop, strokeRect:noop, fillText:noop, beginPath:noop, moveTo:noop,
  lineTo:noop, stroke:noop, ellipse:noop, fill:noop,
  createRadialGradient:()=>({addColorStop:noop})
};
const dom = {
  createElement:()=>({getContext:()=>context,remove:noop}),
  head:{appendChild(tag) {
    const id = CAMPUS_IDS.find(id => tag.src === 'data/' + id + '.js');
    if (!id) throw Error('Unexpected data script: ' + tag.src);
    const [,key,,data] = readFileSync(pack(id),'utf8').split("'");
    window.ROAM_ZONE(key,data);
  }}
};

function install(values) {
  const previous = Object.getOwnPropertyDescriptors(globalThis);
  Object.assign(globalThis,values);
  return () => {
    for (const name of Object.keys(values)) {
      if (previous[name]) Object.defineProperty(globalThis,name,previous[name]);
      else delete globalThis[name];
    }
  };
}

export function makeLinks(scene = new T.Scene(), s = {campuses}) {
  const restore = install({document:dom});
  try { return roads(scene,s,{toast:noop}); }
  finally { restore(); }
}

export async function loadWorld(links = makeLinks()) {
  const restore = install({document:dom,window:{},requestAnimationFrame:queueMicrotask});
  const material = new T.MeshStandardMaterial();
  try {
    const zone = await openUnifiedWorld(material,links,noop);
    return {links,zone};
  } finally {
    material.dispose();
    restore();
  }
}
