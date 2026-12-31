// 03-physics-ai: 校园模式 (25 km/h) / GTA 模式 (45 km/h) 双模式状态、物理速度梯度与安全头盔
import {createMotion} from './motion.js'

export const WALK_SPEED = 1.9;        // ~6.8 km/h 真实步行
export const SPRINT_SPEED = 4.8;      // ~17.3 km/h 真实人体疾跑（绝不超车）
export const CAMPUS_BIKE_MAX = 25 / 3.6;  // 25.0 km/h 新国标校园限速
export const GTA_BIKE_MAX = 12.5;     // 45.0 km/h GTA 解禁极速
export const GTA_TURBO_MAX = 14.2;    // 51.1 km/h GTA Shift 氮气爆发

const SAVE_KEY = 'csu.openworld.gta.v2';

export function createGtaMode(s, { toast, play }) {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); } catch {}

  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) saved = {};
  s.gtaMode = saved.gtaMode === 'gta' ? 'gta' : 'campus';
  s.helmet = saved.helmet === true;
  s.wanted = 0;           // 0~3 星保卫处追击等级
  s.wantedEscape = 0;     // 脱离视野倒计时
  s.kmh = 0;              // 实时时速 km/h
  s.signalState = null;   // 市政路红绿灯状态 { color, left, street }
  s.lawAlert = '';        // 保安/交警即时提示

  function persist() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        gtaMode: s.gtaMode,
        helmet: s.helmet,
      }));
    } catch {}
  }

  function toggleMode() {
    s.gtaMode = s.gtaMode === 'gta' ? 'campus' : 'gta';
    if (s.gtaMode === 'campus') {
      s.wanted = 0;
      s.wantedEscape = 0;
      s.lawAlert = '';
      toast('已切换：校园模式（限速 25 km/h · 保安文明劝导）');
    } else {
      toast('已切换：GTA 模式（解禁 45 km/h · Shift 加速 · 追击星级）');
    }
    play('switch');
    persist();
  }

  function toggleHelmet() {
    s.helmet = !s.helmet;
    toast(s.helmet ? '已佩戴安全头盔（出校上主干道可免查）' : '已摘下安全头盔');
    play('click');
    persist();
  }

  function addWanted(delta = 1, reason = '') {
    if (s.gtaMode !== 'gta') return;
    const prev = s.wanted;
    if (!Number.isFinite(delta)) return;
    s.wanted = Math.min(3, Math.max(0, s.wanted + Math.trunc(delta)));
    s.wantedEscape = 18;
    if (s.wanted > prev && reason) {
      toast(`★${s.wanted} 保卫处追击：${reason}`);
      play('bell');
    }
  }

  function clearWanted(msg = '') {
    s.wanted = 0;
    s.wantedEscape = 0;
    s.lawAlert = '';
    if (msg) toast(msg);
  }

  function maxBikeSpeed(boostHeld = false) {
    if (s.gtaMode === 'gta') {
      return boostHeld ? GTA_TURBO_MAX : GTA_BIKE_MAX;
    }
    return CAMPUS_BIKE_MAX;
  }

  function walkRate(run, indoor) {
    if (indoor) return run ? 3.2 : 1.9;
    return run ? (s.boost > 0 ? 5.6 : SPRINT_SPEED) : WALK_SPEED;
  }

  const motion = createMotion(s, {maxBikeSpeed,walkRate});
  return {
    motion,
    toggleMode,
    toggleHelmet,
    addWanted,
    clearWanted,
    maxBikeSpeed,
    walkRate,
  };
}
