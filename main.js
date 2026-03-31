// ===== GAME DATA =====

const ORES = {
  stone:    { name: 'หิน',            emoji: '🪨', value: 1,     rarity: 'common',    color: '#9ca3af' },
  coal:     { name: 'ถ่านหิน',        emoji: '🔳', value: 8,     rarity: 'uncommon',  color: '#94a3b8' },
  iron:     { name: 'แร่เหล็ก',       emoji: '⚙️',  value: 30,    rarity: 'rare',      color: '#60a5fa' },
  gold_ore: { name: 'แร่ทอง',         emoji: '✨',  value: 120,   rarity: 'epic',      color: '#fbbf24' },
  diamond:  { name: 'เพชร',           emoji: '💎', value: 500,   rarity: 'legendary', color: '#22d3ee' },
  emerald:  { name: 'มรกต',           emoji: '💚', value: 1200,  rarity: 'mythic',    color: '#4ade80' },
  crystal:  { name: 'คริสตัลมิสติก',  emoji: '🔮', value: 6000,  rarity: 'divine',    color: '#c084fc' },
};

const DEPTHS = [
  {
    level: 1, name: 'ผิวดิน', emoji: '🌱', glowColor: '#10b981',
    unlockCost: 0,
    description: 'พื้นที่ขุดเริ่มต้น มีหินและถ่านหิน',
    ores: [
      { id: 'stone', weight: 75 },
      { id: 'coal',  weight: 25 },
    ],
  },
  {
    level: 2, name: 'ถ้ำตื้น', emoji: '🕳️', glowColor: '#0ea5e9',
    unlockCost: 500,
    description: 'ลึกลงไปอีกนิด มีแร่เหล็กให้ขุดแล้ว!',
    ores: [
      { id: 'stone',    weight: 35 },
      { id: 'coal',     weight: 40 },
      { id: 'iron',     weight: 25 },
    ],
  },
  {
    level: 3, name: 'เหมืองลึก', emoji: '⛏️', glowColor: '#f59e0b',
    unlockCost: 5000,
    description: 'ลึกพอจะขุดแร่ทองได้แล้ว!',
    ores: [
      { id: 'coal',     weight: 25 },
      { id: 'iron',     weight: 40 },
      { id: 'gold_ore', weight: 35 },
    ],
  },
  {
    level: 4, name: 'ถ้ำโบราณ', emoji: '🏛️', glowColor: '#a855f7',
    unlockCost: 60000,
    description: 'ถ้ำลึกที่ซ่อนเพชรและมรกตหายาก!',
    ores: [
      { id: 'iron',     weight: 20 },
      { id: 'gold_ore', weight: 35 },
      { id: 'diamond',  weight: 35 },
      { id: 'emerald',  weight: 10 },
    ],
  },
  {
    level: 5, name: 'ใจกลางโลก', emoji: '🌋', glowColor: '#ef4444',
    unlockCost: 600000,
    description: 'แหล่งคริสตัลมิสติกชั้นสูง มีทุกอย่าง!',
    ores: [
      { id: 'gold_ore', weight: 15 },
      { id: 'diamond',  weight: 30 },
      { id: 'emerald',  weight: 35 },
      { id: 'crystal',  weight: 20 },
    ],
  },
];

