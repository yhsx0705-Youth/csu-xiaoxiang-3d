// 04-ui-av: 融合版顶部紧凑战术胶囊栏 & 主线剧情 / 校园生活弹窗（无缝契合《湘行》深青玉绿玻璃拟态风格）
const STYLE = `
#csu-gta-bar {
  position: fixed; top: 14px; left: 50%; transform: translateX(-50%); z-index: 42;
  display: flex; align-items: center; gap: 6px; padding: 5px 8px;
  border-radius: 999px; background: rgba(12, 32, 43, 0.78);
  border: 1px solid rgba(137, 240, 203, 0.24); backdrop-filter: blur(14px);
  color: #e6f6f2; font: 600 12px/1 "Microsoft YaHei UI", system-ui, sans-serif;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28); pointer-events: auto;
  max-width: calc(100vw - 24px); flex-wrap: wrap; justify-content: center;
}
#csu-gta-bar.is-hidden,
.cg-wanted[hidden],
.cg-signal[hidden],
#csu-gta-alert[hidden] { display: none !important; }
.cg-pill {
  display: inline-flex; align-items: center; gap: 5px; height: 28px; padding: 0 10px;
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
.cg-speed { font: 800 12.5px/1 Consolas, monospace; color: #89f0cb; padding: 0 6px; min-width: 62px; text-align: center; }
.cg-wanted {
  display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 10px;
  border-radius: 999px; background: rgba(220, 38, 38, 0.85); color: #fef08a; font-weight: 800;
}
.cg-signal {
  display: inline-flex; align-items: center; gap: 5px; height: 28px; padding: 0 10px;
  border-radius: 999px; background: rgba(15, 23, 42, 0.88); border: 1px solid rgba(255,255,255,0.2);
}
.cg-dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }
.cg-dot.green { background: #22c55e; box-shadow: 0 0 8px #22c55e; }
.cg-dot.yellow { background: #eab308; box-shadow: 0 0 8px #eab308; }
.cg-dot.red { background: #ef4444; box-shadow: 0 0 8px #ef4444; }
#csu-gta-alert {
  position: fixed; top: 58px; left: 50%; transform: translateX(-50%); z-index: 41;
  padding: 6px 14px; border-radius: 999px; background: rgba(185, 28, 28, 0.88);
  color: #fff; font: 700 12.5px/1.3 "Microsoft YaHei UI", sans-serif;
  box-shadow: 0 6px 18px rgba(0,0,0,0.3); pointer-events: none;
}
#csu-gta-modal {
  position: fixed; inset: 0; z-index: 90; display: grid; place-items: center;
  background: rgba(6, 16, 22, 0.62); backdrop-filter: blur(8px);
}
#csu-gta-modal[hidden] { display: none; }
.cg-card {
  width: min(640px, calc(100vw - 28px)); max-height: min(82vh, 680px);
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
  padding: 11px 13px; border-radius: 12px; background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.09);
}
.cg-row.is-active { border-color: rgba(137, 240, 203, 0.65); background: rgba(137, 240, 203, 0.11); }
.cg-row.is-done { opacity: 0.58; }
.cg-row-info { display: grid; gap: 3px; min-width: 0; }
.cg-row-info strong { font-size: 13.5px; color: #fff; }
.cg-row-info span { font-size: 12px; color: #9cc4be; }
.cg-btn {
  height: 30px; padding: 0 12px; border-radius: 8px; border: 0; cursor: pointer;
  background: #89f0cb; color: #09202b; font: 700 12px/1 "Microsoft YaHei UI", sans-serif;
  white-space: nowrap; flex-shrink: 0;
}
.cg-btn.is-ghost { background: rgba(255,255,255,0.1); color: #e6f6f2; }
.cg-btn:hover { filter: brightness(1.08); }
`;

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function createGtaHud(s, { gta, story, life, release }) {
  const styleEl = document.createElement('style');
  styleEl.textContent = STYLE;
  document.head.appendChild(styleEl);

  const bar = document.createElement('div');
  bar.id = 'csu-gta-bar';
  bar.innerHTML = `
    <button type="button" class="cg-pill" data-cg="mode"><kbd>Z</kbd><span data-cg-mode>校园 25</span></button>
    <span class="cg-speed" data-cg-speed>0 km/h</span>
    <button type="button" class="cg-pill" data-cg="helmet"><kbd>U</kbd><span data-cg-helmet>头盔:关</span></button>
    <button type="button" class="cg-pill" data-cg="story"><kbd>O</kbd><span data-cg-story>剧情 1/12</span></button>
    <button type="button" class="cg-pill" data-cg="life"><kbd>I</kbd><span data-cg-life>¥55 日常</span></button>
    <span class="cg-wanted" data-cg-wanted hidden></span>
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

  function renderModal() {
    if (!openKind) return;
    const titleEl = modal.querySelector('[data-cg-title]');
    const bodyEl = modal.querySelector('[data-cg-body]');
    if (openKind === 'story') {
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
    else if (act === 'story') openModal('story');
    else if (act === 'life') openModal('life');
  });

  modal.addEventListener('click', ev => {
    if (ev.target === modal || ev.target.closest('[data-cg-close]')) { closeModal(); return; }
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

    if (s.signalState) {
      signalEl.hidden = false;
      signalEl.innerHTML = `<i class="cg-dot ${s.signalState.color}"></i><span>${esc(s.signalState.street)} ${s.signalState.left}s</span>`;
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
