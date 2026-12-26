// 04-ui-av: 融合版顶部紧凑战术胶囊栏 & 主线剧情 / 校园生活 / 跨校路线弹窗（契合《湘行》深青玉绿玻璃拟态风格）
const STYLE = `
#csu-gta-bar {
  position: fixed; top: 14px; left: 50%; transform: translateX(-50%); z-index: 42;
  display: flex; align-items: center; gap: 4px; padding: 4px 7px;
  border-radius: 999px; background: rgba(12, 32, 43, 0.80);
  border: 1px solid rgba(137, 240, 203, 0.24); backdrop-filter: blur(14px);
  color: #e6f6f2; font: 600 11.5px/1 "Microsoft YaHei UI", system-ui, sans-serif;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28); pointer-events: auto;
  max-width: calc(100vw - 24px); flex-wrap: nowrap; justify-content: center;
}
@media (max-width: 1340px) {
  #csu-gta-bar { top: 96px; }
  #csu-gta-alert { top: 136px; }
}
#csu-gta-bar.is-hidden,
.cg-wanted[hidden],
.cg-signal[hidden],
.cg-campus-route[hidden],
#csu-gta-alert[hidden] { display: none !important; }
.cg-pill {
  display: inline-flex; align-items: center; gap: 4px; height: 26px; padding: 0 8px;
  border-radius: 999px; border: 1px solid rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.06); color: #e6f6f2; cursor: pointer;
  font: inherit; transition: background .15s, border-color .15s, transform .12s;
  white-space: nowrap;
}
.cg-pill:hover { background: rgba(137, 240, 203, 0.16); border-color: rgba(137, 240, 203, 0.45); transform: translateY(-1px); }
.cg-pill kbd {
  font: 700 10px/1 Consolas, monospace; padding: 2px 4px; border-radius: 4px;
  background: rgba(255,255,255,0.12); color: #89f0cb;
}
.cg-pill.is-gta { background: rgba(244, 63, 94, 0.24); border-color: rgba(251, 113, 133, 0.65); color: #fecdd3; }
.cg-pill.is-gta kbd { background: rgba(244, 63, 94, 0.4); color: #fff; }
.cg-pill.is-helmet-on { border-color: rgba(52, 211, 153, 0.55); color: #a7f3d0; }
.cg-pill.is-warn { background: rgba(239, 68, 68, 0.32); border-color: #f87171; color: #fff; }
.cg-pill.is-route { border-color: rgba(56, 189, 248, 0.48); background: rgba(14, 165, 233, 0.16); color: #e0f2fe; }
.cg-speed { font: 800 12px/1 Consolas, monospace; color: #89f0cb; padding: 0 5px; min-width: 54px; text-align: center; white-space: nowrap; flex-shrink: 0; }
.cg-wanted {
  display: inline-flex; align-items: center; gap: 4px; height: 26px; padding: 0 9px;
  border-radius: 999px; background: rgba(220, 38, 38, 0.85); color: #fef08a; font-weight: 800;
  white-space: nowrap; flex-shrink: 0;
}
.cg-signal {
  display: inline-flex; align-items: center; gap: 5px; height: 26px; padding: 0 9px;
  border-radius: 999px; background: rgba(15, 23, 42, 0.88); border: 1px solid rgba(255,255,255,0.2);
  white-space: nowrap; flex-shrink: 0;
}
.cg-campus-route {
  display: inline-flex; align-items: center; gap: 5px; height: 26px; padding: 0 9px;
  border-radius: 999px; background: rgba(6, 95, 70, 0.85); border: 1px solid rgba(110, 231, 183, 0.55); color: #d1fae5;
  white-space: nowrap; flex-shrink: 0;
}
.cg-dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }
.cg-dot.green { background: #22c55e; box-shadow: 0 0 8px #22c55e; }
.cg-dot.yellow { background: #eab308; box-shadow: 0 0 8px #eab308; }
.cg-dot.red { background: #ef4444; box-shadow: 0 0 8px #ef4444; }
#csu-gta-alert {
  position: fixed; top: 58px; left: 50%; transform: translateX(-50%); z-index: 41;
  padding: 6px 14px; border-radius: 999px; background: rgba(185, 28, 28, 0.90);
  color: #fff; font: 700 12.5px/1.3 "Microsoft YaHei UI", sans-serif;
  box-shadow: 0 6px 18px rgba(0,0,0,0.3); pointer-events: none;
}
#csu-gta-modal {
  position: fixed; inset: 0; z-index: 90; display: grid; place-items: center;
  background: rgba(6, 16, 22, 0.62); backdrop-filter: blur(8px);
}
#csu-gta-modal[hidden] { display: none; }
.cg-card {
  width: min(680px, calc(100vw - 28px)); max-height: min(84vh, 720px);
  display: flex; flex-direction: column; border-radius: 18px; overflow: hidden;
  background: #0d222d; border: 1px solid rgba(137, 240, 203, 0.25);
  color: #e6f6f2; box-shadow: 0 28px 64px rgba(0, 0, 0, 0.55);
}
.cg-card-head {
  display: flex; align-items: center; justify-content: space-between; padding: 15px 20px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}
.cg-card-head h3 { margin: 0; font-size: 16px; font-weight: 800; color: #fff; }
.cg-card-body { padding: 14px 20px 18px; overflow-y: auto; display: grid; gap: 10px; }
.cg-row {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 12px 14px; border-radius: 12px; background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.09);
}
.cg-row.is-active { border-color: rgba(137, 240, 203, 0.65); background: rgba(137, 240, 203, 0.11); }
.cg-row.is-done { opacity: 0.58; }
.cg-row-info { display: grid; gap: 4px; min-width: 0; }
.cg-row-info strong { font-size: 13.5px; color: #fff; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.cg-row-info span { font-size: 12px; color: #9cc4be; line-height: 1.45; }
.cg-tag { font-size: 10.5px; font-weight: 700; padding: 2px 7px; border-radius: 999px; }
.cg-tag.is-safe { background: rgba(16, 185, 129, 0.22); color: #6ee7b7; border: 1px solid rgba(110, 231, 183, 0.45); }
.cg-tag.is-cop { background: rgba(245, 158, 11, 0.22); color: #fde68a; border: 1px solid rgba(251, 191, 36, 0.5); }
.cg-actions { display: flex; gap: 6px; flex-shrink: 0; flex-wrap: wrap; justify-content: flex-end; }
.cg-btn {
  height: 30px; padding: 0 11px; border-radius: 8px; border: 0; cursor: pointer;
  background: #89f0cb; color: #09202b; font: 700 12px/1 "Microsoft YaHei UI", sans-serif;
  white-space: nowrap; flex-shrink: 0;
}
.cg-btn.is-ghost { background: rgba(255,255,255,0.1); color: #e6f6f2; }
.cg-btn:hover { filter: brightness(1.08); }
`;

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const COMMUTE_ROUTES = [
  {
    id: 'campus_inner',
    title: '校内路线 · 麓南 ⇄ 潇湘',
    tag: '校内不查头盔',
    safe: true,
    desc: '升华公寓南门直行过斑马线与保安亭 → 问渠长廊 / 副体育场 / 室内体育馆 / 鸟巢体育场 → 外语楼 → A/B/C/D座。限速 25，绝不查头盔！',
    fromA: { campus: 'lunan', label: '从麓南升华南门出发', destCampus: 'xiaoxiang', destPlace: 9 },
    fromB: { campus: 'xiaoxiang', label: '从潇湘问渠北口出发', destCampus: 'lunan', destPlace: 3 },
  },
  {
    id: 'qingshui_outer',
    title: '校外路线 · 清水路 / 后湖小区 ⇄ 北二门（A座）',
    tag: '交警查头盔 · 罚¥20',
    safe: false,
    desc: '升华公寓南门左拐清水路 → 升华蓝色天桥 → 后湖国际艺术园 & 后湖小区（中南最大食堂）→ 靳江路红绿灯与交警执勤 → 潇湘北二门直冲 A 座与图书馆！',
    fromA: { campus: 'lunan', label: '从麓南清水路口出发', destCampus: 'xiaoxiang', destPlace: 9 },
    fromB: { campus: 'xiaoxiang', label: '从潇湘北二门出发', destCampus: 'lunan', destPlace: 3 },
  },
  {
    id: 'lushannan',
    title: '麓山南路 · 岳麓山 ⇄ 麓南',
    tag: '交警查头盔 · 红绿灯',
    safe: false,
    desc: '岳麓山校区南校门 ⇄ 麓山南路市政主干道（含红绿灯与交警查头盔）⇄ 麓南校区楚怡路北口。',
    fromA: { campus: 'yuelu', label: '从岳麓山南校门出发', destCampus: 'lunan', destPlace: 0 },
    fromB: { campus: 'lunan', label: '从麓南楚怡路出发', destCampus: 'yuelu', destPlace: 1 },
  },
];

