/* ============================================================
   SILK: live cloth, drawn by the graphics card. No libraries, no image files.
   1) Loom.paint() draws a saree design (border, buttas, pallu) as a mask.
        red = zari (gold), green = border colour, blue = second thread colour
   2) Silk() lights that design as folded silk, ripples it under the pointer,
      and throws a new saree over the old one.
   ============================================================ */
(function(){
  "use strict";
  var Z = "#f00", A = "#0f0", B = "#00f", K = "#000", TAU = Math.PI * 2;

  /* ---------- Motifs ---------- */
  function ambi(c, x, y, s, rot, flip, inner){
    c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(flip ? -s : s, s);
    function body(k){
      c.save(); c.translate(0, .12 * (1 - k)); c.scale(k, k); c.beginPath(); c.moveTo(0, 1);
      c.bezierCurveTo(.8, 1, .92, .1, .34, -.42); c.bezierCurveTo(.08, -.68, .06, -.98, .44, -1.06);
      c.bezierCurveTo(-.3, -1.2, -.82, -.35, -.78, .3); c.bezierCurveTo(-.75, .78, -.4, 1, 0, 1); c.closePath(); c.restore();
    }
    c.fillStyle = Z; body(1); c.fill();
    c.fillStyle = inner || A; body(.84); c.fill();
    c.strokeStyle = Z; c.lineWidth = .05; body(.7); c.stroke();
    c.fillStyle = Z;
    for (var i = 0; i < 16; i++){ var a = i / 16 * TAU; c.beginPath(); c.arc(Math.cos(a) * .4, .28 + Math.sin(a) * .42, .045, 0, TAU); c.fill(); }
    flower(c, 0, .28, .26, 8, Z, B);
    c.beginPath(); c.ellipse(-.12, -.42, .07, .2, .5, 0, TAU); c.fillStyle = Z; c.fill();
    c.restore();
  }
  function flower(c, x, y, r, n, col, mid){
    c.save(); c.translate(x, y); c.fillStyle = col;
    for (var i = 0; i < n; i++){ c.save(); c.rotate(i / n * TAU); c.beginPath(); c.ellipse(0, -r * .62, r * .2, r * .4, 0, 0, TAU); c.fill(); c.restore(); }
    c.beginPath(); c.arc(0, 0, r * .22, 0, TAU); c.fillStyle = mid || col; c.fill(); c.restore();
  }
  function butta(c, x, y, r){
    flower(c, x, y - r * .35, r * .8, 7, Z, B);
    c.strokeStyle = Z; c.lineWidth = r * .1; c.beginPath(); c.moveTo(x, y + r * .1); c.quadraticCurveTo(x + r * .1, y + r * .6, x, y + r); c.stroke();
    c.fillStyle = Z;
    [-1, 1].forEach(function(d){ c.beginPath(); c.ellipse(x + d * r * .36, y + r * .55, r * .11, r * .34, d * .9, 0, TAU); c.fill(); });
  }
  function mor(c, x, y, s, flip){           /* peacock */
    c.save(); c.translate(x, y); c.scale(flip ? -s : s, s);
    for (var i = 0; i < 9; i++){
      var a = -2.75 + i * .24, L = 1.25 - Math.abs(i - 4) * .05;
      c.strokeStyle = Z; c.lineWidth = .035; c.beginPath(); c.moveTo(-.1, .3); c.lineTo(-.1 + Math.cos(a) * L, .3 + Math.sin(a) * L); c.stroke();
      c.save(); c.translate(-.1 + Math.cos(a) * L, .3 + Math.sin(a) * L); c.rotate(a + Math.PI / 2);
      c.fillStyle = Z; c.beginPath(); c.ellipse(0, 0, .12, .19, 0, 0, TAU); c.fill();
      c.fillStyle = A; c.beginPath(); c.ellipse(0, .01, .075, .12, 0, 0, TAU); c.fill();
      c.fillStyle = B; c.beginPath(); c.arc(0, .03, .04, 0, TAU); c.fill(); c.restore();
    }
    c.fillStyle = Z; c.beginPath(); c.moveTo(-.5, .42); c.bezierCurveTo(-.2, .85, .42, .8, .46, .3);
    c.bezierCurveTo(.48, .02, .3, -.12, .42, -.42); c.bezierCurveTo(.46, -.58, .72, -.56, .7, -.36);
    c.lineTo(.92, -.28); c.lineTo(.68, -.24); c.bezierCurveTo(.62, .02, .74, .2, .66, .48); c.bezierCurveTo(.5, 1.02, -.2, 1.02, -.5, .42); c.fill();
    c.fillStyle = A; c.beginPath(); c.ellipse(.12, .52, .3, .13, -.35, 0, TAU); c.fill();
    c.fillStyle = K; c.beginPath(); c.arc(.58, -.38, .035, 0, TAU); c.fill();
    c.strokeStyle = Z; c.lineWidth = .035;
    [-.1, 0, .1].forEach(function(d){ c.beginPath(); c.moveTo(.56, -.5); c.lineTo(.56 + d, -.74); c.stroke(); c.beginPath(); c.arc(.56 + d, -.76, .035, 0, TAU); c.fillStyle = Z; c.fill(); });
    c.beginPath(); c.moveTo(.08, .84); c.lineTo(.04, 1.08); c.moveTo(.26, .8); c.lineTo(.26, 1.08); c.stroke();
    c.restore();
  }

  /* A border running along x, from y0 (outer edge) with thickness t. dir = 1 grows downward, -1 upward */
  function border(c, L, y0, t, dir){
    function y(k){ return y0 + dir * t * k; }
    function band(a, b, col){ c.fillStyle = col; c.fillRect(0, Math.min(y(a), y(b)), L, Math.abs(y(b) - y(a))); }
    band(0, .86, A); band(.02, .07, Z); band(.1, .12, Z); band(.7, .72, Z); band(.76, .84, Z);
    var i, p = t * .62, n = Math.ceil(L / p);
    c.strokeStyle = Z; c.lineWidth = t * .025; c.beginPath();
    for (i = 0; i <= n * 12; i++){ var X = i / 12 * p, Y = y(.41) + Math.sin(i / 12 * Math.PI) * t * .13; if (i) c.lineTo(X, Y); else c.moveTo(X, Y); } c.stroke();
    for (i = 0; i < n; i++){
      flower(c, (i + .5) * p, y(.41) + (i % 2 ? 1 : -1) * t * -.03, t * .17, 8, Z, B);
      c.fillStyle = Z; c.beginPath(); c.ellipse(i * p, y(.41), t * .035, t * .1, .6, 0, TAU); c.fill();
    }
    var d = t * .1; c.fillStyle = Z; for (i = 0; i < L / d; i++){ c.beginPath(); c.arc((i + .5) * d, y(.165), d * .2, 0, TAU); c.fill(); }
    /* temple steps biting into the body */
    var w = t * .3; for (i = 0; i < L / w; i++) for (var k = 0; k < 5; k++){
      c.fillStyle = k === 2 ? A : Z; var ww = w * (1 - k * .2) * .92; c.fillRect((i + .5) * w - ww / 2, Math.min(y(.86 + k * .085), y(.86 + (k + 1) * .085)), ww, t * .088); }
  }
  function pallu(c, L, H, x0){
    var w = L - x0, i;
    function band(a, b, col){ c.fillStyle = col; c.fillRect(x0 + w * a, 0, w * (b - a) + 1, H); }
    band(0, 1, A);
    for (i = 0; i < 9; i++) band(.0 + i * .012, .005 + i * .012, Z);
    band(.13, .15, Z); band(.41, .43, Z); band(.45, .455, Z); band(.66, .665, Z); band(.68, .7, Z);
    var s = H / 6.4, n = Math.ceil(H / s);
    for (i = -1; i <= n; i++) ambi(c, x0 + w * .28, (i + .5) * s, Math.min(s * .44, w * .125), 0, i % 2, B);
    for (i = 0; i <= n * 2; i++){ c.fillStyle = Z; c.save(); c.translate(x0 + w * .555, i * s / 2); c.rotate(Math.PI / 4); c.fillRect(-s * .13, -s * .13, s * .26, s * .26); c.fillStyle = B; c.fillRect(-s * .07, -s * .07, s * .14, s * .14); c.restore(); }
    for (var gx = 0; gx < 5; gx++) for (i = 0; i <= n * 4; i++) flower(c, x0 + w * (.735 + gx * .058), (i + (gx % 2) / 2) * s / 3.2, s * .11, 6, Z, B);
  }

  var BODY = {
    butta: function(c, L, H){ var g = H / 5.2, r = g * .15; for (var j = -1; j < 7; j++) for (var i = 0; i < L / g + 1; i++) butta(c, (i + (j & 1) / 2) * g * 1.15, (j + .5) * g * .82, r); },
    jaal: function(c, L, H){ var g = H / 6; for (var j = -1; j < 8; j++) for (var i = -1; i < L / g + 1; i++){
        var x = (i + (j & 1) / 2) * g, y = j * g * .86; c.strokeStyle = Z; c.lineWidth = g * .018; c.beginPath(); c.moveTo(x, y - g * .55); c.quadraticCurveTo(x + g * .5, y - g * .3, x + g * .5, y); c.quadraticCurveTo(x + g * .5, y + g * .3, x, y + g * .55);
        c.quadraticCurveTo(x - g * .5, y + g * .3, x - g * .5, y); c.quadraticCurveTo(x - g * .5, y - g * .3, x, y - g * .55); c.stroke(); flower(c, x, y, g * .17, 8, Z, A); } },
    ambi: function(c, L, H){ var g = H / 4.6; for (var j = -1; j < 7; j++) for (var i = 0; i < L / g + 1; i++) ambi(c, (i + (j & 1) / 2) * g, (j + .4) * g * .8, g * .15, .15, j & 1, A); },
    bandhej: function(c, L, H){ var g = H / 3.1, i, j, k;
      function dot(x, y, r, col){ c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.fillStyle = K; c.beginPath(); c.arc(x, y, r * .32, 0, TAU); c.fill(); }
      for (j = -1; j < 5; j++) for (i = -1; i < L / g + 1; i++){ var x = (i + (j & 1) / 2) * g, y = (j + .5) * g * .82;
        for (var ring = 1; ring < 5; ring++) for (k = 0; k < ring * 7; k++){ var a = k / (ring * 7) * TAU + ring; dot(x + Math.cos(a) * ring * g * .068, y + Math.sin(a) * ring * g * .068, g * .021, ring === 2 ? A : B); }
        dot(x, y, g * .03, A);
        for (k = 0; k < 9; k++) dot(x + g * .5 + Math.cos(k * 2.4) * g * .05 * Math.sqrt(k), y + Math.sin(k * 2.4) * g * .05 * Math.sqrt(k), g * .016, k % 3 ? B : A); } },
    leheriya: function(c, L, H){ var g = H / 13; c.lineJoin = "round"; for (var i = -14; i < L / g + 14; i++){ c.strokeStyle = i % 4 === 0 ? Z : i % 2 ? A : B; c.lineWidth = i % 4 === 0 ? g * .07 : g * .3; c.beginPath();
        for (var y = -10; y <= H + 10; y += 6){ var x = i * g + y * .72 + Math.sin(y / H * 26) * g * .42; if (y > -10) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); } }
  };

  function paint(body, W, H){
    var cv = document.createElement("canvas"); cv.width = W; cv.height = H; var c = cv.getContext("2d"), L = W, S = H;
    c.fillStyle = K; c.fillRect(0, 0, W, H);
    if (H > W){ c.translate(W, 0); c.rotate(Math.PI / 2); L = H; S = W; }
    BODY[body](c, L, S);
    var x0 = L * (H > W ? .66 : .64);
    pallu(c, L, S, x0); if (H > W){ border(c, L, 0, S * .17, 1); border(c, L, S, S * .085, -1); } else { border(c, L, S, S * .17, -1); border(c, L, 0, S * .085, 1); }
    return cv;
  }

  /* ---------- Shaders ---------- */
  var VS = "#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  var FS = [
  "#version 300 es","precision highp float;","out vec4 o;",
  "uniform vec2 R;uniform float T,P,vert,calm;uniform vec2 light;uniform sampler2D ta,tb,sim;",
  "uniform vec3 a0,a1,a2,b0,b1,b2;",
  "float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}",
  "float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}",
  /* folds: long soft diagonals, a few sharp creases, stronger toward the pallu */
  "float folds(vec2 p,float s){float t=T*.22+s*7.;",
  " float w=.62*sin(p.x*1.7+p.y*.6+t*.45+s*3.)+.5*sin(p.y*2.3-p.x*.9-t*.36);",
  " float a=p.x*2.5+p.y*1.25+w;",
  " float h=.46*sin(a*2.1+t*.6)+.24*sin(a*4.6-p.y*2.4-t*.5);",
  " float q=sin(a*1.9+p.y*.9+s);float r=1.-sqrt(q*q+.006);h+=.62*r*r*r;",
  " float q2=sin(a*3.1-p.y*1.7+s*2.);float r2=1.-sqrt(q2*q2+.012);h+=.26*r2*r2*r2*(.5+.5*sin(p.x*1.9+t*.5));",
  " h+=.045*sin(p.x*13.-p.y*8.+w*5.+t);return h;}",
  "vec3 silk(vec2 fc,vec2 p,sampler2D tx,vec3 c0,vec3 c1,vec3 c2,vec2 slide,vec2 gx,float s,float ex){",
  " float e=.006;float amp=mix(1.,.5,calm*smoothstep(.62,.1,vert>.5?1.-p.y:p.x/(R.x/R.y)));",
  " float h=folds(p,s);vec2 g=vec2(folds(p+vec2(e,0),s)-h,folds(p+vec2(0,e),s)-h)/e*.092*amp*ex;",
  " vec2 rg=texture(sim,fc/R).rg;g+=rg+gx;",
  " vec2 uv=fc/R+slide-g*vec2(R.y/R.x,1.)*.035;uv.y=1.-uv.y;",
  " vec3 m=texture(tx,uv).rgb;",
  " vec2 bz=vert>.5?vec2(smoothstep(.135,.155,uv.x)*smoothstep(.785,.765,uv.x),smoothstep(.60,.50,uv.y)):vec2(smoothstep(.12,.14,uv.y)*smoothstep(.765,.745,uv.y),smoothstep(.60,.50,uv.x));m*=1.-calm*.93*bz.x*bz.y;",
  " vec3 N=normalize(vec3(-g*1.55,1.));vec3 Lg=normalize(vec3(light,.78));vec3 H=normalize(Lg+vec3(0,0,1));",
  " float d=max(dot(N,Lg),0.);float ao=smoothstep(-.8,.65,h)*.68+.36;",
  /* silk shines across the thread, not in a round spot */
  " vec3 t1=normalize(vec3(1.,.25,dot(g,vec2(1.,.25))*1.55));float th=dot(t1,H);float sh=pow(max(1.-th*th,0.),22.)*smoothstep(.72,1.,dot(N,H));",
  " vec3 col=mix(c0,c1,m.g);col=mix(col,c2,m.b);",
  " vec3 shot=mix(col,col.gbr*.5+col*.75,.18*(1.-N.z)*4.);",
  " vec2 q=uv*R/2.2;float wv=.955+.09*(hash(floor(vec2(q.x*.25,q.y)))-.5)+.05*sin(q.y*3.14);",
  " vec3 k=shot*(.17+1.06*d)*ao*wv+(col*1.25+.035)*sh*.8;",
  /* zari: metal thread with tiny moving glints */
  " float zt=.78+.22*sin(q.y*3.14+hash(floor(q))*2.);vec3 gold=vec3(.98,.70,.27);",
  " float gl=pow(max(dot(N,H),0.),26.);float sp=hash(floor(uv*R/1.7));float tw=step(.965,sp)*pow(.5+.5*sin(T*1.6+sp*900.+dot(g,vec2(9.,7.))*3.),10.);",
  " vec3 z=gold*(.20+.86*d)*ao*zt+vec3(1.,.86,.55)*gl*.72+vec3(1.,.93,.75)*tw*(.35+gl)*1.1;",
  " return mix(k,z,m.r*.96);}",
  "void main(){vec2 fc=gl_FragCoord.xy;vec2 p=fc/R.y;float asp=R.x/R.y;",
  " float s=vert>.5?1.-p.y:asp-p.x,pr=vert>.5?p.x:p.y,L=vert>.5?1.:asp;vec2 dir=vert>.5?vec2(0,-1):vec2(-1,0);",
  " vec3 c;",
  " if(P>=1.)c=silk(fc,p,tb,b0,b1,b2,vec2(0),vec2(0),1.,1.);",
  " else{float r=.105*(1.-.55*P);float F=P*(L+.34)-.03+(.045*sin(pr*4.2+T*2.)+.03*sin(pr*9.-T*3.))*(1.-P*.5);float d=F-s;",
  "  if(d<0.){c=silk(fc,p,ta,a0,a1,a2,vec2(0),dir*exp(d*9.)*-.5*step(-.6,d),0.,1.);c*=1.-.72*exp(d*8.);}",
  "  else{vec2 sl=dir*vec2(1./asp,1.)*-(1.-P)*.38;vec2 gx;float shade=1.;",
  "   if(d<2.*r){float u=clamp((d-r)/r,-.985,.985);gx=dir*(-u/sqrt(1.-u*u))*-.62;gx=clamp(gx,-1.6,1.6);shade=mix(.62,1.12,smoothstep(-1.,.4,u));sl+=dir*asin(u)*r*.5;}",
  "   else{float q=d-2.*r;gx=dir*sin(q*17.-T*9.)*exp(-q*1.7)*1.05*(1.-P*P);shade=1.-.45*exp(-q*16.);}",
  "   c=silk(fc,p,tb,b0,b1,b2,sl,gx,1.,1.+1.1*(1.-P));c*=shade;}}",
  " vec2 v=fc/R-.5;c*=1.-dot(v,v)*.42;",
  /* keep the reading side a little deeper so white type stays clear */
  " float tx=vert>.5?smoothstep(.36,.62,fc.y/R.y):smoothstep(.62,.30,fc.x/R.x);c*=1.-calm*.34*tx;",
  " c=c/(1.+max(c-.72,0.)*.8);o=vec4(pow(max(c,0.),vec3(.4545)),1.);}"].join("\n");

  function lin(h){ return [1, 3, 5].map(function(i){ return Math.pow(parseInt(h.substr(i, 2), 16) / 255, 2.2); }); }

  function Silk(canvas, designs, opt){
    opt = opt || {};
    var gl = canvas.getContext("webgl2", {alpha:false, antialias:false, powerPreference:"high-performance", preserveDrawingBuffer:!!opt.keep});
    if (!gl) return null;
    var self = this, still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    function sh(t, s){ var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error("Silk shader: " + gl.getShaderInfoLog(o)); return o; }
    var pg = gl.createProgram(); gl.attachShader(pg, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pg); gl.useProgram(pg);
    var U = {}; ["R","T","P","vert","calm","light","ta","tb","sim","a0","a1","a2","b0","b1","b2"].forEach(function(n){ U[n] = gl.getUniformLocation(pg, n); });
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pg, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.uniform1i(U.ta, 0); gl.uniform1i(U.tb, 1); gl.uniform1i(U.sim, 2); gl.uniform1f(U.calm, opt.calm === undefined ? 1 : opt.calm);

    /* pointer ripples: a small water-like grid on the processor */
    var GW = 112, GH = 64, h0 = new Float32Array(GW * GH), h1 = new Float32Array(GW * GH), gr = new Float32Array(GW * GH * 2), simT = gl.createTexture(), busy = 0;
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, simT);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR],[gl.TEXTURE_MAG_FILTER, gl.LINEAR],[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function(q){ gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]); });
    function upSim(){ gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, simT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, GW, GH, 0, gl.RG, gl.FLOAT, gr); } upSim();
    function stepSim(){
      for (var y = 1; y < GH - 1; y++) for (var x = 1; x < GW - 1; x++){ var i = y * GW + x; h0[i] = ((h1[i-1] + h1[i+1] + h1[i-GW] + h1[i+GW]) * .5 - h0[i]) * .968; }
      var t = h0; h0 = h1; h1 = t;
    }
    function gradSim(){ for (var y = 1; y < GH - 1; y++) for (var x = 1; x < GW - 1; x++){ var i = y * GW + x; gr[i*2] = (h1[i+1] - h1[i-1]) * .9; gr[i*2+1] = (h1[i+GW] - h1[i-GW]) * .9; } upSim(); }
    function poke(u, v, f){ var cx = u * GW, cy = v * GH; for (var y = -5; y <= 5; y++) for (var x = -5; x <= 5; x++){ var X = Math.round(cx + x), Y = Math.round(cy + y); if (X > 0 && Y > 0 && X < GW - 1 && Y < GH - 1) h1[Y * GW + X] += f * Math.exp(-(x*x + y*y) / 7); } busy = 260; }
    this.poke = poke;

    /* saree textures */
    var tex = {}, W = 0, H = 0, vert = false;
    function texture(i){
      var key = i + (vert ? "v" : "h"); if (tex[key]) return tex[key];
      var q = opt.quality || 1, bx = canvas.getBoundingClientRect(), cv = opt.strip ? paint(designs[i].body, 2048, Math.max(300, Math.round(2048 * bx.height / (bx.width || 1)))) : vert ? paint(designs[i].body, 1024 * q, 1792 * q) : paint(designs[i].body, 2048 * q, 1152 * q), t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
      var an = gl.getExtension("EXT_texture_filter_anisotropic"); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
      return (tex[key] = t);
    }
    var cur = opt.start || 0, prev = cur, P = 1, from = 0, dur = 1750, time = opt.time || 14, last = 0, raf = 0, seen = true, paused = still, scale = opt.scale || 1, held = false, slow = 0, lx = -.35, ly = .55, tx = lx, ty = ly;
    this.index = function(){ return cur; };
    function bind(){
      var t0 = texture(prev), t1 = texture(cur);   /* make both first: making one changes the active slot */
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, t1);
      designs[prev].colors.forEach(function(c, i){ gl.uniform3fv(U["a" + i], lin(c)); }); designs[cur].colors.forEach(function(c, i){ gl.uniform3fv(U["b" + i], lin(c)); });
    }
    function size(){
      var r = canvas.getBoundingClientRect(); if (!r.width || !r.height) return; var d = Math.min(devicePixelRatio || 1, 1.6) * scale, w = Math.round(r.width * d), h = Math.round(r.height * d);
      if (w === W && h === H) return; W = canvas.width = w; H = canvas.height = h; var v = opt.vertical === false ? false : h > w * 1.05, ch = v !== vert; vert = v;
      gl.viewport(0, 0, W, H); gl.uniform2f(U.R, W, H); gl.uniform1f(U.vert, vert ? 1 : 0); if (ch) bind(); draw();
    }
    function draw(){ gl.uniform1f(U.T, time); gl.uniform1f(U.P, P); gl.uniform2f(U.light, lx, ly); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    function frame(now){
      raf = 0; if (held) return; if (!seen || document.hidden){ last = 0; return; }
      var dt = last ? Math.min(now - last, 50) : 16; if (last && now - last > 21 && now - last < 400) slow++; else slow = Math.max(0, slow - 1); last = now;
      if (slow > 24 && scale > .5){ scale *= .8; slow = 0; size(); }          /* weaker phones: fewer pixels, same motion */
      if (!paused) time += dt / 1000;
      if (P < 1){ if (!from) from = now; var k = Math.min((now - from) / dur, 1); P = k < .28 ? 1.9 * k * k / .28 * .5 : 1 - Math.pow(1 - k, 2.6) * (1 - .266) / Math.pow(.72, 2.6); if (k >= 1){ P = 1; if (self.onland) self.onland(cur); } }
      lx += (tx - lx) * .05; ly += (ty - ly) * .05;
      if (busy > 0){ stepSim(); stepSim(); gradSim(); busy--; }
      draw(); if (!paused || P < 1 || busy > 0) kick();
    }
    function kick(){ if (!raf) raf = requestAnimationFrame(frame); }
    this.throwTo = function(i, instant){ i = (i + designs.length) % designs.length; if (P < 1 && !instant) { prev = cur; } else prev = cur; cur = i; bind();
      if (instant || still){ P = 1; draw(); if (self.onland) self.onland(cur); } else { P = 0.0001; from = 0; } kick(); };
    this.next = function(){ self.throwTo(cur + 1); };
    this.warm = function(){ texture((cur + 1) % designs.length); bind(); };
    this.pause = function(v){ paused = v; last = 0; kick(); }; this.paused = function(){ return paused; };
    /* tools for testing and stills */
    this.still = function(t, p){ time = t; if (p !== undefined) P = p; held = paused = true; bind(); draw(); };

    var host = opt.host || canvas, px, py;
    host.addEventListener("pointermove", function(e){ if (still) return; var r = canvas.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = 1 - (e.clientY - r.top) / r.height;
      if (px !== undefined){ var sp = Math.min(Math.hypot(u - px, v - py) * 9, .55); if (sp > .01) poke(u, v, -sp); } px = u; py = v; tx = (u - .5) * 1.3; ty = (v - .35) * 1.1; kick(); }, {passive:true});
    host.addEventListener("pointerdown", function(e){ if (still) return; var r = canvas.getBoundingClientRect(); poke((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height, -1.1); kick(); }, {passive:true});
    if ("ResizeObserver" in window) new ResizeObserver(size).observe(canvas);
    if ("IntersectionObserver" in window) new IntersectionObserver(function(e){ seen = e[0].isIntersecting; if (seen){ last = 0; kick(); } }).observe(canvas);
    document.addEventListener("visibilitychange", function(){ last = 0; kick(); });
    canvas.addEventListener("webglcontextlost", function(){ canvas.style.visibility = "hidden"; });
    bind(); size(); kick();
  }

  window.Loom = {paint:paint, ambi:ambi, flower:flower, mor:mor, butta:butta, border:border, Z:Z, A:A, B:B, K:K};
  window.Silk = function(c, d, o){ try { var s = new Silk(c, d, o); return s && s.throwTo ? s : null; } catch(e){ if (window.console) console.warn("Silk is off:", e.message); return null; } };

  /* Each thrown saree stands for a real one in js/products.js (id). colors: body, border/pallu, second thread */
  window.SILKS = [
    {id:6,  body:"butta",    colors:["#C2124F","#0B5E66","#F2A01E"]},
    {id:2,  body:"ambi",     colors:["#04704A","#8E1030","#E9862A"]},
    {id:9,  body:"bandhej",  colors:["#1746A8","#F4B21C","#FFF4EA"]},
    {id:5,  body:"jaal",     colors:["#7E0C22","#3A0712","#0E6B4C"]},
    {id:10, body:"leheriya", colors:["#C93A0A","#8F0F1E","#EE8A0E"]},
    {id:3,  body:"jaal",     colors:["#8C6410","#5B1230","#0F6A4A"]}
  ];
})();
