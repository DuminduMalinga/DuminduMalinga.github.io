import { Fragment } from 'react';
import { SKILL_GROUPS } from '../data/content';
import { SKILL_ICONS } from '../data/skillIcons';

export default function Skills() {
  const groups = SKILL_GROUPS.map((g, i) => {
    const icons = SKILL_ICONS.items[g.name];
    return {
      ...g,
      big: Boolean(g.big),
      icon: SKILL_ICONS.heads[g.name] || g.icon,
      items: icons
        ? icons.map(x => ({ t: x.t, s: x.k === 's' ? x.p : '', l: x.k === 'l' ? x.p : '' }))
        : g.items.map(t => ({ t, s: '', l: '' })),
      num: '0' + (i + 1),
      delay: (i * 0.08).toFixed(2) + 's',
    };
  });

  return (
    <>
<section id="skills" style={{ paddingTop: "144px" }}>
<div className="wrap">
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap", marginBottom: "36px" }}>
<div>
<p className="lbl" style={{ margin: "0 0 16px" }}>05 / Skills</p>
<h2 className="serif" style={{ margin: "0", fontSize: "60px", lineHeight: "1.02", fontWeight: "300" }}>A mobile toolkit,<br /><em style={{ color: "#D6A36F" }}>end to end.</em></h2>
</div>
<p style={{ margin: "0", maxWidth: "360px", fontSize: "15px", lineHeight: "1.6", color: "#A39A8F" }}>From the first screen to the backend behind it: the tools I reach for, grouped the way an app is built.</p>
</div>
<div className="skb">
{groups.map((g, gIndex) => (
<Fragment key={gIndex}>
<article className={`card sk ${g.cls}`} style={{ animationDelay: g.delay }}>
<span className="sk-glow" aria-hidden="true"></span>
<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
<span className="sk-ic" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E2B887" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={g.icon}></path></svg></span>
<span className="mono" style={{ fontSize: "11px", letterSpacing: ".16em", color: "#7E766C" }}>{g.num}</span>
</div>
<div>
<h3 className="mono" style={{ margin: "0", fontSize: "13px", fontWeight: "500", letterSpacing: ".14em", textTransform: "uppercase", color: "#EFE8DE" }}>{g.name}</h3>
<p style={{ margin: "8px 0 0", fontSize: "14px", lineHeight: "1.55", color: "#A39A8F" }}>{g.blurb}</p>
</div>
{g.big && (
<>
<div style={{ display: "flex", alignItems: "baseline", gap: "14px", padding: "14px 0 4px" }}>
<span className="serif" style={{ fontSize: "76px", lineHeight: ".9", color: "#F5C451" }}>11</span>
<span className="mono" style={{ fontSize: "11px", letterSpacing: ".16em", color: "#A39A8F", lineHeight: "1.6" }}>FLUTTER APPS<br />+ 2 NATIVE ANDROID (JAVA)</span>
</div>
</>
)}
<ul className="sk-list">
{g.items.map((i, iIndex) => (
<Fragment key={iIndex}><li>{i.s && (
<><svg className="sk-si" viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d={i.s}></path></svg></>
)}{i.l && (
<><svg className="sk-si" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={i.l}></path></svg></>
)}{i.t}</li></Fragment>
))}
</ul>
</article>
</Fragment>
))}
</div>
</div>
</section>
    </>
  );
}
