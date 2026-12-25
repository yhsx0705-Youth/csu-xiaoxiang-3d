// 02-story-gameplay: 校园日常系统（校园卡钱包、外卖跑腿、早八签到、真实门店消费）
const LIFE_SAVE_KEY = 'csu.openworld.life.v2';

export const CAMPUS_SHOPS = [
  { id: 'chayan',  name: '茶颜悦色 · 幽兰拿铁', price: 16, boost: 45 },
  { id: 'bawang',  name: '霸王茶姬 · 伯牙绝弦', price: 18, boost: 55 },
  { id: 'tangyou', name: '麓山南路糖油粑粑',    price: 8,  boost: 25 },
  { id: 'canteen', name: '校园食堂两荤一素',      price: 14, boost: 40 },
];

const EARLY_CLASS_PLACE = { yuelu: 1, lunan: 1, xiaoxiang: 9 };       // 和平楼 / 文法楼 / A 座
const DELIVERY_HUB = { yuelu: 3, lunan: 2, xiaoxiang: 6 };            // 荷花池 / 荷风亭 / 一食堂

export function createGtaCampusLife(s, { campuses, toast, play, save }) {
  let state = { deliveriesDone: 0, earlyDone: 0 };
  try {
    state = { ...state, ...JSON.parse(localStorage.getItem(LIFE_SAVE_KEY) || '{}') };
  } catch {}

  let activeOrder = null; // { kind: 'delivery'|'early', campus, targetIdx, targetName, reward, label }

  function persist() {
    try { localStorage.setItem(LIFE_SAVE_KEY, JSON.stringify(state)); } catch {}
  }

  function startDelivery() {
    const row = campuses.find(c => c.id === s.id);
    if (!row) return;
    const hubIdx = DELIVERY_HUB[s.id] ?? 0;
    const candidates = row.places.map((p, i) => ({ p, i })).filter(x => x.i !== hubIdx && !x.p.to);
    const pick = candidates[Math.floor(Math.random() * candidates.length)] || { p: row.places[0], i: 0 };
    const reward = 16 + Math.floor(Math.random() * 13);
    activeOrder = {
      kind: 'delivery',
      campus: s.id,
      targetIdx: pick.i,
      targetName: pick.p.name,
      reward,
      label: `外卖跑腿 → ${pick.p.name} (+¥${reward})`,
    };
    s.nav = pick.p;
    play('click');
    toast(`已接单：送往 ${row.name} · ${pick.p.name}，送达奖励 ¥${reward}`);
  }

  function startEarlyClass() {
    const row = campuses.find(c => c.id === s.id);
    if (!row) return;
    const idx = EARLY_CLASS_PLACE[s.id] ?? 0;
    const p = row.places[idx];
    if (!p) return;
    activeOrder = {
      kind: 'early',
      campus: s.id,
      targetIdx: idx,
      targetName: p.name,
      reward: 15,
      label: `早八签到 → ${p.name} (+¥15)`,
    };
    s.nav = p;
    play('click');
    toast(`早八签到开启：请火速赶往 ${p.name}！`);
  }

  function buyShop(shopId) {
    const shop = CAMPUS_SHOPS.find(x => x.id === shopId);
    if (!shop) return;
    if ((s.coins || 0) < shop.price) {
      toast(`校园卡余额不足（需 ¥${shop.price}，可接外卖或跑主线赚取）`);
      return;
    }
    s.coins -= shop.price;
    s.boost = Math.max(s.boost || 0, shop.boost);
    save?.();
    play('bell');
    toast(`已消费 ${shop.name}（-¥${shop.price}），获得活力加速 ${shop.boost}s！`);
  }

  function update() {
    if (!activeOrder || s.room || s.sky || s.id !== activeOrder.campus) return;
    const row = campuses.find(c => c.id === activeOrder.campus);
    const p = row?.places[activeOrder.targetIdx];
    if (!p) return;
    if (Math.hypot(s.x - p.x, s.z - p.z) < 8) {
      s.coins = (s.coins || 0) + activeOrder.reward;
      if (activeOrder.kind === 'delivery') state.deliveriesDone++;
      else state.earlyDone++;
      const done = activeOrder;
      activeOrder = null;
      s.nav = null;
      persist();
      save?.();
      play('bell');
      toast(`✅ ${done.kind === 'delivery' ? '外卖送达' : '早八签到成功'}（${done.targetName}），校园卡 +¥${done.reward}`);
    }
  }

  return {
    shops: CAMPUS_SHOPS,
    getOrder: () => activeOrder,
    getStats: () => state,
    startDelivery,
    startEarlyClass,
    buyShop,
    update,
  };
}
