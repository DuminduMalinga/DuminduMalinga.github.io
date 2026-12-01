import { Fragment } from 'react';
import { JOURNEY } from '../data/showcase';

export default function Journey() {
  const journey = JOURNEY.map((j, i) => ({ ...j, delay: (i * 0.95 - 0.35).toFixed(2) + 's' }));

  return (
    <>
<section id="journey" className="wrap" style={{ paddingTop: "144px" }}>
<div className="g2" style={{ alignItems: "start" }}>
<div>
<p className="lbl" style={{ margin: "0 0 16px" }}>06 / Journey</p>
<h2 className="serif" style={{ margin: "0 0 40px", fontSize: "56px", lineHeight: "1.02", fontWeight: "300" }}>From first class<br />to <em style={{ color: "#D6A36F" }}>shipped apps.</em></h2>
<ol style={{ margin: "0", padding: "0", listStyle: "none", position: "relative", borderLeft: "1px solid rgba(201,147,95,.3)", marginLeft: "8px" }}>
<span className="jspark" aria-hidden="true"></span>
{journey.map((j, jIndex) => (
<Fragment key={jIndex}>
<li style={{ position: "relative", padding: "0 0 28px 32px" }}>
<span className="jdot" aria-hidden="true" style={{ position: "absolute", left: "-6px", top: "4px", width: "11px", height: "11px", borderRadius: "50%", border: "1px solid #C9935F", background: j.fill, animationDelay: j.delay }}></span>
<div className="mono" style={{ fontSize: "11px", letterSpacing: ".16em", color: "#C9935F" }}>{j.when}</div>
<div style={{ fontSize: "18px", marginTop: "4px" }}>{j.title}</div>
<div style={{ fontSize: "14px", color: "#A39A8F", marginTop: "2px" }}>{j.sub}</div>
</li>
</Fragment>
))}
</ol>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "20px", paddingTop: "8px" }}>
<p className="lbl" style={{ margin: "0" }}>07 / Availability</p>
<div className="card" style={{ padding: "32px", position: "relative", overflow: "hidden", borderColor: "rgba(201,147,95,.3)" }}>
<div aria-hidden="true" style={{ position: "absolute", right: "-80px", top: "-80px", width: "240px", height: "240px", borderRadius: "50%", background: "radial-gradient(circle, rgba(201,147,95,.22), transparent 70%)" }}></div>
<div style={{ display: "flex", alignItems: "center", gap: "10px" }}><span className="dot"></span><span className="mono" style={{ fontSize: "12px", letterSpacing: ".14em", color: "#7FC58A" }}>OPEN TO INTERNSHIPS</span></div>
<h3 className="serif" style={{ margin: "18px 0 24px", fontSize: "40px", fontWeight: "300", lineHeight: "1.05" }}>Ready to start <em style={{ color: "#F5C451" }}>immediately.</em></h3>
<div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "1px", background: "rgba(237,224,206,.08)", borderRadius: "14px", overflow: "hidden" }}>
<div style={{ background: "#13110F", padding: "16px" }}><div className="mono" style={{ fontSize: "10px", letterSpacing: ".16em", color: "#A39A8F" }}>START</div><div style={{ marginTop: "6px" }}>Immediate</div></div>
<div style={{ background: "#13110F", padding: "16px" }}><div className="mono" style={{ fontSize: "10px", letterSpacing: ".16em", color: "#A39A8F" }}>TYPE</div><div style={{ marginTop: "6px" }}>Full-time or part-time</div></div>
<div style={{ background: "#13110F", padding: "16px" }}><div className="mono" style={{ fontSize: "10px", letterSpacing: ".16em", color: "#A39A8F" }}>DURATION</div><div style={{ marginTop: "6px" }}>3–6 months, extendable</div></div>
<div style={{ background: "#13110F", padding: "16px" }}><div className="mono" style={{ fontSize: "10px", letterSpacing: ".16em", color: "#A39A8F" }}>MODE</div><div style={{ marginTop: "6px" }}>On-site, hybrid or remote</div></div>
<div style={{ background: "#13110F", padding: "16px", gridColumn: "span 2" }}><div className="mono" style={{ fontSize: "10px", letterSpacing: ".16em", color: "#A39A8F" }}>LANGUAGES</div><div style={{ marginTop: "6px" }}>English, Sinhala</div></div>
</div>
</div>
</div>
</div>
</section>
    </>
  );
}
