import { Fragment } from 'react';
import { CAPS } from '../data/content';
import { SKILL_ICONS } from '../data/skillIcons';

export default function WhatIBuild() {
  const caps = CAPS.map(c => ({ ...c, icon: SKILL_ICONS.caps[c.title] || c.icon }));

  return (
    <>
<section id="build" className="wrap" style={{ paddingTop: "128px" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap", marginBottom: "36px" }}>
<div>
<p className="lbl" style={{ margin: "0 0 16px" }}>02 / What I build</p>
<h2 className="serif" style={{ margin: "0", fontSize: "56px", lineHeight: "1", fontWeight: "300" }}>One codebase.<br /><em style={{ color: "#D6A36F" }}>Android and iOS.</em></h2>
</div>
<p style={{ margin: "0", maxWidth: "380px", fontSize: "15px", lineHeight: "1.6", color: "#A39A8F" }}>What I can take on in a mobile team, with the apps where I've already done it.</p>
</div>
<div className="g4">
{caps.map((cp, cpIndex) => (
<Fragment key={cpIndex}>
<article className="card cap" style={{ padding: "26px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
<span className="cap-ic" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E2B887" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={cp.icon}></path></svg></span>
<h3 className="mono" style={{ margin: "0", fontSize: "13px", fontWeight: "500", letterSpacing: ".12em", textTransform: "uppercase", color: "#EFE8DE" }}>{cp.title}</h3>
<p style={{ margin: "0", fontSize: "14px", lineHeight: "1.6", color: "#A39A8F" }}>{cp.body}</p>
<div style={{ marginTop: "auto", paddingTop: "12px", borderTop: "1px solid rgba(237,224,206,.08)" }}>
<div className="mono" style={{ fontSize: "9.5px", letterSpacing: ".18em", color: "#8E857A", marginBottom: "8px" }}>SEEN IN</div>
<div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>{cp.apps.map((ap, apIndex) => (
<Fragment key={apIndex}><span className="tag" style={{ height: "24px", fontSize: "10px", color: "#E2B887", borderColor: "rgba(201,147,95,.35)" }}>{ap}</span></Fragment>
))}</div>
</div>
</article>
</Fragment>
))}
</div>
</section>
    </>
  );
}
