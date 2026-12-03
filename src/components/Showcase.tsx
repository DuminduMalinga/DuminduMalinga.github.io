import { Fragment } from 'react';
import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/showcase';
import { STAGES, hexA } from '../lib/screens';
import { startStage } from '../lib/stage';

export default function Showcase() {
  const pinRef = useRef<HTMLDivElement>(null);
  const stickRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [{ idx, phase }, setStep] = useState({ idx: 0, phase: 0 });
  const [noGL, setNoGL] = useState(false);

  useEffect(() => startStage({
    pin: pinRef.current!, stick: stickRef.current!, canvas: canvasRef.current!, bar: barRef.current!,
    onStep: setStep, onFail: () => setNoGL(true),
  }), []);

  const pad = (n: number) => (n < 10 ? '0' : '') + n;
  const current = PROJECTS[idx];
  const cards = [{
    ...current,
    num: pad(idx + 1),
    total: pad(PROJECTS.length),
    glow: hexA(current.accent, 0.14),
    projs: PROJECTS.map((q, j) => ({ label: pad(j + 1) + ' ' + q.name, c: j === idx ? '#160F08' : '#A39A8F', bg: j === idx ? '#E2B887' : 'transparent', bd: j === idx ? '#E2B887' : 'rgba(237,224,206,.16)' })),
    phases: STAGES.map((label, k) => ({ label, c: k === phase ? '#E2B887' : '#6F675E', dot: k === phase ? '#E2B887' : 'rgba(237,224,206,.18)' })),
  }];

  return (
    <>
<section id="work" style={{ paddingTop: "144px" }}>
<div className="wrap">
<div style={{ marginBottom: "40px" }}>
<p className="lbl" style={{ margin: "0 0 16px" }}>03 / Selected work</p>
<h2 className="serif" style={{ margin: "0", fontSize: "64px", lineHeight: "1", fontWeight: "300" }}>Things I've <em style={{ color: "#D6A36F" }}>shipped.</em></h2>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
{cards.map((c, cIndex) => (
<Fragment key={cIndex}>
<div ref={pinRef} className="sc-pin" style={{ position: "relative", height: `${PROJECTS.length * 1850}px` }}>
<div ref={stickRef} className="sc-stick" style={{ position: "sticky", top: "88px" }}>
<article className="card grid-bg sc-card" aria-label={c.name} style={{ padding: "48px 56px", position: "relative", overflow: "hidden", borderColor: "rgba(201,147,95,.22)" }}>
<div aria-hidden="true" style={{ position: "absolute", inset: "0", background: `radial-gradient(600px 420px at 75% 50%, ${c.glow}, transparent 70%)` }}></div>
<div className="show2" style={{ position: "relative" }}>
<div key={c.name} className="sc-text txt-in" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
<span className="mono" style={{ fontSize: "13px", color: "#E2B887", letterSpacing: ".14em" }}>PROJECT {c.num} <span style={{ color: "#7E766C" }}>/ {c.total}</span></span>
<span style={{ flex: "1", height: "1px", background: "rgba(237,224,206,.1)" }}></span>
<span className="tag">{c.kind}</span>
</div>
<h3 className="serif sc-name" style={{ margin: "0", fontSize: "68px", lineHeight: ".95", fontWeight: "300" }}>{c.name}</h3>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.5", color: "#DCD3C7" }}>{c.tagline}</p>
<div className="sc-stack" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
{c.stack.map((s, sIndex) => (
<Fragment key={sIndex}><span className="tag">{s}</span></Fragment>
))}
</div>
<ul className="sc-hl" style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
{c.hl.map((h, hIndex) => (
<Fragment key={hIndex}><li style={{ display: "flex", gap: "12px", fontSize: "14.5px", lineHeight: "1.5", color: "#B9B0A4" }}><span style={{ flex: "none", marginTop: "9px", width: "14px", height: "1px", background: "#C9935F" }}></span>{h}</li></Fragment>
))}
</ul>
<div className="sc-facts" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "1px", background: "rgba(237,224,206,.08)", border: "1px solid rgba(237,224,206,.08)", borderRadius: "14px", overflow: "hidden" }}>
{c.facts.map((fx, fxIndex) => (
<Fragment key={fxIndex}><div style={{ background: "#13110F", padding: "12px 14px" }}><div className="mono" style={{ fontSize: "9.5px", letterSpacing: ".16em", color: "#8E857A", textTransform: "uppercase" }}>{fx.k}</div><div style={{ fontSize: "13px", color: "#EFE8DE", marginTop: "4px" }}>{fx.v}</div></div></Fragment>
))}
</div>
<div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap", marginTop: "8px" }}>
<a href={c.repo} target="_blank" rel="noopener noreferrer" className="btn btn-p" data-cursor="View">GitHub
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg></a>
</div>
</div>
<div data-cursor="Scroll" className="sc-visual" style={{ position: "relative", height: "640px", display: "flex", alignItems: "center", justifyContent: "center" }}>
<canvas ref={canvasRef} role="img" aria-label={`A phone on a stage showing ${c.name}: app loading, splash, welcome and home screens`} style={{ position: "absolute", inset: "0", width: "100%", height: "100%", display: "block", cursor: "grab" }}></canvas>
{noGL && (
<>
<div style={{ width: "270px", height: "556px", borderRadius: "46px", padding: "10px", background: "linear-gradient(145deg,#2E2720,#0E0C0A)", border: "1px solid rgba(226,184,135,.4)", transform: "rotateY(-18deg) rotateX(6deg)" }}>
<div style={{ width: "100%", height: "100%", borderRadius: "37px", background: "#0E0D0C", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "14px" }}>
<span className="serif" style={{ fontSize: "38px", color: "#EFE8DE" }}>{c.name}</span>
<span style={{ width: "120px", height: "4px", borderRadius: "4px", background: c.accent }}></span>
</div>
</div>
</>
)}
<span className="mono sc-hint" style={{ position: "absolute", left: "0", bottom: "40px", fontSize: "10px", letterSpacing: ".18em", color: "#8E857A" }}>SCROLL TO MOVE THROUGH THE APP ↓</span>
<div className="glass sc-legend" style={{ position: "absolute", right: "0", bottom: "40px", borderRadius: "14px", padding: "12px 16px" }}>
<div style={{ display: "flex", gap: "6px", marginBottom: "12px" }}>{c.projs.map((pj, pjIndex) => (
<Fragment key={pjIndex}><span className="mono" style={{ fontSize: "9.5px", letterSpacing: ".12em", textTransform: "uppercase", padding: "5px 10px", borderRadius: "999px", border: `1px solid ${pj.bd}`, background: pj.bg, color: pj.c, transition: "all .3s" }}>{pj.label}</span></Fragment>
))}</div>
<div className="mono" style={{ fontSize: "9px", letterSpacing: ".18em", color: "#A39A8F" }}>SCREENS</div>
<div style={{ marginTop: "10px", height: "2px", width: "200px", background: "rgba(237,224,206,.1)", borderRadius: "2px" }}><div ref={barRef} style={{ height: "2px", width: "0%", borderRadius: "2px", background: "linear-gradient(90deg,#C9935F,#F5C451)" }}></div></div>
<div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
{c.phases.map((ph, phIndex) => (
<Fragment key={phIndex}><span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "9px", letterSpacing: ".1em", textTransform: "uppercase", color: ph.c }}><span style={{ width: "4px", height: "4px", borderRadius: "50%", background: ph.dot }}></span>{ph.label}</span></Fragment>
))}
</div>
</div>
</div>
</div>
</article>
</div>
</div>
</Fragment>
))}
</div>
</div>
</section>
    </>
  );
}