// All upgrade levels are 0-indexed in the array.
// state.pickaxeLevel = 0 means levels[0] is current, levels[1] is next.
const UPGRADES = {
  pickaxe: {
    name: 'จอบขุดแร่', emoji: '⛏️',
    description: 'เพิ่มจำนวนแร่ต่อคลิก',
    levels: [
      { name: 'จอบไม้',     cost: 0,       oresPerClick: 1  },
      { name: 'จอบหิน',     cost: 100,     oresPerClick: 2  },
      { name: 'จอบเหล็ก',   cost: 500,     oresPerClick: 3  },
      { name: 'จอบทอง',     cost: 2500,    oresPerClick: 5  },
      { name: 'จอบเพชร',    cost: 10000,   oresPerClick: 8  },
      { name: 'จอบมรกต',    cost: 45000,   oresPerClick: 13 },
      { name: 'จอบมิสติก',  cost: 180000,  oresPerClick: 22 },
    ],
  },
  bag: {
    name: 'กระเป๋าขุดแร่', emoji: '🎒',
    description: 'เพิ่มจำนวนแร่ที่พกได้',
    levels: [
      { name: 'กระเป๋าเล็ก',  cost: 0,      capacity: 20  },
      { name: 'กระเป๋ากลาง',  cost: 200,    capacity: 40  },
      { name: 'กระเป๋าใหญ่',  cost: 1000,   capacity: 80  },
      { name: 'กระเป๋ายักษ์', cost: 6000,   capacity: 160 },
      { name: 'คลังสินค้า',   cost: 30000,  capacity: 350 },
    ],
  },
  worker: {
    name: 'คนงานเหมือง', emoji: '👷',
    description: 'ขุดแร่อัตโนมัติทุกวินาที',
    levels: [
      { name: 'ไม่มีคนงาน', cost: 0,       oresPerSec: 0   },
      { name: '1 คนงาน',    cost: 600,     oresPerSec: 0.5 },
      { name: '3 คนงาน',    cost: 2500,    oresPerSec: 1.5 },
      { name: '5 คนงาน',    cost: 10000,   oresPerSec: 3   },
      { name: '10 คนงาน',   cost: 40000,   oresPerSec: 6   },
      { name: '20 คนงาน',   cost: 160000,  oresPerSec: 13  },
    ],
  },
  smelter: {
    name: 'โรงหลอมแร่', emoji: '🏭',
    description: 'เพิ่มราคาขายแร่ทุกชนิด',
    levels: [
      { name: 'ไม่มีโรงหลอม',      cost: 0,      multiplier: 1   },
      { name: 'เตาหลอมพื้นฐาน',    cost: 350,    multiplier: 1.5 },
      { name: 'โรงหลอมเหล็กกล้า',  cost: 1800,   multiplier: 2   },
      { name: 'โรงหลอมทองคำ',      cost: 9000,   multiplier: 3   },
      { name: 'โรงหลอมพลังงาน',    cost: 60000,  multiplier: 5   },
    ],
  },
};

// ===== GAME STATE =====

let state = {
  gold: 0,
  totalGoldEarned: 0,
  totalOresMined: 0,
  totalOresSold: 0,
  totalClicks: 0,
  currentDepth: 1,
  unlockedDepths: [1],
  bag: { stone: 0, coal: 0, iron: 0, gold_ore: 0, diamond: 0, emerald: 0, crystal: 0 },
  pickaxeLevel: 0,
  bagLevel: 0,
  workerLevel: 0,
  smelterLevel: 0,
  activeTab: 'bag',
  workerAccum: 0,
};

// ===== DERIVED VALUES =====

function bagTotal()         { return Object.values(state.bag).reduce((s, v) => s + v, 0); }
function bagCapacity()      { return UPGRADES.bag.levels[state.bagLevel].capacity; }
function oresPerClick()     { return UPGRADES.pickaxe.levels[state.pickaxeLevel].oresPerClick; }
function smelterMult()      { return UPGRADES.smelter.levels[state.smelterLevel].multiplier; }
function workerOresPerSec() { return UPGRADES.worker.levels[state.workerLevel].oresPerSec; }
function currentDepthData() { return DEPTHS.find(d => d.level === state.currentDepth); }

// ===== UTILITIES =====

function fmt(n) {
  n = Math.floor(n);
  if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
  if (n >= 1e4) return (n / 1e3).toFixed(1) + 'K';
  return n.toLocaleString();
}

function weightedPick(items) {
  const total = items.reduce((s, x) => s + x.weight, 0);
  let r = Math.random() * total;
  for (const item of items) {
    r -= item.weight;
    if (r <= 0) return item.id;
  }
  return items[items.length - 1].id;
}

function showToast(msg, type) {
  const wrap = document.getElementById('toast-wrap');
  const toast = document.createElement('div');
  const styles = {
    info:    'bg-slate-900/90 border-slate-600/50 text-white',
    success: 'bg-green-900/90 border-green-600/50 text-green-200',
    error:   'bg-red-900/90 border-red-600/50 text-red-300',
    gold:    'bg-amber-900/90 border-amber-600/50 text-amber-200',
    upgrade: 'bg-indigo-900/90 border-indigo-600/50 text-indigo-200',
  };
  toast.className = 'toast ' + (styles[type] || styles.info);
  toast.textContent = msg;
  wrap.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('out');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

function showFloatingOre(oreId, cx, cy) {
  const ore = ORES[oreId];
  const el = document.createElement('div');
  el.className = 'floating-ore';
  el.textContent = '+' + ore.emoji + ' ' + ore.name;
  el.style.color = ore.color;
  el.style.left = (cx + (Math.random() - 0.5) * 80 - 30) + 'px';
  el.style.top  = (cy + (Math.random() - 0.5) * 30 - 10) + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1050);
}

