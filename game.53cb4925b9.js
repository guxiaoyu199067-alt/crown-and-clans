/* 王冠与部落 — 原创中世纪竖版肉鸽冲锋
 * config.js: constants, data tables, helpers
 */
(function () {
  'use strict';
  const KC = window.KC = window.KC || {};

  KC.W = 720;
  KC.H = 1280;
  KC.PLAYER_Y = 1005;
  KC.ARENA = { left: 72, right: 648 };
  KC.CHAPTER_LEN = 600;
  KC.BOSS_AT = [200, 400, 600];
  KC.SHOP_AT = 300;

  KC.WEAPONS = {
    sword: {
      name: '剑士', baseName: '王国之剑',
      desc: '近战挥砍，命中的敌人倒在剑光里',
      icon: 'sword', color: '#e8eaf4',
      baseCd: 0.62, baseDmg: 28, baseRange: 190,
      synergy: ['剑光范围 +30', '剑术伤害 +20%', '追加一次回旋斩']
    },
    bow: {
      name: '弓手', baseName: '晨曦长弓',
      desc: '自动向最近的敌人射出箭矢',
      icon: 'bow', color: '#9be15d',
      baseCd: 0.78, baseDmg: 18, baseRange: 9999,
      synergy: ['箭矢 +1', '箭矢 +1', '箭矢 +1']
    },
    guard: {
      name: '盾卫', baseName: '铁壁圆盾',
      desc: '环绕的盾牌持续撞击靠近的敌人',
      icon: 'guard', color: '#7fc8ff',
      baseCd: 0, baseDmg: 16, baseRange: 190,
      synergy: ['盾牌 +1', '盾牌 +1', '盾牌伤害 +50%']
    },
    bird: {
      name: '猎鹰', baseName: '高天猎鹰',
      desc: '猎鹰盘旋并投下追踪羽箭',
      icon: 'bird', color: '#ffd36b',
      baseCd: 1.05, baseDmg: 15, baseRange: 9999,
      synergy: ['猎鹰 +1', '猎鹰 +1', '羽箭爆裂']
    },
    magic: {
      name: '法师', baseName: '星辰法杖',
      desc: '释放贯穿敌人的奥术光束',
      icon: 'magic', color: '#c792ff',
      baseCd: 1.35, baseDmg: 32, baseRange: 9999,
      synergy: ['光束加宽', '额外光束 +1', '额外光束 +1']
    }
  };
  KC.WEAPON_ORDER = ['sword', 'bow', 'guard', 'bird', 'magic'];

  KC.ELEMENTS = {
    fire: {
      name: '烈焰', desc: '命中附加灼烧',
      icon: 'fire', color: '#ff7a45',
      tiers: ['灼烧 4% / 秒', '灼烧 7% / 秒', '灼烧 10% / 秒']
    },
    water: {
      name: '寒潮', desc: '命中减速敌人',
      icon: 'water', color: '#56b6ff',
      tiers: ['减速 20%', '减速 35%', '减速 50% + 冻结']
    },
    wind: {
      name: '疾风', desc: '提升攻速与暴击',
      icon: 'wind', color: '#8fe3b0',
      tiers: ['攻速 +10%', '攻速 +20% · 暴击 +3%', '攻速 +32% · 暴击 +10%']
    },
    earth: {
      name: '磐石', desc: '减伤并震退敌人',
      icon: 'earth', color: '#d8b074',
      tiers: ['受到伤害 -12%', '受到伤害 -22% · 震荡', '受到伤害 -35% · 震荡强化']
    }
  };
  KC.ELEMENT_ORDER = ['fire', 'water', 'wind', 'earth'];

  KC.RELICS = [
    { id: 'brew', name: '生命圣泉', icon: 'heart', tag: '即时', desc: '立刻回复 35% 生命，最大生命 +20' },
    { id: 'aegis', name: '黎明护盾', icon: 'guard', tag: '即时', desc: '获得 30% 最大生命的护盾，最大生命 +20' },
    { id: 'revive', name: '不屈战魂', icon: 'crown', tag: '稀有', desc: '本局第一次倒下时，以 45% 生命复活' },
    { id: 'chain', name: '连锁雷击', icon: 'magic', tag: '被动', desc: '每第 4 次命中，引发连锁闪电攻击 3 个敌人' },
    { id: 'crit', name: '鹰眼', icon: 'bow', tag: '被动', desc: '暴击率 +9%，暴击伤害 +30%' },
    { id: 'berserk', name: '狂战之血', icon: 'sword', tag: '被动', desc: '生命低于 40% 时，伤害 +25%' },
    { id: 'hunter', name: '屠龙者', icon: 'skull', tag: '被动', desc: '对首领造成的伤害 +25%' },
    { id: 'greed', name: '淘金者', icon: 'coin', tag: '被动', desc: '获得的金币 +30%' },
    { id: 'scroll', name: '战争卷轴', icon: 'book', tag: '被动', desc: '所有伤害 +12%' },
    { id: 'bulwark', name: '城墙祝福', icon: 'guard', tag: '被动', desc: '受到伤害 -12%，每章开始回复 8% 生命' },
    { id: 'regen', name: '圣光愈合', icon: 'heart', tag: '被动', desc: '每秒回复 0.7% 最大生命' }
  ];

  KC.POWER = { id: 'power', name: '王权印记', icon: 'crown', tag: '强化', desc: '所有伤害 +8%（可重复获得）' };

  KC.ENEMIES = {
    goblin: {
      name: '哥布林斥候', hp: 30, dmg: 8, speed: 72, radius: 24,
      xp: 6, gems: 1, attackCd: 0.95, scale: 0.95, xpName: '哥布林'
    },
    orc: {
      name: '兽人盾斧手', hp: 68, dmg: 15, speed: 48, radius: 34,
      xp: 11, gems: 2, attackCd: 1.25, scale: 1.16, xpName: '兽人'
    },
    wolf: {
      name: '荒原狼', hp: 42, dmg: 10, speed: 125, radius: 26,
      xp: 8, gems: 1, attackCd: 0.82, scale: 1.0, xpName: '荒原狼'
    },
    shaman: {
      name: '部落萨满', hp: 52, dmg: 9, speed: 46, radius: 26,
      xp: 10, gems: 2, attackCd: 2.1, scale: 1.0, stopY: 830, ranged: true
    }
  };

  KC.BOSSES = [
    {
      id: 'goblinKing', name: '哥布林酋长', subtitle: '裂牙部族之王',
      baseHp: 700, hpMult: 0.95, radius: 88, scale: 1.35,
      interval: 2.35, patterns: ['summon', 'lane', 'summon']
    },
    {
      id: 'golem', name: '花岗岩巨人', subtitle: '沉睡在古道上的山岩',
      baseHp: 900, hpMult: 1.25, radius: 94, scale: 1.4,
      interval: 2.55, patterns: ['slam', 'rocks']
    },
    {
      id: 'stormShaman', name: '风暴祭司', subtitle: '把雷电当作鼓点的萨满',
      baseHp: 760, hpMult: 1.0, radius: 82, scale: 1.32,
      interval: 2.15, patterns: ['lightning', 'fan', 'lightning']
    }
  ];

  KC.SEASONS = [
    { name: '春', title: '翠野之春', sky: ['#72c8ff', '#f0ffe0'], grass: ['#9be66f', '#56b749'], road: ['#f8dfa2', '#d5ae66'], leaf: ['#ffb2c8', '#ff7ea2', '#82db5c'], sun: '#fff5b8', tree: 'oak' },
    { name: '夏', title: '长夏高地', sky: ['#45b8ff', '#e4fbff'], grass: ['#7bda5f', '#42a43d'], road: ['#ffe5a6', '#d8b26b'], leaf: ['#6fd45a', '#3fae43', '#2d8d38'], sun: '#fff6c8', tree: 'oak' },
    { name: '秋', title: '赤叶商路', sky: ['#ffb766', '#ffedd0'], grass: ['#e0a348', '#a36a2e'], road: ['#f5d79d', '#cda15d'], leaf: ['#ff8a30', '#f05a27', '#ffc13b'], sun: '#ffe08a', tree: 'oak' },
    { name: '冬', title: '白霜边境', sky: ['#9ed0ff', '#f7fcff'], grass: ['#f3faff', '#cde3f7'], road: ['#dbe7f3', '#b4c8db'], leaf: ['#ffffff', '#d9e9fa', '#a9c9e4'], sun: '#ffffff', tree: 'pine' }
  ];

  KC.FONT_SERIF = '"STKaiti","KaiTi","Noto Serif SC","Songti SC",Georgia,serif';
  KC.FONT_SANS = '"Microsoft YaHei","PingFang SC","Noto Sans SC",Arial,sans-serif';

  KC.clamp = (v, a, b) => v < a ? a : (v > b ? b : v);
  KC.lerp = (a, b, t) => a + (b - a) * t;
  KC.rand = (a, b) => a + Math.random() * (b - a);
  KC.randInt = (a, b) => Math.floor(KC.rand(a, b + 1));
  KC.pick = arr => arr[Math.floor(Math.random() * arr.length)];
  KC.dist2 = (ax, ay, bx, by) => { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; };
  KC.tier = n => n >= 6 ? 3 : (n >= 4 ? 2 : (n >= 2 ? 1 : 0));
  KC.orbitCount = n => n <= 0 ? 0 : 1 + KC.tier(n);
  KC.birdCount = n => n <= 0 ? 0 : 1 + KC.tier(n);
  KC.roman = n => ['0', 'I', 'II', 'III', 'IV'][n] || String(n);
  KC.icon = name => '<svg class="ic" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
  KC.weaponName = (w, e) => KC.ELEMENTS[e].name + KC.WEAPONS[w].name;
  KC.cardId = (w, e) => w + '_' + e;

  KC.loadStore = function (key, fallback) {
    try {
      const raw = localStorage.getItem('crownclan_' + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
  };
  KC.saveStore = function (key, value) {
    try { localStorage.setItem('crownclan_' + key, JSON.stringify(value)); } catch (e) { /* private mode */ }
  };
})();

/* 王冠与部落 — render.js
 * 所有画面均由 Canvas 2D 程序化绘制，不使用外部图片素材。
 */
(function () {
  'use strict';
  const KC = window.KC;
  const W = KC.W, H = KC.H, PY = KC.PLAYER_Y;
  const R = KC.Renderer = KC.Renderer || {};
  let ctx = null, T = 0;
  const INK = '#241725';

  function rr(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
  function ell(x, y, rx, ry) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  }
  // thick comic ink outline used on the main character / enemy silhouettes
  function ink(w) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = w || 4;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    r = Math.max(0, Math.min(255, Math.round(r * f)));
    g = Math.max(0, Math.min(255, Math.round(g * f)));
    b = Math.max(0, Math.min(255, Math.round(b * f)));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  /* ---------------- background ---------------- */
  function drawTree(x, y, s, sea, pine) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,15,25,.18)';
    ell(0, 4, 34, 10); ctx.fill();
    ctx.fillStyle = sea.name === '冬' ? '#7b7068' : '#6d4b32';
    rr(-8, -68, 16, 70, 6); ctx.fill(); ink(4);
    ctx.fillStyle = 'rgba(255,255,255,.12)';
    rr(-5, -66, 4, 58, 2); ctx.fill();
    if (pine) {
      for (let i = 0; i < 3; i++) {
        const yy = -68 - i * 27, ww = 53 - i * 11, hh = 60;
        ctx.fillStyle = i === 1 ? sea.leaf[1] : sea.leaf[0];
        ctx.beginPath();
        ctx.moveTo(0, yy - hh);
        ctx.lineTo(ww, yy);
        ctx.lineTo(-ww, yy);
        ctx.closePath();
        ctx.fill(); ink(5);
        if (sea.name === '冬') {
          ctx.fillStyle = 'rgba(255,255,255,.88)';
          ctx.beginPath();
          ctx.moveTo(0, yy - hh);
          ctx.lineTo(ww * .55, yy - hh * .42);
          ctx.lineTo(-ww * .55, yy - hh * .42);
          ctx.closePath(); ctx.fill();
        }
      }
    } else {
      const blobs = [[-25, -78, 34], [23, -82, 36], [0, -110, 43], [-6, -68, 30]];
      blobs.forEach((b, i) => {
        ctx.fillStyle = sea.leaf[i % sea.leaf.length];
        ell(b[0], b[1], b[2], b[2] * 0.92); ctx.fill(); ink(4.5);
      });
      ctx.fillStyle = 'rgba(255,255,255,.15)';
      ell(-8, -126, 23, 16); ctx.fill();
      ctx.fillStyle = sea.leaf[2];
      ell(28, -98, 13, 16); ctx.fill();
      if (sea.name === '冬') {
        ctx.fillStyle = 'rgba(255,255,255,.7)';
        ell(-20, -104, 22, 10); ctx.fill();
        ell(17, -114, 24, 11); ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawBanner(x, y, s, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ell(0, 0, 18, 6); ctx.fill();
    ctx.fillStyle = '#4b382a';
    rr(-3, -150, 6, 152, 2); ctx.fill();
    ctx.fillStyle = '#e6c264';
    ell(0, -152, 7, 7); ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(4, -142);
    ctx.lineTo(56, -128);
    ctx.lineTo(36, -115);
    ctx.lineTo(56, -100);
    ctx.lineTo(4, -88);
    ctx.closePath(); ctx.fill(); ink(5);
    ctx.strokeStyle = 'rgba(255,220,120,.8)';
    ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(255,230,150,.9)';
    ctx.beginPath();
    ctx.moveTo(18, -128); ctx.lineTo(22, -120); ctx.lineTo(30, -119);
    ctx.lineTo(24, -113); ctx.lineTo(26, -105); ctx.lineTo(18, -110);
    ctx.lineTo(10, -105); ctx.lineTo(12, -113); ctx.lineTo(6, -119);
    ctx.lineTo(14, -120); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawRoadCrest(x, y, s, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.globalAlpha = alpha || .15;
    ctx.fillStyle = '#f6d47a'; ell(0, 0, 74, 74); ctx.fill();
    ctx.fillStyle = '#9b6a2f'; ell(0, 0, 61, 61); ctx.fill();
    ctx.fillStyle = '#f9de8f';
    ctx.beginPath();
    ctx.moveTo(-35, 22); ctx.lineTo(-41, -15); ctx.lineTo(-18, -1); ctx.lineTo(0, -30);
    ctx.lineTo(18, -1); ctx.lineTo(41, -15); ctx.lineTo(35, 22); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5f3d18'; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = '#e7585d'; ell(0, 7, 7, 7); ctx.fill();
    ctx.fillStyle = '#63bbff'; ell(-20, 8, 5, 5); ctx.fill(); ell(20, 8, 5, 5); ctx.fill();
    ctx.restore();
  }

  function drawBackground(S, t, scroll) {
    const seasonIndex = ((S.screen === 'title' ? 0 : S.chapter - 1) % 4 + 4) % 4;
    const sea = KC.SEASONS[seasonIndex];
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, sea.grass[0]);
    g.addColorStop(1, sea.grass[1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // soft sun/haze at top
    const sun = ctx.createRadialGradient(572, 150, 12, 572, 150, 260);
    sun.addColorStop(0, 'rgba(255,250,205,.45)');
    sun.addColorStop(0.5, 'rgba(255,245,190,.12)');
    sun.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, W, 620);

    // road
    const road = ctx.createLinearGradient(0, 0, 0, H);
    road.addColorStop(0, sea.road[0]);
    road.addColorStop(1, sea.road[1]);
    ctx.fillStyle = road;
    ctx.fillRect(64, 0, W - 128, H);
    // road edge trims
    ctx.fillStyle = 'rgba(70,50,35,.30)';
    ctx.fillRect(56, 0, 10, H);
    ctx.fillRect(W - 66, 0, 10, H);
    ctx.fillStyle = 'rgba(255,240,200,.20)';
    ctx.fillRect(70, 0, 4, H);
    ctx.fillRect(W - 74, 0, 4, H);
    // chunky arena curbs along both sides
    const curb = ((scroll * 0.95) % 118 + 118) % 118;
    for (let i = -1; i < 13; i++) {
      const yy = curb + i * 118;
      ctx.fillStyle = i % 2 ? 'rgba(255,231,183,.34)' : 'rgba(93,60,34,.35)';
      ctx.fillRect(56, yy + 3, 12, 106);
      ctx.fillRect(W - 68, yy + 3, 12, 106);
      ctx.fillStyle = 'rgba(36,23,37,.55)';
      ctx.fillRect(56, yy, 12, 4);
      ctx.fillRect(W - 68, yy, 12, 4);
    }

    // brick tiles: scroll downward as we run forward
    const tileH = 136;
    const off = ((scroll * 0.8) % tileH + tileH) % tileH;
    for (let i = -1; i < 11; i++) {
      const y = off + i * tileH;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,.045)' : 'rgba(50,30,20,.045)';
      ctx.fillRect(74, y, W - 148, tileH);
      ctx.strokeStyle = 'rgba(90,64,45,.20)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(76, y); ctx.lineTo(W - 76, y); ctx.stroke();
      // staggered cobble seams
      for (let k = 0; k < 5; k++) {
        const x = 120 + k * 126 + ((i + k) % 2) * 44;
        ctx.strokeStyle = 'rgba(90,64,45,.12)';
        ctx.beginPath(); ctx.moveTo(x, y + 8); ctx.lineTo(x, y + tileH - 8); ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(90,64,45,.11)';
      ctx.beginPath();
      ctx.moveTo(74, y + tileH * 0.5); ctx.lineTo(W - 74, y + tileH * 0.5); ctx.stroke();
    }

    // gold crown crests inlaid on the royal road
    for (let i = 0; i < 3; i++) {
      const cy = (((i * 980 + scroll * 0.55) % 2940) + 2940) % 2940 - 380;
      drawRoadCrest(W / 2, cy, 0.72, 0.15);
    }

    // grass tufts and stones along the margins
    for (let i = 0; i < 22; i++) {
      const side = i % 2;
      const yy = (((i * 173 + scroll * 1.15) % 1700) + 1700) % 1700 - 160;
      const xx = side === 0 ? 14 + ((i * 37) % 38) : W - 22 - ((i * 41) % 38);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,.18)' : 'rgba(20,45,25,.38)';
      ctx.beginPath();
      ctx.moveTo(xx, yy);
      ctx.lineTo(xx - 9, yy - 18 - (i % 5) * 3);
      ctx.lineTo(xx + 2, yy - 9);
      ctx.lineTo(xx + 11, yy - 22 - (i % 4) * 3);
      ctx.lineTo(xx + 9, yy);
      ctx.closePath(); ctx.fill();
    }

    // tree lines
    for (let i = 0; i < 7; i++) {
      const y = (((i * 330 + scroll * 0.75) % 2000) + 2000) % 2000 - 260;
      drawTree(18, y, 0.92 + (i % 3) * 0.09, sea, sea.tree === 'pine' || i % 4 === 2);
      const y2 = (((i * 330 + 170 + scroll * 0.75) % 2000) + 2000) % 2000 - 260;
      drawTree(W - 16, y2, 0.88 + ((i + 1) % 3) * 0.08, sea, sea.tree === 'pine' || i % 4 === 1);
    }

    // banners
    const bannerColors = ['#d73d4c', '#2f70d4', '#9b4bd1', '#e49a31'];
    for (let i = 0; i < 4; i++) {
      const y = (((i * 530 + scroll * 0.55) % 2100) + 2100) % 2100 - 240;
      drawBanner(41, y, 0.92, bannerColors[seasonIndex]);
      drawBanner(W - 43, y + 200, 0.92, bannerColors[(seasonIndex + 2) % 4]);
    }

    // top mist / vignette
    const mist = ctx.createLinearGradient(0, 0, 0, 420);
    mist.addColorStop(0, 'rgba(8,11,20,.22)');
    mist.addColorStop(1, 'rgba(8,11,20,0)');
    ctx.fillStyle = mist;
    ctx.fillRect(0, 0, W, 420);
    const edge = ctx.createLinearGradient(0, 0, W, 0);
    edge.addColorStop(0, 'rgba(8,9,16,.22)');
    edge.addColorStop(0.1, 'rgba(8,9,16,0)');
    edge.addColorStop(0.9, 'rgba(8,9,16,0)');
    edge.addColorStop(1, 'rgba(8,9,16,.22)');
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, W, H);
  }

  /* ---------------- player ---------------- */
  function drawKnight(x, y, S, t) {
    const p = S.player;
    const bob = Math.sin(t * 9) * 3;
    ctx.save();
    ctx.translate(x, y + bob);
    // shadow
    ctx.fillStyle = 'rgba(10,8,15,.35)';
    ell(0, 62, 46, 13); ctx.fill();
    // cape
    const wave = Math.sin(t * 7) * 8;
    const cape = ctx.createLinearGradient(-30, -10, 20, 70);
    cape.addColorStop(0, '#dc3e55'); cape.addColorStop(1, '#6d1930');
    ctx.fillStyle = cape;
    ctx.beginPath();
    ctx.moveTo(-18, -22);
    ctx.quadraticCurveTo(-62 + wave, 4, -50 + wave, 60);
    ctx.quadraticCurveTo(-24, 50, -2, 65);
    ctx.lineTo(10, 20);
    ctx.closePath(); ctx.fill(); ink(4);
    // legs
    ctx.fillStyle = '#4a526f';
    rr(-20, 18, 16, 34, 7); ctx.fill(); ink(3.5);
    rr(6, 18, 16, 34, 7); ctx.fill(); ink(3.5);
    ctx.fillStyle = '#2d3348';
    rr(-22, 44, 19, 14, 5); ctx.fill(); ink(3.5);
    rr(6, 44, 19, 14, 5); ctx.fill(); ink(3.5);
    // body armor
    const armor = ctx.createLinearGradient(-30, -20, 30, 40);
    armor.addColorStop(0, '#ffffff'); armor.addColorStop(0.45, '#d4dff7'); armor.addColorStop(1, '#8d99bb');
    ctx.fillStyle = armor;
    rr(-28, -22, 56, 48, 14); ctx.fill(); ink(4);
    // armor top gloss
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    rr(-20, -17, 16, 6, 3); ctx.fill();
    // belt
    ctx.fillStyle = '#e8b942';
    rr(-28, 14, 56, 8, 3); ctx.fill(); ink(2.5);
    ctx.fillStyle = '#fff0b0';
    rr(-4, 12, 8, 12, 3); ctx.fill(); ink(2);
    // shoulder guards
    ctx.fillStyle = '#eef3ff';
    ell(-31, -10, 15, 17); ctx.fill(); ink(4);
    ell(31, -10, 15, 17); ctx.fill(); ink(4);
    // head
    ctx.fillStyle = '#ffd4a8';
    ell(0, -46, 21, 20); ctx.fill(); ink(4);
    // helmet
    const helm = ctx.createLinearGradient(0, -74, 0, -40);
    helm.addColorStop(0, '#ffffff'); helm.addColorStop(1, '#99a8c6');
    ctx.fillStyle = helm;
    ctx.beginPath();
    ctx.moveTo(-23, -48);
    ctx.quadraticCurveTo(-24, -75, 0, -77);
    ctx.quadraticCurveTo(24, -75, 23, -48);
    ctx.lineTo(14, -43);
    ctx.lineTo(-14, -43);
    ctx.closePath(); ctx.fill(); ink(4);
    ctx.fillStyle = '#697089';
    rr(-14, -55, 28, 8, 3); ctx.fill(); ink(2.5);
    ctx.fillStyle = '#22273a';
    ell(-7, -43, 3.5, 4.5); ctx.fill();
    ell(8, -43, 3.5, 4.5); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ell(-8, -45, 1.2, 1.4); ctx.fill(); ell(7, -45, 1.2, 1.4); ctx.fill();
    // helmet highlight
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    ell(-11, -64, 6, 3); ctx.fill();
    // plume
    ctx.fillStyle = '#ee4e5c';
    ctx.beginPath();
    ctx.moveTo(-3, -77);
    ctx.quadraticCurveTo(-12, -98, -26, -94);
    ctx.quadraticCurveTo(-13, -86, -9, -70);
    ctx.closePath(); ctx.fill(); ink(3.5);
    // shield (left)
    const shield = ctx.createLinearGradient(-64, -28, -30, 26);
    shield.addColorStop(0, '#86ceff'); shield.addColorStop(1, '#2b58af');
    ctx.fillStyle = shield;
    ctx.beginPath();
    ctx.moveTo(-54, -34);
    ctx.lineTo(-30, -27);
    ctx.lineTo(-30, 8);
    ctx.quadraticCurveTo(-31, 28, -52, 39);
    ctx.quadraticCurveTo(-70, 26, -67, 5);
    ctx.lineTo(-67, -28);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.stroke();
    ctx.strokeStyle = '#ffe083'; ctx.lineWidth = 3; ctx.stroke();
    // shield gloss
    ctx.fillStyle = 'rgba(255,255,255,.42)';
    ctx.beginPath();
    ctx.moveTo(-61, -29); ctx.lineTo(-57, -29); ctx.lineTo(-61, 4); ctx.lineTo(-64, 4);
    ctx.closePath(); ctx.fill();
    // crown crest
    ctx.fillStyle = '#ffe083';
    ctx.beginPath();
    ctx.moveTo(-59, -11); ctx.lineTo(-60, -25); ctx.lineTo(-52, -18); ctx.lineTo(-47, -28);
    ctx.lineTo(-42, -18); ctx.lineTo(-34, -25); ctx.lineTo(-35, -11); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5a3a16'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#ef4c59'; ell(-47, -12, 2.8, 2.8); ctx.fill();
    // sword (right) — swing animation
    let ang = -0.55;
    if (p.swing > 0) ang = -1.25 + (1 - p.swing) * 2.25;
    ctx.save();
    ctx.translate(33, 4);
    ctx.rotate(ang);
    ctx.fillStyle = '#7c5733';
    rr(-5, -8, 10, 34, 4); ctx.fill(); ink(3);
    ctx.fillStyle = '#ffd35e';
    rr(-12, -13, 24, 9, 4); ctx.fill(); ink(3);
    const blade = ctx.createLinearGradient(0, -100, 0, -12);
    blade.addColorStop(0, '#ffffff'); blade.addColorStop(1, '#bcc9e4');
    ctx.fillStyle = blade;
    ctx.beginPath();
    ctx.moveTo(-8, -12); ctx.lineTo(-6, -98); ctx.lineTo(0, -116); ctx.lineTo(6, -98); ctx.lineTo(8, -12);
    ctx.closePath(); ctx.fill(); ink(3.5);
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    ctx.beginPath();
    ctx.moveTo(-3, -98); ctx.lineTo(-1.5, -98); ctx.lineTo(-2.5, -20); ctx.lineTo(-4.5, -20);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    // invulnerability / shield bubble
    if (p.invuln > 0 || S.shield > 0) {
      ctx.strokeStyle = p.invuln > 0 ? 'rgba(255,225,130,.7)' : 'rgba(100,190,255,.45)';
      ctx.lineWidth = 4;
      ctx.setLineDash([12, 10]);
      ctx.beginPath(); ctx.arc(0, 4, 72, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
    if (S.relics && S.relics.berserk && S.hp / S.maxHp < 0.4) {
      ctx.strokeStyle = 'rgba(255,70,60,.4)';
      ctx.lineWidth = 5; ell(0, 0, 50, 62); ctx.stroke();
    }
    ctx.restore();
  }

  function drawPets(S, t) {
    // guard orbs
    const gCount = KC.orbitCount(S.weaponCounts.guard || 0);
    if (gCount > 0) {
      const tier = KC.tier(S.weaponCounts.guard);
      const rad = 172;
      for (let i = 0; i < gCount; i++) {
        const a = S.guardAngle + i * (Math.PI * 2 / gCount);
        const x = S.player.x + Math.cos(a) * rad;
        const y = PY + Math.sin(a) * rad * 0.82;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(a * 0.7 + t * 1.2);
        ctx.shadowColor = '#ffd875'; ctx.shadowBlur = 12;
        ctx.fillStyle = '#f6d77e';
        ctx.beginPath();
        ctx.moveTo(0, -20); ctx.lineTo(18, -12); ctx.lineTo(18, 8);
        ctx.quadraticCurveTo(17, 20, 0, 25);
        ctx.quadraticCurveTo(-17, 20, -18, 8);
        ctx.lineTo(-18, -12); ctx.closePath(); ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#3a6fbb';
        ctx.beginPath();
        ctx.moveTo(0, -10); ctx.lineTo(8, -3); ctx.lineTo(0, 12); ctx.lineTo(-8, -3);
        ctx.closePath(); ctx.fill();
        if (tier >= 3) {
          ctx.strokeStyle = 'rgba(255,225,130,.6)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();
      }
    }
    // birds
    const bCount = KC.birdCount(S.weaponCounts.bird || 0);
    for (let i = 0; i < bCount; i++) {
      const a = t * 1.6 + i * (Math.PI * 2 / Math.max(1, bCount));
      const x = S.player.x + Math.cos(a) * 128 + Math.sin(a * 2) * 12;
      const y = PY - 110 + Math.sin(a * 1.3) * 48 - i * 9;
      const flap = Math.sin(t * 12 + i * 2) * 9;
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = 'rgba(0,0,0,.16)';
      ell(6, 40, 20, 7); ctx.fill();
      ctx.fillStyle = '#4b3b2e';
      ell(0, 0, 22, 13); ctx.fill();
      ctx.fillStyle = '#f6ead7';
      ell(4, 3, 11, 8); ctx.fill();
      ctx.fillStyle = '#e8c05b';
      ctx.beginPath(); ctx.moveTo(-20, -2); ctx.lineTo(-32, 2); ctx.lineTo(-19, 5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ddb45a';
      ctx.beginPath();
      ctx.moveTo(-2, -4); ctx.lineTo(-22, -18 - flap); ctx.lineTo(8, -6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f4d27a';
      ctx.beginPath();
      ctx.moveTo(2, -5); ctx.lineTo(22, -20 + flap); ctx.lineTo(10, -1); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#1d1a1c'; ell(-12, -3, 2.5, 2.5); ctx.fill();
      ctx.fillStyle = '#f7d24e'; ell(-16, -6, 2.4, 2.4); ctx.fill();
      ctx.restore();
    }
  }

  /* ---------------- enemies ---------------- */
  function drawGoblin(e) {
    const t = T;
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ell(0, 42, 28, 8); ctx.fill();
    ctx.save();
    ctx.translate(0, Math.sin(t * 9 + e.phase) * 3);
    // ears
    ctx.fillStyle = '#5fbe42';
    ctx.beginPath(); ctx.moveTo(-22, -9); ctx.lineTo(-50, -32); ctx.lineTo(-18, -25); ctx.closePath(); ctx.fill(); ink(4.5);
    ctx.beginPath(); ctx.moveTo(22, -9); ctx.lineTo(50, -32); ctx.lineTo(18, -25); ctx.closePath(); ctx.fill(); ink(4.5);
    // body
    const g = ctx.createLinearGradient(0, -30, 0, 42);
    g.addColorStop(0, '#aef15b'); g.addColorStop(1, '#58b03e');
    ctx.fillStyle = g;
    ell(0, 2, 27, 34); ctx.fill(); ink(4.5);
    // top gloss
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ell(-8, -20, 8, 4); ctx.fill();
    // tunic
    ctx.fillStyle = '#7b5637'; rr(-21, 12, 42, 26, 10); ctx.fill(); ink(3.5);
    ctx.fillStyle = '#f2be45'; rr(-22, 26, 44, 6, 3); ctx.fill(); ink(2.5);
    // face
    ctx.fillStyle = '#2a1a18';
    ell(-10, -8, 4.5, 6); ctx.fill();
    ell(10, -8, 4.5, 6); ctx.fill();
    ctx.fillStyle = '#ffd35a';
    ell(-10, -8, 1.8, 2.2); ctx.fill(); ell(10, -8, 1.8, 2.2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ell(-11, -10, 1, 1.1); ctx.fill(); ell(9, -10, 1, 1.1); ctx.fill();
    ctx.strokeStyle = '#2a1a18'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-10, 12); ctx.quadraticCurveTo(0, 18, 10, 12); ctx.stroke();
    ctx.fillStyle = '#fff8e7';
    ctx.beginPath(); ctx.moveTo(-8, 14); ctx.lineTo(-5, 22); ctx.lineTo(-2, 14); ctx.closePath(); ctx.fill(); ink(2);
    // club
    ctx.save(); ctx.translate(31, 22); ctx.rotate(-0.6);
    ctx.fillStyle = '#8a5f3a'; rr(-4, -8, 8, 46, 3); ctx.fill(); ink(3.5);
    ctx.fillStyle = '#704a2a'; ell(1, -16, 15, 17); ctx.fill(); ink(4);
    ctx.fillStyle = '#c9cedb'; ell(-4, -18, 4, 5); ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  function drawOrc(e) {
    const t = T;
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ell(0, 50, 36, 10); ctx.fill();
    ctx.save(); ctx.translate(0, Math.sin(t * 7 + e.phase) * 2);
    // body
    const g = ctx.createLinearGradient(0, -35, 0, 50);
    g.addColorStop(0, '#8ccd62'); g.addColorStop(1, '#4f8c3e');
    ctx.fillStyle = g; ell(0, 6, 34, 42); ctx.fill(); ink(4.5);
    // armor chest
    ctx.fillStyle = '#8b95b7'; rr(-26, -2, 52, 38, 12); ctx.fill(); ink(4);
    ctx.strokeStyle = '#dfe7ff'; ctx.lineWidth = 2; rr(-26, -2, 52, 38, 12); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.3)'; rr(-20, 4, 18, 6, 3); ctx.fill();
    // head
    ctx.fillStyle = '#77b856'; ell(0, -38, 27, 24); ctx.fill(); ink(4.5);
    ctx.fillStyle = 'rgba(255,255,255,.28)'; ell(-10, -52, 9, 4); ctx.fill();
    // tusks
    ctx.fillStyle = '#fff3d2';
    ctx.beginPath(); ctx.moveTo(-12, -26); ctx.lineTo(-15, -8); ctx.lineTo(-4, -22); ctx.closePath(); ctx.fill(); ink(2.5);
    ctx.beginPath(); ctx.moveTo(12, -26); ctx.lineTo(15, -8); ctx.lineTo(4, -22); ctx.closePath(); ctx.fill(); ink(2.5);
    ctx.fillStyle = '#191619'; ell(-10, -42, 5, 4.5); ctx.fill(); ell(10, -42, 5, 4.5); ctx.fill();
    ctx.fillStyle = '#ffd35a'; ell(-10, -42, 1.7, 1.7); ctx.fill(); ell(10, -42, 1.7, 1.7); ctx.fill();
    ctx.strokeStyle = '#1b1618'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-13, -30); ctx.quadraticCurveTo(0, -24, 13, -30); ctx.stroke();
    // axe
    ctx.save(); ctx.translate(40, 8); ctx.rotate(0.55);
    ctx.fillStyle = '#7f5935'; rr(-4, -28, 8, 80, 3); ctx.fill(); ink(3.5);
    ctx.fillStyle = '#c8d1e6';
    ctx.beginPath(); ctx.moveTo(4, -30); ctx.quadraticCurveTo(38, -24, 34, 8); ctx.quadraticCurveTo(16, -2, 4, 4); ctx.closePath(); ctx.fill(); ink(3.5);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  function drawWolf(e) {
    const t = T;
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ell(0, 38, 38, 9); ctx.fill();
    ctx.save(); ctx.translate(0, Math.sin(t * 14 + e.phase) * 2);
    const g = ctx.createLinearGradient(0, -30, 0, 35);
    g.addColorStop(0, '#d8c2a6'); g.addColorStop(1, '#785f4a');
    ctx.fillStyle = g;
    ell(0, 2, 42, 26); ctx.fill(); ink(4.5);
    // legs
    ctx.fillStyle = '#604d3c';
    rr(-28, 16, 12, 22, 5); ctx.fill(); ink(3.5);
    rr(12, 16, 12, 22, 5); ctx.fill(); ink(3.5);
    // head
    ctx.fillStyle = '#a98f71'; ell(-36, -8, 22, 20); ctx.fill(); ink(4.5);
    ctx.beginPath(); ctx.moveTo(-46, -22); ctx.lineTo(-48, -44); ctx.lineTo(-34, -26); ctx.closePath(); ctx.fill(); ink(3.5);
    ctx.beginPath(); ctx.moveTo(-28, -25); ctx.lineTo(-24, -46); ctx.lineTo(-16, -24); ctx.closePath(); ctx.fill(); ink(3.5);
    ctx.fillStyle = '#e6d1b4'; ell(-48, -4, 14, 10); ctx.fill(); ink(3);
    ctx.fillStyle = '#181517'; ell(-48, -2, 4, 4); ctx.fill();
    ctx.fillStyle = '#ffcf4f'; ell(-51, -5, 1.6, 1.6); ctx.fill();
    ctx.fillStyle = '#ffffff'; ell(-49, -9, 1.3, 1.3); ctx.fill();
    ctx.strokeStyle = '#2b2320'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-58, 2); ctx.quadraticCurveTo(-48, 8, -40, 2); ctx.stroke();
    // tail: dark ink under-stroke, then fur color
    ctx.lineCap = 'round';
    ctx.strokeStyle = INK; ctx.lineWidth = 17;
    ctx.beginPath(); ctx.moveTo(38, -2); ctx.quadraticCurveTo(62, -20 - Math.sin(t * 12) * 8, 54, -32); ctx.stroke();
    ctx.strokeStyle = '#a18666'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(38, -2); ctx.quadraticCurveTo(62, -20 - Math.sin(t * 12) * 8, 54, -32); ctx.stroke();
    ctx.restore();
  }

  function drawShaman(e) {
    const t = T;
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ell(0, 44, 27, 8); ctx.fill();
    ctx.save(); ctx.translate(0, Math.sin(t * 5 + e.phase) * 3);
    // robe
    const g = ctx.createLinearGradient(0, -45, 0, 46);
    g.addColorStop(0, '#bd94ff'); g.addColorStop(1, '#5a3595');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-22, -26);
    ctx.quadraticCurveTo(-38, 20, -28, 45);
    ctx.lineTo(28, 45);
    ctx.quadraticCurveTo(38, 20, 22, -26);
    ctx.closePath(); ctx.fill(); ink(4.5);
    // hood
    ctx.fillStyle = '#7a4cc4';
    ctx.beginPath();
    ctx.moveTo(-25, -22); ctx.quadraticCurveTo(-22, -62, 0, -67);
    ctx.quadraticCurveTo(22, -62, 25, -22);
    ctx.quadraticCurveTo(0, -34, -25, -22); ctx.closePath(); ctx.fill(); ink(4.5);
    // face
    ctx.fillStyle = '#f2dfc8'; ell(0, -34, 15, 16); ctx.fill(); ink(3.5);
    ctx.fillStyle = '#1c1720'; ell(-6, -35, 3.8, 4.1); ctx.fill(); ell(6, -35, 3.8, 4.1); ctx.fill();
    ctx.fillStyle = '#7de9ff'; ell(-6, -35, 1.4, 1.4); ctx.fill(); ell(6, -35, 1.4, 1.4); ctx.fill();
    ctx.fillStyle = '#efe2c4';
    ctx.beginPath(); ctx.moveTo(-10, -28); ctx.lineTo(-6, -18); ctx.lineTo(-2, -28); ctx.closePath(); ctx.fill(); ink(2);
    ctx.beginPath(); ctx.moveTo(10, -28); ctx.lineTo(6, -18); ctx.lineTo(2, -28); ctx.closePath(); ctx.fill(); ink(2);
    // staff
    ctx.save(); ctx.translate(33, 2); ctx.rotate(0.18);
    ctx.fillStyle = '#654226'; rr(-4, -46, 8, 96, 3); ctx.fill(); ink(3.5);
    ctx.fillStyle = '#7de9ff'; ctx.shadowColor = '#7de9ff'; ctx.shadowBlur = 15;
    ell(0, -54, 12, 12); ctx.fill(); ink(3.5);
    ctx.shadowBlur = 0; ctx.fillStyle = '#dffbff'; ell(-3, -58, 4, 4); ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  function drawEnemy(e) {
    const vs = 0.82 + 0.18 * KC.clamp((e.y - 200) / 700, 0, 1);
    ctx.save();
    ctx.translate(e.x, e.y);
    ctx.scale(vs * (e.def.scale || 1), vs * (e.def.scale || 1));
    if (e.def.id === 'goblin') drawGoblin(e);
    else if (e.def.id === 'orc') drawOrc(e);
    else if (e.def.id === 'wolf') drawWolf(e);
    else drawShaman(e);
    ctx.restore();
    // status effects
    const top = e.y - e.radius * 1.55 - 18;
    if (e.hp < e.maxHp) {
      const w = Math.min(74, e.radius * 2.4);
      ctx.fillStyle = 'rgba(8,8,12,.65)';
      rr(e.x - w / 2, top, w, 8, 4); ctx.fill();
      ctx.fillStyle = '#d9534f';
      rr(e.x - w / 2 + 1, top + 1, Math.max(0, (w - 2) * e.hp / e.maxHp), 6, 3); ctx.fill();
    }
    if (e.burnT > 0) {
      for (let i = 0; i < 3; i++) {
        const a = T * 7 + i * 2.1 + e.phase;
        ctx.fillStyle = i % 2 ? '#ffba4a' : '#ff6a3c';
        ell(e.x + Math.sin(a) * e.radius * .6, e.y - e.radius * .7 - Math.abs(Math.sin(a * 1.7)) * 16, 4, 7); ctx.fill();
      }
    }
    if (e.slowT > 0) {
      ctx.strokeStyle = 'rgba(120,205,255,.7)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.radius * 1.15, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(190,235,255,.85)';
      ell(e.x - 9, e.y - 14, 2.5, 2.5); ctx.fill(); ell(e.x + 7, e.y - 20, 2.1, 2.1); ctx.fill();
    }
    if (e.stunT > 0) {
      ctx.fillStyle = '#ffe07a';
      for (let i = 0; i < 3; i++) {
        const a = T * 6 + i * 2.1;
        ell(e.x + Math.cos(a) * 16, top - 12 + Math.sin(a * 2) * 4, 3, 3); ctx.fill();
      }
    }
  }

  /* ---------------- bosses ---------------- */
  function drawBoss(boss, S) {
    const b = boss, t = T, d = b.def;
    const bob = Math.sin(t * 3.2) * 6;
    ctx.save();
    ctx.translate(b.x, b.y + bob);
    ctx.scale(d.scale || 1.3, d.scale || 1.3);
    ctx.fillStyle = 'rgba(8,6,12,.35)';
    ell(0, 82, 82, 20); ctx.fill();
    // aura
    const aura = ctx.createRadialGradient(0, 0, 20, 0, 0, 120);
    aura.addColorStop(0, b.elite ? 'rgba(255,210,120,.18)' : 'rgba(255,110,100,.22)');
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura; ell(0, 0, 120, 110); ctx.fill();

    if (d.id === 'goblinKing') {
      // cape
      ctx.fillStyle = '#a52c3c';
      ctx.beginPath(); ctx.moveTo(-58, 16); ctx.quadraticCurveTo(-100, 58, -72, 88);
      ctx.lineTo(-20, 60); ctx.lineTo(-20, 10); ctx.closePath(); ctx.fill(); ink(5);
      // ears
      ctx.fillStyle = '#62c343';
      ctx.beginPath(); ctx.moveTo(-42, -34); ctx.lineTo(-86, -68); ctx.lineTo(-34, -60); ctx.closePath(); ctx.fill(); ink(5);
      ctx.beginPath(); ctx.moveTo(42, -34); ctx.lineTo(86, -68); ctx.lineTo(34, -60); ctx.closePath(); ctx.fill(); ink(5);
      // body
      const g = ctx.createLinearGradient(0, -58, 0, 76);
      g.addColorStop(0, '#b6f55d'); g.addColorStop(1, '#54a83c');
      ctx.fillStyle = g; ell(0, 8, 64, 66); ctx.fill(); ink(6);
      ctx.fillStyle = 'rgba(255,255,255,.28)'; ell(-28, -32, 20, 8); ctx.fill();
      // armor plate
      ctx.fillStyle = '#7b6889'; rr(-34, 10, 68, 46, 14); ctx.fill(); ink(5);
      ctx.strokeStyle = '#ffe083'; ctx.lineWidth = 3; rr(-34, 10, 68, 46, 14); ctx.stroke();
      // face
      ctx.fillStyle = '#1c1518'; ell(-24, -20, 11, 13); ctx.fill(); ell(24, -20, 11, 13); ctx.fill();
      ctx.fillStyle = '#ffd35a'; ell(-24, -20, 4.5, 5.5); ctx.fill(); ell(24, -20, 4.5, 5.5); ctx.fill();
      ctx.fillStyle = '#ffffff'; ell(-27, -24, 2, 2); ctx.fill(); ell(21, -24, 2, 2); ctx.fill();
      ctx.strokeStyle = '#20161a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-24, 10); ctx.quadraticCurveTo(0, 26, 24, 10); ctx.stroke();
      ctx.fillStyle = '#fff5df';
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath(); ctx.moveTo(i * 13 - 5, 15); ctx.lineTo(i * 13, 31); ctx.lineTo(i * 13 + 5, 15); ctx.closePath(); ctx.fill(); ink(2);
      }
      // crown
      ctx.fillStyle = '#ffd85a';
      ctx.beginPath();
      ctx.moveTo(-38, -64); ctx.lineTo(-40, -96); ctx.lineTo(-24, -80); ctx.lineTo(-12, -100);
      ctx.lineTo(0, -80); ctx.lineTo(12, -100); ctx.lineTo(24, -80); ctx.lineTo(40, -96);
      ctx.lineTo(38, -64); ctx.closePath(); ctx.fill(); ink(5);
      ctx.strokeStyle = '#c68b2a'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = '#ea4b5c'; ell(0, -78, 6, 6); ctx.fill(); ink(2);
      ctx.fillStyle = '#78d0ff'; ell(-20, -72, 4, 4); ctx.fill(); ell(20, -72, 4, 4); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.7)'; ell(-27, -87, 7, 3); ctx.fill();
      // club
      ctx.save(); ctx.translate(66, 30); ctx.rotate(0.45);
      ctx.fillStyle = '#7d5735'; rr(-8, -30, 16, 108, 6); ctx.fill(); ink(4.5);
      ctx.fillStyle = '#6b482a'; ell(0, -42, 30, 34); ctx.fill(); ink(5);
      ctx.fillStyle = '#d4d9e7'; ell(-10, -48, 8, 10); ctx.fill();
      ctx.fillStyle = '#989fb4'; ell(12, -36, 7, 9); ctx.fill();
      ctx.restore();
    } else if (d.id === 'golem') {
      // rocky body
      const rock = ctx.createLinearGradient(0, -70, 0, 88);
      rock.addColorStop(0, '#e1d5be'); rock.addColorStop(1, '#7d6f60');
      ctx.fillStyle = rock;
      ctx.beginPath();
      ctx.moveTo(-52, -40); ctx.lineTo(-24, -70); ctx.lineTo(28, -72); ctx.lineTo(58, -38);
      ctx.lineTo(67, 20); ctx.lineTo(42, 68); ctx.lineTo(-38, 68); ctx.lineTo(-66, 22);
      ctx.closePath(); ctx.fill(); ink(6);
      // rocky highlights
      ctx.fillStyle = 'rgba(255,255,255,.28)';
      ctx.beginPath(); ctx.moveTo(-38, -40); ctx.lineTo(-20, -64); ctx.lineTo(0, -64); ctx.lineTo(-18, -36); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-11, 4); ctx.lineTo(6, -12); ctx.lineTo(13, 2); ctx.lineTo(-4, 18); ctx.closePath(); ctx.fill();
      // arms
      ctx.fillStyle = '#aa9e8a';
      ell(-78, 20, 28, 44); ctx.fill(); ink(5); ell(78, 20, 28, 44); ctx.fill(); ink(5);
      ctx.fillStyle = '#8e8171'; ell(-84, 54, 26, 20); ctx.fill(); ink(5); ell(84, 54, 26, 20); ctx.fill(); ink(5);
      // face / eyes
      ctx.fillStyle = '#262321';
      ell(-20, -22, 11, 9); ctx.fill(); ell(20, -22, 11, 9); ctx.fill();
      ctx.fillStyle = '#ffc15c'; ell(-20, -22, 4.2, 4.2); ctx.fill(); ell(20, -22, 4.2, 4.2); ctx.fill();
      ctx.fillStyle = '#fff7dd'; ell(-23, -26, 1.8, 1.8); ctx.fill(); ell(17, -26, 1.8, 1.8); ctx.fill();
      // runes
      ctx.strokeStyle = 'rgba(255,170,65,.85)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-16, -60); ctx.lineTo(-4, -46); ctx.lineTo(-14, -34); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(22, -60); ctx.lineTo(12, -44); ctx.lineTo(24, -32); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-4, 12); ctx.lineTo(8, 24); ctx.lineTo(-6, 38); ctx.stroke();
      ctx.fillStyle = 'rgba(255,150,65,.25)';
      ell(0, 4, 84, 86); ctx.fill();
      // moss
      ctx.fillStyle = 'rgba(110,170,75,.45)';
      ell(-34, -62, 14, 8); ctx.fill(); ell(38, 54, 18, 9); ctx.fill();
    } else {
      // storm shaman
      // robe
      const g = ctx.createLinearGradient(0, -80, 0, 86);
      g.addColorStop(0, '#c29bff'); g.addColorStop(1, '#4d2c82');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-36, -48); ctx.quadraticCurveTo(-84, 40, -60, 86);
      ctx.lineTo(60, 86); ctx.quadraticCurveTo(84, 40, 36, -48);
      ctx.closePath(); ctx.fill(); ink(6);
      // hood
      ctx.fillStyle = '#7c4dc9';
      ctx.beginPath();
      ctx.moveTo(-48, -38); ctx.quadraticCurveTo(-56, -108, 0, -118);
      ctx.quadraticCurveTo(56, -108, 48, -38);
      ctx.quadraticCurveTo(0, -60, -48, -38); ctx.closePath(); ctx.fill(); ink(6);
      // horns
      ctx.fillStyle = '#ffe19b';
      ctx.beginPath(); ctx.moveTo(-42, -84); ctx.quadraticCurveTo(-84, -122, -58, -140);
      ctx.quadraticCurveTo(-48, -110, -28, -96); ctx.closePath(); ctx.fill(); ink(4.5);
      ctx.beginPath(); ctx.moveTo(42, -84); ctx.quadraticCurveTo(84, -122, 58, -140);
      ctx.quadraticCurveTo(48, -110, 28, -96); ctx.closePath(); ctx.fill(); ink(4.5);
      // face
      ctx.fillStyle = '#f4e2ca'; ell(0, -62, 30, 34); ctx.fill(); ink(5);
      ctx.fillStyle = '#1c1720'; ell(-13, -66, 6.5, 7.5); ctx.fill(); ell(13, -66, 6.5, 7.5); ctx.fill();
      ctx.fillStyle = '#7de9ff'; ell(-13, -66, 2.5, 2.8); ctx.fill(); ell(13, -66, 2.5, 2.8); ctx.fill();
      ctx.fillStyle = '#ffffff'; ell(-15, -70, 1.5, 1.5); ctx.fill(); ell(11, -70, 1.5, 1.5); ctx.fill();
      ctx.fillStyle = '#efe2c4';
      ctx.beginPath(); ctx.moveTo(-16, -48); ctx.lineTo(-10, -31); ctx.lineTo(-4, -48); ctx.closePath(); ctx.fill(); ink(2.5);
      ctx.beginPath(); ctx.moveTo(16, -48); ctx.lineTo(10, -31); ctx.lineTo(4, -48); ctx.closePath(); ctx.fill(); ink(2.5);
      // staff
      ctx.save(); ctx.translate(60, 10); ctx.rotate(0.16);
      ctx.fillStyle = '#6b4527'; rr(-7, -78, 14, 150, 4); ctx.fill(); ink(4.5);
      ctx.fillStyle = '#7de9ff'; ctx.shadowColor = '#7de9ff'; ctx.shadowBlur = 28;
      ell(0, -94, 24, 24); ctx.fill(); ink(4.5);
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#dcfbff'; ell(-7, -100, 8, 8); ctx.fill();
      ctx.strokeStyle = 'rgba(125,233,255,.45)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, -94, 35 + Math.sin(t * 4) * 4, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    // status glow
    if (b.burnT > 0) {
      ctx.fillStyle = 'rgba(255,120,50,.5)';
      for (let i = 0; i < 4; i++) ell(-36 + i * 24, 62 + Math.sin(t * 6 + i) * 8, 6, 15), ctx.fill();
    }
    if (b.slowT > 0) {
      ctx.strokeStyle = 'rgba(120,205,255,.55)'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(0, 0, 104, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }

  /* ---------------- projectiles / fx ---------------- */
  function drawProjectiles(S, t) {
    for (const p of S.projectiles) {
      if (p.kind === 'arrow') {
        const a = Math.atan2(p.vy, p.vx);
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(a + Math.PI / 2);
        ctx.strokeStyle = p.color || '#ffe08a'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(0, 16); ctx.lineTo(0, -16); ctx.stroke();
        ctx.fillStyle = '#fff6d8';
        ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(7, -12); ctx.lineTo(-7, -12); ctx.closePath(); ctx.fill();
        ctx.fillStyle = p.color || '#ffd36b';
        ctx.beginPath(); ctx.moveTo(-6, 14); ctx.lineTo(0, 24); ctx.lineTo(6, 14); ctx.closePath(); ctx.fill();
        ctx.restore();
      } else if (p.kind === 'feather') {
        const a = Math.atan2(p.vy, p.vx);
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(a + Math.PI / 2 + Math.sin(t * 20 + p.seed) * .25);
        ctx.fillStyle = p.color || '#ffe9a8';
        ctx.shadowColor = '#fff1ba'; ctx.shadowBlur = 8;
        ell(0, 0, 5.5, 15); ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(160,120,50,.65)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(0, 11); ctx.stroke();
        ctx.restore();
      } else {
        ctx.fillStyle = 'rgba(255,255,255,.12)';
        ell(p.x, p.y, 22, 22); ctx.fill();
        ctx.fillStyle = p.color || '#b779ff';
        ell(p.x, p.y, 12, 12); ctx.fill();
        ctx.fillStyle = '#f4ddff';
        ell(p.x - 3, p.y - 3, 4, 4); ctx.fill();
      }
    }
  }

  function drawBeams(S) {
    for (const b of S.beams) {
      const a = KC.clamp(b.life / b.maxLife, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      if (b.points) {
        ctx.strokeStyle = 'rgba(170,220,255,' + (a * 0.35) + ')';
        ctx.lineWidth = b.width * 2.6;
        ctx.beginPath();
        b.points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
        ctx.stroke();
        ctx.strokeStyle = 'rgba(235,250,255,' + a + ')';
        ctx.lineWidth = b.width;
        ctx.stroke();
      } else {
        ctx.strokeStyle = 'rgba(135,100,255,' + (a * 0.35) + ')';
        ctx.lineWidth = b.width * 2.2;
        ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke();
        ctx.strokeStyle = 'rgba(238,218,255,' + a + ')';
        ctx.lineWidth = b.width;
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawSlashes(S) {
    for (const s of S.slashes) {
      const a = KC.clamp(s.life / s.maxLife, 0, 1);
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.a);
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = 'rgba(255,240,190,' + (a * 0.9) + ')';
      ctx.lineWidth = 18 * a + 4;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 0, s.r, -0.75, 0.75); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,' + (a * .85) + ')';
      ctx.lineWidth = 6 * a + 1;
      ctx.beginPath(); ctx.arc(0, 0, s.r * 0.86, -0.65, 0.65); ctx.stroke();
      ctx.restore();
    }
  }

  function drawParticles(S) {
    for (const p of S.particles) {
      const a = KC.clamp(p.life / p.maxLife, 0, 1);
      if (p.kind === 'ring') {
        ctx.strokeStyle = p.color; ctx.globalAlpha = a;
        ctx.lineWidth = p.size || 4;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 1;
      } else if (p.kind === 'leaf') {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = a;
        ctx.fillStyle = p.color; ell(0, 0, p.size, p.size * .45); ctx.fill();
        ctx.restore(); ctx.globalAlpha = 1;
      } else if (p.kind === 'coin') {
        ctx.save(); ctx.translate(p.x, p.y); ctx.globalAlpha = a; ctx.rotate(p.rot);
        ctx.fillStyle = p.color || '#ffd65a';
        ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(7, 0); ctx.lineTo(0, 8); ctx.lineTo(-7, 0); ctx.closePath(); ctx.fill();
        ctx.restore(); ctx.globalAlpha = 1;
      } else if (p.kind === 'text') {
        // handled by drawTexts
      } else {
        ctx.fillStyle = p.color; ctx.globalAlpha = a;
        ell(p.x, p.y, p.size, p.size); ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
  }

  function drawWarnings(S) {
    for (const w of S.warnings) {
      const k = KC.clamp(w.t / w.dur, 0, 1);
      const a = 0.22 - 0.1 * k;
      ctx.save();
      if (w.kind === 'circle') {
        ctx.fillStyle = 'rgba(255,80,75,' + (a + 0.05) + ')';
        ell(w.x, w.y, w.r, w.r); ctx.fill();
        ctx.strokeStyle = 'rgba(255,130,100,.85)'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,225,150,.95)'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(w.x, w.y, w.r * (0.25 + k * 0.75), -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); ctx.stroke();
        ctx.fillStyle = '#ffd46b'; ctx.font = '900 44px ' + KC.FONT_SANS;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('!', w.x, w.y + 2);
      } else if (w.kind === 'lane') {
        ctx.fillStyle = 'rgba(255,80,75,' + (a + 0.03) + ')';
        ctx.fillRect(w.x - w.width / 2, w.y1, w.width, w.y2 - w.y1);
        ctx.strokeStyle = 'rgba(255,130,100,.85)'; ctx.lineWidth = 4;
        ctx.strokeRect(w.x - w.width / 2, w.y1, w.width, w.y2 - w.y1);
        ctx.fillStyle = 'rgba(255,220,150,.85)';
        ctx.fillRect(w.x - w.width / 2, w.y1 + (w.y2 - w.y1) * k - 5, w.width, 10);
      }
      ctx.restore();
    }
  }

  function drawTexts(S) {
    for (const t of S.texts) {
      const a = KC.clamp(t.life / t.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.font = '900 ' + (t.size || 26) + 'px ' + KC.FONT_SANS;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(15,12,20,.85)';
      ctx.strokeText(t.text, t.x, t.y);
      ctx.fillStyle = t.color || '#fff3cc';
      ctx.fillText(t.text, t.x, t.y);
      ctx.restore();
    }
  }

  function drawBanner(S) {
    const b = S.banner;
    if (!b || b.time <= 0) return;
    const k = KC.clamp(b.time / b.maxTime, 0, 1);
    const a = Math.min(1, k * 4, (1 - k) * 4 + 0.15);
    const y = 306;
    ctx.save();
    ctx.globalAlpha = KC.clamp(a, 0, 1);
    const w = 540, h = b.sub ? 134 : 92;
    const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2);
    g.addColorStop(0, 'rgba(12,12,22,.92)');
    g.addColorStop(1, 'rgba(30,22,28,.9)');
    ctx.fillStyle = g;
    rr(W / 2 - w / 2, y - h / 2, w, h, 16); ctx.fill();
    ctx.strokeStyle = 'rgba(236,203,118,.75)'; ctx.lineWidth = 3;
    rr(W / 2 - w / 2, y - h / 2, w, h, 16); ctx.stroke();
    ctx.fillStyle = '#f6d98f';
    ctx.font = '900 48px ' + KC.FONT_SERIF;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(b.text, W / 2, y - (b.sub ? 24 : 0));
    if (b.sub) {
      ctx.fillStyle = 'rgba(255,240,210,.78)';
      ctx.font = '600 24px ' + KC.FONT_SANS;
      ctx.fillText(b.sub, W / 2, y + 32);
    }
    ctx.restore();
  }

  R.draw = function (c, S, time) {
    ctx = c;
    T = time;
    ctx.save();
    ctx.clearRect(0, 0, W, H);
    let sx = 0, sy = 0;
    if (S.shake > 0) {
      sx = Math.sin(time * 95) * S.shake * 12;
      sy = Math.cos(time * 83) * S.shake * 9;
    }
    ctx.translate(sx, sy);
    const scroll = S.bgScroll + (S.screen === 'title' ? time * 50 : 0);
    drawBackground(S, time, scroll);
    drawWarnings(S);
    if (S.screen === 'title') {
      // a lone knight on the long road
      drawKnight(W / 2, PY - 20, S, time);
      // add a few drifting motes
      for (let i = 0; i < 14; i++) {
        const x = (i * 131 + time * 17) % W;
        const y = 360 + ((i * 197 + time * 23) % 900);
        ctx.fillStyle = 'rgba(255,235,170,.22)';
        ell(x, y, 3 + (i % 3), 3 + (i % 2)); ctx.fill();
      }
    } else {
      for (const e of S.enemies) drawEnemy(e);
      if (S.boss) drawBoss(S.boss, S);
      drawBeams(S);
      drawSlashes(S);
      drawProjectiles(S, time);
      drawKnight(S.player.x, PY, S, time);
      drawPets(S, time);
      // floating damage numbers and particles
      for (const p of S.particles) {
        if (p.kind === 'ring') { /* drawn below text */ }
      }
      drawParticles(S);
      drawTexts(S);
      drawBanner(S);
    }
    ctx.restore();
  };

})();

/* 王冠与部落 — engine.js
 * 游戏规则、数值、卡牌与流程都在这里；不需要任何外部依赖。
 */
(function () {
  'use strict';
  const KC = window.KC;
  const W = KC.W, H = KC.H, PY = KC.PLAYER_Y;
  const E = KC.Engine = KC.Engine || {};
  const WORDER = KC.WEAPON_ORDER, EORDER = KC.ELEMENT_ORDER;
  const CHAPTERS = 20;
  const AUTO_SPEED = 34;       // 关卡推进速度（每章 600 距离）
  const SPAWN_Y = 420;
  const MAX_ENEMIES = 28;

  let S = null;
  Object.defineProperty(E, 'S', { get: function () { return S; } });

  const rnd = KC.rand;
  const clamp = KC.clamp;
  const tier = KC.tier;
  const snd = function (name) { if (KC.sfx) KC.sfx(name); };

  function emptyState() {
    return {
      screen: 'title', chapter: 1, progress: 0, totalDistance: 0, kills: 0, runTime: 0, elapsed: 0,
      hp: 300, maxHp: 300, shield: 0,
      level: 1, xp: 0, xpNext: 35, gems: 0, pendingLevelCards: 0,
      weaponCounts: { sword: 0, bow: 0, guard: 0, bird: 0, magic: 0 },
      elementCounts: { fire: 0, water: 0, wind: 0, earth: 0 },
      relics: {}, powerStacks: 0,
      player: { x: W / 2, targetX: W / 2, swing: 0, invuln: 0 },
      weaponTimers: { sword: 0, bow: 0, guard: 0, bird: 0, magic: 0 },
      enemies: [], projectiles: [], beams: [], slashes: [], particles: [], texts: [], warnings: [], gemsFx: [],
      boss: null, bossActive: false, bossIndex: 0, shopDone: false,
      spawnTimer: 0, guardAngle: 0, hitCounter: 0, reviveUsed: false,
      cardContext: null, choices: [], shopChoices: [], uiVersion: 1,
      banner: null, shake: 0, hurtFlash: 0, hintTimer: 0, bgScroll: 0,
      result: null, choicesSeq: 0, chapterCleared: 0
    };
  }

  function newRunState() {
    const s = emptyState();
    s.screen = 'playing';
    s.hp = 300; s.maxHp = 300;
    s.weaponCounts.sword = 1;
    s.player.x = W / 2; s.player.targetX = W / 2;
    s.spawnTimer = 0.8;
    return s;
  }

  function clampX(x) { return clamp(x, KC.ARENA.left, KC.ARENA.right); }

  /* ---------------- helper queries ---------------- */
  function aliveTargets() {
    const arr = [];
    for (const e of S.enemies) if (!e.dead) arr.push(e);
    if (S.boss && !S.boss.dead) arr.push(S.boss);
    return arr;
  }
  function sortedTargets() {
    const px = S.player.x, py = PY;
    return aliveTargets().sort(function (a, b) {
      return KC.dist2(a.x, a.y, px, py) - KC.dist2(b.x, b.y, px, py);
    });
  }
  function aspdMult() {
    return 1 + [0, 0.10, 0.20, 0.32][tier(S.elementCounts.wind)];
  }
  function critChance() {
    const t = tier(S.elementCounts.wind);
    return 0.05 + (t >= 2 ? 0.03 : 0) + (t >= 3 ? 0.10 : 0) + (S.relics.crit ? 0.09 : 0);
  }
  function critMult() { return 1.5 + (S.relics.crit ? 0.3 : 0); }
  function baseDamageMult() {
    let m = 1 + (S.relics.scroll ? 0.12 : 0) + 0.08 * S.powerStacks;
    if (S.relics.berserk && S.hp / S.maxHp < 0.4) m *= 1.25;
    return m;
  }
  function weaponDamage(w) {
    const lvl = S.weaponCounts[w];
    return KC.WEAPONS[w].baseDmg * (1 + 0.18 * (lvl - 1));
  }
  function getWeaponPool() {
    const pool = [];
    for (const w of WORDER) {
      if (S.weaponCounts[w] >= 10) continue;
      for (const e of EORDER) pool.push({ type: 'weapon', id: w + '_' + e, weapon: w, element: e });
    }
    return pool;
  }
  function getRelicPool() {
    return KC.RELICS.filter(function (r) { return !S.relics[r.id]; })
      .map(function (r) { return { type: 'relic', id: r.id, relic: r.id }; });
  }

  /* ---------------- effects ---------------- */
  function addText(x, y, text, color, size, vy) {
    S.texts.push({ x: x + rnd(-10, 10), y: y, text: String(text), color: color || '#fff3cc', size: size || 26, life: 0.95, maxLife: 0.95, vy: vy || -42 });
    if (S.texts.length > 70) S.texts.splice(0, S.texts.length - 70);
  }
  function burst(x, y, n, color, speed, size) {
    for (let i = 0; i < n; i++) {
      const a = rnd(0, Math.PI * 2), sp = rnd(speed * 0.3, speed);
      S.particles.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, life: rnd(0.25, 0.6), maxLife: 0.6, size: rnd((size || 4) * 0.6, size || 4), color: color, kind: 'spark', gravity: 260 });
    }
    if (S.particles.length > 320) S.particles.splice(0, S.particles.length - 320);
  }
  function ring(x, y, r, color, grow, life, size) {
    S.particles.push({ x: x, y: y, r: r, grow: grow || 160, color: color || 'rgba(255,220,130,.7)', kind: 'ring', life: life || 0.35, maxLife: life || 0.35, size: size || 4 });
    if (S.particles.length > 320) S.particles.splice(0, S.particles.length - 320);
  }
  function coinFx(x, y, n) {
    for (let i = 0; i < n; i++) {
      const a = rnd(-1.1, 1.1);
      S.particles.push({ x: x, y: y, vx: Math.sin(a) * rnd(40, 120), vy: -rnd(130, 260), life: rnd(0.45, 0.8), maxLife: 0.8, size: 8, color: '#ffd65a', kind: 'coin', gravity: 320, rot: rnd(0, 6), spin: rnd(-8, 8) });
    }
  }
  function showBanner(text, sub, time) {
    S.banner = { text: text, sub: sub || '', time: time || 1.6, maxTime: time || 1.6 };
  }
  function healPlayer(amount, silent) {
    if (!(amount > 0) || S.hp <= 0) return 0;
    const before = S.hp;
    S.hp = Math.min(S.maxHp, S.hp + amount);
    const got = S.hp - before;
    if (got > 0 && !silent) addText(S.player.x, PY - 110, '+' + Math.round(got), '#8ef0a0', 28);
    return got;
  }
  function gainGems(amount) {
    let g = amount;
    if (S.relics.greed) g = Math.ceil(g * 1.3);
    S.gems += g;
  }
  function gainXp(amount) {
    if (!(amount > 0)) return;
    S.xp += amount;
    let leveled = false;
    while (S.xp >= S.xpNext) {
      S.xp -= S.xpNext;
      S.level++;
      S.xpNext = 35 + 20 * (S.level - 1);
      S.pendingLevelCards++;
      S.maxHp += 10;
      S.hp = Math.min(S.maxHp, S.hp + S.maxHp * 0.05);
      leveled = true;
    }
    if (leveled) {
      showBanner('升级！', '选择一张新的部落卡牌', 1.1);
      addText(S.player.x, PY - 130, '升级！', '#ffe08a', 34);
      ring(S.player.x, PY, 20, 'rgba(255,225,130,.85)', 190, 0.45, 5);
      snd('level');
    }
  }

  function applyOnHit(e, dmg) {
    const fire = tier(S.elementCounts.fire);
    if (fire > 0) {
      const pct = [0, 0.04, 0.07, 0.10][fire];
      e.burnDps = Math.max(e.burnDps || 0, dmg * pct);
      e.burnT = 3;
    }
    const water = tier(S.elementCounts.water);
    if (water > 0) {
      e.slowT = 2;
      e.slowFactor = 1 - [0, 0.20, 0.35, 0.50][water];
      if (water >= 3 && Math.random() < 0.15) e.stunT = Math.max(e.stunT || 0, e.isBoss ? 0.25 : 0.8);
    }
    const earth = tier(S.elementCounts.earth);
    if (earth > 0 && !e.isBoss) e.y = Math.max(SPAWN_Y - 40, e.y - (8 + 5 * earth));
    if (earth >= 2) {
      const chance = [0, 0, 0.15, 0.25][earth];
      if (Math.random() < chance) e.stunT = Math.max(e.stunT || 0, e.isBoss ? 0.22 : 0.65);
    }
  }

  function chainLightning(source) {
    const targets = aliveTargets().filter(function (t) { return t !== source; })
      .sort(function (a, b) { return KC.dist2(a.x, a.y, source.x, source.y) - KC.dist2(b.x, b.y, source.x, source.y); })
      .slice(0, 3);
    if (!targets.length) return;
    const pts = [[source.x, source.y]];
    const base = 30 + 12 * S.chapter;
    for (const t of targets) {
      pts.push([t.x, t.y]);
      damageEnemy(t, base, { noCrit: true, chainAllowed: false, noEffects: true });
    }
    S.beams.push({ points: pts, width: 5, life: 0.22, maxLife: 0.22, color: '#9cdcff' });
    snd('chain');
  }

  function killEnemy(e) {
    if (e.dead) return;
    e.dead = true;
    S.kills++;
    gainXp(e.xp || 0);
    gainGems(e.gems || 0);
    burst(e.x, e.y, 8, '#ffe08a', 190, 5);
    ring(e.x, e.y, 8, 'rgba(255,225,150,.7)', 170, 0.28, 3);
    coinFx(e.x, e.y, Math.min(4, e.gems || 1));
    snd('kill');
  }

  function damageEnemy(e, base, opts) {
    if (!e || e.dead) return 0;
    opts = opts || {};
    let dmg;
    let crit = false;
    if (opts.dot) {
      dmg = base;
    } else {
      dmg = base * baseDamageMult();
      if (e.isBoss && S.relics.hunter) dmg *= 1.25;
      if (!opts.noCrit && Math.random() < critChance()) { crit = true; dmg *= critMult(); }
    }
    e.hp -= dmg;
    e.hitFlash = 0.12;
    if (!opts.silent) {
      addText(e.x + rnd(-12, 12), e.y - e.radius * 1.0 - 18, (crit ? '暴击 ' : '') + Math.max(1, Math.round(dmg)), crit ? '#ffe07a' : '#fff3cc', crit ? 31 : 25);
    }
    if (!opts.dot && !opts.noEffects) {
      applyOnHit(e, dmg);
      if (opts.chainAllowed !== false) {
        S.hitCounter++;
        if (S.relics.chain && S.hitCounter % 4 === 0) chainLightning(e);
      }
    }
    if (e.hp <= 0) {
      if (e.isBoss) onBossDeath(e);
      else killEnemy(e);
    }
    return dmg;
  }

  function onBossDeath(b) {
    if (!b || b.dead) return;
    b.dead = true;
    S.kills++;
    const main = !!b.main;
    gainXp(main ? 90 : 45);
    gainGems(main ? 30 : 15);
    healPlayer(S.maxHp * (main ? 0.15 : 0.08));
    S.shake = 1;
    burst(b.x, b.y, 42, main ? '#ff9a5a' : '#ffe08a', 430, 9);
    ring(b.x, b.y, 10, 'rgba(255,200,120,.9)', 420, 0.55, 8);
    ring(b.x, b.y, 30, 'rgba(255,255,255,.7)', 280, 0.4, 4);
    S.projectiles = S.projectiles.filter(function (p) { return p.owner !== 'enemy'; });
    S.warnings = [];
    S.boss = null;
    S.bossActive = false;
    S.bossIndex++;
    if (main) {
      S.progress = KC.CHAPTER_LEN;
      S.enemies = [];
      S.chapterCleared = S.chapter;
      S.screen = 'chapter';
      S.choices = [];
      S.shopChoices = [];
      S.banner = null;
      S.uiVersion++;
      snd('chapterClear');
    } else {
      S.spawnTimer = 0.8;
      showBanner('精英击破', '继续向王国深处进发', 1.4);
      snd('bossDown');
      S.uiVersion++;
    }
  }

  function damagePlayer(amount, opts) {
    if (!(amount > 0) || S.screen !== 'playing') return;
    if (S.player.invuln > 0) return;
    let m = [1, 0.88, 0.78, 0.65][tier(S.elementCounts.earth)];
    if (S.relics.bulwark) m *= 0.88;
    amount *= m;
    let left = amount;
    if (S.shield > 0) {
      const absorbed = Math.min(S.shield, left);
      S.shield -= absorbed;
      left -= absorbed;
      if (absorbed > 0) addText(S.player.x, PY - 82, '护盾 -' + Math.round(absorbed), '#8fd6ff', 23);
    }
    S.hurtFlash = 0.28;
    S.shake = Math.min(1, S.shake + 0.45);
    S.player.invuln = 0.18;
    if (left > 0) {
      S.hp -= left;
      addText(S.player.x, PY - 105, '-' + Math.max(1, Math.round(left)), '#ff7c7c', 31);
      snd('hurt');
    }
    if (S.hp <= 0) {
      if (S.relics.revive && !S.reviveUsed) {
        S.reviveUsed = true;
        S.hp = S.maxHp * 0.45;
        S.player.invuln = 1.6;
        showBanner('不屈战魂', '以 45% 生命重新站起', 1.5);
        burst(S.player.x, PY, 26, '#ffe08a', 280, 6);
        ring(S.player.x, PY, 20, 'rgba(255,230,150,.9)', 260, 0.6, 5);
        snd('revive');
      } else {
        S.hp = 0;
        recordResult('defeat');
      }
    }
  }

  /* ---------------- cards ---------------- */
  function makeWeaponChoice(w, e, cost) {
    const bw = S.weaponCounts[w], be = S.elementCounts[e];
    const aw = Math.min(10, bw + 1), ae = be + 1;
    const wt0 = tier(bw), wt1 = tier(aw), et0 = tier(be), et1 = tier(ae);
    const parts = [];
    if (bw === 0) parts.push('解锁【' + KC.WEAPONS[w].name + '】');
    if (wt1 > wt0) parts.push('激活武器协同 ' + KC.roman(wt1) + '：' + KC.WEAPONS[w].synergy[wt1 - 1]);
    if (et1 > et0) parts.push('激活' + KC.ELEMENTS[e].name + '共鸣 ' + KC.roman(et1) + '：' + KC.ELEMENTS[e].tiers[et1 - 1]);
    if (!parts.length) parts.push(KC.WEAPONS[w].desc + ' · ' + KC.ELEMENTS[e].desc);
    else if (bw === 0) parts.push(KC.WEAPONS[w].desc);
    return {
      type: 'weapon', id: w + '_' + e, weapon: w, element: e,
      name: KC.weaponName(w, e), tag: '武器 · ' + KC.WEAPONS[w].name,
      desc: parts.join('；'),
      meta: KC.WEAPONS[w].name + ' Lv.' + bw + ' → Lv.' + aw + ' · ' + KC.ELEMENTS[e].name + '印记 ' + be + ' → ' + ae,
      icon: KC.WEAPONS[w].icon, icon2: KC.ELEMENTS[e].icon,
      cost: cost || 0, sold: false
    };
  }
  function makeRelicChoice(id, cost) {
    const r = KC.RELICS.find(function (x) { return x.id === id; });
    return {
      type: 'relic', id: 'relic_' + id, relic: id,
      name: r.name, tag: '遗物 · ' + r.tag, desc: r.desc,
      meta: '永久生效', icon: r.icon, icon2: '', cost: cost || 0, sold: false
    };
  }
  function makePowerChoice(cost) {
    return {
      type: 'power', id: 'power_' + (++S.choicesSeq),
      name: KC.POWER.name, tag: '强化', desc: KC.POWER.desc,
      meta: '所有伤害 +8%', icon: KC.POWER.icon, icon2: '', cost: cost || 0, sold: false
    };
  }
  function makeFallbackChoices(count, context) {
    for (let i = 0; i < count; i++) {
      // stored on a temporary array by caller; this helper only builds the object
    }
  }
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function weaponCost(w, e) {
    return 10 + 2 * Math.min(S.weaponCounts[w], 7) + Math.floor(S.elementCounts[e] / 2);
  }
  function generateChoices(context) {
    const out = [];
    const used = new Set();
    const isShop = context === 'shop';
    const add = function (ch) {
      if (used.has(ch.id)) return false;
      used.add(ch.id); out.push(ch); return true;
    };
    if (context === 'starter') {
      const families = shuffle(WORDER.slice()).slice(0, 3);
      for (const w of families) {
        const es = shuffle(EORDER.slice());
        let e = es[0];
        add(makeWeaponChoice(w, e, 0));
      }
    } else {
      const weaponPool = getWeaponPool();
      const relicPool = getRelicPool();
      // 2 张武器牌（尽量不同武器系）
      const usedW = new Set();
      let guard = 0;
      while (out.length < 2 && weaponPool.length && guard++ < 80) {
        let pool = weaponPool.filter(function (p) { return !usedW.has(p.weapon) && !used.has(p.id); });
        if (!pool.length) pool = weaponPool.filter(function (p) { return !used.has(p.id); });
        if (!pool.length) break;
        const weights = pool.map(function (p) {
          let w = 1;
          const wc = S.weaponCounts[p.weapon], ec = S.elementCounts[p.element];
          if (wc > 0) w *= 1.12;
          if (wc === 1 || wc === 3 || wc === 5) w *= 1.22;
          if (ec === 1 || ec === 3 || ec === 5) w *= 1.3;
          return w;
        });
        const total = weights.reduce(function (a, b) { return a + b; }, 0);
        let roll = Math.random() * total, idx = 0;
        for (; idx < pool.length - 1; idx++) { roll -= weights[idx]; if (roll <= 0) break; }
        const p = pool[idx];
        const ch = makeWeaponChoice(p.weapon, p.element, isShop ? weaponCost(p.weapon, p.element) : 0);
        if (!add(ch)) break;
        usedW.add(p.weapon);
      }
      // 1 张遗物（无可用遗物时补武器/强化）
      if (out.length < 3 && relicPool.length) {
        const rp = relicPool.filter(function (p) { return !used.has(p.id); });
        if (rp.length) {
          const p = rp[Math.floor(Math.random() * rp.length)];
          add(makeRelicChoice(p.relic, isShop ? 18 : 0));
        }
      }
      // 武器已经全部满级时，改为从剩余遗物中补足 3 张
      if (out.length < 3 && !weaponPool.length) {
        const rest = shuffle(relicPool.filter(function (p) { return !used.has(p.id); }));
        for (const p of rest) {
          if (out.length >= 3) break;
          add(makeRelicChoice(p.relic, isShop ? 18 : 0));
        }
      }
      // 不足 3 张时继续补武器，最后用王权印记补满
      guard = 0;
      while (out.length < 3 && weaponPool.length && guard++ < 40) {
        const p = weaponPool[Math.floor(Math.random() * weaponPool.length)];
        if (!used.has(p.id)) add(makeWeaponChoice(p.weapon, p.element, isShop ? weaponCost(p.weapon, p.element) : 0));
      }
      if (out.length < 3 && relicPool.length) {
        const rest = shuffle(relicPool.filter(function (p) { return !used.has(p.id); }));
        for (const p of rest) {
          if (out.length >= 3) break;
          add(makeRelicChoice(p.relic, isShop ? 18 : 0));
        }
      }
      while (out.length < 3) add(makePowerChoice(isShop ? 14 : 0));
    }
    return out;
  }

  function applyRelicEffect(id) {
    if (id === 'brew') {
      S.maxHp += 20;
      healPlayer(S.maxHp * 0.35);
      ring(S.player.x, PY, 20, 'rgba(130,240,160,.8)', 190, 0.45, 4);
    } else if (id === 'aegis') {
      S.maxHp += 20;
      S.shield += S.maxHp * 0.30;
      addText(S.player.x, PY - 95, '护盾 +' + Math.round(S.maxHp * 0.30), '#8fd6ff', 28);
      ring(S.player.x, PY, 30, 'rgba(120,190,255,.8)', 200, 0.45, 4);
    }
    snd('card');
  }

  function applyChoice(ch) {
    if (!ch) return;
    if (ch.type === 'weapon') {
      if (ch.weapon in S.weaponCounts) {
        const before = S.weaponCounts[ch.weapon];
        S.weaponCounts[ch.weapon] = Math.min(10, before + 1);
        if (before === 0) S.weaponTimers[ch.weapon] = 0;
        S.elementCounts[ch.element]++;
      }
      snd('card');
    } else if (ch.type === 'relic') {
      if (!S.relics[ch.relic]) {
        S.relics[ch.relic] = true;
        applyRelicEffect(ch.relic);
      }
    } else if (ch.type === 'power') {
      S.powerStacks++;
      snd('card');
    }
    S.uiVersion++;
  }

  function openCardSelect(context) {
    S.cardContext = context;
    S.choices = generateChoices(context);
    S.screen = 'card';
    S.uiVersion++;
  }
  function openShop() {
    S.shopDone = true;
    S.shopChoices = generateChoices('shop');
    S.screen = 'shop';
    S.uiVersion++;
  }

  /* ---------------- player attacks ---------------- */
  function spawnArrow(tx, ty, dmg, speed, color) {
    const x = S.player.x, y = PY - 58;
    const dx = tx - x, dy = ty - y;
    const len = Math.hypot(dx, dy) || 1;
    S.projectiles.push({
      kind: 'arrow', owner: 'player', x: x, y: y,
      vx: dx / len * speed, vy: dy / len * speed, damage: dmg,
      radius: 12, life: 2.2, color: color, pierce: 0, target: null
    });
  }
  function attackSword() {
    const lvl = S.weaponCounts.sword;
    if (lvl <= 0) return false;
    const t = tier(lvl);
    const range = KC.WEAPONS.sword.baseRange + 30 * t;
    const targets = aliveTargets().filter(function (e) {
      return Math.hypot(e.x - S.player.x, e.y - PY) <= range + e.radius;
    });
    if (!targets.length) return false;
    let dmg = weaponDamage('sword') * (t >= 2 ? 1.2 : 1);
    let nearest = targets[0], nd = 1e9;
    for (const e of targets) {
      const d = KC.dist2(e.x, e.y, S.player.x, PY);
      if (d < nd) { nd = d; nearest = e; }
    }
    const ang = Math.atan2(nearest.y - PY, nearest.x - S.player.x);
    for (const e of targets) damageEnemy(e, dmg);
    if (t >= 3) {
      for (const e of targets) if (!e.dead) damageEnemy(e, dmg * 0.6, { chainAllowed: false });
    }
    S.slashes.push({ x: S.player.x, y: PY - 12, r: 128 + 22 * t, a: ang, life: 0.20, maxLife: 0.20 });
    S.player.swing = 0.28;
    burst(nearest.x, nearest.y, 3, '#fff0c4', 130, 4);
    snd('slash');
    return true;
  }
  function attackBow() {
    const lvl = S.weaponCounts.bow;
    if (lvl <= 0) return false;
    const targets = sortedTargets();
    if (!targets.length) return false;
    const t = tier(lvl);
    const count = 1 + t;
    const dmg = weaponDamage('bow');
    for (let i = 0; i < count; i++) {
      const target = targets[i % targets.length];
      spawnArrow(target.x + rnd(-8, 8), target.y, dmg, 780, KC.WEAPONS.bow.color);
    }
    snd('bow');
    return true;
  }
  function birdPositions(count) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const a = S.elapsed * 1.6 + i * (Math.PI * 2 / Math.max(1, count));
      arr.push({ x: S.player.x + Math.cos(a) * 128 + Math.sin(a * 2) * 12, y: PY - 110 + Math.sin(a * 1.3) * 48 - i * 9 });
    }
    return arr;
  }
  function attackBird() {
    const lvl = S.weaponCounts.bird;
    if (lvl <= 0) return false;
    const targets = sortedTargets();
    if (!targets.length) return false;
    const t = tier(lvl);
    const count = KC.birdCount(lvl);
    const dmg = weaponDamage('bird');
    const pos = birdPositions(count);
    for (let i = 0; i < count; i++) {
      const target = targets[i % targets.length];
      const b = pos[i];
      const dx = target.x - b.x, dy = target.y - b.y;
      const len = Math.hypot(dx, dy) || 1;
      const speed = 600;
      S.projectiles.push({
        kind: 'feather', owner: 'player', x: b.x, y: b.y,
        vx: dx / len * speed, vy: dy / len * speed, damage: dmg, radius: 11,
        life: 2.0, color: KC.WEAPONS.bird.color, target: target, homing: true,
        splash: t >= 3 ? 62 : 0, seed: rnd(0, 10), pierce: 0
      });
    }
    S.player.swing = 0.15;
    snd('bird');
    return true;
  }
  function attackMagic() {
    const lvl = S.weaponCounts.magic;
    if (lvl <= 0) return false;
    const targets = sortedTargets();
    if (!targets.length) return false;
    const t = tier(lvl);
    const beams = 1 + (t >= 2 ? 1 : 0) + (t >= 3 ? 1 : 0);
    const width = 32 + (t >= 1 ? 20 : 0);
    const dmg = weaponDamage('magic');
    const hit = new Set();
    for (let i = 0; i < beams; i++) {
      const target = targets[i % targets.length];
      const dx = target.x - S.player.x, dy = target.y - PY;
      const len = Math.hypot(dx, dy) || 1;
      const ex = S.player.x + dx / len * 2200, ey = PY + dy / len * 2200;
      S.beams.push({ x1: S.player.x, y1: PY - 35, x2: ex, y2: ey, width: width, life: 0.24, maxLife: 0.24, color: '#c792ff' });
      for (const e of aliveTargets()) {
        if (hit.has(e)) continue;
        const dist = pointSegmentDistance(e.x, e.y, S.player.x, PY - 35, ex, ey);
        if (dist <= width / 2 + e.radius) {
          hit.add(e);
          damageEnemy(e, dmg);
        }
      }
    }
    S.player.swing = 0.2;
    snd('magic');
    return true;
  }
  function pointSegmentDistance(px, py, x1, y1, x2, y2) {
    const vx = x2 - x1, vy = y2 - y1;
    const l2 = vx * vx + vy * vy;
    if (l2 === 0) return Math.hypot(px - x1, py - y1);
    let t = ((px - x1) * vx + (py - y1) * vy) / l2;
    t = clamp(t, 0, 1);
    return Math.hypot(px - (x1 + vx * t), py - (y1 + vy * t));
  }
  function updateGuardOrbs() {
    const lvl = S.weaponCounts.guard;
    if (lvl <= 0) return;
    const count = KC.orbitCount(lvl);
    const t = tier(lvl);
    const rad = 172;
    const dmg = weaponDamage('guard') * (t >= 3 ? 1.5 : 1);
    const targets = aliveTargets();
    for (const e of targets) {
      if (e.dead || (e.guardCd || 0) > 0) continue;
      for (let i = 0; i < count; i++) {
        const a = S.guardAngle + i * (Math.PI * 2 / count);
        const ox = S.player.x + Math.cos(a) * rad;
        const oy = PY + Math.sin(a) * rad * 0.82;
        if (KC.dist2(ox, oy, e.x, e.y) <= Math.pow(e.radius + 24, 2)) {
          e.guardCd = 0.42;
          damageEnemy(e, dmg);
          burst(e.x, e.y, 3, '#cfe9ff', 120, 4);
          snd('shield');
          break;
        }
      }
    }
  }

  /* ---------------- spawn ---------------- */
  function rollEnemyType() {
    const c = S.chapter;
    const weights = c <= 1 ? { goblin: 0.65, wolf: 0.20, orc: 0.10, shaman: 0.05 }
      : c <= 2 ? { goblin: 0.52, wolf: 0.20, orc: 0.18, shaman: 0.10 }
      : c <= 4 ? { goblin: 0.45, wolf: 0.20, orc: 0.22, shaman: 0.13 }
      : { goblin: 0.40, wolf: 0.20, orc: 0.25, shaman: 0.15 };
    let r = Math.random();
    for (const k of Object.keys(weights)) { r -= weights[k]; if (r <= 0) return k; }
    return 'goblin';
  }
  function spawnEnemy(type, x, yOverride) {
    const base = KC.ENEMIES[type];
    const def = Object.assign({ id: type }, base);
    const hpScale = Math.pow(1.50, S.chapter - 1);
    const dmgScale = Math.pow(1.28, S.chapter - 1);
    const xpos = x === undefined ? rnd(KC.ARENA.left + 20, KC.ARENA.right - 20) : clampX(x);
    const e = {
      def: def, type: type, isBoss: false, dead: false, exploded: false,
      x: xpos, y: yOverride === undefined ? SPAWN_Y : yOverride, baseY: yOverride === undefined ? SPAWN_Y : yOverride,
      radius: def.radius, hp: def.hp * hpScale, maxHp: def.hp * hpScale,
      dmg: def.dmg * dmgScale, speed: def.speed, xp: def.xp, gems: def.gems,
      attackTimer: rnd(0.2, 0.7), guardCd: 0, hitFlash: 0, slowT: 0, slowFactor: 1,
      stunT: 0, burnT: 0, burnDps: 0, phase: rnd(0, 6.28), shootTimer: def.ranged ? rnd(0.8, 1.6) : 0
    };
    S.enemies.push(e);
    return e;
  }
  function spawnRegularWave() {
    if (S.enemies.length >= MAX_ENEMIES) return;
    const n = S.chapter >= 4 && Math.random() < 0.35 ? 2 : 1;
    for (let i = 0; i < n; i++) spawnEnemy(rollEnemyType());
  }
  function spawnBoss() {
    const main = S.bossIndex === 2;
    const mainIdx = (S.chapter - 1) % KC.BOSSES.length;
    let def;
    if (main) def = KC.BOSSES[mainIdx];
    else {
      const others = KC.BOSSES.filter(function (_, i) { return i !== mainIdx; });
      def = others[S.bossIndex % others.length];
    }
    const hpScale = Math.pow(1.50, S.chapter - 1);
    const dmgScale = Math.pow(1.28, S.chapter - 1) * (main ? 1 : 0.82);
    const hp = def.baseHp * def.hpMult * hpScale * (main ? 1 : 0.55);
    const boss = {
      def: def, isBoss: true, elite: !main, main: main, dead: false,
      x: W / 2, y: PY - 175, radius: def.radius, hp: hp, maxHp: hp,
      dmgScale: dmgScale, phase: rnd(0, 6.28), amp: def.id === 'golem' ? 78 : 145,
      attackTimer: main ? 1.75 : 2.0, patternIdx: 0, guardCd: 0, hitFlash: 0,
      slowT: 0, slowFactor: 1, stunT: 0, burnT: 0, burnDps: 0, name: (main ? '首领 · ' : '精英 · ') + def.name
    };
    S.boss = boss;
    S.bossActive = true;
    S.warnings = [];
    showBanner(main ? '首领来袭' : '精英来袭', def.name + ' — ' + def.subtitle, 1.7);
    S.shake = Math.min(1, S.shake + 0.5);
    snd('boss');
  }
  function fireEnemyOrb(e, spread) {
    const dx = S.player.x - e.x, dy = PY - e.y;
    const ang = Math.atan2(dy, dx) + (spread || 0);
    const speed = 320;
    S.projectiles.push({
      kind: 'enemyOrb', owner: 'enemy', x: e.x, y: e.y + 18,
      vx: Math.cos(ang) * speed, vy: Math.sin(ang) * speed,
      damage: e.dmg, radius: 16, life: 4.0, color: '#b779ff'
    });
  }

  /* ---------------- boss patterns ---------------- */
  function addCircleWarning(x, y, r, dur, dmg) {
    S.warnings.push({ kind: 'circle', x: clampX(x), y: y, r: r, t: 0, dur: dur, dmg: dmg });
  }
  function doBossPattern(b) {
    const pat = b.def.patterns[b.patternIdx % b.def.patterns.length];
    b.patternIdx++;
    const dmg = b.dmgScale;
    if (pat === 'summon') {
      if (S.enemies.length < MAX_ENEMIES - 2) {
        spawnEnemy('goblin', b.x - 86, b.y + 90);
        spawnEnemy('goblin', b.x + 86, b.y + 90);
        if (b.main) spawnEnemy('wolf', b.x + rnd(-70, 70), b.y + 60);
      }
      ring(b.x, b.y + 20, 20, 'rgba(255,150,100,.7)', 230, 0.4, 4);
      burst(b.x, b.y + 30, 10, '#8bd95e', 200, 5);
      snd('summon');
    } else if (pat === 'lane') {
      const x = clampX(S.player.x + rnd(-80, 80));
      S.warnings.push({ kind: 'lane', x: x, width: 152, y1: b.y + 30, y2: H, t: 0, dur: 0.96, dmg: 21 * dmg });
      snd('warn');
    } else if (pat === 'slam') {
      addCircleWarning(S.player.x, PY - 8, 172, 0.92, 25 * dmg);
      snd('warn');
    } else if (pat === 'rocks') {
      const offs = [-176, 0, 176];
      for (const o of offs) addCircleWarning(S.player.x + o + rnd(-26, 26), PY - 10 + rnd(-40, 40), 92, 1.0, 17 * dmg);
      snd('warn');
    } else if (pat === 'lightning') {
      const spots = [S.player.x + rnd(-90, 90), rnd(120, 600), rnd(120, 600), S.player.x + rnd(-230, 230)];
      for (const x of spots) addCircleWarning(x, PY - 8, 88, 0.95, 16 * dmg);
      snd('warn');
    } else if (pat === 'fan') {
      const base = Math.atan2(PY - b.y, S.player.x - b.x);
      for (let i = -2; i <= 2; i++) {
        const dx = Math.cos(base + i * 0.17), dy = Math.sin(base + i * 0.17);
        const speed = 330;
        S.projectiles.push({ kind: 'enemyOrb', owner: 'enemy', x: b.x, y: b.y + 50, vx: dx * speed, vy: dy * speed, damage: 13 * dmg, radius: 16, life: 4.0, color: '#ba8bff' });
      }
      snd('fan');
    }
  }
  function applyWarning(w) {
    let hit = false;
    if (w.kind === 'circle') {
      if (Math.hypot(w.x - S.player.x, w.y - PY) < w.r + 22) hit = true;
      ring(w.x, w.y, w.r * 0.2, 'rgba(255,140,100,.55)', w.r * 2.2, 0.35, 4);
      burst(w.x, w.y, 9, '#ffb05a', 220, 5);
    } else if (w.kind === 'lane') {
      if (Math.abs(S.player.x - w.x) < w.width / 2 + 16 && PY > w.y1 && PY < w.y2) hit = true;
      burst(w.x, PY, 6, '#ffb05a', 200, 5);
    }
    if (hit) damagePlayer(w.dmg);
  }

  /* ---------------- update ---------------- */
  function updateWeapons(dt) {
    const aspd = aspdMult();
    for (const w of WORDER) {
      if (S.weaponCounts[w] <= 0) continue;
      if (w === 'guard') continue; // guard 是持续碰撞
      S.weaponTimers[w] -= dt;
      if (S.weaponTimers[w] > 0) continue;
      let fired = false;
      if (w === 'sword') fired = attackSword();
      else if (w === 'bow') fired = attackBow();
      else if (w === 'bird') fired = attackBird();
      else if (w === 'magic') fired = attackMagic();
      if (fired) S.weaponTimers[w] = KC.WEAPONS[w].baseCd / aspd;
      else S.weaponTimers[w] = 0.05;
      if (S.screen !== 'playing') return;
    }
  }

  function updateEnemies(dt) {
    for (const e of S.enemies) {
      if (e.dead) continue;
      e.guardCd = Math.max(0, (e.guardCd || 0) - dt);
      e.attackTimer = (e.attackTimer || 0) - dt;
      e.hitFlash = Math.max(0, (e.hitFlash || 0) - dt);
      if (e.burnT > 0) {
        e.burnT -= dt;
        damageEnemy(e, (e.burnDps || 0) * dt, { dot: true, chainAllowed: false, silent: true });
        if (e.dead) continue;
        if (e.burnT <= 0) e.burnDps = 0;
      }
      if (e.slowT > 0) {
        e.slowT -= dt;
        if (e.slowT <= 0) e.slowFactor = 1;
      }
      if (e.stunT > 0) { e.stunT -= dt; continue; }
      const slow = e.slowT > 0 ? (e.slowFactor || 1) : 1;
      const def = e.def;
      if (def.ranged) {
        if (e.y < def.stopY) e.y = Math.min(def.stopY, e.y + def.speed * slow * dt);
        e.shootTimer = (e.shootTimer || 0) - dt;
        if (e.shootTimer <= 0 && e.y >= def.stopY - 2) {
          fireEnemyOrb(e, rnd(-0.06, 0.06));
          e.shootTimer = def.attackCd;
        }
      } else {
        if (e.y < PY - 46) e.y = Math.min(PY - 46, e.y + def.speed * slow * dt);
        if (Math.hypot(e.x - S.player.x, e.y - PY) < e.radius + 48 && e.attackTimer <= 0) {
          damagePlayer(e.dmg);
          e.attackTimer = def.attackCd;
          if (S.screen !== 'playing') return;
        }
      }
      if (e.y > H + 120) e.dead = true;
    }
    S.enemies = S.enemies.filter(function (e) { return !e.dead && e.y < H + 140; });
  }

  function updateBoss(dt) {
    const b = S.boss;
    if (!b) return;
    b.guardCd = Math.max(0, (b.guardCd || 0) - dt);
    b.hitFlash = Math.max(0, (b.hitFlash || 0) - dt);
    if (b.burnT > 0) {
      b.burnT -= dt;
      damageEnemy(b, (b.burnDps || 0) * dt, { dot: true, chainAllowed: false, silent: true });
      if (b.dead || !S.boss) return;
      if (b.burnT <= 0) b.burnDps = 0;
    }
    if (b.slowT > 0) {
      b.slowT -= dt;
      if (b.slowT <= 0) b.slowFactor = 1;
    }
    b.x = W / 2 + Math.sin(S.elapsed * 0.55 + b.phase) * b.amp;
    b.y = PY - 175 + Math.sin(S.elapsed * 1.2 + b.phase) * 6;
    if (b.stunT > 0) { b.stunT -= dt; return; }
    b.attackTimer -= dt * (b.slowT > 0 ? 0.65 : 1);
    if (b.attackTimer <= 0) {
      doBossPattern(b);
      b.attackTimer = b.def.interval * (b.main ? 0.95 : 1.05) * rnd(0.9, 1.1);
    }
  }

  function updateWarnings(dt) {
    for (let i = S.warnings.length - 1; i >= 0; i--) {
      const w = S.warnings[i];
      w.t += dt;
      if (w.t >= w.dur) {
        S.warnings.splice(i, 1);
        applyWarning(w);
        if (S.screen !== 'playing') return;
      }
    }
  }

  function updateProjectiles(dt) {
    for (let i = S.projectiles.length - 1; i >= 0; i--) {
      const p = S.projectiles[i];
      p.life -= dt;
      if (p.homing) {
        let tx, ty;
        if (p.target && !p.target.dead) { tx = p.target.x; ty = p.target.y; }
        else {
          const near = sortedTargets()[0];
          if (near) { p.target = near; tx = near.x; ty = near.y; }
        }
        if (tx !== undefined) {
          const cur = Math.atan2(p.vy, p.vx);
          const want = Math.atan2(ty - p.y, tx - p.x);
          let diff = want - cur;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          const turn = 4.8 * dt;
          const a = cur + clamp(diff, -turn, turn);
          const sp = Math.hypot(p.vx, p.vy);
          p.vx = Math.cos(a) * sp; p.vy = Math.sin(a) * sp;
        }
      }
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.owner === 'player') {
        if (p.kind === 'arrow' || p.kind === 'feather') {
          const targets = aliveTargets();
          let hitAny = false;
          for (const e of targets) {
            if (e.dead) continue;
            if (KC.dist2(p.x, p.y, e.x, e.y) <= Math.pow(e.radius + p.radius, 2)) {
              damageEnemy(e, p.damage);
              if (p.splash) {
                for (const o of aliveTargets()) {
                  if (o !== e && KC.dist2(p.x, p.y, o.x, o.y) <= Math.pow(p.splash + o.radius, 2)) {
                    damageEnemy(o, p.damage * 0.5, { noCrit: true, chainAllowed: false, noEffects: true });
                  }
                }
                ring(p.x, p.y, 10, 'rgba(255,220,140,.6)', 180, 0.28, 3);
              }
              hitAny = true;
              break;
            }
          }
          if (hitAny) { S.projectiles.splice(i, 1); continue; }
        }
      } else {
        if (KC.dist2(p.x, p.y, S.player.x, PY) <= Math.pow(p.radius + 32, 2)) {
          S.projectiles.splice(i, 1);
          damagePlayer(p.damage);
          if (S.screen !== 'playing') return;
          continue;
        }
      }
      if (p.life <= 0 || p.x < -120 || p.x > W + 120 || p.y < -80 || p.y > H + 140) {
        S.projectiles.splice(i, 1);
      }
    }
  }

  function updateFx(dt) {
    for (let i = S.beams.length - 1; i >= 0; i--) {
      S.beams[i].life -= dt;
      if (S.beams[i].life <= 0) S.beams.splice(i, 1);
    }
    for (let i = S.slashes.length - 1; i >= 0; i--) {
      S.slashes[i].life -= dt;
      if (S.slashes[i].life <= 0) S.slashes.splice(i, 1);
    }
    for (let i = S.particles.length - 1; i >= 0; i--) {
      const p = S.particles[i];
      p.life -= dt;
      if (p.kind === 'ring') {
        p.r += (p.grow || 0) * dt;
      } else {
        p.x += (p.vx || 0) * dt;
        p.y += (p.vy || 0) * dt;
        p.vy += (p.gravity || 0) * dt;
        p.rot = (p.rot || 0) + (p.spin || 0) * dt;
      }
      if (p.life <= 0) S.particles.splice(i, 1);
    }
    for (let i = S.texts.length - 1; i >= 0; i--) {
      const t = S.texts[i];
      t.life -= dt;
      t.y += (t.vy || -42) * dt;
      if (t.life <= 0) S.texts.splice(i, 1);
    }
  }

  function updateHudState(dt) {
    S.player.swing = Math.max(0, S.player.swing - dt * 4.2);
    S.player.invuln = Math.max(0, S.player.invuln - dt);
    S.hurtFlash = Math.max(0, S.hurtFlash - dt * 3.5);
    S.shake = Math.max(0, S.shake - dt * 2.8);
    S.hintTimer = Math.max(0, S.hintTimer - dt);
    if (S.banner) {
      S.banner.time -= dt;
      if (S.banner.time <= 0) S.banner = null;
    }
    if (S.relics.regen) healPlayer(S.maxHp * 0.007 * dt, true);
  }

  E.update = function (dt) {
    if (!S || S.screen !== 'playing') return;
    dt = Math.min(dt || 0, 0.033);
    S.elapsed += dt;
    S.runTime += dt;
    updateHudState(dt);
    // movement
    const target = clampX(S.player.targetX);
    S.player.x += (target - S.player.x) * Math.min(1, dt * 14);
    S.player.x = clampX(S.player.x);
    S.guardAngle += dt * 2.5;
    // progress
    if (!S.bossActive) {
      const step = AUTO_SPEED * dt;
      S.progress = Math.min(KC.CHAPTER_LEN, S.progress + step);
      S.totalDistance += step;
      S.bgScroll += step * 3.4;
    } else {
      S.bgScroll += dt * 28;
    }
    // spawn boss / regular enemies
    if (!S.bossActive && S.bossIndex < 3 && S.progress >= KC.BOSS_AT[S.bossIndex]) {
      spawnBoss();
    }
    if (!S.bossActive) {
      S.spawnTimer -= dt;
      if (S.spawnTimer <= 0) {
        spawnRegularWave();
        const base = Math.max(0.62, 1.12 - (S.chapter - 1) * 0.04);
        S.spawnTimer = base * rnd(0.85, 1.18);
      }
    }
    // weapons
    updateWeapons(dt);
    if (S.screen !== 'playing') return;
    updateGuardOrbs();
    if (S.screen !== 'playing') return;
    // enemies
    updateEnemies(dt);
    if (S.screen !== 'playing') return;
    // boss
    updateBoss(dt);
    if (S.screen !== 'playing') return;
    // warnings & projectiles
    updateWarnings(dt);
    if (S.screen !== 'playing') return;
    updateProjectiles(dt);
    if (S.screen !== 'playing') return;
    updateFx(dt);
    // cleanup
    S.enemies = S.enemies.filter(function (e) { return !e.dead; });
    // overlays
    if (S.pendingLevelCards > 0) { openCardSelect('level'); return; }
    if (!S.bossActive && !S.shopDone && S.progress >= KC.SHOP_AT) { openShop(); return; }
  };

  /* ---------------- actions ---------------- */
  E.setTargetX = function (x) {
    if (!S) return;
    S.player.targetX = clampX(x);
  };

  E.showTitle = function () {
    S = emptyState();
    S.screen = 'title';
    S.uiVersion++;
  };

  E.startRun = function () {
    S = newRunState();
    S.screen = 'card';
    S.cardContext = 'starter';
    S.choices = generateChoices('starter');
    S.uiVersion++;
    snd('start');
  };

  E.beginPlay = function () {
    S.screen = 'playing';
    S.cardContext = null;
    S.choices = [];
    S.hintTimer = 9;
    S.spawnTimer = 0.6;
    showBanner('出发！', '左右拖动 / 方向键移动，武器会自动攻击', 1.7);
    S.uiVersion++;
    snd('start');
  };

  E.pickChoice = function (index) {
    if (!S || S.screen !== 'card') return;
    const ch = S.choices[index];
    if (!ch) return;
    const ctx = S.cardContext;
    applyChoice(ch);
    S.choices = [];
    if (ctx === 'starter') {
      E.beginPlay();
    } else {
      S.pendingLevelCards = Math.max(0, S.pendingLevelCards - 1);
      S.cardContext = null;
      if (S.pendingLevelCards > 0) openCardSelect('level');
      else { S.screen = 'playing'; S.uiVersion++; }
    }
  };

  E.buyShop = function (index) {
    if (!S || S.screen !== 'shop') return false;
    const ch = S.shopChoices[index];
    if (!ch || ch.sold) return false;
    if (S.gems < ch.cost) { snd('deny'); return false; }
    S.gems -= ch.cost;
    ch.sold = true;
    applyChoice(ch);
    S.uiVersion++;
    return true;
  };

  E.skipShop = function () {
    if (!S || S.screen !== 'shop') return;
    S.shopChoices = [];
    S.screen = 'playing';
    S.uiVersion++;
  };

  E.continueChapter = function () {
    if (!S || S.screen !== 'chapter') return;
    if (S.chapter >= CHAPTERS) { recordResult('victory'); return; }
    S.chapter++;
    S.progress = 0; S.bossIndex = 0; S.boss = null; S.bossActive = false;
    S.shopDone = false; S.enemies = []; S.projectiles = []; S.warnings = [];
    S.beams = []; S.slashes = []; S.spawnTimer = 0.8;
    S.choices = []; S.shopChoices = []; S.cardContext = null;
    S.player.x = W / 2; S.player.targetX = W / 2; S.player.invuln = 0.6;
    if (S.relics.bulwark) healPlayer(S.maxHp * 0.08);
    const season = KC.SEASONS[(S.chapter - 1) % 4];
    showBanner('第 ' + S.chapter + ' 章', season.title, 1.8);
    S.screen = 'playing';
    S.uiVersion++;
    if (S.pendingLevelCards > 0) openCardSelect('level');
    snd('chapter');
  };

  E.endRun = function (reason) { recordResult(reason || 'retire'); };

  function recordResult(reason) {
    if (!S || S.screen === 'result') return;
    const bestBefore = KC.loadStore('best', { score: 0, chapter: 0 });
    const bonus = reason === 'victory' ? 5000 : 0;
    const score = Math.floor(S.totalDistance) + S.kills * 5 + Math.floor(S.gems) * 2 + S.chapter * 800 + S.level * 40 + bonus;
    const best = score > (bestBefore.score || 0);
    if (best) {
      KC.saveStore('best', { score: score, chapter: S.chapter, level: S.level, kills: S.kills, time: Math.round(S.runTime) });
    }
    S.result = {
      reason: reason,
      score: score, best: best,
      bestScore: Math.max(score, bestBefore.score || 0),
      chapter: S.chapter, cleared: S.chapterCleared,
      kills: S.kills, gems: Math.floor(S.gems), level: S.level, time: Math.round(S.runTime)
    };
    S.screen = 'result';
    S.choices = []; S.shopChoices = []; S.cardContext = null; S.banner = null;
    S.uiVersion++;
    snd('end');
  }

  /* ---------------- debug hooks for testing ---------------- */
  E.debug = {
    killBoss: function () { if (S && S.boss) damageEnemy(S.boss, 1e12, { noCrit: true, chainAllowed: false, silent: true }); },
    setProgress: function (v) { if (S) S.progress = v; },
    addGems: function (n) { if (S) S.gems += n; },
    addXp: function (n) { if (S) gainXp(n); },
    openShop: function () { if (S && S.screen === 'playing' && !S.bossActive) openShop(); },
    forceBoss: function () { if (S && S.screen === 'playing' && !S.bossActive) spawnBoss(); },
    giveCard: function (w, e) { if (S && S.weaponCounts[w] < 10 && KC.WEAPONS[w] && KC.ELEMENTS[e]) applyChoice(makeWeaponChoice(w, e, 0)); },
    giveRelic: function (id) { if (S && !S.relics[id]) { S.relics[id] = true; applyRelicEffect(id); S.uiVersion++; } },
    spawnEnemy: function (id, x, y) { if (S && S.screen === 'playing' && KC.ENEMIES[id]) return spawnEnemy(id, x, y); }
  };

  E.showTitle();
})();

/* 王冠与部落 — ui.js
 * DOM 交互、输入、音效与主循环。
 */
(function () {
  'use strict';
  const KC = window.KC;
  const W = KC.W, H = KC.H;
  const $ = function (id) { return document.getElementById(id); };
  const E = KC.Engine;

  const canvas = $('game');
  const ctx = canvas.getContext('2d');
  const UI = KC.UI = KC.UI || {};
  UI.paused = false;
  UI.helpOpen = false;
  UI.soundOn = KC.loadStore('sound', true) !== false;
  UI.drag = { active: false, id: null };
  const keys = Object.create(null);
  let lastTime = 0;
  let lastUiVersion = -1;
  let lastScreen = '';
  let hurtOpacity = -1;
  let audioCtx = null;
  const lastSfx = Object.create(null);

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function setText(el, text) {
    text = String(text);
    if (el.textContent !== text) el.textContent = text;
  }
  function setWidth(el, pct) {
    const s = Math.max(0, Math.min(100, pct)).toFixed(1) + '%';
    if (el.style.width !== s) el.style.width = s;
  }
  function setClass(el, name, on) { el.classList.toggle(name, !!on); }
  function fmtInt(n) { return Math.round(n).toLocaleString('en-US'); }
  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec));
    const m = Math.floor(sec / 60), s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  /* ---------------- canvas sizing ---------------- */
  function fitCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  fitCanvas();
  window.addEventListener('resize', fitCanvas);

  /* ---------------- audio ---------------- */
  function initAudio() {
    if (audioCtx) {
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
    } catch (e) { audioCtx = null; }
  }
  function tone(freq, freq2, dur, type, vol, delay, ac) {
    if (!ac) return;
    try {
      const t0 = ac.currentTime + (delay || 0);
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(Math.max(20, freq), t0);
      if (freq2 && freq2 !== freq) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq2), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.04, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t0);
      o.stop(t0 + dur + 0.03);
    } catch (e) { /* audio is optional */ }
  }
  function arp(freqs, dur, type, vol, gap) {
    if (!audioCtx) return;
    freqs.forEach(function (f, i) { tone(f, f, dur, type, vol, i * (gap || 0.09), audioCtx); });
  }
  KC.sfx = function (name) {
    if (!UI.soundOn || !audioCtx) return;
    const now = (window.performance && performance.now) ? performance.now() : Date.now();
    const throttle = name === 'slash' || name === 'shield' ? 55 : 75;
    if (lastSfx[name] && now - lastSfx[name] < throttle) return;
    lastSfx[name] = now;
    const ac = audioCtx;
    switch (name) {
      case 'slash': tone(640, 180, 0.09, 'sawtooth', 0.035, 0, ac); break;
      case 'bow': tone(720, 1200, 0.075, 'triangle', 0.03, 0, ac); break;
      case 'bird': tone(980, 1400, 0.06, 'triangle', 0.018, 0, ac); break;
      case 'magic': tone(240, 980, 0.16, 'sine', 0.03, 0, ac); break;
      case 'shield': tone(320, 250, 0.05, 'square', 0.015, 0, ac); break;
      case 'kill': tone(260, 430, 0.07, 'square', 0.022, 0, ac); break;
      case 'level': arp([523, 659, 784], 0.1, 'triangle', 0.03, 0.08); break;
      case 'hurt': tone(190, 70, 0.16, 'sawtooth', 0.045, 0, ac); break;
      case 'revive': arp([392, 523, 659, 784], 0.16, 'triangle', 0.035, 0.11); break;
      case 'boss': tone(110, 62, 0.45, 'sawtooth', 0.045, 0, ac); tone(146, 80, 0.4, 'square', 0.02, 0.03, ac); break;
      case 'bossDown': tone(280, 70, 0.4, 'sawtooth', 0.045, 0, ac); break;
      case 'chapterClear': arp([392, 523, 659, 784, 1046], 0.15, 'triangle', 0.035, 0.12); break;
      case 'chapter': tone(330, 440, 0.18, 'triangle', 0.03, 0, ac); tone(440, 660, 0.22, 'triangle', 0.025, 0.1, ac); break;
      case 'start': arp([392, 523, 659], 0.1, 'triangle', 0.03, 0.08); break;
      case 'card': tone(660, 880, 0.08, 'sine', 0.025, 0, ac); break;
      case 'deny': tone(140, 105, 0.12, 'square', 0.03, 0, ac); break;
      case 'end': tone(220, 110, 0.5, 'sawtooth', 0.04, 0, ac); break;
      case 'warn': tone(180, 180, 0.09, 'square', 0.03, 0, ac); tone(180, 180, 0.09, 'square', 0.03, 0.13, ac); break;
      case 'summon': tone(90, 52, 0.22, 'sawtooth', 0.035, 0, ac); break;
      case 'fan': tone(500, 150, 0.17, 'triangle', 0.025, 0, ac); break;
      case 'chain': tone(1200, 300, 0.15, 'sawtooth', 0.025, 0, ac); break;
      default: break;
    }
  };
  function setSound(on) {
    UI.soundOn = !!on;
    KC.saveStore('sound', UI.soundOn);
    if (UI.soundOn) { initAudio(); KC.sfx('card'); }
    setText($('btnSoundTitle'), '音效：' + (UI.soundOn ? '开' : '关'));
    setText($('btnSoundPause'), '音效：' + (UI.soundOn ? '开' : '关'));
  }

  /* ---------------- overlay builders ---------------- */
  function statGrid(items) {
    return items.map(function (it) {
      return '<div class="stat"><b>' + esc(it[1]) + '</b><span>' + esc(it[0]) + '</span></div>';
    }).join('');
  }
  function choiceHTML(ch, index, isShop) {
    const icons = '<span class="choice-icon ' + (ch.type === 'weapon' ? 'weapon' : 'relic') + '">' + KC.icon(ch.icon) + '</span>' +
      (ch.icon2 ? '<span class="choice-icon element">' + KC.icon(ch.icon2) + '</span>' : '');
    let cost;
    let disabled = '';
    let extra = '';
    if (isShop) {
      if (ch.sold) { cost = '<span class="choice-cost">已售出</span>'; disabled = ' disabled'; extra = ' sold'; }
      else {
        const cant = ch.cost > E.S.gems;
        cost = '<span class="choice-cost ' + (cant ? 'cant' : '') + '">' + KC.icon('gem') + esc(ch.cost) + '</span>';
        if (cant) { disabled = ' disabled'; extra = ' cant'; }
      }
    } else {
      cost = '<span class="choice-cost">选择</span>';
    }
    return '<button type="button" class="choice' + extra + '" data-index="' + index + '"' + disabled + '>' +
      '<span class="choice-icons">' + icons + '</span>' +
      '<span class="choice-body">' +
      '<span class="choice-head"><span class="choice-name">' + esc(ch.name) + '</span><span class="choice-tag">' + esc(ch.tag) + '</span></span>' +
      '<span class="choice-desc">' + esc(ch.desc) + '</span>' +
      '<span class="choice-meta">' + esc(ch.meta) + '</span>' +
      '</span>' + cost + '</button>';
  }
  function buildChoices() {
    const S = E.S;
    const list = $('cardList');
    if (S.cardContext === 'starter') {
      setText($('cardTitle'), '选择开局战旗');
      setText($('cardSub'), '免费选择一张武器卡，立即加入你的卡组');
    } else {
      setText($('cardTitle'), '升级！选择一张卡牌');
      setText($('cardSub'), '等级 ' + S.level + (S.pendingLevelCards > 1 ? ' · 还有 ' + S.pendingLevelCards + ' 次选择' : '') + ' · 卡牌会立刻生效');
    }
    list.innerHTML = S.choices.map(function (c, i) { return choiceHTML(c, i, false); }).join('') || '<p class="sub">没有可用卡牌</p>';
  }
  function buildShop() {
    const S = E.S;
    setText($('shopGems'), '宝石 ' + Math.floor(S.gems));
    $('shopList').innerHTML = S.shopChoices.map(function (c, i) { return choiceHTML(c, i, true); }).join('') || '<p class="sub">补给站暂时空了</p>';
  }
  function buildChapter() {
    const S = E.S;
    setText($('chapterTitle'), S.chapter >= 20 ? '远征完成' : '章节完成');
    setText($('chapterSub'), S.chapter >= 20 ? '王冠与部落的故事，传遍了整片大陆。' : '王国的道路又向前延伸了一段。');
    $('chapterStats').innerHTML = statGrid([
      ['完成章节', '第 ' + S.chapter + ' 章'],
      ['用时', fmtTime(S.runTime)],
      ['击杀', fmtInt(S.kills)],
      ['等级', 'Lv.' + S.level],
      ['宝石', fmtInt(Math.floor(S.gems))],
      ['武器', KC.WEAPON_ORDER.filter(function (w) { return S.weaponCounts[w] > 0; }).length + ' / 5']
    ]);
    setText($('btnNextChapter'), S.chapter >= 20 ? '完成远征' : '继续深入');
  }
  function buildResult() {
    const S = E.S, r = S.result;
    if (!r) return;
    let title = '本局结束', sub = '';
    if (r.reason === 'victory') { title = '王国统一'; sub = '你走完了二十章远征，成为传说中的骑士。'; }
    else if (r.reason === 'retire') { title = '凯旋而归'; sub = '你带着战利品回到了营地，下一段故事仍在等待。'; }
    else { title = '倒在了第 ' + r.chapter + ' 章'; sub = '整备旗鼓，再向王座发起冲锋。'; }
    if (r.best) sub += ' 新纪录！';
    setText($('resultTitle'), title);
    setText($('resultSub'), sub);
    $('resultStats').innerHTML = statGrid([
      ['本局分数', fmtInt(r.score)],
      ['抵达章节', '第 ' + r.chapter + ' 章'],
      ['击杀', fmtInt(r.kills)],
      ['等级', 'Lv.' + r.level],
      ['宝石', fmtInt(r.gems)],
      ['用时', fmtTime(r.time)],
      ['历史最佳', fmtInt(r.bestScore)]
    ]);
  }
  function buildTitle() {
    const best = KC.loadStore('best', { score: 0, chapter: 0 });
    const line = best && best.score > 0
      ? '最佳战绩：第 ' + (best.chapter || 1) + ' 章 · ' + fmtInt(best.score) + ' 分'
      : '尚未出征 · 第一面战旗等待你的名字';
    setText($('bestLine'), line);
  }
  function buildSynergy() {
    const S = E.S;
    const row = $('synergyRow');
    const ws = { sword: '剑', bow: '弓', guard: '盾', bird: '鹰', magic: '法' };
    const es = { fire: '火', water: '水', wind: '风', earth: '土' };
    const items = [];
    for (const w of KC.WEAPON_ORDER) {
      const n = S.weaponCounts[w] || 0;
      items.push('<span class="syn' + (KC.tier(n) > 0 ? ' on' : '') + '">' + KC.icon(KC.WEAPONS[w].icon) + '<span class="syn-l">' + ws[w] + '</span><span class="syn-n">' + n + '</span></span>');
    }
    for (const e of KC.ELEMENT_ORDER) {
      const n = S.elementCounts[e] || 0;
      items.push('<span class="syn' + (KC.tier(n) > 0 ? ' on' : '') + '">' + KC.icon(KC.ELEMENTS[e].icon) + '<span class="syn-l">' + es[e] + '</span><span class="syn-n">' + n + '</span></span>');
    }
    row.innerHTML = items.join('');
  }
  function updatePauseText() {
    const S = E.S;
    if (!S) return;
    setText($('pauseSub'), '第 ' + S.chapter + ' 章 · 休息一下');
    setText($('btnSoundPause'), '音效：' + (UI.soundOn ? '开' : '关'));
    setText($('btnSoundTitle'), '音效：' + (UI.soundOn ? '开' : '关'));
  }

  /* ---------------- sync ---------------- */
  function sync() {
    const S = E.S;
    if (!S) return;
    if (S.screen !== 'playing') UI.paused = false;
    if (S.screen === 'result') UI.helpOpen = false;
    const screen = S.screen;

    $('title').classList.toggle('hidden', screen !== 'title');
    $('help').classList.toggle('hidden', !UI.helpOpen);
    $('pause').classList.toggle('hidden', !(UI.paused && screen === 'playing' && !UI.helpOpen));
    $('card').classList.toggle('hidden', screen !== 'card');
    $('shop').classList.toggle('hidden', screen !== 'shop');
    $('chapter').classList.toggle('hidden', screen !== 'chapter');
    $('result').classList.toggle('hidden', screen !== 'result');
    $('hud').classList.toggle('hidden', !(screen === 'playing' || screen === 'card' || screen === 'shop'));
    $('hint').classList.toggle('hidden', !(screen === 'playing' && S.hintTimer > 0 && !UI.paused && !UI.helpOpen));
    if (screen === 'playing') $('hint').style.opacity = String(Math.min(1, S.hintTimer * 1.8));

    // dynamic HUD values
    setWidth($('hpFill'), S.hp / S.maxHp * 100);
    setWidth($('shieldFill'), S.shield / S.maxHp * 100);
    setText($('hpText'), Math.ceil(Math.max(0, S.hp)) + ' / ' + S.maxHp);
    setWidth($('xpFill'), S.xp / S.xpNext * 100);
    setText($('lvlText'), 'Lv.' + S.level);
    setText($('gemText'), fmtInt(Math.floor(S.gems)));
    setText($('chapterText'), '第 ' + S.chapter + ' 章');
    setWidth($('progressFill'), S.progress / KC.CHAPTER_LEN * 100);
    const boss = S.boss;
    $('bossBar').classList.toggle('hidden', !boss);
    if (boss) {
      setText($('bossName'), boss.name);
      setWidth($('bossFill'), boss.hp / boss.maxHp * 100);
    }
    const ho = Math.max(0, Math.min(0.58, (S.hurtFlash || 0) * 1.9));
    if (Math.abs(ho - hurtOpacity) > 0.005) { hurtOpacity = ho; $('hurtFlash').style.opacity = String(ho); }

    const needRebuild = (S.uiVersion !== lastUiVersion) || (screen !== lastScreen);
    if (needRebuild) {
      lastUiVersion = S.uiVersion;
      lastScreen = screen;
      buildSynergy();
      buildTitle();
      updatePauseText();
      if (screen === 'card') buildChoices();
      if (screen === 'shop') buildShop();
      if (screen === 'chapter') buildChapter();
      if (screen === 'result') buildResult();
    }
  }
  UI.sync = sync;

  /* ---------------- UI actions ---------------- */
  function startGame() {
    initAudio();
    E.startRun();
    UI.paused = false; UI.helpOpen = false;
    sync();
  }
  function pauseGame() {
    const S = E.S;
    if (!S || S.screen !== 'playing' || UI.helpOpen) return;
    UI.paused = true;
    updatePauseText();
    sync();
  }
  function resumeGame() {
    UI.paused = false;
    sync();
  }
  function openHelp() {
    UI.helpOpen = true;
    sync();
  }
  function closeHelp() {
    UI.helpOpen = false;
    sync();
  }
  function endRunFromPause() {
    UI.paused = false; UI.helpOpen = false;
    E.endRun('retire');
    sync();
  }
  function pickCard(index) {
    if (E.S.screen !== 'card' || UI.paused || UI.helpOpen) return;
    E.pickChoice(index);
    sync();
  }
  function buyShop(index) {
    if (E.S.screen !== 'shop' || UI.paused || UI.helpOpen) return;
    if (E.buyShop(index)) sync();
  }

  /* ---------------- event wiring ---------------- */
  $('btnStart').addEventListener('click', startGame);
  $('btnHelpTitle').addEventListener('click', openHelp);
  $('btnSoundTitle').addEventListener('click', function () { setSound(!UI.soundOn); });
  $('btnPause').addEventListener('click', pauseGame);
  $('btnResume').addEventListener('click', resumeGame);
  $('btnHelpPause').addEventListener('click', openHelp);
  $('btnSoundPause').addEventListener('click', function () { setSound(!UI.soundOn); updatePauseText(); });
  $('btnEndRun').addEventListener('click', endRunFromPause);
  $('btnHelpClose').addEventListener('click', closeHelp);
  $('cardList').addEventListener('click', function (e) {
    const btn = e.target.closest ? e.target.closest('button.choice') : null;
    if (btn) pickCard(parseInt(btn.getAttribute('data-index'), 10));
  });
  $('shopList').addEventListener('click', function (e) {
    const btn = e.target.closest ? e.target.closest('button.choice') : null;
    if (btn) buyShop(parseInt(btn.getAttribute('data-index'), 10));
  });
  $('btnShopContinue').addEventListener('click', function () { if (E.S.screen === 'shop') { E.skipShop(); sync(); } });
  $('btnNextChapter').addEventListener('click', function () { if (E.S.screen === 'chapter') { E.continueChapter(); sync(); } });
  $('btnEndChapter').addEventListener('click', function () { if (E.S.screen === 'chapter') { E.endRun('retire'); sync(); } });
  $('btnAgain').addEventListener('click', startGame);
  $('btnResultTitle').addEventListener('click', function () {
    UI.paused = false; UI.helpOpen = false;
    E.showTitle();
    sync();
  });

  /* ---------------- pointer input ---------------- */
  function pointerToX(e) {
    const r = canvas.getBoundingClientRect();
    return (e.clientX - r.left) / Math.max(1, r.width) * W;
  }
  canvas.addEventListener('pointerdown', function (e) {
    const S = E.S;
    initAudio();
    if (!S || S.screen !== 'playing' || UI.paused || UI.helpOpen) return;
    e.preventDefault();
    UI.drag.active = true; UI.drag.id = e.pointerId;
    if (canvas.setPointerCapture) { try { canvas.setPointerCapture(e.pointerId); } catch (err) {} }
    E.setTargetX(pointerToX(e));
  });
  canvas.addEventListener('pointermove', function (e) {
    if (!UI.drag.active || e.pointerId !== UI.drag.id) return;
    const S = E.S;
    if (!S || S.screen !== 'playing' || UI.paused || UI.helpOpen) return;
    e.preventDefault();
    E.setTargetX(pointerToX(e));
  });
  function endPointer(e) {
    if (e && UI.drag.id !== null && e.pointerId !== UI.drag.id) return;
    UI.drag.active = false; UI.drag.id = null;
  }
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);
  canvas.addEventListener('lostpointercapture', function () { UI.drag.active = false; UI.drag.id = null; });
  canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });

  /* ---------------- keyboard ---------------- */
  function keyDir(k) {
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') return 'left';
    if (k === 'ArrowRight' || k === 'd' || k === 'D') return 'right';
    return null;
  }
  window.addEventListener('keydown', function (e) {
    const S = E.S;
    if (!S) return;
    const tag = e.target && e.target.tagName ? e.target.tagName : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    const dir = keyDir(e.key);
    if (dir) {
      keys[dir] = true;
      if (S.screen === 'playing') e.preventDefault();
      return;
    }
    if (e.key === 'Escape') {
      if (UI.helpOpen) closeHelp();
      else if (S.screen === 'playing') { if (UI.paused) resumeGame(); else pauseGame(); }
      return;
    }
    if (e.key === 'm' || e.key === 'M') { setSound(!UI.soundOn); updatePauseText(); return; }
    if (e.repeat) return;
    if (S.screen === 'title' && !UI.helpOpen && (e.key === 'Enter' || e.key === ' ')) {
      if (tag === 'BUTTON') return;
      e.preventDefault(); startGame(); return;
    }
    if ((e.key === '1' || e.key === '2' || e.key === '3') && !UI.paused && !UI.helpOpen) {
      const i = parseInt(e.key, 10) - 1;
      if (S.screen === 'card') pickCard(i);
      else if (S.screen === 'shop') buyShop(i);
    }
  });
  window.addEventListener('keyup', function (e) {
    const dir = keyDir(e.key);
    if (dir) keys[dir] = false;
  });
  window.addEventListener('blur', function () { keys.left = false; keys.right = false; UI.drag.active = false; UI.drag.id = null; });

  /* ---------------- main loop ---------------- */
  function tick(now) {
    const dt = Math.min(0.033, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;
    const S = E.S;
    if (S) {
      if (S.screen === 'playing' && !UI.paused && !UI.helpOpen) {
        if (keys.left || keys.right) {
          const dir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
          if (dir) E.setTargetX(S.player.targetX + dir * 860 * dt);
        }
        E.update(dt);
      }
      KC.Renderer.draw(ctx, E.S, now / 1000);
      sync();
    }
    requestAnimationFrame(tick);
  }

  /* ---------------- boot ---------------- */
  setText($('btnSoundTitle'), '音效：' + (UI.soundOn ? '开' : '关'));
  setText($('btnSoundPause'), '音效：' + (UI.soundOn ? '开' : '关'));
  E.showTitle();
  sync();
  lastTime = performance.now();
  requestAnimationFrame(tick);
})();
