// Pinned phone-on-a-stage showcase (three.js). Plain JS kept as designed.
/* eslint-disable */
// @ts-nocheck
import { PROJECTS } from '../data/showcase';
import { IMG, PIN_TOP, SCREEN_FNS, rr, clamp01, easeInOut } from './screens';

const SCREEN_IMAGES = {
  logo: '/design/livispace-logo.png', welcome: '/design/livispace-welcome.png',
  cgHome: '/design/ceylongo-home.png', cgArch: '/design/ceylongo-arch.jpg', lvHome: '/design/livispace-home.png',
  ySplash: '/design/yumlanka-splash.jpg', yHome: '/design/yumlanka-home.jpg', yMenu: '/design/yumlanka-menu.jpg',
};

function makePhone(T, cv) {
  var host = cv.parentNode, o = { mx: 0, my: 0, rot: 0, host: host, frameN: 0, lastPh: -1 };
  var renderer = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = T.SRGBColorSpace; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  var scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .1, 100);
  cam.position.set(0, 2.1, 15); cam.lookAt(0, -.15, 0);
  scene.fog = new T.Fog(0x0b0a09, 13.5, 21);
  var pm = new T.PMREMGenerator(renderer), env = new T.Scene();
  env.add(new T.Mesh(new T.BoxGeometry(20, 20, 20), new T.MeshBasicMaterial({ color: 0x0a0807, side: T.BackSide })));
  [[0, 6, 4, 0xffe2bd, 12, 4], [-7, 0, 3, 0xc9935f, 3, 10], [7, 2, -2, 0xf3d3a8, 3, 8]].forEach(function (l) { var m = new T.Mesh(new T.PlaneGeometry(l[4], l[5]), new T.MeshBasicMaterial({ color: l[3], side: T.DoubleSide })); m.position.set(l[0], l[1], l[2]); m.lookAt(0, 0, 0); env.add(m); });
  scene.environment = pm.fromScene(env, .04).texture;
  scene.add(new T.AmbientLight(0xffffff, .3));
  var key = new T.DirectionalLight(0xffe0bb, 2.0); key.position.set(4, 7, 9); scene.add(key);
  var rim = new T.PointLight(0xc9935f, 40, 18); rim.position.set(0, -1, -4); scene.add(rim);

  // rounded stage
  var stage = new T.Group(); stage.position.y = -2.05; scene.add(stage);
  var deck = new T.Mesh(new T.CylinderGeometry(3.9, 4.05, .32, 96), new T.MeshPhysicalMaterial({ color: 0x15110e, metalness: .55, roughness: .35, clearcoat: .6 }));
  deck.position.y = -.16; stage.add(deck);
  var brass = new T.MeshPhysicalMaterial({ color: 0xc08a56, metalness: 1, roughness: .28, emissive: 0x3a2412, emissiveIntensity: .4 });
  var lip = new T.Mesh(new T.TorusGeometry(3.9, .045, 12, 128), brass); lip.rotation.x = Math.PI / 2; stage.add(lip);
  [1.6, 2.7].forEach(function (r) { var ring = new T.Mesh(new T.RingGeometry(r - .012, r + .012, 128), new T.MeshBasicMaterial({ color: 0xc9935f, transparent: true, opacity: .35, side: T.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = .005; stage.add(ring); });
  var ticks = new T.Group(); stage.add(ticks);
  for (var q = 0; q < 48; q++) { var tk = new T.Mesh(new T.BoxGeometry(.02, .01, q % 12 === 0 ? .32 : .14), new T.MeshBasicMaterial({ color: 0xe2b887, transparent: true, opacity: q % 12 === 0 ? .9 : .35 })); var a = q / 48 * Math.PI * 2; tk.position.set(Math.sin(a) * 3.55, .01, Math.cos(a) * 3.55); tk.rotation.y = a; ticks.add(tk); }
  var gc = document.createElement('canvas'); gc.width = gc.height = 256; var gx = gc.getContext('2d'), gg = gx.createRadialGradient(128, 128, 0, 128, 128, 128);
  gg.addColorStop(0, 'rgba(201,147,95,.55)'); gg.addColorStop(.6, 'rgba(201,147,95,.12)'); gg.addColorStop(1, 'rgba(201,147,95,0)'); gx.fillStyle = gg; gx.fillRect(0, 0, 256, 256);
  var halo = new T.Mesh(new T.PlaneGeometry(11, 11), new T.MeshBasicMaterial({ map: new T.CanvasTexture(gc), transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
  halo.rotation.x = -Math.PI / 2; halo.position.y = -.33; stage.add(halo);

  // one phone on the stage; its screen changes as you scroll
  var W = 2.7, H = 5.6, R = .44, D = .2, bev = .06, S = .8;
  var sh = new T.Shape(); sh.moveTo(-W / 2 + R, -H / 2); sh.lineTo(W / 2 - R, -H / 2); sh.quadraticCurveTo(W / 2, -H / 2, W / 2, -H / 2 + R); sh.lineTo(W / 2, H / 2 - R); sh.quadraticCurveTo(W / 2, H / 2, W / 2 - R, H / 2); sh.lineTo(-W / 2 + R, H / 2); sh.quadraticCurveTo(-W / 2, H / 2, -W / 2, H / 2 - R); sh.lineTo(-W / 2, -H / 2 + R); sh.quadraticCurveTo(-W / 2, -H / 2, -W / 2 + R, -H / 2);
  var geo = new T.ExtrudeGeometry(sh, { depth: D, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 5, curveSegments: 20 }); geo.translate(0, 0, -D / 2);
  var faceMat = new T.MeshPhysicalMaterial({ color: 0x1c1713, metalness: .6, roughness: .32, clearcoat: 1, clearcoatRoughness: .15 });
  var edgeMat = new T.MeshPhysicalMaterial({ color: 0xc08a56, metalness: 1, roughness: .26 });
  var plane = new T.PlaneGeometry(W - .16, H - .16);
  var g1 = new T.Group(); g1.add(new T.Mesh(geo, [faceMat, edgeMat]));
  var sc1 = document.createElement('canvas'); sc1.width = 540; sc1.height = 1120;
  var tex1 = new T.CanvasTexture(sc1); tex1.colorSpace = T.SRGBColorSpace; tex1.anisotropy = 8;
  var mat1 = new T.MeshBasicMaterial({ map: tex1, transparent: true, toneMapped: false });
  var scr1 = new T.Mesh(plane, mat1); scr1.position.z = D / 2 + bev + .004; g1.add(scr1);
  var glass1 = new T.Mesh(plane, new T.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .05, roughness: .05, metalness: 0, clearcoat: 1 })); glass1.position.z = D / 2 + bev + .008; g1.add(glass1);
  [[W / 2 + bev, 1.3, .55], [-W / 2 - bev, 1.6, .35], [-W / 2 - bev, 1.05, .55]].forEach(function (b) { var m = new T.Mesh(new T.BoxGeometry(.05, b[2], .1), edgeMat); m.position.set(b[0], b[1], 0); g1.add(m); });
  var shadow1 = new T.Mesh(new T.CircleGeometry(1.3, 48), new T.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .55, depthWrite: false }));
  shadow1.rotation.x = -Math.PI / 2; shadow1.scale.set(1, .32, 1); shadow1.position.set(0, -2.04, .2); scene.add(shadow1);
  S = .8; g1.scale.setScalar(S); scene.add(g1);
  stage.scale.set(.82, 1, .82);
  var offA = document.createElement('canvas'), offB = document.createElement('canvas'); offA.width = offB.width = 540; offA.height = offB.height = 1120;
  o.one = { g: g1, sc: sc1, ctx: sc1.getContext('2d'), tex: tex1, shadow: shadow1, A: offA, B: offB, actx: offA.getContext('2d'), bctx: offB.getContext('2d') };
  o.stage = stage; o.ticks = ticks;
  function size() { var w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  size(); if (window.ResizeObserver) { o.ro = new ResizeObserver(size); o.ro.observe(host); }
  host.addEventListener('pointermove', function (e) { var r = host.getBoundingClientRect(); o.mx = (e.clientX - r.left) / r.width * 2 - 1; o.my = (e.clientY - r.top) / r.height * 2 - 1; });
  host.addEventListener('pointerleave', function () { o.mx = 0; o.my = 0; });
  o.renderer = renderer; o.scene = scene; o.cam = cam; o.S = S;
  return o;
}

function createLoop(T, { pin, stick, canvas, bar, onStep }) {
  Object.entries(SCREEN_IMAGES).forEach(([k, src]) => {
    if (!IMG[k]) { IMG[k] = new Image(); IMG[k].src = src; }
  });
  if (document.fonts) ['700 40px "Plus Jakarta Sans"', '800 40px "Plus Jakarta Sans"', '400 66px "Cormorant Garamond"'].forEach(f => document.fonts.load(f));
  const o = makePhone(T, canvas);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0, step = -1;

  // Scroll position through the pinned section, 0 to 1
  const progress = () => {
    const total = pin.offsetHeight - stick.offsetHeight;
    const top = parseFloat(getComputedStyle(stick).top) || PIN_TOP;
    return total > 0 ? clamp01((top - pin.getBoundingClientRect().top) / total) * 0.99999 : 0;
  };

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const r = o.host.getBoundingClientRect(), vh = window.innerHeight || 900;
    if (r.bottom < -50 || r.top > vh + 50) return;
    const t = now / 1000, TS = PROJECTS.length * 4, lp = progress();
    // dwell on a screen, then turn the stage to the next one
    const seg = lp * TS, k = Math.min(TS - 1, Math.floor(seg)), f = seg - k;
    const a = Math.min(TS - 1, k + (k < TS - 1 ? easeInOut((f - .55) / .45) : 0));
    const ph = Math.min(TS - 1, Math.round(a));
    if (ph !== step) { step = ph; onStep({ idx: Math.floor(ph / 4), phase: ph % 4 }); }
    bar.style.width = (lp * 100).toFixed(1) + '%';
    const target = -a * (Math.PI / 3) + (reduce ? 0 : o.mx * .1);
    o.rot += (target - o.rot) * .14;
    o.stage.rotation.y = o.rot;
    o.av = o.av == null || reduce ? a : o.av + (a - o.av) * .2;
    const av = o.av, kk = Math.min(TS - 1, Math.floor(av + 1e-4)), tf = clamp01(av - kk), one = o.one, W = one.sc.width, H = one.sc.height;
    // current screen; while moving, the next one pushes in from the right
    try {
      SCREEN_FNS[kk % 4](one.actx, W, H, PROJECTS[Math.floor(kk / 4)], t);
      const c = one.ctx; c.clearRect(0, 0, W, H);
      if (tf > .002 && kk < TS - 1) {
        SCREEN_FNS[(kk + 1) % 4](one.bctx, W, H, PROJECTS[Math.floor((kk + 1) / 4)], t);
        const e = easeInOut(tf);
        c.save(); rr(c, 0, 0, W, H, 62); c.clip();
        c.globalAlpha = 1 - e * .6; c.drawImage(one.A, -e * W * .3, 0);
        c.globalAlpha = 1; c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 40; c.drawImage(one.B, (1 - e) * W, 0);
        c.restore();
      } else c.drawImage(one.A, 0, 0);
    } catch (err) { console.error(err); }
    one.tex.needsUpdate = true;
    one.g.position.set(0, -2.05 + 5.6 * o.S / 2 + .05, .2);
    one.g.rotation.set(0, 0, 0);
    one.shadow.material.opacity = .5 - Math.sin(Math.PI * tf) * .15;
    o.renderer.render(o.scene, o.cam);
  }
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    if (o.ro) o.ro.disconnect();
    o.renderer.dispose();
  };
}

/** Loads three.js when the section is close, then runs the stage. Returns a cleanup function. */
export function startStage(opts) {
  let stop = null, dead = false;
  const io = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    io.disconnect();
    import('three')
      .then(T => { if (!dead) stop = createLoop(T, opts); })
      .catch(err => { console.error(err); if (!dead) opts.onFail(); });
  }, { rootMargin: '1200px 0px' });
  io.observe(opts.pin);
  return () => { dead = true; io.disconnect(); if (stop) stop(); };
}