// ===== CORE ACTIONS =====

function doMine(isAuto, event) {
  const cap   = bagCapacity();
  const total = bagTotal();

  if (total >= cap) {
    if (!isAuto) {
      document.getElementById('bag-full-warn').classList.remove('hidden');
      showToast('🎒 กระเป๋าเต็ม! ขายแร่ก่อน', 'error');
    }
    return;
  }

  const depth  = currentDepthData();
  const count  = isAuto ? 1 : oresPerClick();
  const actual = Math.min(count, cap - total);

  const mined = {};
  for (let i = 0; i < actual; i++) {
    const id = weightedPick(depth.ores);
    mined[id] = (mined[id] || 0) + 1;
    state.bag[id]++;
    state.totalOresMined++;
  }

  if (!isAuto) {
    state.totalClicks++;

    const inner = document.getElementById('mine-inner');
    inner.classList.remove('mine-clicking');
    void inner.offsetWidth;
    inner.classList.add('mine-clicking');

    if (event) {
      const rect = document.getElementById('mine-btn').getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top  + rect.height / 2;
      let delay = 0;
      for (const [id, cnt] of Object.entries(mined)) {
        for (let i = 0; i < Math.min(cnt, 3); i++) {
          setTimeout(() => showFloatingOre(id, cx, cy), delay);
          delay += 60;
        }
      }
    }
  }

  updateUI();
}

function sellOre(oreId) {
  const count = state.bag[oreId];
  if (!count) return;
  const ore    = ORES[oreId];
  const earned = Math.floor(ore.value * smelterMult() * count);
  state.gold            += earned;
  state.totalGoldEarned += earned;
  state.totalOresSold   += count;
  state.bag[oreId] = 0;
  showToast('💰 ขาย ' + ore.emoji + '\u00d7' + count + ' ได้ ' + fmt(earned) + ' ทอง', 'gold');
  saveGame();
  updateUI();
}

function sellAll() {
  if (bagTotal() === 0) { showToast('กระเป๋าว่างเปล่า!', 'error'); return; }
  const mult = smelterMult();
  let earned = 0, sold = 0;
  for (const [id, cnt] of Object.entries(state.bag)) {
    if (cnt > 0) {
      earned += Math.floor(ORES[id].value * mult * cnt);
      sold   += cnt;
      state.bag[id] = 0;
    }
  }
  state.gold            += earned;
  state.totalGoldEarned += earned;
  state.totalOresSold   += sold;
  showToast('💰 ขายแร่ ' + sold + ' ก้อน ได้ ' + fmt(earned) + ' ทอง!', 'gold');
  saveGame();
  updateUI();
}

function buyUpgrade(upgradeId) {
  const data     = UPGRADES[upgradeId];
  const stateKey = upgradeId + 'Level';
  const cur      = state[stateKey];
  const next     = data.levels[cur + 1];
  if (!next) return;
  if (state.gold < next.cost) {
    showToast('❌ ทองคำไม่พอ! ต้องการ ' + fmt(next.cost), 'error');
    return;
  }
  state.gold -= next.cost;
  state[stateKey]++;
  showToast('✅ อัปเกรด ' + data.emoji + ' ' + data.name + ' → ' + next.name + '!', 'upgrade');
  saveGame();
  updateUI();
  renderUpgradesTab();
}

function unlockDepth(level) {
  const depth = DEPTHS.find(d => d.level === level);
  if (!depth || state.unlockedDepths.includes(level)) return;
  if (state.gold < depth.unlockCost) {
    showToast('❌ ทองคำไม่พอ! ต้องการ ' + fmt(depth.unlockCost), 'error');
    return;
  }
  state.gold -= depth.unlockCost;
  state.unlockedDepths.push(level);
  state.currentDepth = level;
  showToast('🎉 ปลดล็อก ' + depth.emoji + ' ' + depth.name + '!', 'success');
  saveGame();
  updateUI();
  renderDepthsTab();
}

