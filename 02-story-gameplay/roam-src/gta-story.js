// 02-story-gameplay: 12 章三校区完整主线剧情（坐标 100% 绑定 places-3campus.js 真实地标，联动原生 3D 导航信标）
const STORY_SAVE_KEY = 'csu.openworld.story.v2';

export const STORY_CHAPTERS = [
  { ch: 1,  title: '岳麓初逢', campus: 'yuelu',     place: 0, reward: 15, brief: '在岳麓山南校门报到，开启三校区开放世界之旅。' },
  { ch: 2,  title: '红砖早八', campus: 'yuelu',     place: 1, reward: 18, brief: '前往红砖建筑和平楼完成第一节专业课打卡。' },
  { ch: 3,  title: '墨香书海', campus: 'yuelu',     place: 2, reward: 18, brief: '去本部图书馆查阅中南校史与课程资料。' },
  { ch: 4,  title: '荷塘午歇', campus: 'yuelu',     place: 3, reward: 20, brief: '在荷花池畔小憩，与学长敲定跨校区骑行路线。' },
  { ch: 5,  title: '南下麓山', campus: 'yuelu',     place: 7, reward: 22, brief: '按 U 戴好安全头盔，经麓山南路出口南下前往麓南。' },
  { ch: 6,  title: '半月湖风', campus: 'lunan',     place: 0, reward: 22, brief: '抵达麓南校区，打卡风景宜人的半月湖。' },
  { ch: 7,  title: '升华之约', campus: 'lunan',     place: 3, reward: 24, brief: '前往升华园给宿舍队友送去竞赛调试配件。' },
  { ch: 8,  title: '清水穿行', campus: 'lunan',     place: 7, reward: 26, brief: '从升华园南经清水路通道直奔潇湘校区。' },
  { ch: 9,  title: '九孔映月', campus: 'xiaoxiang', place: 1, reward: 26, brief: '骑行穿过潇湘九孔桥，俯瞰新校区中轴线。' },
  { ch: 10, title: '书山冲刺', campus: 'xiaoxiang', place: 2, reward: 28, brief: '抵达潇湘图书馆提交项目答辩终稿。' },
  { ch: 11, title: '一食夜宵', campus: 'xiaoxiang', place: 6, reward: 30, brief: '直奔潇湘一食堂和队友举杯庆功。' },
  { ch: 12, title: '湘行终章', campus: 'xiaoxiang', place: 5, reward: 50, brief: '傍晚登上情人坡看晚霞，完成大中南三校区漫游。' },
];

export function createGtaStory(s, { campuses, travel, toast, play, save }) {
  let step = 0;
  try {
    const raw = JSON.parse(localStorage.getItem(STORY_SAVE_KEY) || '{}');
    if (Number.isInteger(raw.step) && raw.step >= 0 && raw.step <= STORY_CHAPTERS.length) step = raw.step;
  } catch {}

  function persist() {
    try { localStorage.setItem(STORY_SAVE_KEY, JSON.stringify({ step })); } catch {}
  }

  function current() {
    return step < STORY_CHAPTERS.length ? STORY_CHAPTERS[step] : null;
  }

  function getPlace(ch) {
    const row = campuses.find(c => c.id === ch.campus);
    return row ? { row, place: row.places[ch.place] } : null;
  }

  function guideTo(index = step, teleportIfCross = true) {
    const ch = STORY_CHAPTERS[index];
    if (!ch) return;
    const info = getPlace(ch);
    if (!info?.place) return;
    if (s.id === ch.campus) {
      s.nav = info.place;
      toast(`第 ${ch.ch} 章「${ch.title}」：已导航至 ${info.place.name}`);
      play('click');
    } else if (teleportIfCross) {
      travel(info.row, 0, ch.place);
      toast(`已前往 ${info.row.name}，导航至 ${info.place.name}`);
    } else {
      toast(`目标在 ${info.row.name} · ${info.place.name}，可骑车跨校或点击一键前往`);
    }
  }

  function reset() {
    step = 0;
    persist();
    toast('已重置 12 章主线剧情进度');
  }

  function update() {
    const ch = current();
    if (!ch || s.room || s.sky) return;
    if (s.id !== ch.campus) return;
    const info = getPlace(ch);
    if (!info?.place) return;
    const d = Math.hypot(s.x - info.place.x, s.z - info.place.z);
    if (d < 8.5) {
      s.coins = (s.coins || 0) + ch.reward;
      step++;
      persist();
      save?.();
      play('bell');
      if (step >= STORY_CHAPTERS.length) {
        s.nav = null;
        toast(`🎉 恭喜通关全部 12 章主线剧情！奖励 ¥${ch.reward}`);
      } else {
        const nxt = STORY_CHAPTERS[step];
        const nxtInfo = getPlace(nxt);
        if (nxt.campus === s.id && nxtInfo?.place) s.nav = nxtInfo.place;
        else s.nav = null;
        toast(`✅ 第 ${ch.ch} 章「${ch.title}」完成（+¥${ch.reward}）→ 下一章：${nxt.title}`);
      }
    }
  }

  return {
    chapters: STORY_CHAPTERS,
    getStep: () => step,
    current,
    guideTo,
    reset,
    update,
  };
}