export function createGtaHud(s, { gta, story, life, links, campuses, travel, ride, release, toast }) {
  const styleEl = document.createElement('style');
  styleEl.textContent = STYLE;
  document.head.appendChild(styleEl);

  const bar = document.createElement('div');
  bar.id = 'csu-gta-bar';
  bar.innerHTML = `
    <button type="button" class="cg-pill" data-cg="mode"><kbd>Z</kbd><span data-cg-mode>校园 25</span></button>
    <span class="cg-speed" data-cg-speed>0 km/h</span>
    <button type="button" class="cg-pill" data-cg="helmet"><kbd>U</kbd><span data-cg-helmet>头盔:关</span></button>
    <button type="button" class="cg-pill is-route" data-cg="routes"><kbd>Y</kbd><span>跨校</span></button>
    <button type="button" class="cg-pill" data-cg="story"><kbd>O</kbd><span data-cg-story>剧情 1/12</span></button>
    <button type="button" class="cg-pill" data-cg="life"><kbd>I</kbd><span data-cg-life>¥55 日常</span></button>
    <span class="cg-wanted" data-cg-wanted hidden></span>
    <span class="cg-campus-route" data-cg-campus-route hidden></span>
    <span class="cg-signal" data-cg-signal hidden></span>
  `;
  document.body.appendChild(bar);

  const alertEl = document.createElement('div');
  alertEl.id = 'csu-gta-alert';
  alertEl.hidden = true;
  document.body.appendChild(alertEl);

  const modal = document.createElement('div');
  modal.id = 'csu-gta-modal';
  modal.hidden = true;
  modal.innerHTML = `<div class="cg-card"><div class="cg-card-head"><h3 data-cg-title></h3><button type="button" class="cg-btn is-ghost" data-cg-close>关闭 Esc</button></div><div class="cg-card-body" data-cg-body></div></div>`;
  document.body.appendChild(modal);

  let openKind = '';

  function closeModal() {
    openKind = '';
    modal.hidden = true;
  }

  function findGateIndex(campusId, routeId) {
    const row = campuses?.find(c => c.id === campusId);
    if (!row) return { row: null, idx: -1 };
    const idx = row.places.findIndex(p => p.routeId === routeId);
    return { row, idx };
  }

  function launchRoute(routeId, endKey, autoTeleport) {
    const def = COMMUTE_ROUTES.find(r => r.id === routeId);
    if (!def) return;
    const leg = endKey === 'B' ? def.fromB : def.fromA;
    const { row: startRow, idx: gateIdx } = findGateIndex(leg.campus, routeId);
    const destRow = campuses?.find(c => c.id === leg.destCampus);
    if (!startRow || gateIdx < 0 || !destRow) return;
    closeModal();
    if (autoTeleport) {
      travel(startRow, gateIdx).then(() => {
        links?.navigate(destRow, leg.destPlace, routeId);
        toast?.(`已直达「${startRow.places[gateIdx].name}」，按 G 叫车沿前方道路即可无缝跨校！`);
      });
    } else if (s.id === startRow.id) {
      links?.navigate(destRow, leg.destPlace, routeId);
    } else {
      // 当前不在该起点校区，直接先跨校导航到该校区
      links?.navigate(startRow, gateIdx, routeId);
    }
  }

  function renderModal() {
    if (!openKind) return;
    const titleEl = modal.querySelector('[data-cg-title]');
    const bodyEl = modal.querySelector('[data-cg-body]');
    if (openKind === 'routes') {
      titleEl.textContent = `三校区跨校路线 · 当前在「${s.campus}」`;
      const helmetNote = s.helmet
        ? '✅ 已佩戴安全头盔，可畅行校内路线与校外清水路 / 麓山南路'
        : '⚠ 当前未戴头盔：走「校内路线」不查头盔；走「校外路线 / 麓山南路」请先按 U 戴头盔（抓到罚 ¥20）';
      bodyEl.innerHTML = `
        <div class="cg-row is-active">
          <div class="cg-row-info">
            <strong>无缝步行 / 骑车跨校区说明</strong>
            <span>${esc(helmetNote)}<br>沿任意跨校路线向前通过校界即可无缝进入相邻校区（保留车速、天气与视角，无需读条）。</span>
          </div>
          ${!s.helmet ? '<button type="button" class="cg-btn" data-cg-wear-helmet>立即戴盔 (U)</button>' : ''}
        </div>
        ${COMMUTE_ROUTES.map(r => {
          const onA = s.id === r.fromA.campus;
          const onB = s.id === r.fromB.campus;
          return `<div class="cg-row${onA || onB ? ' is-active' : ''}">
            <div class="cg-row-info">
              <strong>${esc(r.title)} <span class="cg-tag ${r.safe ? 'is-safe' : 'is-cop'}">${esc(r.tag)}</span></strong>
              <span>${esc(r.desc)}</span>
            </div>
            <div class="cg-actions">
              ${onA ? `<button type="button" class="cg-btn" data-cg-route-nav="${r.id}:A">导航去入口</button>` : ''}
              ${onB ? `<button type="button" class="cg-btn" data-cg-route-nav="${r.id}:B">导航去入口</button>` : ''}
              <button type="button" class="cg-btn ${onA || onB ? 'is-ghost' : ''}" data-cg-route-go="${r.id}:A">${esc(r.fromA.label)}</button>
              <button type="button" class="cg-btn is-ghost" data-cg-route-go="${r.id}:B">${esc(r.fromB.label)}</button>
            </div>
          </div>`;
        }).join('')}
      `;
    } else if (openKind === 'story') {
      const step = story.getStep();
      titleEl.textContent = `12 章三校区主线剧情（${Math.min(step, 12)}/12）`;
      bodyEl.innerHTML = story.chapters.map((ch, idx) => {
        const done = idx < step;
        const active = idx === step;
        const cName = { yuelu: '岳麓山', lunan: '麓南', xiaoxiang: '潇湘' }[ch.campus];
        return `<div class="cg-row${active ? ' is-active' : ''}${done ? ' is-done' : ''}">
          <div class="cg-row-info">
            <strong>第 ${ch.ch} 章 · ${esc(ch.title)}（${cName} · +¥${ch.reward}）</strong>
            <span>${esc(ch.brief)}</span>
          </div>
          ${done ? '<span class="cg-btn is-ghost">已完成</span>' : `<button type="button" class="cg-btn" data-cg-go-story="${idx}">${active ? '前往导航' : '直达'}</button>`}
        </div>`;
      }).join('') + `<div style="display:flex;justify-content:flex-end;margin-top:4px"><button type="button" class="cg-btn is-ghost" data-cg-reset-story>重置进度</button></div>`;
    } else if (openKind === 'life') {
      const order = life.getOrder();
      const stats = life.getStats();
      titleEl.textContent = `校园日常与钱包（余额 ¥${s.coins || 0}）`;
      bodyEl.innerHTML = `
        <div class="cg-row is-active">
          <div class="cg-row-info">
            <strong>${order ? esc(order.label) : '外卖跑腿 · 校园勤工俭学'}</strong>
            <span>累计完成外卖 ${stats.deliveriesDone} 单 · 早八签到 ${stats.earlyDone} 次</span>
          </div>
          <div style="display:flex;gap:6px">
            <button type="button" class="cg-btn" data-cg-delivery>接外卖单</button>
            <button type="button" class="cg-btn is-ghost" data-cg-early>早八签到</button>
          </div>
        </div>
        ${life.shops.map(sh => `<div class="cg-row">
          <div class="cg-row-info">
            <strong>${esc(sh.name)}</strong>
            <span>¥${sh.price} · 活力加速 ${sh.boost}s</span>
          </div>
          <button type="button" class="cg-btn" data-cg-buy="${esc(sh.id)}">购买 ¥${sh.price}</button>
        </div>`).join('')}
      `;
    }
  }

  function openModal(kind) {
    if (openKind === kind) { closeModal(); return; }
    release?.();
    openKind = kind;
    modal.hidden = false;
    renderModal();
  }

  bar.addEventListener('click', ev => {
    const btn = ev.target.closest('[data-cg]');
    if (!btn) return;
    const act = btn.dataset.cg;
    if (act === 'mode') gta.toggleMode();
    else if (act === 'helmet') gta.toggleHelmet();
    else if (act === 'routes') openModal('routes');
    else if (act === 'story') openModal('story');
    else if (act === 'life') openModal('life');
  });

  modal.addEventListener('click', ev => {
    if (ev.target === modal || ev.target.closest('[data-cg-close]')) { closeModal(); return; }
    if (ev.target.closest('[data-cg-wear-helmet]')) { if (!s.helmet) gta.toggleHelmet(); renderModal(); return; }
    const rNav = ev.target.closest('[data-cg-route-nav]');
    if (rNav) { const [rid, k] = rNav.dataset.cgRouteNav.split(':'); launchRoute(rid, k, false); return; }
    const rGo = ev.target.closest('[data-cg-route-go]');
    if (rGo) { const [rid, k] = rGo.dataset.cgRouteGo.split(':'); launchRoute(rid, k, true); return; }
    const goStory = ev.target.closest('[data-cg-go-story]');
    if (goStory) { story.guideTo(Number(goStory.dataset.cgGoStory), true); closeModal(); return; }
    if (ev.target.closest('[data-cg-reset-story]')) { story.reset(); renderModal(); return; }
    if (ev.target.closest('[data-cg-delivery]')) { life.startDelivery(); closeModal(); return; }
    if (ev.target.closest('[data-cg-early]')) { life.startEarlyClass(); closeModal(); return; }
    const buy = ev.target.closest('[data-cg-buy]');
    if (buy) { life.buyShop(buy.dataset.cgBuy); renderModal(); }
  });

  const modeBtn = bar.querySelector('[data-cg="mode"]');
  const modeTxt = bar.querySelector('[data-cg-mode]');
  const speedEl = bar.querySelector('[data-cg-speed]');
  const helmetBtn = bar.querySelector('[data-cg="helmet"]');
  const helmetTxt = bar.querySelector('[data-cg-helmet]');
  const storyTxt = bar.querySelector('[data-cg-story]');
  const lifeTxt = bar.querySelector('[data-cg-life]');
  const wantedEl = bar.querySelector('[data-cg-wanted]');
  const campusRouteEl = bar.querySelector('[data-cg-campus-route]');
  const signalEl = bar.querySelector('[data-cg-signal]');

  function update() {
    bar.classList.toggle('is-hidden', !s.visible || Boolean(s.panel));
    const isGta = s.gtaMode === 'gta';
    modeBtn.classList.toggle('is-gta', isGta);
    modeTxt.textContent = isGta ? 'GTA 45' : '校园 25';
    speedEl.textContent = `${Math.round(s.kmh || 0)} km/h`;
    helmetBtn.classList.toggle('is-helmet-on', Boolean(s.helmet));
    helmetBtn.classList.toggle('is-warn', Boolean(s.street && s.ride && !s.helmet));
    helmetTxt.textContent = s.helmet ? '头盔:开' : '头盔:关';
    const step = story.getStep();
    storyTxt.textContent = step >= 12 ? '剧情通关' : `剧情 ${step + 1}/12`;
    lifeTxt.textContent = `¥${s.coins || 0} 日常`;

    if (s.wanted > 0) {
      wantedEl.hidden = false;
      wantedEl.textContent = '★'.repeat(s.wanted);
    } else {
      wantedEl.hidden = true;
    }

    if (s.campusRouteText && !s.street) {
      campusRouteEl.hidden = false;
      campusRouteEl.textContent = '校内 · 免盔';
    } else {
      campusRouteEl.hidden = true;
    }

    if (s.signalState) {
      signalEl.hidden = false;
      const sigName = { green: '绿灯', yellow: '黄灯', red: '红灯' }[s.signalState.color] || '信号';
      signalEl.innerHTML = `<i class="cg-dot ${s.signalState.color}"></i><span>${sigName} ${s.signalState.left}s</span>`;
    } else {
      signalEl.hidden = true;
    }

    if (s.lawAlert && s.visible && !s.panel) {
      alertEl.hidden = false;
      alertEl.textContent = s.lawAlert;
    } else {
      alertEl.hidden = true;
    }
  }

  return {
    openModal,
    closeModal,
    isOpen: () => Boolean(openKind),
    update,
  };
}
