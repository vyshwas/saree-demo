/* Home page scenes. Needs config.js, products.js, silk.js, app.js. */
(function(){
  "use strict";
  var $ = function(q, r){ return (r || document).querySelector(q); }, $$ = function(q, r){ return [].slice.call((r || document).querySelectorAll(q)); };
  var still = matchMedia("(prefers-reduced-motion:reduce)").matches, P = window.PRODUCTS, UI, ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>';
  function clamp(x, a, b){ return x < a ? a : x > b ? b : x; }
  function byId(id){ return P.filter(function(p){ return p.id === id; })[0]; }
  function near(el, cb, m){ new IntersectionObserver(function(e){ cb(e[0].isIntersecting); }, {rootMargin:m || "20% 0px"}).observe(el); }
  function progress(el){ var r = el.getBoundingClientRect(), d = r.height - innerHeight; return d > 0 ? clamp(-r.top / d, 0, 1) : 1; }
  var ticks = []; function onScroll(){ if (!onScroll.q){ onScroll.q = 1; requestAnimationFrame(function(){ onScroll.q = 0; ticks.forEach(function(f){ f(); }); }); } }

  /* ---------- 1. The throw ---------- */
  function hero(){
    var sec = $(".throw"), cv = $("canvas", sec), tag = $(".tagged"), mb = $(".motion"), theme = document.documentElement.getAttribute("data-theme");
    var MATCH = {peacock:0, emerald:1, royal:2, maroon:3}, start = MATCH[theme] || 0, at = start, N = SILKS.length, S;
    function label(){
      var p = byId(SILKS[at].id); if (!p) return;
      tag.innerHTML = '<p class="card-meta"><span class="code">' + UI.T().code + ' ' + p.code + '</span></p><p class="nm">' + UI.esc(UI.L(p.name)) + '</p><p class="pr">' + UI.price(p) + '</p>' +
        '<div class="row"><a class="btn btn-wa" href="' + UI.wa(p) + '" target="_blank" rel="noopener">' + UI.T().ask + '</a><a class="more" href="saree.html?id=' + p.id + '">' + UI.T().explore + '</a></div>';
    }
    function go(i){ at = (i + N) % N; tag.classList.add("away"); if (S) S.throwTo(at); setTimeout(function(){ label(); tag.classList.remove("away"); }, S && !still ? 950 : 0); }
    /* new shop colours: throw open the saree that matches */
    new MutationObserver(function(){ var t = document.documentElement.getAttribute("data-theme"); if (t !== theme){ theme = t; go(MATCH[t] || 0); } }).observe(document.documentElement, {attributes:true, attributeFilter:["data-theme"]});
    $("#aur").addEventListener("click", function(){ go(at + 1); });
    label(); document.addEventListener("shop:lang", label);
    sec.style.backgroundColor = SILKS[at].colors[0];
    requestAnimationFrame(function(){ setTimeout(function(){
      S = window.Silk(cv, SILKS, {host:sec, start:still ? start : (start + 5) % N});
      if (!S){ cv.remove(); mb.remove(); return; }
      window.__silk = S; if (!still) go(start);
      S.onland = function(){ (window.requestIdleCallback || setTimeout)(function(){ S.warm(); }); };
    }, 30); });
    function mot(){ var p = S && S.paused(); mb.innerHTML = p ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>' : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4.5h4v15H6zM14 4.5h4v15h-4z"/></svg>';
      mb.appendChild(document.createTextNode(UI.lang() === "hi" ? (p ? "कपड़ा हिलाएँ" : "कपड़ा रोकें") : (p ? "Move the cloth" : "Hold the cloth still"))); }
    mot(); document.addEventListener("shop:lang", mot); mb.addEventListener("click", function(){ if (S){ S.pause(!S.paused()); mot(); } });
    near(sec, function(v){ document.body.classList.toggle("at-top", v); }, "-35% 0px");
  }

  /* ---------- 2. The loom ---------- */
  function loom(){
    var sec = $(".loom"), cv = $("canvas", sec), c = cv.getContext("2d"), say = $$(".loom-say>div"), W, H, cell, cols, rows, cloth, live = false, d, shown = -1;
    function build(){
      d = Math.min(devicePixelRatio || 1, 1.5); W = cv.width = Math.round(cv.clientWidth * d); H = cv.height = Math.round(cv.clientHeight * d); if (!W || !H) return;
      cell = Math.max(4 * d, Math.round(Math.min(W, H) / 118)); cols = Math.ceil(W / cell); rows = Math.ceil(H / cell);
      /* the naksha: the pattern on graph paper, one square per thread crossing */
      var k = 4, g = document.createElement("canvas"); g.width = cols * k; g.height = rows * k; var q = g.getContext("2d", {willReadFrequently:true}), L = window.Loom, w = g.width, h = g.height, tall = h > w;
      q.fillStyle = "#000"; q.fillRect(0, 0, w, h);
      L.border(q, w, h, h * (tall ? .1 : .15), -1); L.border(q, w, 0, h * .07, 1);
      var s = tall ? w * .27 : h * .235;
      if (tall){ L.mor(q, w * .5, h * .36, s, false); L.ambi(q, w * .18, h * .62, s * .4, 0, false, L.A); L.ambi(q, w * .82, h * .62, s * .4, 0, true, L.A); }
      else { L.mor(q, w * .6, h * .46, s, true); L.mor(q, w * .84, h * .46, s, false); L.ambi(q, w * .12, h * .36, s * .62, 0, false, L.A); L.ambi(q, w * .34, h * .36, s * .62, 0, true, L.A); }
      for (var i = 0; i < 40; i++) L.flower(q, ((i * 37) % 40 + .5) / 40 * w, h * (tall ? .16 : .18) + (i % 2) * h * .58, h * .012, 6, L.Z, L.B);
      var px = q.getImageData(0, 0, w, h).data, css = getComputedStyle(document.documentElement);
      var base = css.getPropertyValue("--rani-d").trim(), warp = css.getPropertyValue("--rani").trim(), col = {r:"#E9AE3C", R:"#FFD98A", g:"#0F7F82", b:"#F6F0E4"};
      cloth = document.createElement("canvas"); cloth.width = W; cloth.height = H; var o = cloth.getContext("2d"); o.fillStyle = "#12060A"; o.fillRect(0, 0, W, H);
      for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++){
        var m = [0, 0, 0]; for (var a = 0; a < k; a++) for (var b = 0; b < k; b++){ var j = ((y * k + a) * w + x * k + b) * 4; m[0] += px[j]; m[1] += px[j+1]; m[2] += px[j+2]; }
        var t = 255 * k * k * .42, over = (x + y) % 2, f = m[0] > t ? (((x * 7 + y * 13) % 5) ? col.r : col.R) : m[1] > t ? col.g : m[2] > t ? col.b : over ? base : warp;
        o.fillStyle = f; if (m[0] > t || over) o.fillRect(x * cell, y * cell + cell * .1, cell, cell * .8); else o.fillRect(x * cell + cell * .1, y * cell, cell * .8, cell);
        o.fillStyle = "rgba(0,0,0,.22)"; o.fillRect(x * cell, y * cell + cell * .74, cell, cell * .16);
      }
      shown = -1; draw();
    }
    function draw(){
      if (!cloth) return; var p = still ? 1 : progress(sec), wv = clamp((p - .1) / .74, 0, 1) * rows, row = Math.floor(wv), fr = wv - row; if (p === shown) return; shown = p;
      var top = H - row * cell, dir = row % 2;
      c.fillStyle = "#1a070e"; c.fillRect(0, 0, W, H);
      /* warp threads, drawn in from the top as you arrive */
      var drop = clamp(p / .1 + .35, 0, 1) * H, css = getComputedStyle(document.documentElement).getPropertyValue("--rani").trim();
      for (var x = 0; x < cols; x++){ var lift = row < rows && (x + row) % 2; c.globalAlpha = lift ? .95 : .5; c.fillStyle = x % 9 === 4 ? "#E9AE3C" : css; c.fillRect(x * cell + cell * .3, 0, Math.max(1, cell * (lift ? .4 : .26)), Math.min(drop * (1 + ((x * 31) % 17) / 40), top)); }
      c.globalAlpha = 1;
      if (row > 0) c.drawImage(cloth, 0, top, W, H - top, 0, top, W, H - top);
      if (row < rows && wv > 0){
        var sx = dir ? W * (1 - fr) : W * fr, y0 = top - cell; c.save(); c.beginPath(); c.rect(dir ? sx : 0, y0, dir ? W - sx : sx, cell); c.clip(); c.drawImage(cloth, 0, y0, W, cell, 0, y0, W, cell); c.restore();
        /* the shuttle */
        var L2 = Math.max(150 * d, W * .13), hh = 15 * d; c.save(); c.translate(sx, y0 - hh * .2); c.fillStyle = "#6B3214"; c.beginPath(); c.moveTo(-L2 / 2, 0); c.quadraticCurveTo(-L2 * .28, -hh, 0, -hh); c.quadraticCurveTo(L2 * .28, -hh, L2 / 2, 0); c.quadraticCurveTo(L2 * .28, hh, 0, hh); c.quadraticCurveTo(-L2 * .28, hh, -L2 / 2, 0); c.fill();
        c.fillStyle = "#2B1006"; c.beginPath(); c.ellipse(0, 0, L2 * .2, hh * .52, 0, 0, 7); c.fill(); c.fillStyle = "#F2B740"; c.fillRect(-L2 * .15, -hh * .36, L2 * .3, hh * .72);
        c.fillStyle = "#A9701B"; for (var q = 0; q < 14; q++) c.fillRect(-L2 * .15 + q * L2 * .0215, -hh * .36, d, hh * .72); c.fillStyle = "#F4DFA8"; c.beginPath(); c.ellipse(-L2 * .47, 0, L2 * .03, 2 * d, 0, 0, 7); c.ellipse(L2 * .47, 0, L2 * .03, 2 * d, 0, 0, 7); c.fill(); c.restore();
      }
      var n = p < .3 ? 0 : p < .68 ? 1 : 2; if (!still) say.forEach(function(s, i){ s.classList.toggle("on", i === n); });
    }
    near(sec, function(v){ live = v; if (v && !cloth) build(); if (v) draw(); }, "80% 0px");
    ticks.push(function(){ if (live) draw(); });
    var rt, lw = innerWidth; addEventListener("resize", function(){ if (innerWidth === lw) return; lw = innerWidth; clearTimeout(rt); rt = setTimeout(function(){ if (cloth) build(); }, 200); });
    new MutationObserver(function(){ if (cloth) build(); }).observe(document.documentElement, {attributes:true, attributeFilter:["data-theme"]});
  }

  /* ---------- 3. The almari ---------- */
  function almari(){
    var box = $("#cats"), IMG = {silk:"silk-blue", banarasi:"banarasi-gold", cotton:"cotton-check", georgette:"georgette-orange", chiffon:"chikan-paisley", bridal:"bridal-maroon", handloom:"handloom-wine", daily:"bandhej-blue"};
    function open(f){ $$(".fold", box).forEach(function(x){ x.classList.toggle("open", x === f); }); }
    function draw(){
      box.innerHTML = Object.keys(UI.CATS).map(function(k, i){ var n = P.filter(function(p){ return p.cat === k; }).length, nm = UI.esc(UI.L(UI.CATS[k]));
        return '<a class="fold' + (i === 0 ? ' open' : '') + '" style="--i:' + i + '" href="collection.html?cat=' + k + '" aria-label="' + nm + ', ' + UI.T().count(n) + '"><img src="img/' + IMG[k] + '.jpg" alt="" loading="lazy"><span class="fold-n" aria-hidden="true">' + nm + '</span><span class="fold-o" aria-hidden="true"><b>' + nm + '</b><span>' + UI.T().count(n) + '</span></span></a>'; }).join("");
    }
    draw(); document.addEventListener("shop:lang", draw);
    box.addEventListener("pointerover", function(e){ var f = e.target.closest(".fold"); if (f && e.pointerType === "mouse") open(f); });
    box.addEventListener("focusin", function(e){ var f = e.target.closest(".fold"); if (f) open(f); });
  }

  /* ---------- 4. Pleats ---------- */
  function pleats(){
    var sec = $(".pleats"), list = $("#occs"), stage = $(".stage"), keys = Object.keys(UI.OCC), n = 10, live = false, cur = -1,
        IMG = {wedding:["model-green","62% 20%"], festive:["leheriya","50% 40%"], party:["georgette-orange","60% 50%"], office:["model-navy","50% 10%"], daily:["cotton-red","70% 60%"]};
    function draw(){ list.innerHTML = keys.map(function(k, i){ return '<li><a href="collection.html?occ=' + k + '"' + (i === Math.max(cur, 0) ? ' class="on"' : '') + '>' + UI.esc(UI.L(UI.OCC[k])) + ARROW + '</a></li>'; }).join(""); }
    draw(); document.addEventListener("shop:lang", draw);
    stage.innerHTML = keys.map(function(k){ var h = ""; for (var i = 0; i < n; i++) h += '<span><img alt="" loading="lazy" src="img/' + IMG[k][0] + '.jpg" style="width:' + n * 100 + '%;left:' + -i * 100 + '%;object-position:' + IMG[k][1] + '"></span>'; return '<div class="stage-l">' + h + '</div>'; }).join("");
    var layers = $$(".stage-l", stage).map(function(l){ return $$("span", l); }), hold = -1, vals = keys.map(function(){ return -1; });
    function set(li, v){ if (vals[li] === v) return; vals[li] = v; layers[li].forEach(function(s, i){ var k = clamp(v * 1.9 - i / n * .9, 0, 1); k = k * k * (3 - 2 * k);
      s.style.transform = k >= 1 ? "none" : "rotateY(" + (1 - k) * -88 + "deg)"; s.style.visibility = k <= 0 ? "hidden" : "visible"; s.style.setProperty("--sh", k >= 1 ? 0 : ((1 - k) * .75 * (i % 2 ? 1 : .55)).toFixed(3)); }); }
    function mark(i){ if (i === cur) return; cur = i; $$("a", list).forEach(function(a, j){ a.classList.toggle("on", j === i); }); }
    function paint(){
      if (still){ layers.forEach(function(_, i){ set(i, i === Math.max(hold, 0) || i === 0 ? 1 : 0); }); mark(Math.max(hold, 0)); return; }
      var t = progress(sec) * (keys.length - .35); layers.forEach(function(_, i){ set(i, i === 0 ? 1 : clamp((t - i + .45) / .62, 0, 1)); }); mark(clamp(Math.floor(t + .16), 0, keys.length - 1));
    }
    list.addEventListener("pointerover", function(e){ if (!still) return; var a = e.target.closest("a"); if (a){ hold = $$("a", list).indexOf(a); paint(); } });
    /* keyboard: bring the matching photo up */
    list.addEventListener("focusin", function(e){ var i = $$("a", list).indexOf(e.target); if (i < 0) return; if (still){ hold = i; paint(); return; } if (!e.target.matches(":focus-visible")) return;
      var r = sec.getBoundingClientRect(); scrollTo({top:scrollY + r.top + (r.height - innerHeight) * clamp((i + .25) / (keys.length - .35), 0, 1), behavior:"instant"}); });
    near(sec, function(v){ live = v; if (v) paint(); }, "50% 0px"); ticks.push(function(){ if (live) paint(); }); paint();
  }

  /* ---------- 5. The rail ---------- */
  function rail(){
    var box = $("#featured"), cards = [], ang = [], vel = [], lastX = 0, lastY = scrollY, raf = 0, live = false, push = 0;
    function draw(){ box.innerHTML = [3, 18, 1, 5, 13, 16, 9, 6].map(function(id){ return UI.card(byId(id)).replace(" reveal", ""); }).join(""); cards = $$(".card", box); ang = cards.map(function(){ return 0; }); vel = cards.map(function(){ return 0; }); }
    draw(); document.addEventListener("shop:lang", draw);
    function step(){
      raf = 0; if (!live) return; var x = box.scrollLeft, y = scrollY, f = clamp((x - lastX) * .05 + (y - lastY) * .02 + push, -2.4, 2.4), go = false; lastX = x; lastY = y; push = 0;
      cards.forEach(function(c, i){ vel[i] += f * (.7 + (i * 37 % 10) / 16) - ang[i] * .045; vel[i] *= .945; ang[i] = clamp(ang[i] + vel[i] * .32, -13, 13); if (Math.abs(ang[i]) > .02 || Math.abs(vel[i]) > .02) go = true; c.style.transform = "rotate(" + ang[i].toFixed(2) + "deg)"; });
      if (go || Math.abs(f) > .01) raf = requestAnimationFrame(step);
    }
    function kick(){ if (!still && live && !raf) raf = requestAnimationFrame(step); }
    box.addEventListener("scroll", kick, {passive:true}); ticks.push(kick); near(box, function(v){ live = v; lastY = scrollY; if (v){ push = 1.6; kick(); } }, "0px");
    box.addEventListener("pointerover", function(e){ var c = e.target.closest(".card"); if (!c || still || e.pointerType !== "mouse" || c.contains(e.relatedTarget)) return; vel[cards.indexOf(c)] += (e.movementX || 1) > 0 ? -2.2 : 2.2; kick(); });
    var sx, sl, moved = 0, down = false;
    box.addEventListener("pointerdown", function(e){ if (e.pointerType !== "mouse" || e.button) return; down = true; sx = e.clientX; sl = box.scrollLeft; moved = 0; });
    addEventListener("pointermove", function(e){ if (!down) return; moved = Math.max(moved, Math.abs(e.clientX - sx)); if (moved > 5){ box.classList.add("drag"); box.scrollLeft = sl - (e.clientX - sx); } });
    addEventListener("pointerup", function(){ down = false; box.classList.remove("drag"); });
    box.addEventListener("click", function(e){ if (moved > 5){ e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
    box.addEventListener("dragstart", function(e){ e.preventDefault(); });
    $$(".arrows button").forEach(function(b){ b.addEventListener("click", function(){ box.scrollBy({left:+b.dataset.d * box.clientWidth * .6, behavior:still ? "auto" : "smooth"}); }); });
  }

  /* ---------- 6. Tube light / daylight ---------- */
  function light(){
    var c = $(".cmp"), i = $("input", c), used = false; function set(v){ c.style.setProperty("--x", v + "%"); }
    i.addEventListener("input", function(){ used = true; set(i.value); });
    if (!still) near(c, function(v){ if (!v || used) return; var t0 = performance.now(); (function f(t){ if (used) return; var k = clamp((t - t0) / 2200, 0, 1), v = 62 + Math.sin(k * Math.PI * 2) * 30 * (1 - k * .4); set(v); i.value = v; if (k < 1) requestAnimationFrame(f); else used = true; })(t0); }, "-25% 0px");
  }

  /* ---------- 7. Visit photos + the pallu with its tassels ---------- */
  function visit(){
    var pics = $$(".come-pics img"), box = $(".come-pics"); if (still) return;
    ticks.push(function(){ var r = box.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; var k = clamp((r.top + r.height / 2) / innerHeight, 0, 1); pics.forEach(function(p, i){ p.style.transform = "translateY(" + (-k * (i ? 13 : 9)).toFixed(2) + "%)"; }); });
  }
  function pallu(){
    var box = $(".pallu"), cv = $("canvas", box), c = cv.getContext("2d"), W, H, d, str = [], top, live = false, raf = 0, mx = -1e4, my = 0, vx = 0, band, t = 0, calm = 0;
    function build(){
      d = Math.min(devicePixelRatio || 1, 1.6); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; top = H * .3;
      var L = window.Loom, m = document.createElement("canvas"); m.width = W * d; m.height = top * d; var q = m.getContext("2d", {willReadFrequently:true}); q.fillStyle = "#000"; q.fillRect(0, 0, m.width, m.height); q.fillStyle = L.A; q.fillRect(0, 0, m.width, m.height);
      var s = top * d * .29, step = s * 2.15; for (var x = step / 2, i = 0; x < m.width + step; x += step, i++){ L.ambi(q, x, m.height * .47, s, 0, i % 2, L.B); L.flower(q, x + step / 2, m.height * .47, s * .4, 8, L.Z, L.B); }
      q.fillStyle = L.Z; [.03, .09, .87, .93].forEach(function(y, i){ q.fillRect(0, m.height * y, m.width, m.height * (i % 3 ? .025 : .035)); });
      var g = q.getImageData(0, 0, m.width, m.height), css = getComputedStyle(document.documentElement), C = [[233,174,60], hex(css.getPropertyValue("--rani")), hex(css.getPropertyValue("--teal"))];
      for (i = 0; i < g.data.length; i += 4){ var r = g.data[i] / 255, gg = g.data[i+1] / 255, b = g.data[i+2] / 255, sh = .9 + .1 * Math.sin((i / 4 % m.width) / m.width * 60); for (var k = 0; k < 3; k++) g.data[i+k] = (C[0][k] * r + C[1][k] * gg + C[2][k] * b) * sh; }
      q.putImageData(g, 0, 0); band = m;
      str = []; var gap = W < 700 ? 15 : 19, n = Math.ceil(W / gap), len = H * .36; for (i = 0; i <= n; i++){ var pts = []; for (var j = 0; j < 6; j++) pts.push({x:i * gap, y:top + j * len / 5, px:i * gap, py:top + j * len / 5}); str.push({p:pts, l:len / 5 * (i % 2 ? 1 : .8), c:i % 4 === 0}); }
      draw();
    }
    function hex(h){ h = h.trim(); return [1, 3, 5].map(function(i){ return parseInt(h.substr(i, 2), 16); }); }
    function sim(){
      t += .016; str.forEach(function(s, i){ for (var j = 1; j < s.p.length; j++){ var a = s.p[j], x = a.x, y = a.y, w = Math.sin(t * 1.1 + i * .16) * .035 + Math.sin(t * .47 + i * .05) * .03; a.x += (a.x - a.px) * .972 + w; a.y += (a.y - a.py) * .972 + .42; a.px = x; a.py = y;
          var dx = a.x - mx, dy = a.y - my, D = dx * dx + dy * dy; if (D < 3600){ var f = (1 - Math.sqrt(D) / 60); a.x += clamp(vx, -26, 26) * f * .32; } }
        for (var k = 0; k < 4; k++) for (j = 1; j < s.p.length; j++){ var A = s.p[j-1], B = s.p[j], ex = B.x - A.x, ey = B.y - A.y, l = Math.hypot(ex, ey) || 1, q = (l - s.l) / l; if (j === 1){ B.x -= ex * q; B.y -= ey * q; } else { A.x += ex * q * .5; A.y += ey * q * .5; B.x -= ex * q * .5; B.y -= ey * q * .5; } } }); vx *= .8;
    }
    function draw(){
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); c.lineCap = "round"; c.lineJoin = "round";
      str.forEach(function(s){ var p = s.p, e = p[p.length-1], b = p[p.length-2], a = Math.atan2(e.y - b.y, e.x - b.x) - Math.PI / 2; c.strokeStyle = s.c ? "#FFD98A" : "#E0A030"; c.lineWidth = 2.6; c.beginPath(); c.moveTo(p[0].x, p[0].y - 4); for (var j = 1; j < p.length - 1; j++) c.quadraticCurveTo(p[j].x, p[j].y, (p[j].x + p[j+1].x) / 2, (p[j].y + p[j+1].y) / 2); c.lineTo(e.x, e.y); c.stroke();
        c.save(); c.translate(e.x, e.y); c.rotate(a); c.fillStyle = "#FFD98A"; c.beginPath(); c.arc(0, 0, 4.4, 0, 7); c.fill(); c.strokeStyle = s.c ? "#FFD98A" : "#E0A030"; c.lineWidth = 1.5; for (var q = -3; q <= 3; q++){ c.beginPath(); c.moveTo(q * .8, 3); c.quadraticCurveTo(q * 1.3, 12, q * 1.75, 25); c.stroke(); } c.restore(); });
      c.drawImage(band, 0, 0, W, top);
    }
    function loop(){ raf = 0; if (!live) return; sim(); draw(); raf = requestAnimationFrame(loop); }
    near(box, function(v){ live = v; if (v && !band) build(); if (v && !still && !raf) loop(); }, "30% 0px");
    box.addEventListener("pointermove", function(e){ var r = cv.getBoundingClientRect(), x = e.clientX - r.left; vx = mx < -9e3 ? 0 : x - mx; mx = x; my = e.clientY - r.top; }, {passive:true}); box.addEventListener("pointerleave", function(){ mx = -1e4; });
    var rt, lw = innerWidth; addEventListener("resize", function(){ if (innerWidth === lw) return; lw = innerWidth; clearTimeout(rt); rt = setTimeout(function(){ if (band) build(); }, 200); });
    new MutationObserver(function(){ if (band) build(); }).observe(document.documentElement, {attributes:true, attributeFilter:["data-theme"]});
  }

  /* ---------- Tape measure ---------- */
  function tape(){
    var el = $(".tape"), inn = $(".tape-in"), M = 230, h = "", i; for (i = 0; i <= 55; i++) h += '<i class="' + (i % 10 ? "" : "m") + '" style="top:' + i * M / 10 + 'px"></i>' + (i % 10 === 0 || i === 55 ? '<b style="top:' + i * M / 10 + 'px">' + (i / 10) + '</b>' : ''); inn.innerHTML = h;
    function f(){ var p = clamp(scrollY / (document.documentElement.scrollHeight - innerHeight), 0, 1); el.classList.toggle("on", scrollY > innerHeight * .6); inn.style.transform = "translateY(" + (el.clientHeight / 2 - p * 5.5 * M).toFixed(1) + "px)"; } ticks.push(f); f();
  }

  document.addEventListener("shop:ready", function(){
    UI = window.SHOPUI; var hd = $("#site-header"), db = $("#demo-bar"); document.body.classList.add("at-top");
    function head(){ document.documentElement.style.setProperty("--head", (hd.offsetHeight + (db ? db.offsetHeight : 0)) + "px"); } head(); addEventListener("resize", head);
    [hero, loom, almari, pleats, rail, light, visit, pallu, tape].forEach(function(f){ try { f(); } catch(e){ console.error(f.name, e); } });
    addEventListener("scroll", onScroll, {passive:true}); addEventListener("resize", onScroll); onScroll();
  });
})();
