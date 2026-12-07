/* 脸型换发型 —— 单页 Canvas 小工具，全部图形由代码绘制，无外部素材 */
(function () {
  'use strict';

  var CW = 360, CH = 440, CX = 180;

  var SKIN = { base: '#F8D9C2', mid: '#F2C9AE', shade: '#E7B294', line: '#D89B7C' };
  var TOP = '#C9C3DC';
  var TOP2 = '#B7AFD0';

  var GEO = {
    oval:    { fw: 56, cw: 68, jw: 48, chinW: 18, top: 104, cy: 196, jaw: 262, chin: 302 },
    round:   { fw: 60, cw: 71, jw: 57, chinW: 25, top: 110, cy: 200, jaw: 258, chin: 288 },
    square:  { fw: 61, cw: 70, jw: 63, chinW: 34, top: 104, cy: 196, jaw: 266, chin: 296 },
    long:    { fw: 50, cw: 60, jw: 45, chinW: 17, top: 92,  cy: 200, jaw: 280, chin: 324 },
    heart:   { fw: 66, cw: 72, jw: 38, chinW: 12, top: 102, cy: 192, jaw: 268, chin: 314 },
    diamond: { fw: 48, cw: 74, jw: 39, chinW: 13, top: 106, cy: 196, jaw: 270, chin: 310 }
  };

  var FACES = [
    { id: 'oval', name: '鹅蛋脸', tips: ['最百搭的一张脸', '重点不是遮，是别压住轮廓', '发色和长度都可以放开试'] },
    { id: 'round', name: '圆脸', tips: ['目标是把脸往下、往窄拉', '发根必须蓬，别贴头皮', '别用齐刘海把额头盖平'] },
    { id: 'square', name: '方脸', tips: ['柔化下颌角，别去强调它', '发尾避开下颌那条横线', '中分、侧分都行，鬓角留一点'] },
    { id: 'long', name: '长脸', tips: ['横向加宽，纵向别再拉长', '刘海很好用，放心留', '避开中分长直发和高扎'] },
    { id: 'heart', name: '心形脸', tips: ['额头宽、下巴尖，重点是平衡', '下巴两侧留一点发量', '额头别整个露出来'] },
    { id: 'diamond', name: '菱形脸', tips: ['颧骨最宽，想办法柔化它', '鬓角和颧骨附近要有碎发', '别贴头皮，也别全梳上去'] }
  ];

  var HAIR = [
    { id: 'ink', name: '墨黑', base: '#2E2836', hi: '#4E4759', sh: '#1B1722' },
    { id: 'chest', name: '栗棕', base: '#6E4A36', hi: '#9A6B4C', sh: '#4C3022' },
    { id: 'milk', name: '奶茶', base: '#AE8461', hi: '#CEA586', sh: '#876345' }
  ];

  /* ---------- 画头发的公共形状 ---------- */
  function headCap(padX, dip) {
    var g = G, t = g.top, L = CX - g.cw - padX, R = CX + g.cw + padX;
    var topY = t - 42;
    ctx.beginPath();
    ctx.moveTo(L, t + 76);
    ctx.bezierCurveTo(L - 7, topY + 16, CX - g.cw * 0.46, topY, CX, topY);
    ctx.bezierCurveTo(CX + g.cw * 0.46, topY, R + 7, topY + 16, R, t + 76);
    ctx.bezierCurveTo(CX + g.fw * 0.80, t + 26 + dip, CX - g.fw * 0.80, t + 26 + dip, L, t + 76);
    ctx.closePath();
    ctx.fill();
  }

  /* 两侧长发：从头顶垂到 len 的两片发束，中间露脖子 */
  function locks(len, w, flare, taper) {
    var g = G, t = g.top - 14;
    for (var s = -1; s <= 1; s += 2) {
      var xo = CX + s * (g.cw + w);
      var xi = CX + s * (g.cw - 6);
      var top = t + 40;
      ctx.beginPath();
      ctx.moveTo(xi, top);
      ctx.bezierCurveTo(xo - s * 4, g.cy - 56, xo + s * flare, len - 74, xo - s * (taper || 6), len);
      ctx.quadraticCurveTo(CX + s * (g.cw * 0.62), len + 24, xi, len - 56);
      ctx.bezierCurveTo(xi - s * 4, g.cy + 26, xi - s * 8, g.cy - 44, xi, top);
      ctx.closePath();
      ctx.fill();
    }
  }

  function lockWaves(len, w) {
    var g = G;
    for (var s = -1; s <= 1; s += 2) {
      for (var i = 0; i < 3; i++) {
        var y = g.cy + 22 + i * 48;
        if (y > len - 20) break;
        var x = CX + s * (g.cw + w - 2) + s * (i % 2 ? 9 : -3);
        ctx.beginPath();
        ctx.arc(x, y, 25 - i * 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  /* 中分：两片贴着太阳穴垂下来的帘子，中间留倒三角的额头 */
  function centerPart(flare, drop) {
    var g = G, t = g.top - 8;
    for (var s = -1; s <= 1; s += 2) {
      ctx.beginPath();
      ctx.moveTo(CX + s * 4, t - 10);
      ctx.bezierCurveTo(CX + s * g.fw * 0.70, t - 14, CX + s * (g.fw + 5), t + 30, CX + s * (g.fw + flare), t + drop);
      ctx.quadraticCurveTo(CX + s * g.fw * 0.62, t + drop - 32, CX + s * g.fw * 0.68, t + 56);
      ctx.bezierCurveTo(CX + s * g.fw * 0.54, t + 32, CX + s * g.fw * 0.24, t + 6, CX + s * 4, t - 10);
      ctx.closePath();
      ctx.fill();
    }
  }

  /* 齐刘海：一片带弧度的厚帘子 */
  function fullBangs(drop) {
    var g = G, t = g.top - 8, y = g.top + drop;
    ctx.beginPath();
    ctx.moveTo(CX - g.fw - 8, t + 26);
    ctx.bezierCurveTo(CX - g.fw * 0.55, t + 2, CX + g.fw * 0.55, t + 2, CX + g.fw + 8, t + 26);
    ctx.bezierCurveTo(CX + g.fw * 0.90, y - 12, CX + g.fw * 0.62, y + 6, CX + g.fw * 0.33, y - 6);
    ctx.bezierCurveTo(CX + g.fw * 0.14, y + 10, CX - g.fw * 0.14, y + 10, CX - g.fw * 0.33, y - 6);
    ctx.bezierCurveTo(CX - g.fw * 0.62, y + 6, CX - g.fw * 0.90, y - 12, CX - g.fw - 8, t + 26);
    ctx.closePath();
    ctx.fill();
  }

  /* 空气刘海：五缕长短不一的碎发，中间透气 */
  function airBangs() {
    var g = G, t = g.top - 8;
    fullBangs(50);
    ctx.save();
    ctx.fillStyle = SKIN.base;
    for (var i = -1; i <= 1; i++) {
      var x = CX + i * g.fw * 0.46;
      ctx.beginPath();
      ctx.moveTo(x - 1.7, g.top + 12);
      ctx.lineTo(x + 1.7, g.top + 12);
      ctx.quadraticCurveTo(x + 3.2, g.top + 38, x, g.top + 50);
      ctx.quadraticCurveTo(x - 3.2, g.top + 38, x - 1.7, g.top + 12);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  /* 侧分：一大片斜着盖过额头 */
  function sideSwept(dir) {
    var g = G, t = g.top - 8;
    var px = CX - dir * g.fw * 0.42;
    ctx.beginPath();
    ctx.moveTo(px, t - 12);
    ctx.bezierCurveTo(px + dir * g.fw * 0.55, t - 18, CX + dir * (g.fw + 6), t + 26, CX + dir * (g.fw + 2), t + 100);
    ctx.bezierCurveTo(CX + dir * g.fw * 0.90, t + 56, CX + dir * g.fw * 0.52, t + 44, px + dir * g.fw * 0.18, t + 28);
    ctx.closePath();
    ctx.fill();
  }

  /* 八字刘海：中间开缝，两侧向外翻 */
  function curtainBangs(flare) {
    var g = G, t = g.top - 8;
    for (var s = -1; s <= 1; s += 2) {
      ctx.beginPath();
      ctx.moveTo(CX + s * 8, t - 10);
      ctx.bezierCurveTo(CX + s * g.fw * 0.56, t - 12, CX + s * (g.fw + 4), t + 34, CX + s * (g.fw + flare), t + 98);
      ctx.quadraticCurveTo(CX + s * g.fw * 0.56, t + 62, CX + s * g.fw * 0.34, t + 52);
      ctx.bezierCurveTo(CX + s * g.fw * 0.18, t + 28, CX + s * 11, t + 2, CX + s * 8, t - 10);
      ctx.closePath();
      ctx.fill();
    }
  }

  function ponyTail() {
    var g = G;
    ctx.beginPath();
    ctx.moveTo(CX + g.fw * 0.42, g.top - 36);
    ctx.bezierCurveTo(CX + g.cw + 44, g.top - 30, CX + g.cw + 80, g.top + 54, CX + g.cw + 62, g.chin + 26);
    ctx.bezierCurveTo(CX + g.cw + 56, g.chin + 70, CX + g.cw + 24, g.chin + 78, CX + g.cw + 16, g.chin + 38);
    ctx.bezierCurveTo(CX + g.cw + 40, g.top + 70, CX + g.cw + 12, g.top + 4, CX + g.fw * 0.26, g.top - 20);
    ctx.closePath();
    ctx.fill();
  }

  function ponyTie() {
    var g = G;
    ctx.save();
    ctx.fillStyle = C.sh;
    ctx.beginPath();
    ctx.ellipse(CX + g.fw * 0.52, g.top - 30, 7, 12, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function bunBall() {
    var g = G;
    ctx.beginPath();
    ctx.ellipse(CX + 4, g.top - 48, 34, 29, 0.10, 0, Math.PI * 2);
    ctx.fill();
  }

  /* ---------- 十款发型 ---------- */
  var STYLES = [
    {
      id: 'longStraight', name: '中分长直发', len: '长发', care: '好打理', kind: '长直',
      back: function () { locks(404, 23, 6); headCap(21, 4); },
      front: function () { centerPart(12, 104); },
      say: {
        g: '中分把额头一分为二，两条竖线顺着脸颊压下去，整张脸跟着往下拉长、显瘦。',
        a: '能戴，但发根一定要吹蓬，贴头皮的直发会把脸横向摊开。',
        r: '中分加长直发会在颧骨到下巴之间画出两条竖线，脸越长越明显，先避开这款。'
      }
    },
    {
      id: 'wavy', name: '大波浪长卷', len: '长发', care: '费点心', kind: '卷发',
      back: function () { locks(406, 27, 14); lockWaves(406, 27); headCap(27, 6); },
      front: function () { curtainBangs(15); },
      say: {
        g: '卷度从耳下才开始，肩上的蓬松感横向撑开，脸的轮廓被软软地包住。',
        a: '可以，但别选小卷，大卷更稳，也更好打理。',
        r: '这款几乎没有雷区。'
      }
    },
    {
      id: 'lob', name: '锁骨发', len: '中长', care: '好打理', kind: '微卷',
      back: function () { locks(352, 21, 16); headCap(20, 6); },
      front: function () { centerPart(13, 100); },
      say: {
        g: '发尾停在锁骨，正好切在脸最宽处的下方，脖子显长，脸跟着显小。',
        a: '可以，发尾留一点内扣更好看，直直垂着会显塌。',
        r: '这款几乎没有雷区。'
      }
    },
    {
      id: 'bob', name: '法式短波波', len: '短发', care: '一般', kind: '内扣',
      back: function () { locks(316, 19, 13, 13); headCap(18, 2); },
      front: function () { fullBangs(56); },
      say: {
        g: '长度齐颧骨、配一层薄刘海，额头被压短一截，脸的比例立刻匀回来。',
        a: '可以，但发尾别卡在下颌角那条线上，往上收一点更稳。',
        r: '发尾正好停在下颌，会把方形下颌框出来，显得更方。'
      }
    },
    {
      id: 'air', name: '空气刘海中长发', len: '中长', care: '一般', kind: '直发',
      back: function () { locks(374, 21, 8); headCap(19, 3); },
      front: function () { airBangs(); },
      say: {
        g: '薄薄一层刘海盖住额头，不闷也不压，脸被缩短一截，五官更集中。',
        a: '可以，刘海别太厚，厚了反而闷，也压眼睛。',
        r: '这款几乎没有雷区。'
      }
    },
    {
      id: 'side', name: '侧分长卷', len: '长发', care: '费点心', kind: '侧分',
      back: function () { locks(402, 25, 12); headCap(23, 5); },
      front: function () { sideSwept(1); },
      say: {
        g: '三七分把额头让出一半，一侧的卷发垂下来打破对称，下颌线被遮住一半。',
        a: '可以，分缝别太靠中间，越偏越显脸小。',
        r: '这款几乎没有雷区。'
      }
    },
    {
      id: 'pony', name: '高马尾', len: '扎发', care: '好打理', kind: '扎高',
      back: function () { ponyTail(); headCap(13, 12); },
      front: function () { ponyTie(); },
      say: {
        g: '头发全部收上去，额头和下颌线干干净净露出来，整个人精神得很。',
        a: '可以，扎之前把头顶和耳后的头发拉松一点，别贴着头皮。',
        r: '全露额头加上头顶的高度，这两件事会把脸拉得比实际更长。'
      }
    },
    {
      id: 'bun', name: '丸子头', len: '扎发', care: '好打理', kind: '盘发',
      back: function () { bunBall(); headCap(12, 8); },
      front: function () { },
      say: {
        g: '丸子堆在头顶偏后，颅顶显高，下巴那一截反而被衬得小巧。',
        a: '可以，鬓角留两缕碎发，不然额头会显得太空。',
        r: '圆脸扎丸子头等于把整张脸端出来，头顶再高也救不回脸的宽度。'
      }
    },
    {
      id: 'curly', name: '复古短卷', len: '短发', care: '费点心', kind: '满头卷',
      back: function () { locks(328, 27, 18, 16); lockWaves(328, 27); headCap(25, 3); },
      front: function () { airBangs(); },
      say: {
        g: '一圈一圈的小卷在脸颊两侧堆出宽度，下颌被卷发的阴影盖住了。',
        a: '可以，卷要有点乱才好看，梳得太整齐显老。',
        r: '这款几乎没有雷区。'
      }
    },
    {
      id: 'curtain', name: '八字刘海中长发', len: '中长', care: '好打理', kind: '中分',
      back: function () { locks(386, 22, 10); headCap(21, 4); },
      front: function () { curtainBangs(21); },
      say: {
        g: '中间留一道缝，两侧顺着颧骨往外翻，最宽的地方被遮住，脸立刻窄一圈。',
        a: '可以，长度停在颧骨下方一点最好看。',
        r: '这款几乎没有雷区。'
      }
    }
  ];

  var RATE = {
    longStraight: { oval: 3, round: 2, square: 2, long: 1, heart: 3, diamond: 1 },
    wavy:         { oval: 3, round: 3, square: 3, long: 3, heart: 3, diamond: 3 },
    lob:          { oval: 3, round: 3, square: 3, long: 2, heart: 3, diamond: 3 },
    bob:          { oval: 3, round: 2, square: 1, long: 3, heart: 3, diamond: 2 },
    air:          { oval: 2, round: 2, square: 2, long: 3, heart: 3, diamond: 2 },
    side:         { oval: 3, round: 3, square: 3, long: 2, heart: 2, diamond: 3 },
    pony:         { oval: 3, round: 2, square: 2, long: 1, heart: 2, diamond: 2 },
    bun:          { oval: 3, round: 1, square: 2, long: 1, heart: 3, diamond: 2 },
    curly:        { oval: 2, round: 3, square: 2, long: 2, heart: 2, diamond: 3 },
    curtain:      { oval: 3, round: 3, square: 3, long: 2, heart: 2, diamond: 3 }
  };

  /* ---------- 绘制核心 ---------- */
  var canvas = document.getElementById('stage');
  var ctx = canvas.getContext('2d');
  var G = GEO.oval;
  var C = HAIR[0];
  var state = { face: 'oval', style: 'lob', hair: 0 };

  function hexA(hex, a) {
    var h = hex.replace('#', '');
    return 'rgba(' + parseInt(h.slice(0, 2), 16) + ',' + parseInt(h.slice(2, 4), 16) + ',' + parseInt(h.slice(4, 6), 16) + ',' + a + ')';
  }

  function facePath(g) {
    var t = g.top, cy = g.cy, jy = g.jaw, ch = g.chin;
    ctx.beginPath();
    ctx.moveTo(CX, t);
    ctx.bezierCurveTo(CX + g.fw * 0.58, t, CX + g.fw, t + 26, CX + g.fw, t + 54);
    ctx.bezierCurveTo(CX + g.fw, cy - 26, CX + g.cw - 4, cy - 8, CX + g.cw, cy + 8);
    ctx.bezierCurveTo(CX + g.cw, jy - 6, CX + g.jw + 4, jy + 6, CX + g.jw, ch - 20);
    ctx.bezierCurveTo(CX + g.jw - 6, ch - 6, CX + g.chinW + 6, ch, CX, ch);
    ctx.bezierCurveTo(CX - g.chinW - 6, ch, CX - g.jw + 6, ch - 6, CX - g.jw, ch - 20);
    ctx.bezierCurveTo(CX - g.jw - 4, jy + 6, CX - g.cw, jy - 6, CX - g.cw, cy + 8);
    ctx.bezierCurveTo(CX - g.cw + 4, cy - 8, CX - g.fw, cy - 26, CX - g.fw, t + 54);
    ctx.bezierCurveTo(CX - g.fw, t + 26, CX - g.fw * 0.58, t, CX, t);
    ctx.closePath();
  }

  function drawBackground(w, h) {
    var bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#FDF4EE');
    bg.addColorStop(1, '#F4E4DC');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    var halo = ctx.createRadialGradient(CX, 200, 20, CX, 200, 215);
    halo.addColorStop(0, 'rgba(255,255,255,0.92)');
    halo.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.globalAlpha = 0.45;
    ctx.fillStyle = '#E7BFAC';
    var pts = [[44, 82], [316, 100], [34, 306], [326, 322], [104, 34], [262, 40]];
    for (var i = 0; i < pts.length; i++) {
      ctx.beginPath();
      ctx.arc(pts[i][0], pts[i][1], 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawBody(g, h) {
    ctx.fillStyle = SKIN.mid;
    ctx.beginPath();
    ctx.moveTo(CX - 17, g.chin - 18);
    ctx.lineTo(CX + 17, g.chin - 18);
    ctx.lineTo(CX + 19, g.chin + 30);
    ctx.quadraticCurveTo(CX, g.chin + 42, CX - 19, g.chin + 30);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = TOP;
    ctx.beginPath();
    ctx.moveTo(CX - 108, h + 2);
    ctx.bezierCurveTo(CX - 104, g.chin + 52, CX - 60, g.chin + 38, CX - 24, g.chin + 40);
    ctx.quadraticCurveTo(CX, g.chin + 56, CX + 24, g.chin + 40);
    ctx.bezierCurveTo(CX + 60, g.chin + 38, CX + 104, g.chin + 52, CX + 108, h + 2);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = TOP2;
    ctx.beginPath();
    ctx.moveTo(CX - 24, g.chin + 40);
    ctx.quadraticCurveTo(CX, g.chin + 56, CX + 24, g.chin + 40);
    ctx.quadraticCurveTo(CX, g.chin + 70, CX - 24, g.chin + 40);
    ctx.closePath();
    ctx.fill();
  }

  function drawFace(g) {
    facePath(g);
    ctx.fillStyle = SKIN.base;
    ctx.fill();

    ctx.save();
    facePath(g);
    ctx.clip();

    var sh = ctx.createRadialGradient(CX, g.chin + 22, 8, CX, g.chin + 22, g.cw * 1.15);
    sh.addColorStop(0, 'rgba(206,140,108,0.26)');
    sh.addColorStop(1, 'rgba(206,140,108,0)');
    ctx.fillStyle = sh;
    ctx.fillRect(CX - g.cw - 10, g.cy, g.cw * 2 + 20, g.chin - g.cy + 30);

    var hi = ctx.createRadialGradient(CX - g.cw * 0.40, g.cy - 40, 4, CX - g.cw * 0.40, g.cy - 40, g.cw * 0.95);
    hi.addColorStop(0, 'rgba(255,255,255,0.34)');
    hi.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = hi;
    ctx.fillRect(0, 0, CW, CH);
    ctx.restore();

    // 耳朵
    ctx.fillStyle = SKIN.base;
    ctx.strokeStyle = hexA(SKIN.line, 0.55);
    ctx.lineWidth = 0.8;
    [-1, 1].forEach(function (s) {
      ctx.beginPath();
      ctx.ellipse(CX + s * (g.cw - 3), g.cy + 14, 6, 11, s * 0.10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
  }

  function drawFeatures(g) {
    var hh = g.chin - g.top;
    var eyeY = g.top + hh * 0.455;
    var eo = g.cw * 0.395, ew = g.cw * 0.37, eh = ew * 0.64;

    [-1, 1].forEach(function (s) {
      var bx = CX + s * g.cw * 0.60, by = eyeY + 34;
      var rg = ctx.createRadialGradient(bx, by, 1, bx, by, g.cw * 0.26);
      rg.addColorStop(0, 'rgba(226,124,116,0.22)');
      rg.addColorStop(1, 'rgba(226,124,116,0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(bx, by, g.cw * 0.26, 0, Math.PI * 2);
      ctx.fill();
    });

    // 眉毛
    ctx.strokeStyle = hexA(C.sh, 0.62);
    ctx.lineCap = 'round';
    [-1, 1].forEach(function (s) {
      var bx = CX + s * eo;
      ctx.beginPath();
      ctx.lineWidth = 4;
      ctx.moveTo(bx - ew * 0.52, eyeY - 15);
      ctx.quadraticCurveTo(bx + s * 2, eyeY - 22, bx + ew * 0.48, eyeY - 14);
      ctx.stroke();
    });

    // 眼睛
    [-1, 1].forEach(function (s) {
      var x = CX + s * eo;
      ctx.beginPath();
      ctx.moveTo(x - ew / 2, eyeY);
      ctx.quadraticCurveTo(x, eyeY - eh * 1.04, x + ew / 2, eyeY);
      ctx.quadraticCurveTo(x, eyeY + eh * 0.86, x - ew / 2, eyeY);
      ctx.closePath();
      ctx.fillStyle = '#FFFDFB';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x + s * 1.6, eyeY - eh * 0.02, eh * 0.56, 0, Math.PI * 2);
      ctx.fillStyle = '#4A3B33';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x + s * 1.6 + eh * 0.18, eyeY - eh * 0.26, eh * 0.17, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.94)';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(x - ew / 2, eyeY);
      ctx.quadraticCurveTo(x, eyeY - eh * 1.04, x + ew / 2, eyeY);
      ctx.strokeStyle = '#3A2E2A';
      ctx.lineWidth = 2.6;
      ctx.stroke();

      // 下眼睑
      ctx.beginPath();
      ctx.moveTo(x - ew * 0.32, eyeY + eh * 0.48);
      ctx.quadraticCurveTo(x, eyeY + eh * 0.82, x + ew * 0.32, eyeY + eh * 0.46);
      ctx.strokeStyle = hexA(SKIN.line, 0.5);
      ctx.lineWidth = 1.2;
      ctx.stroke();
    });

    // 鼻子
    var ny = g.top + hh * 0.625;
    ctx.strokeStyle = hexA(SKIN.line, 0.85);
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(CX - 4.5, ny);
    ctx.quadraticCurveTo(CX, ny + 6, CX + 4.5, ny);
    ctx.stroke();

    // 嘴唇
    var my = g.top + hh * 0.755;
    var mw = g.cw * 0.46;
    ctx.beginPath();
    ctx.moveTo(CX - mw / 2, my);
    ctx.quadraticCurveTo(CX - mw * 0.20, my - 7, CX, my - 4.5);
    ctx.quadraticCurveTo(CX + mw * 0.20, my - 7, CX + mw / 2, my);
    ctx.quadraticCurveTo(CX, my + 15, CX - mw / 2, my);
    ctx.closePath();
    ctx.fillStyle = '#DA7C77';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(CX - mw * 0.34, my + 1);
    ctx.quadraticCurveTo(CX, my + 5.5, CX + mw * 0.34, my + 1);
    ctx.strokeStyle = 'rgba(146,58,58,0.30)';
    ctx.lineWidth = 1.3;
    ctx.stroke();
  }

  function hairGradient(g) {
    var lg = ctx.createLinearGradient(CX - g.cw * 0.9, g.top - 46, CX + g.cw * 0.8, g.chin + 60);
    lg.addColorStop(0, C.hi);
    lg.addColorStop(0.38, C.base);
    lg.addColorStop(1, C.sh);
    return lg;
  }

  function paint(context, faceId, styleId, hairIdx, w, h) {
    ctx = context;
    G = GEO[faceId];
    C = HAIR[hairIdx];
    var st = findStyle(styleId);
    w = w || CW; h = h || CH;

    ctx.clearRect(0, 0, w, h);
    drawBackground(w, h);

    ctx.save();
    ctx.translate(CX, 0);
    ctx.scale(1.06, 1.06);
    ctx.translate(-CX, 0);

    drawBody(G, h);

    ctx.save();
    ctx.fillStyle = hairGradient(G);
    ctx.shadowColor = 'rgba(40,25,20,0.20)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;
    st.back();
    ctx.restore();

    drawFace(G);
    drawFeatures(G);

    ctx.save();
    ctx.fillStyle = hairGradient(G);
    ctx.shadowColor = 'rgba(40,25,20,0.16)';
    ctx.shadowBlur = 7;
    ctx.shadowOffsetY = 3;
    st.front();
    ctx.restore();

    ctx.restore();
  }

  function findStyle(id) {
    for (var i = 0; i < STYLES.length; i++) if (STYLES[i].id === id) return STYLES[i];
    return STYLES[0];
  }
  function findFace(id) {
    for (var i = 0; i < FACES.length; i++) if (FACES[i].id === id) return FACES[i];
    return FACES[0];
  }

  /* ---------- 素材拼版（自检用） ---------- */
  if (location.search.indexOf('sheet') >= 0) {
    var cols = 5, cw = 168, ch = 206;
    var sc = document.createElement('canvas');
    sc.width = cols * cw;
    sc.height = Math.ceil(STYLES.length / cols) * (ch + 22);
    var sctx = sc.getContext('2d');
    sctx.fillStyle = '#fff';
    sctx.fillRect(0, 0, sc.width, sc.height);
    STYLES.forEach(function (st, i) {
      var x = (i % cols) * cw, y = Math.floor(i / cols) * (ch + 22);
      sctx.save();
      sctx.translate(x, y);
      sctx.beginPath();
      sctx.rect(0, 0, cw, ch);
      sctx.clip();
      sctx.scale(cw / CW, ch / CH);
      paint(sctx, 'oval', st.id, 0, CW, CH);
      sctx.restore();
      sctx.fillStyle = '#333';
      sctx.font = '12px sans-serif';
      sctx.fillText(st.name, x + 6, y + ch + 15);
    });
    document.body.innerHTML = '';
    document.body.style.margin = '0';
    document.body.appendChild(sc);
    return;
  }

  /* ---------- 界面 ---------- */
  var faceChips = document.getElementById('faceChips');
  var styleChips = document.getElementById('styleChips');
  var colorsBox = document.getElementById('colors');
  var stName = document.getElementById('stName');
  var stBadge = document.getElementById('stBadge');
  var stWhy = document.getElementById('stWhy');
  var stMeta = document.getElementById('stMeta');
  var faceTips = document.getElementById('faceTips');
  var faceNow = document.getElementById('faceNow');
  var styleNow = document.getElementById('styleNow');

  function buildFaceChips() {
    faceChips.innerHTML = '';
    FACES.forEach(function (f) {
      var b = document.createElement('div');
      b.className = 'chip';
      b.textContent = f.name;
      b.setAttribute('data-id', f.id);
      b.addEventListener('click', function () {
        if (state.face === f.id) return;
        state.face = f.id;
        state.style = bestFor(f.id);
        sync();
      });
      faceChips.appendChild(b);
    });
  }

  function bestFor(faceId) {
    var best = 'lob', top = 0;
    STYLES.forEach(function (s) {
      if (RATE[s.id][faceId] > top) { top = RATE[s.id][faceId]; best = s.id; }
    });
    return best;
  }

  function buildStyleChips() {
    styleChips.innerHTML = '';
    STYLES.forEach(function (s) {
      var b = document.createElement('div');
      b.className = 'hchip';
      b.setAttribute('data-id', s.id);
      b.innerHTML = '<b>' + s.name + '</b><i>' + s.len + ' · ' + s.care + '</i><span class="rd g"></span>';
      b.addEventListener('click', function () {
        state.style = s.id;
        sync();
      });
      styleChips.appendChild(b);
    });
  }

  function buildColors() {
    colorsBox.innerHTML = '';
    HAIR.forEach(function (h, i) {
      var d = document.createElement('div');
      d.className = 'sw';
      d.style.background = h.base;
      d.setAttribute('data-i', i);
      d.title = h.name;
      d.addEventListener('click', function () {
        state.hair = i;
        sync();
      });
      colorsBox.appendChild(d);
    });
  }

  function fitCanvas() {
    var dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = CW * dpr;
    canvas.height = CH * dpr;
    canvas.style.width = '100%';
    canvas.style.height = 'auto';
    ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function sync() {
    var st = findStyle(state.style);
    var f = findFace(state.face);
    var r = RATE[st.id][state.face];

    ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 3);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paint(ctx, state.face, state.style, state.hair, CW, CH);

    [].forEach.call(faceChips.children, function (el) {
      el.classList.toggle('on', el.getAttribute('data-id') === state.face);
    });
    [].forEach.call(styleChips.children, function (el) {
      var id = el.getAttribute('data-id');
      el.classList.toggle('on', id === state.style);
      var rr = RATE[id][state.face];
      el.querySelector('.rd').className = 'rd ' + (rr === 3 ? 'g' : rr === 2 ? 'a' : 'r');
    });
    [].forEach.call(colorsBox.children, function (el, i) {
      el.classList.toggle('on', i === state.hair);
    });

    stName.textContent = st.name;
    stBadge.className = 'badge ' + (r === 3 ? 'g' : r === 2 ? 'a' : 'r');
    stBadge.textContent = r === 3 ? '很合适' : r === 2 ? '可以，注意细节' : '不太建议';
    stWhy.textContent = r === 3 ? st.say.g : r === 2 ? st.say.a : st.say.r;

    stMeta.innerHTML = '';
    ['长度 ' + st.len, '打理 ' + st.care, st.kind].forEach(function (t) {
      var s = document.createElement('span');
      s.textContent = t;
      stMeta.appendChild(s);
    });

    faceNow.textContent = f.name;
    styleNow.textContent = '左右滑动看全部';

    faceTips.innerHTML = '<h4>' + f.name + ' · 关键三条</h4><ul>' +
      f.tips.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>';
  }

  document.getElementById('saveBtn').addEventListener('click', function () {
    document.getElementById('shot').src = canvas.toDataURL('image/png');
    document.getElementById('modal').hidden = false;
  });
  document.getElementById('closeModal').addEventListener('click', function () {
    document.getElementById('modal').hidden = true;
  });
  document.getElementById('resetBtn').addEventListener('click', function () {
    state = { face: 'oval', style: 'lob', hair: 0 };
    sync();
  });

  fitCanvas();
  buildFaceChips();
  buildStyleChips();
  buildColors();
  sync();

  window.addEventListener('resize', function () {
    fitCanvas();
    sync();
  });
})();