function switchDepth(level) {
  if (!state.unlockedDepths.includes(level)) return;
  state.currentDepth = level;
  updateMineArea();
  renderDepthsTab();
  showToast('⛏️ ย้ายไปขุด ' + currentDepthData().name, 'info');
}

// ===== UI RENDERING =====

function updateUI() {
  document.getElementById('stat-gold').textContent  = '💰 ' + fmt(state.gold);
  const d = currentDepthData();
  document.getElementById('stat-depth').textContent = d.emoji + ' ชั้น ' + state.currentDepth;
  document.getElementById('stat-bag').textContent   = '🎒 ' + bagTotal() + '/' + bagCapacity();

  const wps   = workerOresPerSec();
  const wWrap = document.getElementById('stat-worker-wrap');
  if (wps > 0) {
    wWrap.classList.remove('hidden');
    document.getElementById('stat-worker').textContent = '👷 ' + wps + '/วิ';
  } else {
    wWrap.classList.add('hidden');
  }

  updateMineArea();

  document.getElementById('total-clicks').textContent = fmt(state.totalClicks);
  document.getElementById('total-mined').textContent  = fmt(state.totalOresMined);
  document.getElementById('total-earned').textContent = fmt(state.totalGoldEarned);

  document.getElementById('bag-full-warn').classList.toggle('hidden', bagTotal() < bagCapacity());

  if (state.activeTab === 'bag')      renderBagTab();
  else if (state.activeTab === 'upgrades') renderUpgradesTab();
  else if (state.activeTab === 'depths')   renderDepthsTab();
}

function updateMineArea() {
  const d = currentDepthData();
  document.getElementById('depth-emoji').textContent    = d.emoji;
  document.getElementById('depth-name').textContent     = d.name;
  document.getElementById('depth-desc').textContent     = d.description;
  document.getElementById('mine-btn-emoji').textContent = d.emoji;
  document.getElementById('atmo-glow').style.backgroundColor  = d.glowColor;
  document.getElementById('mine-ring').style.backgroundColor  = d.glowColor;
  document.getElementById('click-power-txt').textContent = '⛏️ ' + oresPerClick() + ' แร่/คลิก';

  const wps  = workerOresPerSec();
  const pill = document.getElementById('worker-pill');
  if (wps > 0) {
    pill.classList.remove('hidden');
    document.getElementById('worker-rate-txt').textContent = '👷 ' + wps + ' แร่/วิ';
  } else {
    pill.classList.add('hidden');
  }
}

function renderBagTab() {
  const list    = document.getElementById('bag-list');
  const mult    = smelterMult();
  const entries = Object.entries(state.bag).filter(function(e) { return e[1] > 0; });

  if (entries.length === 0) {
    list.innerHTML = '<p class="text-center text-stone-600 py-10 text-sm">กระเป๋าว่างเปล่า<br><span class="text-lg mt-1 block">⛏️</span>ขุดแร่กันเถอะ!</p>';
    return;
  }

  list.innerHTML = entries.map(function(entry) {
    const id  = entry[0];
    const cnt = entry[1];
    const ore      = ORES[id];
    const unitVal  = Math.floor(ore.value * mult);
    const totalVal = unitVal * cnt;
    return '<div class="flex items-center justify-between bg-stone-900/60 rounded-xl p-3 border border-stone-800/50 hover:border-stone-700/50 transition-colors">' +
      '<div class="flex items-center gap-2 flex-1 min-w-0">' +
        '<span class="text-2xl shrink-0">' + ore.emoji + '</span>' +
        '<div class="min-w-0">' +
          '<div class="font-bold rarity-' + ore.rarity + ' text-sm truncate">' + ore.name + '</div>' +
          '<div class="text-xs text-stone-500">\u00d7' + cnt + ' | ' + fmt(unitVal) + '/ก้อน</div>' +
        '</div>' +
      '</div>' +
      '<div class="flex items-center gap-2 shrink-0">' +
        '<div class="text-right mr-1">' +
          '<div class="text-[10px] text-stone-600">รวม</div>' +
          '<div class="text-sm font-bold text-amber-400">' + fmt(totalVal) + '</div>' +
        '</div>' +
        '<button onclick="sellOre(\'' + id + '\')" class="sell-btn bg-green-800 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold">ขาย</button>' +
      '</div>' +
    '</div>';
  }).join('');
}

