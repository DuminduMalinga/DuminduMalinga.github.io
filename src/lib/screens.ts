// Generated from the redesign board. Plain JS kept as designed.
/* eslint-disable */
// @ts-nocheck
import { PROJECTS } from '../data/showcase';

var LOGOS = { 'Yum Lanka': 'bowl', 'CeylonGO': 'train', LiviSpace: 'house', InteriorAI: 'cube', CeylonGO: 'train', Velora: 'bag', Finora: 'chart', SkyCast: 'sun', TaskFlow: 'check', GoalReflect: 'target' };
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function drawGlyph(ctx, kind, cx, cy, s, col) {
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = s * 0.075; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  var h = s / 2;
  if (kind === 'house') {
    ctx.beginPath(); ctx.moveTo(cx - h * .8, cy - h * .05); ctx.lineTo(cx, cy - h * .75); ctx.lineTo(cx + h * .8, cy - h * .05); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - h * .6, cy - h * .2); ctx.lineTo(cx - h * .6, cy + h * .65); ctx.lineTo(cx + h * .6, cy + h * .65); ctx.lineTo(cx + h * .6, cy - h * .2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - h * .6, cy + h * .2); ctx.lineTo(cx + h * .05, cy + h * .2); ctx.lineTo(cx + h * .05, cy + h * .65); ctx.stroke();
  } else if (kind === 'cube') {
    var a = h * .7, b = h * .4;
    ctx.beginPath(); ctx.moveTo(cx, cy - a); ctx.lineTo(cx + a, cy - a + b); ctx.lineTo(cx + a, cy + a - b + b * .2); ctx.lineTo(cx, cy + a); ctx.lineTo(cx - a, cy + a - b + b * .2); ctx.lineTo(cx - a, cy - a + b); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - a, cy - a + b); ctx.lineTo(cx, cy - a + 2 * b); ctx.lineTo(cx + a, cy - a + b); ctx.moveTo(cx, cy - a + 2 * b); ctx.lineTo(cx, cy + a); ctx.stroke();
  } else if (kind === 'train') {
    rr(ctx, cx - h * .55, cy - h * .7, h * 1.1, h * 1.05, h * .25); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - h * .55, cy - h * .1); ctx.lineTo(cx + h * .55, cy - h * .1); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx - h * .28, cy + h * .14, h * .07, 0, Math.PI * 2); ctx.arc(cx + h * .28, cy + h * .14, h * .07, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx - h * .35, cy + h * .4); ctx.lineTo(cx - h * .6, cy + h * .75); ctx.moveTo(cx + h * .35, cy + h * .4); ctx.lineTo(cx + h * .6, cy + h * .75); ctx.stroke();
  } else if (kind === 'bowl') {
    ctx.beginPath(); ctx.moveTo(cx - h * .75, cy - h * .05); ctx.lineTo(cx + h * .75, cy - h * .05); ctx.arc(cx, cy - h * .05, h * .75, 0, Math.PI, false); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - h * .3, cy - h * .35); ctx.quadraticCurveTo(cx - h * .45, cy - h * .6, cx - h * .3, cy - h * .85); ctx.moveTo(cx + h * .3, cy - h * .35); ctx.quadraticCurveTo(cx + h * .15, cy - h * .6, cx + h * .3, cy - h * .85); ctx.stroke();
  } else if (kind === 'bag') {
    rr(ctx, cx - h * .6, cy - h * .35, h * 1.2, h * 1.05, h * .18); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy - h * .35, h * .3, Math.PI, 0); ctx.stroke();
  } else if (kind === 'chart') {
    ctx.beginPath(); ctx.moveTo(cx - h * .6, cy + h * .6); ctx.lineTo(cx - h * .6, cy + h * .1); ctx.moveTo(cx - h * .1, cy + h * .6); ctx.lineTo(cx - h * .1, cy - h * .15); ctx.moveTo(cx + h * .4, cy + h * .6); ctx.lineTo(cx + h * .4, cy - h * .45); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - h * .75, cy - h * .2); ctx.lineTo(cx - h * .1, cy - h * .6); ctx.lineTo(cx + h * .2, cy - h * .4); ctx.lineTo(cx + h * .75, cy - h * .8); ctx.stroke();
  } else if (kind === 'sun') {
    ctx.beginPath(); ctx.arc(cx - h * .15, cy - h * .2, h * .3, 0, Math.PI * 2); ctx.stroke();
    for (var i = 0; i < 8; i++) { var an = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(cx - h * .15 + Math.cos(an) * h * .45, cy - h * .2 + Math.sin(an) * h * .45); ctx.lineTo(cx - h * .15 + Math.cos(an) * h * .6, cy - h * .2 + Math.sin(an) * h * .6); ctx.stroke(); }
    ctx.save(); ctx.fillStyle = '#0F0E0D'; rr(ctx, cx - h * .35, cy + h * .05, h * 1.05, h * .55, h * .27); ctx.fill(); ctx.restore(); rr(ctx, cx - h * .35, cy + h * .05, h * 1.05, h * .55, h * .27); ctx.stroke();
  } else if (kind === 'check') {
    ctx.beginPath(); ctx.moveTo(cx - h * .5, cy); ctx.lineTo(cx - h * .1, cy + h * .4); ctx.lineTo(cx + h * .6, cy - h * .45); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(cx, cy, h * .7, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, h * .38, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, h * .1, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function hexA(hex, a) { var n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }
function drawSplash(ctx, W, H, p, t, prog, el) {
  if (p.name === 'LiviSpace' && IMG.logo && IMG.logo.naturalWidth) { drawLivi(ctx, W, H, t, el); return; }
  ctx.clearRect(0, 0, W, H);
  ctx.save(); rr(ctx, 0, 0, W, H, 62); ctx.clip();
  var bg = ctx.createRadialGradient(W / 2, H * .42, 10, W / 2, H * .42, H * .7);
  bg.addColorStop(0, hexA(p.accent, .22 * Math.min(1, prog * 2 + .3))); bg.addColorStop(.55, '#0F0D0B'); bg.addColorStop(1, '#090807');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = hexA(p.accent, .06); ctx.lineWidth = 1;
  for (var gx = 0; gx < W; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
  for (var gy = 0; gy < H; gy += 32) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
  ctx.fillStyle = '#000'; rr(ctx, W / 2 - 70, 26, 140, 40, 20); ctx.fill();
  var cy = H * .4, appear = Math.min(1, prog * 3.2), pulse = 1 + Math.sin(t * 3) * .02 * appear;
  var S = 190 * (.85 + .15 * appear) * pulse;
  ctx.save(); ctx.globalAlpha = appear;
  ctx.shadowColor = hexA(p.accent, prog >= 1 ? .7 : .35); ctx.shadowBlur = prog >= 1 ? 70 : 40;
  ctx.fillStyle = '#15120F'; rr(ctx, W / 2 - S / 2, cy - S / 2, S, S, S * .26); ctx.fill();
  ctx.shadowBlur = 0;
  var gb = ctx.createLinearGradient(W / 2 - S / 2, cy - S / 2, W / 2 + S / 2, cy + S / 2);
  gb.addColorStop(0, p.accent); gb.addColorStop(1, hexA(p.accent, .25));
  ctx.strokeStyle = gb; ctx.lineWidth = 3; rr(ctx, W / 2 - S / 2, cy - S / 2, S, S, S * .26); ctx.stroke();
  drawGlyph(ctx, LOGOS[p.name] || 'target', W / 2, cy, S * .62, p.accent);
  ctx.restore();
  var ta = Math.max(0, Math.min(1, (prog - .15) * 3));
  ctx.globalAlpha = ta; ctx.textAlign = 'center'; ctx.fillStyle = '#EFE8DE';
  ctx.font = '400 66px "Cormorant Garamond", Georgia, serif'; ctx.fillText(p.name, W / 2, cy + S / 2 + 92);
  ctx.fillStyle = '#A39A8F'; ctx.font = '500 17px "JetBrains Mono", monospace';
  ctx.fillText(p.kind.toUpperCase().split('').join(' '), W / 2, cy + S / 2 + 132);
  ctx.globalAlpha = 1;
  var bw = 230, bx = W / 2 - bw / 2, by = H * .8;
  ctx.fillStyle = 'rgba(237,224,206,.1)'; rr(ctx, bx, by, bw, 6, 3); ctx.fill();
  var fill = ctx.createLinearGradient(bx, 0, bx + bw, 0); fill.addColorStop(0, '#C9935F'); fill.addColorStop(1, p.accent);
  ctx.fillStyle = fill; rr(ctx, bx, by, Math.max(6, bw * prog), 6, 3); ctx.fill();
  ctx.font = '500 16px "JetBrains Mono", monospace'; ctx.fillStyle = prog >= 1 ? p.accent : '#A39A8F';
  ctx.fillText(prog >= 1 ? 'R E A D Y' : 'L O A D I N G   ' + Math.round(prog * 100) + '%', W / 2, by + 44);
  ctx.fillStyle = '#7E766C'; ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText('BUILT WITH ' + p.stack[0].toUpperCase(), W / 2, H - 52);
  ctx.restore();
}
var IMG = {};
function easeOut(x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); }
function easeBack(x) { x = Math.max(0, Math.min(1, x)); var c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }
function spaced(ctx, txt, cx, y, sp) {
  var w = 0, i; for (i = 0; i < txt.length; i++) w += ctx.measureText(txt[i]).width + (i < txt.length - 1 ? sp : 0);
  var x = cx - w / 2; ctx.textAlign = 'left';
  for (i = 0; i < txt.length; i++) { ctx.fillText(txt[i], x, y); x += ctx.measureText(txt[i]).width + sp; }
  ctx.textAlign = 'center';
}
// Recreates lib/splash.dart from the LiviSpace repo: AppBackground (#0E0D0C), AppLogoMark (124pt),
// "LiviSpace", "BETTER LIVING" in primary #C9AE86 (+3 tracking), tagline in textMuted, then the
// indeterminate _LoadingLine (150 x 5, glassFill track). After the 1.8 s hold it hands off to WelcomeScreen.
var LIVI_CYCLE = 7;
function drawLivi(ctx, W, H, t, el, lineU) {
  var k = W / 390, e = el % LIVI_CYCLE;
  ctx.clearRect(0, 0, W, H);
  ctx.save(); rr(ctx, 0, 0, W, H, 62); ctx.clip();
  ctx.fillStyle = '#0E0D0C'; ctx.fillRect(0, 0, W, H);
  var out = easeOut((e - 2.55) / 0.55);              // splash leaves
  var inW = easeOut((e - 2.6) / 0.7);                // welcome arrives
  var end = Math.max(0, Math.min(1, (e - (LIVI_CYCLE - 0.45)) / 0.45));
  if (out < 1) {
    ctx.save(); ctx.globalAlpha = 1 - out;
    var sc = 1 + out * 0.06; ctx.translate(W / 2, H / 2); ctx.scale(sc, sc); ctx.translate(-W / 2, -H / 2);
    var glow = ctx.createRadialGradient(W / 2, H * .4, 0, W / 2, H * .4, W * .7);
    glow.addColorStop(0, 'rgba(201,174,134,' + (0.10 * easeOut(e / 1.2)) + ')'); glow.addColorStop(1, 'rgba(201,174,134,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
    var lh = 124 * k, lw = lh * (336 / 362);
    var colH = lh + 24 * k + 40 * k + 4 * k + 16 * k + 8 * k + 20 * k + 48 * k + 5 * k;
    var top = (H - colH) / 2;
    var la = easeOut(e / 0.55), ls = 0.82 + 0.18 * easeBack(e / 0.7);
    var lcx = W / 2, lcy = top + lh / 2 - (1 - la) * 10;
    if (IMG.logo && IMG.logo.naturalWidth) {
      var oc = IMG.off || (IMG.off = document.createElement('canvas')); oc.width = Math.ceil(lw); oc.height = Math.ceil(lh);
      var o = oc.getContext('2d'); o.clearRect(0, 0, oc.width, oc.height); o.globalCompositeOperation = 'source-over';
      o.drawImage(IMG.logo, 0, 0, lw, lh);
      var sh = (e - 1.15) / 0.8;                       // light sweep across the mark
      if (sh > 0 && sh < 1) {
        o.globalCompositeOperation = 'source-atop';
        var gx = -lw + sh * lw * 3, g = o.createLinearGradient(gx, 0, gx + lw * .7, lh);
        g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,248,235,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        o.fillStyle = g; o.fillRect(0, 0, oc.width, oc.height);
      }
      ctx.save(); ctx.globalAlpha *= la; ctx.translate(lcx, lcy); ctx.scale(ls, ls);
      ctx.shadowColor = 'rgba(122,128,240,.35)'; ctx.shadowBlur = 40 * k * la;
      ctx.drawImage(oc, -lw / 2, -lh / 2); ctx.restore();
    }
    var y = top + lh + 24 * k;
    function fadeUp(d) { var a = easeOut((e - d) / 0.5); ctx.globalAlpha = (1 - out) * a; return (1 - a) * 14 * k; }
    ctx.textAlign = 'center';
    var dy = fadeUp(0.35); ctx.fillStyle = '#F3EFE9'; ctx.font = '700 ' + (30 * k) + 'px "Plus Jakarta Sans", Inter, sans-serif';
    ctx.fillText('LiviSpace', W / 2, y + 30 * k + dy); y += 40 * k + 4 * k;
    dy = fadeUp(0.5); ctx.fillStyle = '#C9AE86'; ctx.font = '600 ' + (11 * k) + 'px "Plus Jakarta Sans", Inter, sans-serif';
    spaced(ctx, 'BETTER LIVING', W / 2, y + 12 * k + dy, 3 * k); y += 16 * k + 8 * k;
    dy = fadeUp(0.62); ctx.fillStyle = '#A8A097'; ctx.font = '400 ' + (14 * k) + 'px "Plus Jakarta Sans", Inter, sans-serif';
    ctx.fillText('Design spaces for better living', W / 2, y + 15 * k + dy); y += 20 * k + 48 * k;
    // _LoadingLine: indeterminate LinearProgressIndicator
    var la2 = easeOut((e - 0.75) / 0.4); ctx.globalAlpha = (1 - out) * la2;
    var tw = 150 * k, th = 5 * k, tx = W / 2 - tw / 2;
    ctx.save(); rr(ctx, tx, y, tw, th, th / 2); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(tx, y, tw, th);
    var u = lineU != null ? lineU : ((e - 0.75) % 1.6) / 1.6; if (u < 0) u = 0;
    ctx.fillStyle = '#C9AE86';
    var a1 = easeOut(Math.min(1, u / .75)), b1 = easeOut(Math.min(1, Math.max(0, (u - .2) / .8)));
    ctx.fillRect(tx + tw * (b1 * 1.4 - .4), y, tw * Math.max(0, (a1 * 1.4 - .4) - (b1 * 1.4 - .4)), th);
    var u2 = (u + .55) % 1, a2 = easeOut(u2 / .6), b2 = easeOut(Math.max(0, (u2 - .15) / .85));
    ctx.globalAlpha *= .7; ctx.fillRect(tx + tw * (b2 * 1.6 - .6), y, tw * Math.max(0, (a2 * 1.6 - .6) - (b2 * 1.6 - .6)), th);
    ctx.restore();
    ctx.restore();
  }
  if (inW > 0 && IMG.welcome && IMG.welcome.naturalWidth) {
    var iw = IMG.welcome.naturalWidth, ih = IMG.welcome.naturalHeight, s = Math.max(W / iw, H / ih);
    var dw = iw * s, dh = ih * s;
    ctx.save(); ctx.globalAlpha = inW;
    ctx.drawImage(IMG.welcome, (W - dw) / 2, (H - dh) / 2 + (1 - inW) * 40 * k, dw, dh);
    var pr = Math.max(0, (e - 4.6) / 0.9);               // Get Started press pulse
    if (pr > 0 && pr < 1) { ctx.strokeStyle = 'rgba(201,174,134,' + (0.6 * (1 - pr)) + ')'; ctx.lineWidth = 3; var bx = 24 * k * (W / dw) * (dw / W), byy = (H - dh) / 2 + dh * (1522 / 1688); rr(ctx, W * 0.06 - pr * 8, byy - dh * 0.036 - pr * 8, W * 0.88 + pr * 16, dh * 0.072 + pr * 16, 60); ctx.stroke(); }
    ctx.restore();
  }
  if (end > 0) { ctx.fillStyle = 'rgba(14,13,12,' + end + ')'; ctx.fillRect(0, 0, W, H); }
  ctx.fillStyle = '#000'; rr(ctx, W / 2 - 70, 26, 140, 40, 20); ctx.fill();
  ctx.restore();
}
// CeylonGO (Lanka_Raill repo): recreated from lib/features/onboarding/presentation/splash_screen.dart,
// lib/core/widgets/app_logo.dart, assets/icons/logo_mark.svg and AppColors.
var CG = { charcoal: '#1E2020', tile: '#1D201F', tileMid: '#1F2A25', tileGreen: '#2C8A60', tileMint: '#43F0A2', glowGreen: '46,190,122', glowGrey: '90,92,96', signal: '#3EE89B', soft: '#C9D2CD' };
var CG_TRAIN = 'M8 41 L60 33 C73 31.5 82 39 84.5 51 L86 61 C86.6 66 83 69.5 77.5 69.5 L13 61 C10 60.6 8.5 58 9.6 55.5 Z M64.5 37.6 C72 37.4 77.4 43.5 79 52.5 L79.6 56.6 L71 56.2 C70 48 67.6 42.2 64.5 37.6 Z M45 39.5 L58.6 37.8 C61.6 41.4 63.3 46 64 51 L45.6 49.6 Z M19 54.2 L70 59.5 L69.6 62.3 L18.6 56.8 Z';
var CG_RAIL1 = 'M10 70.5 L90 77.5 L90 80 L10 72.5 Z', CG_RAIL2 = 'M24 77 L86 83 L86 85 L24 78.6 Z';
var cgPaths = null;
function cgMark(ctx, x, y, s, slide, glow) {
  if (!cgPaths && window.Path2D) cgPaths = { train: new Path2D(CG_TRAIN), r1: new Path2D(CG_RAIL1), r2: new Path2D(CG_RAIL2) };
  var rad = s * .24;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = s * .12; ctx.shadowOffsetY = s * .04;
  if (glow) { ctx.shadowColor = 'rgba(62,232,155,' + (.28 * glow) + ')'; ctx.shadowBlur = s * .5; ctx.shadowOffsetY = s * .1; }
  var g = ctx.createLinearGradient(0, y, 0, y + s);
  g.addColorStop(0, CG.tile); g.addColorStop(.38, CG.tileMid); g.addColorStop(.72, CG.tileGreen); g.addColorStop(1, CG.tileMint);
  ctx.fillStyle = g; rr(ctx, x, y, s, s, rad); ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  rr(ctx, x, y, s, s, rad); ctx.clip();
  var core = ctx.createRadialGradient(x + s / 2, y + s * .38, 0, x + s / 2, y + s * .38, s * .72);
  core.addColorStop(0, CG.tile); core.addColorStop(.5, CG.tile); core.addColorStop(1, 'rgba(29,32,31,0)');
  ctx.fillStyle = core; ctx.fillRect(x, y, s, s);
  if (cgPaths) {
    var gs = s * .74 / 100, gx = x + s * .13, gy = y + s * .13, off = (slide || 0) * s;
    if (slide) { // speed lines behind the train while it arrives
      ctx.strokeStyle = 'rgba(62,232,155,' + Math.min(.8, Math.abs(slide) * 2) + ')'; ctx.lineWidth = s * .015;
      [.45, .52, .59].forEach(function (yy, i) { ctx.beginPath(); ctx.moveTo(gx + off - s * (.05 + i * .06), y + s * yy); ctx.lineTo(gx + off - s * (.35 + i * .08), y + s * yy); ctx.stroke(); });
    }
    ctx.save(); ctx.translate(gx, gy); ctx.scale(gs, gs);
    ctx.fillStyle = '#FFFFFF'; ctx.fill(cgPaths.r1); ctx.globalAlpha = .7; ctx.fill(cgPaths.r2); ctx.globalAlpha = 1;
    ctx.translate(off / gs, 0);
    ctx.fill(cgPaths.train, 'evenodd');
    ctx.fillStyle = CG.tile; [[16, 43.4], [23, 43.2], [30, 42.9], [37, 42.7]].forEach(function (w) { rr(ctx, w[0], w[1], 2.4, 5.2, 1); ctx.fill(); });
    ctx.fillStyle = CG.signal; ctx.beginPath(); ctx.arc(80.5, 64, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
var CG_HOLD = 2.2; // AppDurations.splash
function drawCeylon(ctx, W, H, t, e) {
  var k = W / 390;
  ctx.clearRect(0, 0, W, H);
  ctx.save(); rr(ctx, 0, 0, W, H, 62); ctx.clip();
  var out = easeOut((e - CG_HOLD) / 0.6), inH = easeOut((e - CG_HOLD - 0.05) / 0.6);
  if (out < 1) {
    ctx.save(); ctx.translate(-out * W * .3, 0); ctx.globalAlpha = 1 - out;
    ctx.fillStyle = CG.charcoal; ctx.fillRect(0, 0, W, H);
    var ga = easeOut(e / 0.8);
    [[-1, -0.76, CG.glowGreen, .85, .84], [1, -1, CG.glowGrey, .75, .8], [0.7, 1, CG.glowGreen, .8, .9]].forEach(function (q) {
      var cx = (q[0] + 1) / 2 * W, cy = (q[1] + 1) / 2 * H, r = q[4] * W;
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, 'rgba(' + q[2] + ',' + (q[3] * ga) + ')'); g.addColorStop(1, 'rgba(' + q[2] + ',0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    });
    var s = 150 * k, colH = s + 26 * k + 48 * k + 8 * k + 24 * k, cyB = H * 0.39, top = cyB - colH / 2;
    var la = easeOut((e - .1) / .5), sc = .7 + .3 * easeBack((e - .1) / .65);
    var slide = -0.55 * (1 - easeOut((e - .35) / .75));
    ctx.save(); ctx.globalAlpha *= la; ctx.translate(W / 2, top + s / 2); ctx.scale(sc, sc);
    cgMark(ctx, -s / 2, -s / 2, s, slide, la); ctx.restore();
    function fade(d) { var a = easeOut((e - d) / .5); ctx.globalAlpha = (1 - out) * a; return (1 - a) * 14 * k; }
    ctx.textAlign = 'center';
    var y = top + s + 26 * k, dy = fade(.75);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '800 ' + (40 * k) + 'px "Plus Jakarta Sans", Inter, sans-serif';
    ctx.fillText('CeylonGO', W / 2, y + 38 * k + dy);
    y += 48 * k + 8 * k; dy = fade(.9);
    ctx.fillStyle = CG.soft; ctx.font = '400 ' + (16 * k) + 'px "Plus Jakarta Sans", Inter, sans-serif';
    ctx.fillText('Explore Sri Lanka. Travel by Train.', W / 2, y + 18 * k + dy);
    // footer: page dots + subtitle pill
    dy = fade(1.05);
    var fy = H - 60 * k - (6 * k + 14 * k + 34 * k) + dy;
    var dx = W / 2 - (24 + 6 + 6 + 2 * 8) * k / 2;
    ctx.fillStyle = CG.signal; rr(ctx, dx, fy, 24 * k, 6 * k, 3 * k); ctx.fill();
    ctx.fillStyle = 'rgba(62,232,155,.35)'; rr(ctx, dx + 32 * k, fy, 6 * k, 6 * k, 3 * k); ctx.fill(); rr(ctx, dx + 46 * k, fy, 6 * k, 6 * k, 3 * k); ctx.fill();
    var label = 'SRI LANKA RAILWAY COMPANION';
    ctx.font = '700 ' + (11 * k) + 'px Inter, sans-serif';
    var lw = 0, i; for (i = 0; i < label.length; i++) lw += ctx.measureText(label[i]).width + .88 * k;
    var pw = lw + 32 * k, ph = 34 * k, px = W / 2 - pw / 2, py = fy + 20 * k;
    ctx.fillStyle = 'rgba(20,22,22,.55)'; rr(ctx, px, py, pw, ph, ph / 2); ctx.fill();
    ctx.strokeStyle = 'rgba(62,232,155,.45)'; ctx.lineWidth = 1.5; rr(ctx, px, py, pw, ph, ph / 2); ctx.stroke();
    ctx.fillStyle = CG.signal; spaced(ctx, label, W / 2, py + ph / 2 + 4 * k, .88 * k);
    ctx.restore();
  }
  if (inH > 0 && IMG.cgHome && IMG.cgHome.naturalWidth) { // context.go(home)
    var iw = IMG.cgHome.naturalWidth, ih = IMG.cgHome.naturalHeight, sc2 = W / iw, dh = ih * sc2;
    var scroll = Math.min(dh - H, Math.max(0, (e - CG_HOLD - 1.2) / 1.6) * 90);
    ctx.save(); ctx.globalAlpha = inH; ctx.drawImage(IMG.cgHome, (1 - inH) * W * .3, -scroll, W, dh); ctx.restore();
  }
  ctx.fillStyle = '#000'; rr(ctx, W / 2 - 70, 26, 140, 40, 20); ctx.fill();
  ctx.restore();
}
// Four screens per app, each on its own phone on the stage.
var STAGES = ['App loading', 'Splash', 'Welcome', 'Home'];
function wrapLines(ctx, txt, maxW) {
  var words = txt.split(' '), lines = [], cur = '';
  words.forEach(function (w) { var tst = cur ? cur + ' ' + w : w; if (ctx.measureText(tst).width > maxW && cur) { lines.push(cur); cur = w; } else cur = tst; });
  if (cur) lines.push(cur); return lines;
}
function coverImg(ctx, img, W, H, ax, top) {
  var iw = img.naturalWidth, ih = img.naturalHeight, s = Math.max(W / iw, H / ih), dw = iw * s, dh = ih * s;
  var x = (W - dw) * ((ax == null ? 0 : ax) + 1) / 2, y = top ? 0 : (H - dh) / 2;
  ctx.drawImage(img, x, y, dw, dh);
}
function screenFrame(ctx, W, H, body) {
  ctx.clearRect(0, 0, W, H); ctx.save(); rr(ctx, 0, 0, W, H, 62); ctx.clip();
  body();
  ctx.fillStyle = '#000'; rr(ctx, W / 2 - 70, 26, 140, 40, 20); ctx.fill();
  ctx.restore();
}
function indeterminate(ctx, x, y, w, h, t, col, track) {
  ctx.save(); rr(ctx, x, y, w, h, h / 2); ctx.clip();
  ctx.fillStyle = track; ctx.fillRect(x, y, w, h);
  var u = (t % 1.6) / 1.6, a1 = easeOut(Math.min(1, u / .75)), b1 = easeOut(Math.max(0, (u - .2) / .8));
  ctx.fillStyle = col; ctx.fillRect(x + w * (b1 * 1.4 - .4), y, w * Math.max(0, (a1 - b1) * 1.4), h);
  var u2 = (u + .55) % 1, a2 = easeOut(u2 / .6), b2 = easeOut(Math.max(0, (u2 - .15) / .85));
  ctx.globalAlpha = .7; ctx.fillRect(x + w * (b2 * 1.6 - .6), y, w * Math.max(0, (a2 - b2) * 1.6), h);
  ctx.restore();
}
// 1 · App loading: just the mark, breathing, with a loading line.
function drawLoadingScreen(ctx, W, H, p, t) {
  if (p.name === 'Yum Lanka') { drawYumSplash(ctx, W, H, t, true); return; }
  screenFrame(ctx, W, H, function () {
    var k = W / 390, cyc = t % 2.8, breathe = 1 + Math.sin(t * 2.2) * .03;
    if (p.name === 'CeylonGO') {
      ctx.fillStyle = CG.charcoal; ctx.fillRect(0, 0, W, H);
      var g = ctx.createRadialGradient(W / 2, H * .44, 0, W / 2, H * .44, W * .8); g.addColorStop(0, 'rgba(46,190,122,' + (.22 + Math.sin(t * 2.2) * .06) + ')'); g.addColorStop(1, 'rgba(46,190,122,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var s = 150 * k * breathe, slide = cyc < 1.1 ? -0.6 * (1 - easeOut(cyc / 1.1)) : 0;
      if (cyc > 2.4) slide = 0.6 * easeIn01((cyc - 2.4) / .4);
      cgMark(ctx, W / 2 - s / 2, H * .44 - s / 2, s, slide, 1);
      indeterminate(ctx, W / 2 - 60 * k, H * .44 + 110 * k, 120 * k, 4 * k, t, CG.signal, 'rgba(255,255,255,.10)');
    } else {
      ctx.fillStyle = '#0E0D0C'; ctx.fillRect(0, 0, W, H);
      var g2 = ctx.createRadialGradient(W / 2, H * .44, 0, W / 2, H * .44, W * .7); g2.addColorStop(0, 'rgba(201,174,134,' + (.12 + Math.sin(t * 2.2) * .04) + ')'); g2.addColorStop(1, 'rgba(201,174,134,0)');
      ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
      if (IMG.logo && IMG.logo.naturalWidth) {
        var lh = 140 * k * breathe, lw = lh * 336 / 362;
        var oc = IMG.off2 || (IMG.off2 = document.createElement('canvas')); oc.width = Math.ceil(lw); oc.height = Math.ceil(lh);
        var o = oc.getContext('2d'); o.clearRect(0, 0, oc.width, oc.height); o.globalCompositeOperation = 'source-over'; o.drawImage(IMG.logo, 0, 0, lw, lh);
        var sh = (cyc - .6) / .9;
        if (sh > 0 && sh < 1) { o.globalCompositeOperation = 'source-atop'; var gx = -lw + sh * lw * 3, gg = o.createLinearGradient(gx, 0, gx + lw * .7, lh); gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(.5, 'rgba(255,248,235,.55)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); o.fillStyle = gg; o.fillRect(0, 0, oc.width, oc.height); }
        ctx.save(); ctx.shadowColor = 'rgba(122,128,240,.35)'; ctx.shadowBlur = 40 * k; ctx.drawImage(oc, W / 2 - lw / 2, H * .44 - lh / 2); ctx.restore();
      }
      indeterminate(ctx, W / 2 - 60 * k, H * .44 + 110 * k, 120 * k, 4 * k, t, '#C9AE86', 'rgba(255,255,255,.08)');
    }
  });
}
function easeIn01(x) { x = clamp01(x); return x * x * x; }
// 2 · Splash: the app's real splash, settled, loading line still running.
function drawSplashScreen(ctx, W, H, p, t) {
  if (p.name === 'Yum Lanka') { drawYumShot(ctx, W, H, IMG.ySplash); return; }
  if (p.name === 'CeylonGO') drawCeylon(ctx, W, H, t, 1.9);
  else drawLivi(ctx, W, H, t, 2.0, (t % 1.6) / 1.6);
}
// 3 · Welcome
function drawWelcomeScreen(ctx, W, H, p) {
  if (p.name === 'Yum Lanka') { drawYumShot(ctx, W, H, IMG.yHome); return; }
  screenFrame(ctx, W, H, function () {
    if (p.name !== 'CeylonGO') { ctx.fillStyle = '#0E0D0C'; ctx.fillRect(0, 0, W, H); if (IMG.welcome && IMG.welcome.naturalWidth) coverImg(ctx, IMG.welcome, W, H, 0); return; }
    // CeylonGO WelcomeScreen (welcome_screen.dart): Nine Arch Bridge backdrop, brand row, hero copy, Get started.
    var k = W / 390;
    ctx.fillStyle = '#0B1912'; ctx.fillRect(0, 0, W, H);
    if (IMG.cgArch && IMG.cgArch.naturalWidth) coverImg(ctx, IMG.cgArch, W, H, -0.2);
    var g = ctx.createLinearGradient(0, 0, 0, H);
    [[0, 'rgba(11,25,18,.55)'], [.22, 'rgba(11,25,18,0)'], [.42, 'rgba(11,25,18,0)'], [.68, 'rgba(11,25,18,.92)'], [1, '#0B1912']].forEach(function (s) { g.addColorStop(s[0], s[1]); });
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    var top = 58 * k, gx = 20 * k;
    cgMark(ctx, gx, top, 36 * k, 0, 0);
    ctx.textAlign = 'left'; ctx.fillStyle = '#FFFFFF'; ctx.font = '800 ' + (19 * k) + 'px "Plus Jakarta Sans", Inter, sans-serif';
    ctx.fillText('CeylonGO', gx + 46 * k, top + 25 * k);
    ctx.font = '600 ' + (13 * k) + 'px Inter, "Noto Sans Sinhala", sans-serif';
    var chip = 'EN · සිං', cw = ctx.measureText(chip).width + 54 * k, ch = 40 * k, cx = W - gx - cw, cy = top - 2 * k;
    ctx.fillStyle = 'rgba(11,25,18,.55)'; rr(ctx, cx, cy, cw, ch, ch / 2); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.6 * k; ctx.beginPath(); ctx.arc(cx + 22 * k, cy + ch / 2, 7 * k, 0, Math.PI * 2); ctx.moveTo(cx + 15 * k, cy + ch / 2); ctx.lineTo(cx + 29 * k, cy + ch / 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx + 22 * k, cy + ch / 2, 3.2 * k, 7 * k, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.fillText(chip, cx + 36 * k, cy + ch / 2 + 4.5 * k);
    var pad = 24 * k, maxW = W - pad * 2, y = H - 32 * k - 56 * k;
    ctx.fillStyle = '#CDEB7A'; rr(ctx, pad, y, maxW, 56 * k, 28 * k); ctx.fill();
    ctx.fillStyle = '#0E1F17'; ctx.font = '700 ' + (16 * k) + 'px "Plus Jakarta Sans", Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Get started', W / 2, y + 34 * k);
    ctx.textAlign = 'left';
    ctx.font = '400 ' + (16 * k) + 'px "Plus Jakarta Sans", Inter, sans-serif';
    var body = wrapLines(ctx, 'Timetables, routes and stations for every line — plus the places worth stepping off for.', maxW);
    y -= 32 * k + body.length * 24 * k;
    ctx.fillStyle = '#C9D8CE'; body.forEach(function (l, i) { ctx.fillText(l, pad, y + 18 * k + i * 24 * k); });
    ctx.font = '800 ' + (36 * k) + 'px "Plus Jakarta Sans", Inter, sans-serif';
    var hero = wrapLines(ctx, 'Explore Sri Lanka. Travel by Train.', maxW);
    y -= 14 * k + hero.length * 40 * k;
    ctx.fillStyle = '#FFFFFF'; hero.forEach(function (l, i) { ctx.fillText(l, pad, y + 33 * k + i * 40 * k); });
    y -= 14 * k + 28 * k;
    ctx.font = '600 ' + (12 * k) + 'px Inter, sans-serif';
    var c1 = 'Nine Arch Bridge, Ella', w1 = ctx.measureText(c1).width + 24 * k, c2 = 'Main Line', w2 = ctx.measureText(c2).width + 24 * k;
    ctx.fillStyle = 'rgba(255,255,255,.18)'; rr(ctx, pad, y, w1, 28 * k, 14 * k); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.fillText(c1, pad + 12 * k, y + 18.5 * k);
    ctx.fillStyle = '#CDEB7A'; rr(ctx, pad + w1 + 8 * k, y, w2, 28 * k, 14 * k); ctx.fill();
    ctx.fillStyle = '#0E1F17'; ctx.fillText(c2, pad + w1 + 20 * k, y + 18.5 * k);
  });
}
// 4 · Home
function drawHomeScreen(ctx, W, H, p) {
  if (p.name === 'Yum Lanka') { drawYumShot(ctx, W, H, IMG.yMenu); return; }
  screenFrame(ctx, W, H, function () {
    var img = p.name === 'CeylonGO' ? IMG.cgHome : IMG.lvHome;
    ctx.fillStyle = p.name === 'CeylonGO' ? '#F3F6F1' : '#0E0D0C'; ctx.fillRect(0, 0, W, H);
    if (img && img.naturalWidth) coverImg(ctx, img, W, H, 0, true);
  });
}

// Yum Lanka (Yum_Lanka repo): splash recreated from lib/features/splash/splash_screen.dart (orange, dark logo tile, wordmark, loading bar);
// the app screens are real emulator screenshots from the repo's docs/screenshots.webp.
function drawYumSplash(ctx, W, H, t, loading) {
  screenFrame(ctx, W, H, function () {
    var k = W / 390, u = loading ? (t % 2.4) / 2.4 : 1;
    ctx.fillStyle = '#FF7A1A'; ctx.fillRect(0, 0, W, H);
    var g = ctx.createRadialGradient(W / 2, H * .46, 0, W / 2, H * .46, W * .9); g.addColorStop(0, '#FF9A45'); g.addColorStop(1, 'rgba(255,122,26,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    var sc = loading ? easeBack(u * 2.2) : 1, a = loading ? clamp01(u * 4) : 1, s = 112 * k * 1.15 * sc, cy = H * .46 - 16 * k;
    ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(90,30,0,.35)'; ctx.shadowBlur = 48 * k; ctx.shadowOffsetY = 24 * k;
    ctx.fillStyle = '#140A04'; rr(ctx, W / 2 - s / 2, cy - s / 2, s, s, s * .3); ctx.fill(); ctx.restore();
    drawGlyph(ctx, 'bowl', W / 2, cy + 2 * k, s * .6, '#FF7A1A');
    var ta = loading ? clamp01((u - .15) * 3) : 1;
    ctx.save(); ctx.globalAlpha = ta; ctx.textAlign = 'center'; ctx.font = '800 ' + (46 * k) + 'px "Plus Jakarta Sans", Inter, sans-serif';
    var w1 = ctx.measureText('Yum').width, w2 = ctx.measureText('Lanka').width, x0 = W / 2 - (w1 + w2) / 2, ty = cy + s / 2 + 62 * k;
    ctx.textAlign = 'left'; ctx.fillStyle = '#140A04'; ctx.fillText('Yum', x0, ty); ctx.fillStyle = '#FFF4EA'; ctx.fillText('Lanka', x0 + w1, ty);
    ctx.textAlign = 'center'; ctx.fillStyle = '#2A1408'; ctx.font = '500 ' + (15 * k) + 'px Inter, sans-serif'; ctx.fillText('Sri Lankan flavours, delivered hot.', W / 2, ty + 34 * k); ctx.restore();
    var bw = 160 * k, bx = W / 2 - bw / 2, by = H - 120 * k;
    ctx.fillStyle = 'rgba(20,10,4,.18)'; rr(ctx, bx, by, bw, 4 * k, 2 * k); ctx.fill();
    var f = loading ? easeInOutQ(u) : 1; ctx.fillStyle = '#140A04'; rr(ctx, bx, by, Math.max(4 * k, bw * f), 4 * k, 2 * k); ctx.fill();
  });
}
function easeInOutQ(x) { x = clamp01(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
function drawYumShot(ctx, W, H, img) {
  screenFrame(ctx, W, H, function () { ctx.fillStyle = '#0E0B0A'; ctx.fillRect(0, 0, W, H); if (img && img.naturalWidth) coverImg(ctx, img, W, H, 0, true); });
}
var SCREEN_FNS = [drawLoadingScreen, drawSplashScreen, drawWelcomeScreen, drawHomeScreen];
// Icons: Lucide (ISC) for concepts, Simple Icons (CC0) for brands.
var PIN_TOP = 88;
function clamp01(x) { return Math.max(0, Math.min(1, x)); }
function easeInOut(x) { x = clamp01(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
var PH = [0, .22, .32, .72];
function iconTile(ctx, p, x, y, s) {
  if (p.name === 'CeylonGO') { cgMark(ctx, x, y, s, 0, 0); return; }
  ctx.save(); ctx.shadowColor = hexA(p.accent, .45); ctx.shadowBlur = s * .35;
  ctx.fillStyle = '#17130F'; rr(ctx, x, y, s, s, s * .24); ctx.fill(); ctx.shadowBlur = 0;
  var g = ctx.createLinearGradient(x, y, x + s, y + s); g.addColorStop(0, hexA(p.accent, .9)); g.addColorStop(1, hexA(p.accent, .2));
  ctx.strokeStyle = g; ctx.lineWidth = Math.max(2, s * .025); rr(ctx, x, y, s, s, s * .24); ctx.stroke();
  if (p.name === 'LiviSpace' && IMG.logo && IMG.logo.naturalWidth) { var h = s * .72, w = h * 336 / 362; ctx.drawImage(IMG.logo, x + (s - w) / 2, y + (s - h) / 2, w, h); }
  else drawGlyph(ctx, LOGOS[p.name] || 'target', x + s / 2, y + s / 2, s * .6, p.accent);
  ctx.restore();
}
function drawHome(ctx, W, H, p, lp) {
  var g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#1C1612'); g.addColorStop(1, '#0B0A09'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  var rg = ctx.createRadialGradient(W * .7, H * .25, 0, W * .7, H * .25, W); rg.addColorStop(0, hexA(p.accent, .2)); rg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  var s = 92, gap = (W - 4 * s) / 5, top = 150, r, c;
  for (r = 0; r < 5; r++) for (c = 0; c < 4; c++) {
    if (r === 2 && c === 1) continue;
    var x = gap + c * (s + gap), y = top + r * (s + 58);
    ctx.fillStyle = 'rgba(237,224,206,.06)'; rr(ctx, x, y, s, s, 22); ctx.fill();
    ctx.fillStyle = 'rgba(237,224,206,.08)'; rr(ctx, x + 18, y + s + 14, s - 36, 8, 4); ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,245,230,.06)'; rr(ctx, 24, H - 170, W - 48, 130, 44); ctx.fill();
  for (c = 0; c < 4; c++) { ctx.fillStyle = 'rgba(237,224,206,.07)'; rr(ctx, 24 + 22 + c * ((W - 48 - 44 - s) / 3), H - 151, s, s, 22); ctx.fill(); }
  var ix = gap + (s + gap), iy = top + 2 * (s + 58);
  var press = 1 - 0.1 * Math.sin(Math.PI * clamp01((lp - .15) / .06));
  ctx.save(); ctx.translate(ix + s / 2, iy + s / 2); ctx.scale(press, press); ctx.translate(-(ix + s / 2), -(iy + s / 2)); iconTile(ctx, p, ix, iy, s); ctx.restore();
  ctx.fillStyle = '#EFE8DE'; ctx.font = '500 17px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(p.appName || p.name, ix + s / 2, iy + s + 28);
  var hl = clamp01((lp - .08) / .07), rp = clamp01((lp - .15) / .07);
  if (hl > 0 && rp < 1) { ctx.fillStyle = 'rgba(255,255,255,' + (.22 * hl * (1 - rp)) + ')'; ctx.beginPath(); ctx.arc(ix + s * .62, iy + s * .62, 24, 0, Math.PI * 2); ctx.fill(); }
  if (rp > 0 && rp < 1) { ctx.strokeStyle = hexA(p.accent, .75 * (1 - rp)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ix + s / 2, iy + s / 2, s * .45 + rp * s * .7, 0, Math.PI * 2); ctx.stroke(); }
  return { x: ix, y: iy, s: s };
}
function drawAppScreen(ctx, W, H, p, a) {
  ctx.fillStyle = '#0F0E0D'; ctx.fillRect(0, 0, W, H);
  var y = 120 + (1 - a) * 40; ctx.globalAlpha = a; ctx.textAlign = 'left';
  ctx.fillStyle = '#A39A8F'; ctx.font = '500 15px "JetBrains Mono", monospace'; ctx.fillText(p.scr.kicker, 36, y);
  ctx.fillStyle = '#EFE8DE'; ctx.font = '600 38px Inter, sans-serif'; ctx.fillText(p.scr.title, 36, y + 46);
  ctx.fillStyle = p.accent; ctx.beginPath(); ctx.arc(W - 60, y + 28, 24, 0, Math.PI * 2); ctx.fill();
  y += 86; ctx.fillStyle = '#171513'; rr(ctx, 30, y, W - 60, 250, 30); ctx.fill();
  ctx.strokeStyle = 'rgba(237,224,206,.1)'; ctx.lineWidth = 2; rr(ctx, 30, y, W - 60, 250, 30); ctx.stroke();
  ctx.fillStyle = p.accent; ctx.font = '400 62px "Cormorant Garamond", Georgia, serif'; ctx.fillText(p.scr.big, 56, y + 190);
  ctx.fillStyle = '#A39A8F'; ctx.font = '400 18px Inter, sans-serif'; ctx.fillText(p.scr.bigSub, 56, y + 226);
  y += 276;
  p.scr.rows.forEach(function (r, i) {
    var yy = y + i * 104 + (1 - a) * 24 * (i + 1);
    ctx.fillStyle = '#1A1714'; rr(ctx, 30, yy, W - 60, 88, 24); ctx.fill();
    ctx.strokeStyle = 'rgba(237,224,206,.14)'; rr(ctx, 52, yy + 22, 44, 44, 13); ctx.stroke();
    ctx.fillStyle = '#EFE8DE'; ctx.font = '600 20px Inter, sans-serif'; ctx.fillText(r.a, 116, yy + 40);
    ctx.fillStyle = '#A39A8F'; ctx.font = '400 16px Inter, sans-serif'; ctx.fillText(r.b, 116, yy + 66);
  });
  ctx.fillStyle = p.accent; rr(ctx, 30, H - 140, W - 60, 80, 26); ctx.fill();
  ctx.fillStyle = '#120D08'; ctx.font = '600 21px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(p.scr.cta, W / 2, H - 92);
  ctx.globalAlpha = 1;
}
// One project = lp 0→1: app icon on the home screen → tap → launch zoom → splash + loading → first screen.
function drawScreen(ctx, W, H, p, lp, t) {
  var L0 = PH[1], L1 = PH[2], S1 = PH[3];
  if (lp >= L1) {
    if (p.name === 'CeylonGO') { drawCeylon(ctx, W, H, t, lp < S1 ? (lp - L1) / (S1 - L1) * 2.8 : 2.8 + (lp - S1) / (1 - S1) * 2.6); return; }
    if (p.name === 'LiviSpace' && IMG.logo && IMG.logo.naturalWidth) {
      drawLivi(ctx, W, H, t, lp < S1 ? (lp - L1) / (S1 - L1) * 2.55 : 2.55 + (lp - S1) / (1 - S1) * 2.9); return;
    }
    if (p.name === 'Yum Lanka') { if (lp < S1) { drawYumSplash(ctx, W, H, t, true); return; } }
    else if (lp < S1) { drawSplash(ctx, W, H, p, t, clamp01((lp - L1) / (S1 - L1 - .08)), 0); return; }
  }
  ctx.clearRect(0, 0, W, H); ctx.save(); rr(ctx, 0, 0, W, H, 62); ctx.clip();
  if (lp < L1) {
    var ic = drawHome(ctx, W, H, p, lp), k = easeOut((lp - L0) / (L1 - L0));
    if (lp > L0) {
      var x = ic.x * (1 - k), y = ic.y * (1 - k), w = ic.s + (W - ic.s) * k, h = ic.s + (H - ic.s) * k, rad = ic.s * .24 * (1 - k) + 62 * k;
      ctx.save(); ctx.fillStyle = p.name === 'LiviSpace' ? '#0E0D0C' : p.name === 'CeylonGO' ? '#1E2020' : p.name === 'Yum Lanka' ? '#FF7A1A' : '#0F0D0B'; rr(ctx, x, y, w, h, rad); ctx.fill(); ctx.clip();
      var is = ic.s * (1 + k * .9); iconTile(ctx, p, x + w / 2 - is / 2, y + h / 2 - is / 2 - k * H * .08, is); ctx.restore();
    }
  } else {
    drawAppScreen(ctx, W, H, p, easeOut((lp - S1) / .12));
  }
  ctx.fillStyle = '#000'; rr(ctx, W / 2 - 70, 26, 140, 40, 20); ctx.fill();
  ctx.restore();
}

export { IMG, PIN_TOP, SCREEN_FNS, STAGES, rr, hexA, clamp01, easeInOut };
