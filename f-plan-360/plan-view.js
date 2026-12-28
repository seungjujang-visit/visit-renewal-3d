/* F안 도면: 같은 7개 공간을 밝은 도면(전체 지도)부터 어두운 방 안까지 하나의 카메라로 그립니다.
   draw(): 첫 화면과 들어가는 장면, mini(): 360 공간과 상세 히어로의 작은 도면 */
window.PlanView = (function () {
  'use strict';
  var U = 100, RAD = Math.PI / 180;
  var ROOMS = [[0, 0, 6, 3], [0, 3, 3, 6], [3, 3, 6, 6], [6, 2, 10, 6], [6, 6, 10, 9], [3, 6, 6, 9], [0, 6, 3, 9]];
  var STOPS = [[1.5, 1.5], [1.5, 4.5], [4.5, 4.5], [8.5, 4.5], [8.5, 7.5], [4.5, 7.5], [1.5, 7.5]];
  // 문: 길이 1칸짜리 벽 한 조각이 비어 있는 자리 (0은 바깥에서 들어오는 문)
  var DOORS = [['z', 3, 0], ['z', 1, 3], ['x', 3, 4], ['x', 6, 4], ['z', 8, 6], ['x', 6, 7], ['x', 3, 7]];
  var LEGS = STOPS.slice(1).map(function (b, i) { var a = STOPS[i]; return [a, b]; });
  var cl = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var ss = function (a, b, v) { v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  var lerp = function (a, b, k) { return a + (b - a) * k; };
  // 방 안에서 바라보는 방향: 다음 방으로 나가는 문 (마지막 방은 들어온 방향 그대로)
  var HEAD = STOPS.map(function (s, i) {
    if (i === 6) return -90;
    var d = DOORS[i + 1], x = d[0] === 'z' ? d[1] + .5 : d[1], z = d[0] === 'z' ? d[2] : d[2] + .5;
    return Math.atan2(x - s[0], z - s[1]) / RAD;
  });
  var SEG = (function () {
    var m = {};
    ROOMS.forEach(function (r, n) {
      var add = function (k) { (m[k] = m[k] || []).push(n); };
      for (var x = r[0]; x < r[2]; x++) { add('z:' + x + ':' + r[1]); add('z:' + x + ':' + r[3]); }
      for (var z = r[1]; z < r[3]; z++) { add('x:' + r[0] + ':' + z); add('x:' + r[2] + ':' + z); }
    });
    DOORS.forEach(function (d) { delete m[d.join(':')]; });
    return Object.keys(m).map(function (k) {
      var p = k.split(':'), x = +p[1], z = +p[2];
      return { a: [x, z], b: p[0] === 'z' ? [x + 1, z] : [x, z + 1], ax: p[0], rooms: m[k] };
    });
  })();
  (function () { // 벽이 꺾이거나 끝나는 곳에만 세로선
    var deg = {};
    SEG.forEach(function (s) { [s.a, s.b].forEach(function (n) { var d = deg[n] = deg[n] || { x: 0, z: 0 }; d[s.ax]++; }); });
    var post = function (n) { var d = deg[n]; return !((d.z === 2 && !d.x) || (d.x === 2 && !d.z)); };
    SEG.forEach(function (s) { s.pa = post(s.a); s.pb = post(s.b); });
  })();

  function at(u) {
    u = Math.max(0, Math.min(6, u));
    var i = Math.min(5, Math.floor(u)), L = LEGS[i], len = [0], k;
    for (k = 1; k < L.length; k++) len.push(len[k - 1] + Math.hypot(L[k][0] - L[k - 1][0], L[k][1] - L[k - 1][1]));
    var d = (u - i) * len[len.length - 1];
    for (k = 1; k < L.length; k++) if (d <= len[k] || k === L.length - 1) {
      var f = (d - len[k - 1]) / (len[k] - len[k - 1]);
      return [lerp(L[k - 1][0], L[k][0], f), lerp(L[k - 1][1], L[k][1], f)];
    }
  }
  var turn = function (a, b, k) { return a + ((((b - a) % 360) + 540) % 360 - 180) * k; };
  function head(u) { var i = Math.max(0, Math.min(6, Math.floor(u))); return i >= 6 ? HEAD[6] : turn(HEAD[i], HEAD[i + 1], ss(.35, .9, u - i)); }

  /* o: { k 0(도면)~1(방 안), i 들어가는 방, look 둘러본 각도, intro 0~1, hv[7] 가리킨 정도, u 현재 위치, t, px, still } */
  function draw(g, W, H, dpr, o) {
    var k = o.k, wide = W >= 860 || W > H * 1.3, mix = ss(.18, .6, k), intro = o.intro, i = o.i;
    var C = function (a, b, al) { return 'rgba(' + Math.round(lerp(a[0], b[0], mix)) + ',' + Math.round(lerp(a[1], b[1], mix)) + ',' + Math.round(lerp(a[2], b[2], mix)) + ',' + al.toFixed(3) + ')'; };
    var INK = [11, 13, 15], WHT = [255, 255, 255], NIGHT = [0, 6, 12];
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    var bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, C([239, 239, 238], NIGHT, 1)); bg.addColorStop(.62, C([250, 250, 250], NIGHT, 1)); bg.addColorStop(1, C([241, 241, 240], NIGHT, 1));
    g.fillStyle = bg; g.fillRect(0, 0, W, H);

    // 카메라: 위에서 내려다보다가 고른 방 안으로 내려와 문을 바라봄
    var f0 = H * 1.6, f1 = Math.max(W, H * 1.25) * .6;
    var D0 = Math.max(1000 * f0 / ((wide ? .74 : .39) * H), 1180 * f0 / ((wide ? .5 : .9) * W));
    var zo = ss(0, 1, k), mv = ss(0, .62, k), s = STOPS[i], h = HEAD[i];
    var f = f0 * Math.pow(f1 / f0, zo), D = D0 * Math.pow(26 / D0, zo);
    var yaw0 = -26 * ss(0, 1, intro) + (o.still ? 0 : o.px * 3), yaw = turn(yaw0, h + o.look, ss(.12, .95, k)) * RAD;
    var el = lerp(lerp(90, 54, ss(0, 1, intro)), 2, ss(.08, .95, k)) * RAD, ty = 57 * ss(.4, 1, k);
    var tx = (lerp(5, s[0] - Math.sin(h * RAD) * .7, mv) - 5) * U, tz = (lerp(4.5, s[1] - Math.cos(h * RAD) * .7, mv) - 4.5) * U;
    var ox = lerp(W * (wide ? .705 : .5), W * .5, mv), oy = lerp(H * (wide ? .5 : .66), H * .5, mv);
    var cy = Math.cos(yaw), sy = Math.sin(yaw), ce = Math.cos(el), se = Math.sin(el), N = 14;
    var cam = function (x, z, y) {
      var dx = (x - 5) * U - tx, dz = (z - 4.5) * U - tz, a = dx * cy - dz * sy, b = dx * sy + dz * cy, v = y - ty;
      return [a, v * ce + b * se, -v * se + b * ce + D];
    };
    var pr = function (c) { return [ox + c[0] * f / c[2], oy - c[1] * f / c[2]]; };
    var clip = function (c) {
      var r = [];
      for (var n = 0; n < c.length; n++) {
        var a = c[n], b = c[(n + 1) % c.length], ia = a[2] >= N, ib = b[2] >= N;
        if (ia) r.push(a);
        if (ia !== ib) { var q = (N - a[2]) / (b[2] - a[2]); r.push([lerp(a[0], b[0], q), lerp(a[1], b[1], q), N]); }
      }
      return r;
    };
    var path = function (c) { g.beginPath(); c.forEach(function (p, n) { var q = pr(p); if (n) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); };
    var fill = function (c, st) { c = clip(c); if (c.length < 3) return; path(c); g.fillStyle = st; g.fill(); };
    var line = function (a, b, st, lw) {
      if (a[2] < N && b[2] < N) return;
      if (a[2] < N || b[2] < N) { var q = (N - a[2]) / (b[2] - a[2]), m = [lerp(a[0], b[0], q), lerp(a[1], b[1], q), N]; if (a[2] < N) a = m; else b = m; }
      var p = pr(a), e = pr(b); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(e[0], e[1]); g.strokeStyle = st; g.lineWidth = lw; g.stroke();
    };

    // 바닥
    var floors = ROOMS.map(function (r) { return [cam(r[0], r[1], 0), cam(r[2], r[1], 0), cam(r[2], r[3], 0), cam(r[0], r[3], 0)]; });
    if (mix < 1) { g.save(); g.globalAlpha = 1 - mix; g.shadowColor = 'rgba(20,24,28,.2)'; g.shadowBlur = 50 * dpr; g.shadowOffsetY = 26 * dpr; floors.forEach(function (q) { fill(q, '#fff'); }); g.restore(); }
    floors.forEach(function (q, n) {
      fill(q, C(WHT, [11, 17, 23], 1));
      var a = Math.max(.16 * o.hv[n], n === i ? lerp(o.here ? .07 : 0, .14, ss(0, .2, k)) * (1 - ss(.45, .8, k)) : 0);
      if (a > .004) fill(q, 'rgba(255,0,77,' + a.toFixed(3) + ')');
    });
    // 방 안으로 내려오면 바닥 격자가 나타남 (360 공간의 바닥과 같은 규칙)
    var ga = .12 * ss(.35, .8, k);
    if (ga > .004) { var r = ROOMS[i], v; for (v = r[0]; v <= r[2] + .01; v += .375) line(cam(v, r[1], 0), cam(v, r[3], 0), 'rgba(255,255,255,' + ga.toFixed(3) + ')', 1); for (v = r[1]; v <= r[3] + .01; v += .375) line(cam(r[0], v, 0), cam(r[2], v, 0), 'rgba(255,255,255,' + ga.toFixed(3) + ')', 1); }

    // 촬영 동선: 처음에 한 번 그려지고, 점이 길을 따라 이동
    var ra = .85 * (1 - ss(.55, .9, k)), upto = o.still ? 6 : 6 * ss(.1, 1, intro), pv = null;
    if (ra > .01) {
      [[3.5, -1.1], [3.5, 1.5], [1.5, 1.5]].map(function (e) { return cam(e[0], e[1], 1); }).forEach(function (e, n, a) { if (n) line(a[n - 1], e, 'rgba(255,0,77,' + ra.toFixed(3) + ')', 1.8); });
      for (var w = 0; w <= upto + .001; w += .03125) { var p0 = at(w), c0 = cam(p0[0], p0[1], 1); if (pv) line(pv, c0, 'rgba(255,0,77,' + ra.toFixed(3) + ')', 1.8); pv = c0; }
    }

    // 벽: 먼 것부터. 가리킨 방의 벽은 더 높이 섬
    var base = 62 * ss(.1, 1, intro), wa = lerp(1, .07, ss(.1, .42, k));
    SEG.map(function (q) {
      var hv = 0; q.rooms.forEach(function (n) { hv = Math.max(hv, o.hv[n]); });
      var y = lerp(base + 46 * hv, 158, ss(.2, .9, k)), p = [cam(q.a[0], q.a[1], 0), cam(q.b[0], q.b[1], 0), cam(q.b[0], q.b[1], y), cam(q.a[0], q.a[1], y)];
      return { q: q, p: p, y: y, z: p[0][2] + p[1][2] };
    }).sort(function (a, b) { return b.z - a.z; }).forEach(function (e) {
      var p = e.p, lt = e.q.ax === 'z' ? [252, 252, 251] : [230, 230, 228];
      if (e.y > 1) fill(p, C(lt, WHT, wa * (mix > .5 ? 1 : .94)));
      var la = lerp(.85, .3, mix);
      line(p[3], p[2], C(INK, WHT, la), 1.3); line(p[0], p[1], C(INK, WHT, la * .4), 1);
      if (e.q.pa) line(p[0], p[3], C(INK, WHT, la * .6), 1); if (e.q.pb) line(p[1], p[2], C(INK, WHT, la * .6), 1);
    });
    // 문틀: 방에 가까워질수록 포인트 색으로
    var da = ss(.35, .8, k);
    if (da > .01) DOORS.forEach(function (d) {
      var x = d[1], z = d[2], X = d[0] === 'z' ? x + 1 : x, Z = d[0] === 'z' ? z : z + 1, y = 100, T = 158;
      var a = cam(x, z, 0), b = cam(X, Z, 0), c = cam(X, Z, y), e = cam(x, z, y), sc = 'rgba(255,0,77,' + da.toFixed(3) + ')';
      fill([e, c, cam(X, Z, T), cam(x, z, T)], 'rgba(255,255,255,' + (.1 * da).toFixed(3) + ')'); fill([a, b, c, e], 'rgba(255,0,77,' + (.13 * da).toFixed(3) + ')');
      line(a, e, sc, 2.2); line(e, c, sc, 2.2); line(c, b, sc, 2.2);
    });
    if (ra > .01 && intro > .9) {
      var wu = o.still ? o.u : (o.t / 2600) % 6, wp = at(wu), wc = cam(wp[0], wp[1], 2);
      if (wc[2] > N) { var wq = pr(wc); g.beginPath(); g.arc(wq[0], wq[1], 5, 0, 6.2832); g.fillStyle = 'rgba(255,0,77,' + (ra / .85).toFixed(3) + ')'; g.fill(); }
    }
    return {
      hit: floors.map(function (q) { return q.every(function (c) { return c[2] >= N; }) ? q.map(pr) : null; }),
      tags: ROOMS.map(function (r) { var c = cam((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, 0); return c[2] > N ? pr(c) : null; })
    };
  }

  // 이름표가 겹치면 위아래로 벌림. 옆으로 살짝만 걸칠 때는 조금만 밀어 움직임이 튀지 않게
  function spread(pts, els) {
    var GAP = 8, p = pts.map(function (q) { return q && [q[0], q[1]]; }), z = els.map(function (e) { return [e.offsetWidth, e.offsetHeight]; });
    for (var r = 0; r < 12; r++) for (var a = 0; a < p.length; a++) for (var b = a + 1; b < p.length; b++) {
      if (!p[a] || !p[b]) continue;
      var ox = (z[a][0] + z[b][0]) / 2 + 4 - Math.abs(p[a][0] - p[b][0]), oy = (z[a][1] + z[b][1]) / 2 + GAP - Math.abs(p[a][1] - p[b][1]);
      if (ox <= 0 || oy <= 0) continue;
      var m = oy / 2 * Math.min(1, ox / 8), s = pts[a][1] <= pts[b][1] ? 1 : -1;
      p[a][1] -= m * s; p[b][1] += m * s;
    }
    return p;
  }

  function inside(pt, poly) {
    var c = false;
    for (var a = 0, b = poly.length - 1; a < poly.length; b = a++) { var p = poly[a], q = poly[b]; if ((p[1] > pt[1]) !== (q[1] > pt[1]) && pt[0] < (q[0] - p[0]) * (pt[1] - p[1]) / (q[1] - p[1]) + p[0]) c = !c; }
    return c;
  }
  function hit(list, x, y) { for (var n = 0; n < 7; n++) if (list[n] && inside([x, y], list[n])) return n; return -1; }

  // 작은 도면: 지금 있는 방, 위치, 바라보는 방향
  function mini(cv, u, look, face) {
    var W = cv.clientWidth, H = cv.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (!W || !H) return;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    var g = cv.getContext('2d'), sc = Math.min((W - 4) / 10, (H - 4) / 9), x0 = (W - sc * 10) / 2, y0 = (H + sc * 9) / 2, now = Math.round(u);
    var P = function (x, z) { return [x0 + x * sc, y0 - z * sc]; };
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    ROOMS.forEach(function (r, n) { var a = P(r[0], r[3]); g.fillStyle = n === now ? 'rgba(255,0,77,.34)' : 'rgba(255,255,255,.07)'; g.fillRect(a[0], a[1], (r[2] - r[0]) * sc, (r[3] - r[1]) * sc); });
    g.beginPath(); SEG.forEach(function (s) { var a = P(s.a[0], s.a[1]), b = P(s.b[0], s.b[1]); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); });
    g.strokeStyle = 'rgba(255,255,255,.72)'; g.lineWidth = 1; g.stroke();
    var pt = at(u), c = P(pt[0], pt[1]), an = ((face == null ? head(u) : face) + look - 90) * RAD, R = sc * 2.1;
    g.beginPath(); g.moveTo(c[0], c[1]); g.arc(c[0], c[1], R, an - .62, an + .62); g.closePath(); g.fillStyle = 'rgba(255,255,255,.34)'; g.fill();
    g.beginPath(); g.arc(c[0], c[1], Math.min(3.6, sc * .75), 0, 6.2832); g.fillStyle = '#FF004D'; g.fill(); g.lineWidth = sc < 6 ? .8 : 1.4; g.strokeStyle = '#fff'; g.stroke();
  }
  // 탑뷰의 360 view 버튼 그림: 천천히 도는 구와 둘레를 도는 화살표 (spin: 도)
  function orb(cv, spin) {
    var W = cv.clientWidth, H = cv.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (!W || !H) return;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    var g = cv.getContext('2d'), R = Math.min(H * .42, W * .33), cx = W / 2, cy = H / 2, small = R < 26, T = 20 * RAD, ct = Math.cos(T), st = Math.sin(T);
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.lineCap = 'round'; g.lineJoin = 'round';
    // 구 위의 점: 경도 a, 위도 b, 반지름 r → 화면 위치와 앞뒤
    var pt = function (a, b, r) {
      var x = Math.cos(b) * Math.sin(a), y = Math.sin(b), z = Math.cos(b) * Math.cos(a);
      return [cx + x * r, cy - (y * ct - z * st) * r, y * st + z * ct];
    };
    var curve = function (fn, n, front) {
      var pen = false; g.beginPath();
      for (var k = 0; k <= n; k++) { var p = fn(k / n); if ((p[2] >= 0) === front) { if (pen) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); pen = true; } else pen = false; }
      g.stroke();
    };
    var ring = function (q) { return pt((58 + 304 * q) * RAD, 0, R * 1.42); }, red = function () { g.strokeStyle = '#FF004D'; g.lineWidth = small ? 1.6 : 2.2; };
    red(); curve(ring, 96, false);
    g.beginPath(); g.arc(cx, cy, R, 0, 6.2832); g.fillStyle = '#fff'; g.fill(); g.fillStyle = 'rgba(11,13,15,.045)'; g.fill();
    g.strokeStyle = 'rgba(11,13,15,.4)'; g.lineWidth = 1;
    var m = small ? 4 : 6, n;
    for (n = 0; n < m; n++) (function (a) { curve(function (q) { return pt(a, q * 6.2832, R); }, 72, true); })((n * 180 / m + spin) * RAD);
    (small ? [0] : [-38, 0, 38]).forEach(function (b) { curve(function (q) { return pt(q * 6.2832, b * RAD, R); }, 72, true); });
    g.beginPath(); g.arc(cx, cy, R, 0, 6.2832); g.strokeStyle = 'rgba(11,13,15,.8)'; g.lineWidth = 1.2; g.stroke();
    red(); curve(ring, 96, true);
    // 화살촉: 둘레 선의 끝, 진행 방향으로
    var e = ring(1), b = ring(.965), an = Math.atan2(e[1] - b[1], e[0] - b[0]), L = small ? 4.5 : 8;
    g.beginPath(); g.moveTo(e[0] + Math.cos(an) * L * .7, e[1] + Math.sin(an) * L * .7);
    [2.5, -2.5].forEach(function (d) { g.lineTo(e[0] + Math.cos(an + d) * L, e[1] + Math.sin(an + d) * L); });
    g.closePath(); g.fillStyle = '#FF004D'; g.fill();
  }
  return { draw: draw, spread: spread, mini: mini, orb: orb, hit: hit, ss: ss, head: head };
})();
