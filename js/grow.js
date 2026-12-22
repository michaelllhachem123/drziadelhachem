/* "How your child grows": one figure that grows from 2 months to 15 years.
   No library and no 3D files. The body is a set of soft shapes; the graphics card melts them
   together and moves every point, so any age between two stages is a real, smooth in-between.
   Heights are the WHO medians. Used by the home page and the growth page. */
(function (G) {
  "use strict";
  /* ---------- the child, stage by stage (lengths in cm) ---------- */
  var S = [
    { /* 2 months: on the tummy, head up */
      H: 58, hr: 7.6, jaw: .34, neck: 0.2, sp: 19, sw: 5.6, hw: 4, ua: 7, fa: 6.6, th: 8.2, sh: 7.6, ft: 3.4,
      rn: 3.1, ra: 2.5, rf: 1.8, rd: 1.9, rt: 3.3, rs: 2.4, ro: 1.9, rb: 6.0, rc: 5.7, hair: .1, hl: 0, lg: 1,
      spine: [0, .34, 1], nk: [0, 1, .42], look: [.06, .02, 1],
      aL: [.42, -.62, .5], fL: [-.35, -.22, 1], aR: [-.42, -.62, .5], fR: [.25, -.22, 1],
      tL: [.5, -.12, -1], sL: [.05, .1, -1], tR: [-.5, -.12, -1], sR: [-.15, .75, -.7], oL: [.1, -.1, -1], oR: [0, .9, .2],
      ball: [2, 7, 42], br: 7, stool: 0, yaw: .72, vh: 70, vw: 70, ty: 14, tx: 0, tz: 8, rx: 27,
      top: "#E9EDEB", bot: "#E9EDEB", shin: "#E9EDEB", foot: "#E9EDEB" },
    { /* 6 months: sitting, hands on the ball */
      H: 67, hr: 8.6, jaw: .36, neck: 0.2, sp: 20.5, sw: 6.6, hw: 5, ua: 8.6, fa: 7.8, th: 10, sh: 9, ft: 4,
      rn: 3.4, ra: 2.8, rf: 2, rd: 2.1, rt: 3.9, rs: 2.8, ro: 2.1, rb: 6.9, rc: 6.3, hair: .35, hl: 0, lg: 1,
      spine: [0, 1, .16], nk: [0, 1, .1], look: [0, -.1, 1],
      aL: [.42, -.72, .6], fL: [-.45, -.42, 1], aR: [-.42, -.72, .6], fR: [.45, -.42, 1],
      tL: [.78, -.12, .8], sL: [-.55, -.1, .9], tR: [-.78, -.12, .8], sR: [.55, -.1, .9], oL: [.2, .75, .6], oR: [-.2, .75, .6],
      ball: [0, 9.2, 19], br: 9.2, stool: 0, yaw: .5, vh: 60, vw: 60, ty: 21, tx: 0, tz: 0, rx: 27,
      top: "#D3E1E5", bot: "#D3E1E5", shin: "#D3E1E5", foot: "#EBDDCE" },
    { /* 1 year: standing, one hand on a stool, waving */
      H: 75, hr: 9.2, jaw: .38, neck: 0.4, sp: 23, sw: 7, hw: 4.6, ua: 9.8, fa: 8.8, th: 12, sh: 12, ft: 6,
      rn: 3.4, ra: 2.7, rf: 2, rd: 2.2, rt: 4.1, rs: 2.9, ro: 2.5, rb: 7, rc: 6.3, hair: .7, hl: .1, lg: 1,
      spine: [-.04, 1, .05], nk: [0, 1, .06], look: [.12, 0, 1],
      aL: [.9, -.12, .28], fL: [.25, 1, .3], aR: [-.62, -.72, .3], fR: [-.6, -.42, .4],
      tL: [.16, -1, .12], sL: [.02, -1, -.06], tR: [-.12, -1, .02], sR: [-.02, -1, -.04], oL: [.25, -.12, 1], oR: [-.25, -.12, 1],
      ball: [17, 8, 14], br: 8, stool: 1, yaw: .3, vh: 98, vw: 86, ty: 41, tx: -3, tz: 0, rx: 34,
      top: "#E4ECEC", bot: "#9DBAC6", shin: "#9DBAC6", foot: "#EBDDCE" },
    { /* 2 years: kicking the ball */
      H: 86.4, hr: 9.9, jaw: .4, neck: 0.8, sp: 26, sw: 7.6, hw: 4.6, ua: 11.4, fa: 10, th: 15.6, sh: 15.4, ft: 7.4,
      rn: 3.4, ra: 2.7, rf: 2, rd: 2.3, rt: 4.2, rs: 2.8, ro: 2.9, rb: 7, rc: 6.4, hair: .95, hl: .35, lg: 0,
      spine: [.05, 1, -.1], nk: [0, 1, .16], look: [-.05, -.2, 1],
      aL: [.82, -.5, .35], fL: [.5, -.1, .8], aR: [-.8, -.55, -.35], fR: [-.75, -.35, -.2],
      tL: [.08, -1, .1], sL: [0, -1, -.16], tR: [-.1, -.8, .62], sR: [0, -.72, .7], oL: [.15, -.1, 1], oR: [-.05, .45, 1],
      ball: [-7, 13, 38], br: 8.6, stool: 0, yaw: .78, vh: 108, vw: 86, ty: 45, tx: 0, tz: 8, rx: 36,
      top: "#86A9B8", bot: "#DCE6E8", shin: "#EBDDCE", foot: "#F4F1EA" },
    { /* 5 years: hopping on one foot */
      H: 109.7, hr: 10.8, jaw: .43, neck: 1.4, sp: 32, sw: 9.2, hw: 5, ua: 15, fa: 13, th: 22, sh: 22.4, ft: 9.6,
      rn: 3.4, ra: 2.8, rf: 2.1, rd: 2.5, rt: 4.5, rs: 3, ro: 3.2, rb: 8, rc: 7.6, hair: 1, hl: .7, lg: 0,
      spine: [.06, 1, .04], nk: [0, 1, .1], look: [.05, 0, 1],
      aL: [.95, -.3, .1], fL: [.8, .35, .3], aR: [-.95, -.35, .05], fR: [-.8, .2, .35],
      tL: [.02, -1, .16], sL: [0, -1, -.2], tR: [-.12, -.72, .7], sR: [.04, -.75, -.68], oL: [.12, -.2, 1], oR: [0, -.9, .1],
      ball: [30, 9.6, 8], br: 9.6, stool: 0, yaw: .38, vh: 134, vw: 94, ty: 58, tx: 0, tz: 0, rx: 46,
      top: "#5F8CA1", bot: "#D3E1E5", shin: "#EBDDCE", foot: "#F4F1EA" },
    { /* 8 years: catching the ball with both hands */
      H: 127, hr: 11.3, jaw: .46, neck: 2, sp: 36, sw: 10.6, hw: 5.6, ua: 18, fa: 16, th: 27, sh: 28, ft: 11.6,
      rn: 3.6, ra: 3, rf: 2.2, rd: 2.7, rt: 4.9, rs: 3.3, ro: 3.5, rb: 8.4, rc: 8.6, hair: 1, hl: .85, lg: 1,
      spine: [0, 1, .03], nk: [0, 1, .12], look: [0, -.06, 1],
      aL: [.42, -.8, .42], fL: [-.38, .34, 1], aR: [-.42, -.8, .42], fR: [.38, .34, 1],
      tL: [.16, -1, .14], sL: [.03, -1, -.16], tR: [-.16, -1, .14], sR: [-.03, -1, -.16], oL: [.22, -.12, 1], oR: [-.22, -.12, 1],
      ball: [0, 87, 33], br: 10.6, stool: 0, yaw: .55, vh: 152, vw: 92, ty: 66, tx: 0, tz: 4, rx: 46,
      top: "#DCE6E8", bot: "#5F8CA1", shin: "#5F8CA1", foot: "#F4F1EA" },
    { /* 15 years: the same ball under one arm */
      H: 165, hr: 11.6, jaw: .54, neck: 4, sp: 47, sw: 14.6, hw: 7, ua: 26, fa: 23, th: 38, sh: 39, ft: 15.4,
      rn: 4.3, ra: 3.7, rf: 2.6, rd: 3.3, rt: 6.1, rs: 4, ro: 4.1, rb: 8.4, rc: 9.4, hair: 1, hl: 1, lg: 1,
      spine: [0, 1, 0], nk: [0, 1, .08], look: [.1, .02, 1],
      aL: [.2, -1, .02], fL: [.02, -1, .16], aR: [-.46, -.9, -.12], fR: [-.1, -.66, .75],
      tL: [.1, -1, .05], sL: [.03, -1, -.05], tR: [-.08, -1, .02], sR: [-.05, -1, -.04], oL: [.28, -.1, 1], oR: [-.32, -.1, 1],
      ball: [-27, 101, 11], br: 11.8, stool: 0, yaw: .3, vh: 196, vw: 102, ty: 85, tx: -2, tz: 0, rx: 48,
      top: "#5F8CA1", bot: "#C3D3D8", shin: "#C3D3D8", foot: "#F4F1EA" }
  ];
  var NP = 28, GROUPS = [[0, 4], [4, 15], [15, 20], [20, 23], [23, 25], [25, 27], [27, 28]];
  var COL = { hair: "#6A8796", skin: "#EBDDCE", ball: "#EFB02E", stool: "#D8CBB4", board: "#F4F1EA" };

  function mix(a, b, f) { return a + (b - a) * f; }
  function v3(a, b, f) { return [mix(a[0], b[0], f), mix(a[1], b[1], f), mix(a[2], b[2], f)]; }
  function nrm(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function add(p, d, k) { return [p[0] + d[0] * k, p[1] + d[1] * k, p[2] + d[2] * k]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function lin(h) { var n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255].map(function (c) { return Math.pow(c / 255, 2.2); }); }
  S.forEach(function (k) { ["top", "bot", "shin", "foot"].forEach(function (c) { k[c] = lin(k[c]); }); });
  var LC = {}; Object.keys(COL).forEach(function (k) { LC[k] = lin(COL[k]); });

  function stage(s) {
    s = Math.max(0, Math.min(S.length - 1, s));
    var i = Math.min(S.length - 2, Math.floor(s)), f = s - i, a = S[i], b = S[i + 1], o = {};
    Object.keys(a).forEach(function (k) {
      o[k] = typeof a[k] === "number" ? mix(a[k], b[k], f) : v3(a[k], b[k], f);
    });
    ["spine", "nk", "look", "aL", "fL", "aR", "fR", "tL", "sL", "tR", "sR", "oL", "oR"].forEach(function (k) { o[k] = nrm(o[k]); });
    o.near = function (n) { return Math.max(0, 1 - Math.abs(s - n)); };
    return o;
  }

  /* Every shape at age s and time t (seconds). live = 0 holds the pose still. */
  function pose(s, t, live, raw) {
    var k = stage(s), n = k.near, P = [], X = [1, 0, 0];
    t = t || 0; live = live || 0;
    var w = function (sp, ph) { return Math.sin(t * sp + (ph || 0)) * live; };
    // quiet life: breath for everyone, and one small movement that belongs to the age
    var breath = 1 + .014 * w(1.7);
    k.look = nrm(add(add(k.look, X, .07 * w(.6)), [0, 1, 0], .05 * n(0) * w(1.1)));
    k.fL = nrm(add(k.fL, X, .34 * n(2) * w(5)));
    k.sR = nrm(add(k.sR, [0, .5, 1], .16 * n(3) * w(2.1)));
    k.sL = nrm(add(k.sL, [0, 1, 0], .35 * n(0) * w(2.6)));
    var hop = n(4) * live * Math.pow(Math.abs(Math.sin(t * 2.6)), .8) * 6;
    k.aL = nrm(add(k.aL, [0, 1, 0], .16 * n(4) * w(5.2))); k.aR = nrm(add(k.aR, [0, 1, 0], .16 * n(4) * w(5.2)));
    var toss = n(5) * live * Math.pow(Math.max(0, Math.sin(t * 2)), 1) * 17;

    var pel = [0, 0, 0], ch = add(pel, k.spine, k.sp), u0 = k.spine;
    var shL = add(ch, X, k.sw), shR = add(ch, X, -k.sw), hL = add(pel, X, k.hw), hR = add(pel, X, -k.hw);
    var F = k.look, U = nrm(add(k.nk, F, -(k.nk[0] * F[0] + k.nk[1] * F[1] + k.nk[2] * F[2]))), R = cross(U, F), h = k.hr;
    var C = add(add(ch, k.nk, k.neck + k.rc * .35), U, h * .92);
    var at = function (r, u, f) { return add(add(add(C, R, r * h), U, u * h), F, f * h); };
    var p = function (a, ra, b, rb) { P.push(a[0], a[1], a[2], ra, b[0], b[1], b[2], rb); };
    // hair
    var g = k.hair;
    p(at(0, .13, -.13), h * mix(.93, 1.035, g), at(0, .05, -.2), h * mix(.9, 1.03, g));
    p(at(0, .1, -.4), h * mix(.6, .78, g), at(0, -.35 - .5 * k.hl, -.42), h * mix(.4, .6, k.hl));
    p(at(-.34, .72, .28), h * mix(.2, .36, g), at(-.72, .36, .12), h * mix(.1, .27, g));
    p(at(-.06, .78, .3), h * mix(.2, .36, g), at(.7, .38, .14), h * mix(.1, .29, g));
    // skin
    p(C, h, at(0, -k.jaw, .13), h * .72);
    p(at(0, -.14, .98), h * .1, at(0, -.2, 1.0), h * .115);
    p(at(.97, -.06, -.04), h * .15, at(.95, -.24, -.02), h * .12);
    p(at(-.97, -.06, -.04), h * .15, at(-.95, -.24, -.02), h * .12);
    p(add(ch, u0, -k.rc * .3), k.rn * 1.05, at(0, -.4, -.12), k.rn);
    var eL = add(shL, k.aL, k.ua), eR = add(shR, k.aR, k.ua), wL = add(eL, k.fL, k.fa), wR = add(eR, k.fR, k.fa);
    p(eL, k.ra * .92, wL, k.rf); p(eR, k.ra * .92, wR, k.rf);
    p(add(wL, k.fL, k.rd * .5), k.rd, add(wL, k.fL, k.rd * 1.5), k.rd * .86);
    p(add(wR, k.fR, k.rd * .5), k.rd, add(wR, k.fR, k.rd * 1.5), k.rd * .86);
    var th = function (w, f) { var a = nrm(add(add(f, U, .5), F, .7)); p(add(w, f, k.rd * .5), k.rd * .5, add(add(w, f, k.rd * .7), a, k.rd * 1.15), k.rd * .4); };
    th(wL, k.fL); th(wR, k.fR);
    // top
    var tw = k.sw * .4, lo = add(pel, u0, k.sp * .16), hi = add(pel, u0, k.sp * .72);
    p(add(lo, X, tw * .7), k.rb * .96, add(hi, X, tw), k.rc * breath);
    p(add(lo, X, -tw * .7), k.rb * .96, add(hi, X, -tw), k.rc * breath);
    p(add(add(ch, X, k.sw * .8), u0, -k.ra * .9), k.ra * 1.28, add(add(ch, X, -k.sw * .8), u0, -k.ra * .9), k.ra * 1.28);
    p(add(shL, u0, -k.ra * .7), k.ra * 1.22, add(shL, k.aL, k.ua * .8), k.ra * 1.24);
    p(add(shR, u0, -k.ra * .7), k.ra * 1.22, add(shR, k.aR, k.ua * .8), k.ra * 1.24);
    // bottom
    var kL = add(hL, k.tL, k.th), kR = add(hR, k.tR, k.th), aL = add(kL, k.sL, k.sh), aR = add(kR, k.sR, k.sh);
    p(add(hL, X, -k.hw * .3), k.rb * .97, add(hR, X, k.hw * .3), k.rb * .97);
    p(hL, k.rt * 1.12, add(hL, k.tL, k.th * .93), k.rs * 1.28);
    p(hR, k.rt * 1.12, add(hR, k.tR, k.th * .93), k.rs * 1.28);
    p(kL, k.rs * mix(1.08, 1.27, k.lg), aL, k.rs * mix(.82, .98, k.lg)); p(kR, k.rs * mix(1.08, 1.27, k.lg), aR, k.rs * mix(.82, .98, k.lg));
    p(add(aL, k.oL, -k.ro * .25), k.ro * 1.02, add(aL, k.oL, k.ft - k.ro), k.ro * .92);
    p(add(aR, k.oR, -k.ro * .25), k.ro * 1.02, add(aR, k.oR, k.ft - k.ro), k.ro * .92);
    // stand the figure on the floor
    var low = 1e9, i;
    for (i = 0; i < P.length; i += 4) low = Math.min(low, P[i + 1] - P[i + 3]);
    for (i = 0; i < P.length; i += 4) P[i + 1] += hop - low;
    var top0 = P[1] + P[3], m = k.cal || 1;
    if (!raw && m !== 1) { for (i = 0; i < P.length; i++) P[i] *= m; [C, ].forEach(function (c) { c[0] *= m; c[2] *= m; }); k.hr *= m; }
    var B = [k.ball[0], k.ball[1] + toss + n(3) * live * 0, k.ball[2]];
    p(B, k.br, B, k.br);
    k.P = new Float32Array(P.map(function (x) { return x / 100; }));
    k.headC = [C[0] / 100, P[4 * 8 + 1] / 100, C[2] / 100]; k.top0 = top0; k.R = R; k.U = U; k.F = F; k.top_ = k.top;
    k.K = [h * .16, h * .16, k.rb * .5, k.rb * .4, .1, k.ro * .3, .01].map(function (x) { return Math.max(x, .05) / 100; });
    return k;
  }

  /* ---------- drawing ---------- */
  var COMMON = `#version 300 es
precision highp float;
uniform vec4 A[28], D[28]; uniform vec2 E[28]; uniform float K[7];
uniform vec4 uStool, uBoard; uniform vec3 uL;
const int R0[7]=int[7](0,4,15,20,23,25,27); const int R1[7]=int[7](4,15,20,23,25,27,28);
float prim(int i, vec3 p){ vec3 q=p-A[i].xyz; float y=dot(q,D[i].xyz), x=sqrt(max(0.,dot(q,q)-y*y));
  float h=clamp((y-x*E[i].y)/D[i].w,0.,1.); return length(q-D[i].xyz*h*D[i].w)-mix(A[i].w,E[i].x,h); }
float smn(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float grp(int g, vec3 p){ float d=9.; for(int i=R0[g];i<R1[g];i++) d=smn(d,prim(i,p),K[g]); return d; }
float things(vec3 p){ float d=9.;
  if(uStool.w>.02){ vec2 q=vec2(length(p.xz-uStool.xy)-uStool.z, abs(p.y-uStool.w*.5)-uStool.w*.5)+.02; d=min(max(q.x,q.y),0.)+length(max(q,0.))-.02; }
  vec3 b=abs(p-vec3(uBoard.x,.92,uBoard.y))-vec3(.035,.92,.008); return min(d,length(max(b,0.))+min(max(b.x,max(b.y,b.z)),0.)); }
float body(vec3 p){ float d=9.; for(int i=0;i<28;i++) d=min(d,prim(i,p)); return d; }
float scene(vec3 p){ return min(body(p),things(p)); }
float occ(vec3 p, vec3 n){ float o=0., w=1.; for(int i=1;i<5;i++){ float h=.027*float(i); vec3 q=p+n*h; o+=(h-min(scene(q),q.y))*w; w*=.72; } return clamp(1.-o*4.6,0.,1.); }
float shade(vec3 p, int n){ float r=1., t=.02; for(int i=0;i<n;i++){ float d=scene(p+uL*t); r=min(r,.5+.5*d/(.11*t)); if(r<0.||t>1.1) break; t+=clamp(d,.02,.1); } r=max(r,0.); return r*r*(3.-2.*r); }
`;
  var VS = COMMON + `
layout(location=0) in vec4 aV; layout(location=1) in vec3 aN; layout(location=2) in vec2 aI;
uniform mat4 uM; uniform int uMode, uSh; uniform vec3 uCol[8]; uniform vec3 uHC, uHR, uHU, uHF; uniform float uHr;
out vec3 vN, vC, vH, vP; out vec2 vS; out vec2 vU; flat out int vG;
void main(){ vec3 p=aV.xyz, n=aN; vG=0; vH=vec3(0.); vU=aI; vC=uCol[7];
  if(uMode==0){ int i=int(aI.x), g=int(aI.y); vec3 d=D[i].xyz;
    vec3 s=abs(d.y)<.995?normalize(cross(d,vec3(0.,1.,0.))):vec3(1.,0.,0.); n=s*aV.x+d*aV.y+cross(s,d)*aV.z;
    p=A[i].xyz+d*D[i].w*aV.w+n*mix(A[i].w,E[i].x,aV.w);
    for(int j=0;j<5;j++) p-=n*grp(g,p);
    vec2 e=vec2(.0015,-.0015); vec3 m=e.xyy*grp(g,p+e.xyy)+e.yyx*grp(g,p+e.yyx)+e.yxy*grp(g,p+e.yxy)+e.xxx*grp(g,p+e.xxx);
    n=normalize(m); vC=uCol[g]; vG=g==1?1:0; vec3 q=(p-uHC)/uHr; vH=vec3(dot(q,uHR),dot(q,uHU),dot(q,uHF)); }
  else if(uMode==1){ p=vec3(uStool.x+aV.x*uStool.z, aV.y*uStool.w+(aV.w)*min(1.,uStool.w*8.), uStool.y+aV.z*uStool.z); }
  else if(uMode==2){ p=vec3(uBoard.x,0.,uBoard.y)+aV.xyz; vG=2; }
  else { vG=3; }
  vS.x=uMode==3?occ(p,vec3(0.,1.,0.)):occ(p,n);
  vS.y=uSh==0?1.:uMode==3?shade(p+vec3(0.,.002,0.),18):dot(n,uL)>-.25?shade(p+n*.008,uSh):0.;
  vN=n; vP=p; gl_Position=uM*vec4(p,1.); }`;
  var FS = `#version 300 es
precision highp float;
in vec3 vN, vC, vH, vP; in vec2 vS, vU; flat in int vG; out vec4 o;
uniform vec3 uL, uEye, uHair, uBall; uniform sampler2D uT; uniform vec2 uMark, uRes;
float ss(float a,float b,float x){ return smoothstep(a,b,x); }
void main(){
  if(vG==3){ float m=1.-(.5+.5*vS.y)*(.45+.55*vS.x); vec2 e=min(gl_FragCoord.xy,uRes-gl_FragCoord.xy)/uRes; float f=(1.-ss(.5,1.,length(vU)))*ss(0.,.16,e.x)*ss(0.,.05,e.y); o=vec4(0.,0.,0.,m*.55*f); return; }
  vec3 n=normalize(vN), v=normalize(uEye-vP), c=vC;
  if(vG==1&&vH.z>.3){ float a=vH.x,b=vH.y,ex=abs(a)-.34,ey=b+.06;
    float ck=exp(-(pow(abs(a)-.52,2.)+pow(b+.34,2.))/.024)*.3; c=mix(c,vec3(.66,.27,.2),ck);
    c=mix(c,uHair*.75,(1.-ss(.012,.034,abs(ey-.21+ex*ex*1.6)))*(1.-ss(.09,.13,abs(ex)))*.6);
    c=mix(c,vec3(.02,.035,.05),1.-ss(.85,1.1,length(vec2(ex/.07,ey/.095))));
    c=mix(c,vec3(.33,.1,.08),(1.-ss(.012,.034,abs(b+.55-a*a*1.5)))*(1.-ss(.17,.215,abs(a)))*.85); }
  if(vG==2&&n.z>.5){ vec4 t=texture(uT,vU); c=mix(c,t.rgb*t.rgb,t.a); c=mix(c,uBall,(1.-ss(.003,.0045,abs(vP.y-uMark.x)))*uMark.y); }
  float d=dot(n,uL), df=max(0.,(d+.25)/1.25), hm=.5+.5*n.y, fr=pow(1.-max(0.,dot(n,v)),3.)*vS.x;
  vec3 l=c*(vec3(1.,.93,.82)*df*(.25+.75*vS.y)+vec3(.5,.62,.74)*hm*vS.x*.62+vec3(.55,.45,.36)*(1.-hm)*vS.x*.35)+vec3(.5,.62,.7)*fr*.16;
  o=vec4(pow(l,vec3(1./2.2)),1.); }`;

  function capsules(fine) { // one rounded tube per shape; the vertex shader fits it to the body
    var V = [], I = [], base = 0;
    for (var g = 0; g < 7; g++) for (var i = GROUPS[g][0]; i < GROUPS[g][1]; i++) {
      var head = i === 0 || i === 4, big = head || i === 1 || i === 27 || g === 2 && i < 17, sg = Math.round((head ? 72 : big ? 36 : 20) * fine), hm = Math.round((head ? 26 : big ? 11 : 6) * fine), md = i === 27 ? 1 : Math.round((big ? 8 : 9) * fine);
      var rows = [];
      for (var a = 0; a <= hm; a++) rows.push([-Math.cos(a / hm * Math.PI / 2), 0]);
      for (a = 1; a < md; a++) rows.push([0, a / md]);
      for (a = 0; a <= hm; a++) rows.push([Math.sin(a / hm * Math.PI / 2), 1]);
      rows.forEach(function (r) { var c = Math.sqrt(Math.max(0, 1 - r[0] * r[0])); for (var j = 0; j <= sg; j++) { var w = j / sg * 2 * Math.PI; V.push(c * Math.cos(w), r[0], c * Math.sin(w), r[1], 0, 0, 0, i, g); } });
      for (a = 0; a < rows.length - 1; a++) for (var j = 0; j < sg; j++) { var q = base + a * (sg + 1) + j; I.push(q, q + sg + 1, q + 1, q + 1, q + sg + 1, q + sg + 2); }
      base += rows.length * (sg + 1);
    }
    return [V, I];
  }
  function lathe() {
    var V = [], I = [], pr = [[0, 1, 0, 0, 1], [.8, 1, 0, 0, 1], [.93, 1, -.004, .5, .86], [1, 1, -.018, 1, 0], [1, 0, .018, 1, 0], [.93, 0, .004, .5, -.86]], sg = 48;
    pr.forEach(function (r) { for (var j = 0; j <= sg; j++) { var w = j / sg * 2 * Math.PI, c = Math.cos(w), s = Math.sin(w); V.push(r[0] * c, r[1], r[0] * s, r[2], r[3] * c, r[4], r[3] * s, 0, 0); } });
    for (var a = 0; a < pr.length - 1; a++) for (var j = 0; j < sg; j++) { var q = a * (sg + 1) + j; I.push(q, q + 1, q + sg + 1, q + 1, q + sg + 2, q + sg + 1); }
    return [V, I];
  }
  function box() {
    var V = [], I = [], x = .035, z = .008, n = 24, b = 0;
    [[[-x, z], [x, z], [0, 0, 1]], [[x, z], [x, -z], [1, 0, 0]], [[x, -z], [-x, -z], [0, 0, -1]], [[-x, -z], [-x, z], [-1, 0, 0]]].forEach(function (f) {
      for (var i = 0; i <= n; i++) for (var k = 0; k < 2; k++) V.push(f[k][0], 1.84 * i / n, f[k][1], 0, f[2][0], f[2][1], f[2][2], k, i / n);
      for (i = 0; i < n; i++) { var q = b + i * 2; I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } b += 2 * n + 2;
    });
    V.push(-x, 1.84, z, 0, 0, 1, 0, 0, 0, x, 1.84, z, 0, 0, 1, 0, 0, 0, -x, 1.84, -z, 0, 0, 1, 0, 0, 0, x, 1.84, -z, 0, 0, 1, 0, 0, 0); I.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
    return [V, I];
  }
  function floor(n) {
    var V = [], I = [];
    for (var i = 0; i <= n; i++) for (var j = 0; j <= n; j++) { var u = i / n * 2 - 1, v = j / n * 2 - 1; V.push(u * 1.15, 0, v * 1.15, 0, 0, 1, 0, u, v); }
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) { var q = i * (n + 1) + j; I.push(q, q + 1, q + n + 1, q + 1, q + n + 2, q + n + 1); }
    return [V, I];
  }
  function ruler() {
    var c = document.createElement("canvas"); c.width = 128; c.height = 2048; var x = c.getContext("2d"), px = 2048 / 184;
    x.fillStyle = "#12384F"; x.font = "600 30px Readex,Arial,sans-serif"; x.textAlign = "right"; x.textBaseline = "middle";
    for (var cm = 1; cm < 184; cm++) { var y = 2048 - cm * px, w = cm % 10 === 0 ? 46 : cm % 5 === 0 ? 34 : 18; x.fillRect(0, y - 1.5, w, cm % 10 === 0 ? 4 : 2.5); if (cm % 10 === 0) x.fillText(cm, 118, y); }
    return c;
  }

  function mount(cv, opt) {
    opt = opt || {};
    var gl = cv.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: "low-power" });
    if (!gl) return null;
    var small = matchMedia("(max-width:900px)").matches, still = matchMedia("(prefers-reduced-motion:reduce)");
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
    var pg = gl.createProgram(); gl.attachShader(pg, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pg);
    if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) { console.warn("3D is off: " + gl.getProgramInfoLog(pg)); return null; }
    gl.useProgram(pg);
    var U = function (n) { return U[n] || (U[n] = gl.getUniformLocation(pg, n)); };
    var mesh = function (m) {
      var a = gl.createVertexArray(); gl.bindVertexArray(a);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m[0]), gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(m[1]), gl.STATIC_DRAW);
      [[4, 0], [3, 16], [2, 28]].forEach(function (x, i) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, x[0], gl.FLOAT, false, 36, x[1]); });
      return { a: a, n: m[1].length };
    };
    var M = { body: mesh(capsules(small ? .8 : 1)), stool: mesh(lathe()), board: mesh(box()), floor: mesh(floor(small ? 56 : 80)) };
    var tex = gl.createTexture(), paintRuler = function () {
      gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ruler()); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };
    paintRuler(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { paintRuler(); wake(); });
    gl.enable(gl.DEPTH_TEST);

    var cur = opt.s || 0, goal = cur, yaw = 0, yv = 0, dragging = false, seen = false, raf = 0, last = 0, clock = 0, life = 0, touched = 0, dpr = Math.min(devicePixelRatio || 1, small ? 1.75 : 2), shadows = small ? 8 : 12, slow = 0, plan = null;
    var AA = new Float32Array(112), DD = new Float32Array(112), EE = new Float32Array(56);

    function draw() {
      var w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr); if (!w || !h) return;
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      var k = pose(cur, clock, life), P = k.P, i;
      for (i = 0; i < NP; i++) {
        var o = i * 8, dx = P[o + 4] - P[o], dy = P[o + 5] - P[o + 1], dz = P[o + 6] - P[o + 2], l = Math.hypot(dx, dy, dz), q;
        if (l < 1e-4) { dx = 0; dy = 1; dz = 0; l = 1e-4; } else { dx /= l; dy /= l; dz /= l; }
        q = Math.max(-.95, Math.min(.95, (P[o + 3] - P[o + 7]) / l));
        AA.set([P[o], P[o + 1], P[o + 2], P[o + 3]], i * 4); DD.set([dx, dy, dz, l], i * 4); EE.set([P[o + 7], q / Math.sqrt(1 - q * q)], i * 2);
      }
      var a = w / h, ya = k.yaw + yaw, pi = .13, tn = Math.tan(.21), cy = Math.cos(ya), sy = Math.sin(ya), cp = Math.cos(pi), sp = Math.sin(pi);
      var dist = Math.max(k.vh, k.vw / a) / 200 / tn * 1.06;
      var f = [-sy * cp, -sp, -cy * cp], r = [cy, 0, -sy], u = [-sy * sp, cp, -cy * sp], T = [k.tx / 100, k.ty / 100 + (opt.lift || 0) * dist, k.tz / 100], E = [T[0] - f[0] * dist, T[1] - f[1] * dist, T[2] - f[2] * dist];
      var L = nrm([r[0] * -.5 - f[0] * .62, .95, r[2] * -.5 - f[2] * .62]), dt = function (p, q) { return p[0] * q[0] + p[1] * q[1] + p[2] * q[2]; };
      var nr = dist * .2, fr = dist * 3, sx = 1 / tn / a, sY = 1 / tn, A1 = -(fr + nr) / (fr - nr), B1 = -2 * fr * nr / (fr - nr), er = -dt(r, E), eu = -dt(u, E), ef = dt(f, E);
      // clip = projection * view, with view z = -(f . p) + f . E
      gl.uniformMatrix4fv(U("uM"), false, [sx * r[0], sY * u[0], -A1 * f[0], f[0], sx * r[1], sY * u[1], -A1 * f[1], f[1], sx * r[2], sY * u[2], -A1 * f[2], f[2], sx * er, sY * eu, A1 * ef + B1, -ef]);
      gl.uniform4fv(U("A"), AA); gl.uniform4fv(U("D"), DD); gl.uniform2fv(U("E"), EE); gl.uniform1fv(U("K"), k.K);
      gl.uniform4f(U("uStool"), -.27, .1, .1, .35 * k.stool); gl.uniform4f(U("uBoard"), k.rx / 100, -.12, 0, 0);
      gl.uniform3fv(U("uL"), L); gl.uniform3fv(U("uEye"), E); gl.uniform3fv(U("uHair"), LC.hair); gl.uniform3fv(U("uBall"), LC.ball);
      gl.uniform3fv(U("uHC"), k.headC); gl.uniform3fv(U("uHR"), k.R); gl.uniform3fv(U("uHU"), k.U); gl.uniform3fv(U("uHF"), k.F); gl.uniform1f(U("uHr"), k.hr / 100);
      gl.uniform2f(U("uMark"), k.H / 100, Math.max(0, Math.min(1, cur - 1.2)));
      gl.uniform1i(U("uSh"), shadows);
      gl.uniform2f(U("uRes"), w, h); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      var put = function (m, mode, c) { gl.uniform1i(U("uMode"), mode); gl.uniform3fv(U("uCol"), c); gl.bindVertexArray(m.a); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); };
      var pal = [].concat(LC.hair, LC.skin, k.top_, k.bot, k.shin, k.foot, LC.ball, LC.stool);
      gl.disable(gl.BLEND); put(M.body, 0, pal);
      if (k.stool > .02) put(M.stool, 1, pal);
      pal.splice(21, 3, LC.board[0], LC.board[1], LC.board[2]); put(M.board, 2, pal);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); put(M.floor, 3, pal); gl.depthMask(true);
      cv.classList.add("on"); if (opt.frame) opt.frame(cur, k);
    }
    function tick(now) {
      raf = 0; var d = Math.min(.05, (now - last) / 1000 || .016), gap = now - last; last = now;
      if (plan && !still.matches) { plan.t += d; goal = cur = plan.f(plan.t); if (plan.t >= plan.end) { plan = null; if (opt.rest) opt.rest(cur); } }
      else if (still.matches) cur = goal = opt.free ? goal : Math.round(goal);
      else { var g = goal - cur; cur = Math.abs(g) < .0008 ? goal : cur + g * (1 - Math.exp(-d * 6)); }
      if (!dragging) { yaw += yv * d; yv *= Math.exp(-d * 3); if (Math.abs(yv) < .01) yv = 0; }
      var awake = !still.matches && now - touched < 9000, want = awake ? 1 : 0; life += (want - life) * (1 - Math.exp(-d * 2.2)); if (life < .004) life = 0;
      if (life) clock += d;
      draw();
      if (gap > 45 && gap < 400) { if (++slow > 14) { slow = 0; if (dpr > 1.1) dpr = Math.max(1, dpr * .75); else if (shadows > 4) shadows = 4; } } else if (slow) slow -= .5;
      if (seen && (plan || cur !== goal || yv || dragging || life)) raf = requestAnimationFrame(tick);
    }
    function wake() { if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
    var api = {
      go: function (s, now) { plan = null; goal = s; if (now) cur = s; touched = performance.now(); wake(); },
      play: function (f, end) { if (still.matches) return; plan = { f: f, end: end, t: 0 }; touched = performance.now() + end * 1000; wake(); },
      at: function () { return cur; }, stop: function () { plan = null; goal = cur; }
    };
    new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen) { touched = Math.max(touched, performance.now()); wake(); } }).observe(cv);
    new ResizeObserver(wake).observe(cv);
    var x0 = 0, lx = 0;
    cv.addEventListener("pointerdown", function (e) { dragging = true; x0 = lx = e.clientX; yv = 0; cv.setPointerCapture(e.pointerId); touched = performance.now(); wake(); });
    cv.addEventListener("pointermove", function (e) { if (!dragging) return; var m = (e.clientX - lx) * .011; lx = e.clientX; yaw -= m; yv = Math.max(-2.5, Math.min(2.5, -m * 30)); touched = performance.now(); wake(); });
    ["pointerup", "pointercancel"].forEach(function (n) { cv.addEventListener(n, function () { dragging = false; if (still.matches) yv = 0; wake(); }); });
    cv.addEventListener("webglcontextlost", function () { cv.classList.remove("on"); seen = false; });
    return api;
  }

  S.forEach(function (k) { k.cal = 1; });
  S.map(function (k, i) { return i < 2 ? 1 : k.H / pose(i, 0, 0, true).top0; }).forEach(function (m, i) { S[i].cal = m; });
  /* ---------- the page ---------- */
  function page() {
    var box = document.querySelector("[data-grow]"); if (!box) return;
    var cv = box.querySelector("canvas"), img = box.querySelector("img"), T = JSON.parse(document.getElementById("g").textContent), marks = [].slice.call(box.querySelectorAll(".ages > *")), now = -1, api = null;
    function name(i) {
      if (i === now) return; now = i;
      marks.forEach(function (m, j) { m.toggleAttribute("aria-current", j === i); if (j === i) m.setAttribute("aria-current", "true"); });
      if (cap) { cap.innerHTML = ""; var b = document.createElement("b"); b.textContent = T[i][0] + ". "; cap.append(b, T[i][1]); }
      if (dial) dial.setAttribute("aria-valuetext", T[i][0] + ". " + T[i][1]);
      if (!api) img.src = "/assets/grow/" + i + ".webp";
    }
    var dial = box.querySelector("input"), cap = box.querySelector(".cap"), hero = box.dataset.grow === "hero";
    var start = hero ? 0 : 0, calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (hero && calm) start = 3;
    var ready = function () {
      try { api = mount(cv, { s: start, frame: function (s) { if (dial && playing) dial.value = s; name(Math.round(s)); } }); } catch (e) { api = null; }
      if (hero) heroPart(); else agesPart();
    };
    var playing = false;
    function heroPart() {
      box.querySelector(".dial").hidden = false; dial.value = api ? start : 3; now = -1; name(+dial.value);
      var to = function (s) { playing = false; if (api) api.go(s); else name(Math.round(s)); };
      dial.addEventListener("input", function () { to(+dial.value); });
      dial.addEventListener("change", function () { dial.value = Math.round(dial.value); to(+dial.value); });
      dial.addEventListener("keydown", function (e) {
        var rtl = document.documentElement.dir === "rtl", d = { ArrowUp: 1, ArrowDown: -1, ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
        if (!d) return; e.preventDefault(); dial.value = Math.max(0, Math.min(6, Math.round(+dial.value) + d)); to(+dial.value);
      });
      marks.forEach(function (m, i) { m.addEventListener("click", function () { dial.value = i; to(i); }); });
      if (api && !calm) { // grows once by itself, resting a moment at every age, and stops at 5 years
        playing = true; cv.addEventListener("pointerdown", function () { playing = false; api.stop(); dial.value = Math.round(api.at()); api.go(+dial.value); }, { once: true });
        api.play(function (t) { t = Math.max(0, t - .9); var i = Math.floor(t / 1.7), f = Math.min(1, Math.max(0, (t / 1.7 - i - .3) / .7)); return Math.min(4, i + f * f * (3 - 2 * f)); }, .9 + 4 * 1.7);
      }
    }
    function agesPart() {
      var list = [].slice.call(document.querySelectorAll(".age"));
      var place = function () { // which age is beside the figure, with a rest around the middle of each
        var small = innerWidth <= 900, line = small ? box.offsetHeight + (innerHeight - box.offsetHeight) * .45 : innerHeight * .5, s = 0;
        for (var i = 0; i < list.length; i++) {
          var r = list[i].getBoundingClientRect(); if (r.top > line) break; s = i;
          if (i < list.length - 1) { var left = r.bottom - line, zone = small ? 150 : innerHeight * .34; s = i + Math.max(0, .5 - left / zone * .5); if (left < 0) s = i; }
          if (i > 0) { var past = line - r.top, z = small ? 150 : innerHeight * .34; if (past < z && s === i) s = i - .5 + past / z * .5; }
        }
        if (api) api.go(s); else name(Math.round(s));
      };
      addEventListener("scroll", place, { passive: true }); addEventListener("resize", place); place();
    }
    // the picture shows first; the 3D starts once the page has settled
    if ("requestIdleCallback" in window) requestIdleCallback(ready, { timeout: 700 }); else setTimeout(ready, 200);
  }
  G.Grow = { S: S, NP: NP, GROUPS: GROUPS, LC: LC, pose: pose, stage: stage, mount: mount };
  if (typeof document !== "undefined") page();
})(typeof window === "undefined" ? globalThis : window);