function renderUpgradesTab() {
  const list = document.getElementById('upgrades-list');
  list.innerHTML = Object.keys(UPGRADES).map(function(id) {
    const data     = UPGRADES[id];
    const cur      = state[id + 'Level'];
    const curData  = data.levels[cur];
    const nextData = data.levels[cur + 1];
    const isMaxed  = !nextData;
    const canAfford = !isMaxed && state.gold >= nextData.cost;

    let bonusTxt = '';
    if (id === 'pickaxe') bonusTxt = curData.oresPerClick + ' แร่/คลิก' + (nextData ? ' → ' + nextData.oresPerClick : '');
    if (id === 'bag')     bonusTxt = curData.capacity + ' ก้อน' + (nextData ? ' → ' + nextData.capacity : '');
    if (id === 'worker')  bonusTxt = curData.oresPerSec + ' แร่/วิ' + (nextData ? ' → ' + nextData.oresPerSec : '');
    if (id === 'smelter') bonusTxt = '\u00d7' + curData.multiplier + ' ราคาขาย' + (nextData ? ' → \u00d7' + nextData.multiplier : '');

    const btnHtml = isMaxed
      ? '<span class="shrink-0 text-xs font-bold text-emerald-400 bg-emerald-900/40 border border-emerald-700/30 px-2 py-1 rounded-lg whitespace-nowrap">ระดับสูงสุด</span>'
      : '<button onclick="buyUpgrade(\'' + id + '\')" class="shrink-0 ' + (canAfford ? 'bg-amber-700 hover:bg-amber-600 text-amber-100' : 'bg-stone-800 text-stone-600 cursor-not-allowed') + ' text-xs font-bold px-3 py-2 rounded-lg transition-colors flex flex-col items-center gap-0.5 min-w-[72px]">' +
          '<span class="whitespace-nowrap">' + nextData.name + '</span>' +
          '<span class="text-[10px] whitespace-nowrap">💰 ' + fmt(nextData.cost) + '</span>' +
        '</button>';

    return '<div class="upgrade-card rounded-xl p-4 bg-stone-900/70 ' + (isMaxed ? 'maxed' : '') + ' ' + (canAfford ? 'can-afford' : '') + '">' +
      '<div class="flex items-start justify-between gap-3">' +
        '<div class="flex items-center gap-3 flex-1 min-w-0">' +
          '<span class="text-3xl shrink-0">' + data.emoji + '</span>' +
          '<div class="min-w-0">' +
            '<div class="font-bold text-stone-200 text-sm">' + data.name + '</div>' +
            '<div class="text-xs text-stone-500">' + data.description + '</div>' +
            '<div class="text-xs text-amber-400 mt-1">' + bonusTxt + '</div>' +
          '</div>' +
        '</div>' +
        btnHtml +
      '</div>' +
      '<div class="mt-2 text-[10px] text-stone-600">ระดับ ' + (cur + 1) + '/' + data.levels.length + ' • ' + curData.name + '</div>' +
    '</div>';
  }).join('');
}

