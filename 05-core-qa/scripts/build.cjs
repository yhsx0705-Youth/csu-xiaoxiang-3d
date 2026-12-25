#!/usr/bin/env node
// 跨 5 大分组直编译构建脚本：按模块归属直接从 01~04 分区目录解析 import 并输出 runtime/roam.js 与 runtime/ui.css
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const ROOT = path.resolve(__dirname, '..', '..');
const PARTITIONS = [
  path.join(ROOT, '01-world-modeling', 'roam-src'),
  path.join(ROOT, '02-story-gameplay', 'roam-src'),
  path.join(ROOT, '03-physics-ai', 'roam-src'),
  path.join(ROOT, '04-ui-av', 'roam-src'),
];

const dev = process.argv.includes('--dev');

const partitionResolver = {
  name: 'csu-partition-resolver',
  setup(build) {
    build.onResolve({ filter: /^\.\// }, args => {
      const base = path.basename(args.path);
      // 一期强制将 places.js 重定向至纯净三校区版 places-3campus.js
      if (base === 'places.js') {
        const three = path.join(ROOT, '02-story-gameplay', 'roam-src', 'places-3campus.js');
        if (fs.existsSync(three)) return { path: three };
      }
      // 优先检查相对同目录
      const direct = path.resolve(args.resolveDir, args.path);
      if (fs.existsSync(direct) && fs.statSync(direct).isFile()) {
        return { path: direct };
      }
      for (const dir of PARTITIONS) {
        const hit = path.join(dir, base);
        if (fs.existsSync(hit) && fs.statSync(hit).isFile()) {
          return { path: hit };
        }
      }
      return null;
    });
  },
};

const entry = path.join(ROOT, '02-story-gameplay', 'roam-src', 'game.js');
const outfile = path.join(ROOT, 'runtime', 'roam.js');

(async () => {
  await esbuild.build({
    entryPoints: [entry],
    charset: 'utf8',
    bundle: true,
    format: 'iife',
    minify: !dev,
    target: ['chrome109', 'firefox116'],
    legalComments: 'eof',
    outfile,
    plugins: [partitionResolver],
  });

  const uiCssSrc = path.join(ROOT, '04-ui-av', 'roam-src', 'ui.css');
  const uiCssDst = path.join(ROOT, 'runtime', 'ui.css');
  if (fs.existsSync(uiCssSrc)) {
    fs.copyFileSync(uiCssSrc, uiCssDst);
  }

  const kb = (fs.statSync(outfile).size / 1024).toFixed(1);
  console.log(`[BUILD OK] ${path.relative(ROOT, outfile)} (${kb} KB) from 4 group partitions`);
})().catch(err => {
  console.error(err);
  process.exit(1);
});