function renderDepthsTab() {
  const list = document.getElementById('depths-list');
  list.innerHTML = DEPTHS.map(function(depth) {
    const isUnlocked   = state.unlockedDepths.includes(depth.level);
    const isActive     = state.currentDepth === depth.level;
    const prevUnlocked = depth.level === 1 || state.unlockedDepths.includes(depth.level - 1);
    const canAfford    = !isUnlocked && prevUnlocked && state.gold >= depth.unlockCost;

    const oresList = depth.ores.map(function(o) {
      const ore = ORES[o.id];
      return '<span class="rarity-' + ore.rarity + ' text-xs">' + ore.emoji + ore.name + '</span>';
    }).join(' ');

    const clickAttr = (isUnlocked && !isActive) ? 'onclick="switchDepth(' + depth.level + ')"' : '';

    let actionBtn = '';
    if (!isUnlocked) {
      actionBtn = '<button onclick="unlockDepth(' + depth.level + ')"' +
        (!canAfford ? ' disabled' : '') +
        ' class="' + (canAfford ? 'bg-amber-700 hover:bg-amber-600 text-amber-100 cursor-pointer' : 'bg-stone-800 text-stone-600 cursor-not-allowed') + ' text-xs font-bold px-3 py-2 rounded-lg flex flex-col items-center gap-0.5 shrink-0">' +
        '<i class="fa-solid fa-lock text-sm"></i>' +
        '<span class="whitespace-nowrap">💰 ' + fmt(depth.unlockCost) + '</span>' +
        '</button>';
    } else {
      actionBtn = '<div class="text-emerald-400 shrink-0"><i class="fa-solid fa-unlock text-sm"></i></div>';
    }

    const cardClass = isActive
      ? 'is-active bg-amber-950/30 border-amber-800/40'
      : isUnlocked
        ? 'is-unlocked bg-stone-900/50 border-stone-800/40'
        : 'bg-stone-950/50 border-stone-900/30';

    const activeBadge = isActive
      ? '<span class="text-[10px] bg-amber-700/50 text-amber-300 px-2 py-0.5 rounded-full font-bold">กำลังขุด</span>'
      : '';

    return '<div class="depth-card rounded-xl p-4 border ' + cardClass + '" ' + clickAttr + '>' +
      '<div class="flex items-start justify-between gap-3">' +
        '<div class="flex items-center gap-3 flex-1 min-w-0">' +
          '<span class="text-3xl shrink-0">' + depth.emoji + '</span>' +
          '<div class="min-w-0">' +
            '<div class="font-bold text-stone-200 text-sm flex items-center gap-2 flex-wrap">ชั้น ' + depth.level + ': ' + depth.name + ' ' + activeBadge + '</div>' +
            '<div class="text-xs text-stone-500 mt-0.5">' + depth.description + '</div>' +
            '<div class="flex flex-wrap gap-1.5 mt-1.5">' + oresList + '</div>' +
          '</div>' +
        '</div>' +
        actionBtn +
      '</div>' +
    '</div>';
  }).join('');
}

// ===== TAB SWITCHING =====

function switchTab(tab) {
  state.activeTab = tab;
  document.querySelectorAll('.tab-btn').forEach(function(btn) {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  document.querySelectorAll('.tab-content').forEach(function(el) {
    el.classList.toggle('hidden', el.id !== 'tab-' + tab);
  });
  if (tab === 'bag')      renderBagTab();
  if (tab === 'upgrades') renderUpgradesTab();
  if (tab === 'depths')   renderDepthsTab();
}

// ===== SAVE / LOAD =====

const SAVE_KEY = 'mining_clicker_v1';

function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      gold: state.gold,
      totalGoldEarned: state.totalGoldEarned,
      totalOresMined: state.totalOresMined,
      totalOresSold: state.totalOresSold,
      totalClicks: state.totalClicks,
      currentDepth: state.currentDepth,
      unlockedDepths: state.unlockedDepths,
      bag: state.bag,
      pickaxeLevel: state.pickaxeLevel,
      bagLevel: state.bagLevel,
      workerLevel: state.workerLevel,
      smelterLevel: state.smelterLevel,
    }));
  } catch (e) { /* silent */ }
}

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    Object.assign(state, saved);
    // Ensure all ore keys exist in bag
    Object.keys(ORES).forEach(function(id) {
      if (!(id in state.bag)) state.bag[id] = 0;
    });
  } catch (e) { /* silent */ }
}

// ===== GAME LOOP =====

let lastTick     = Date.now();
let autoSaveTimer = 0;

function gameTick() {
  const now = Date.now();
  const dt  = Math.min((now - lastTick) / 1000, 0.5);
  lastTick  = now;

  const wps = workerOresPerSec();
  if (wps > 0) {
    state.workerAccum += wps * dt;
    while (state.workerAccum >= 1) {
      doMine(true, null);
      state.workerAccum -= 1;
    }
  }

  autoSaveTimer += dt;
  if (autoSaveTimer >= 30) {
    saveGame();
    autoSaveTimer = 0;
  }

  updateUI();
}

// ===== INIT =====

function init() {
  loadGame();

  document.getElementById('mine-btn').addEventListener('click', function(e) {
    doMine(false, e);
  });

  document.getElementById('sell-all-btn').addEventListener('click', sellAll);

  document.querySelectorAll('.tab-btn').forEach(function(btn) {
    btn.addEventListener('click', function() { switchTab(btn.dataset.tab); });
  });

  updateUI();
  renderBagTab();
  renderUpgradesTab();
  renderDepthsTab();

  setInterval(gameTick, 100);

  showToast('⛏️ ยินดีต้อนรับสู่เหมืองแร่คลิกเกอร์!', 'info');
}

init();
