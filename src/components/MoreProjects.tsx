import { Fragment } from 'react';
import { MORE } from '../data/showcase';

export default function MoreProjects() {
  const more = MORE.map((m, i) => ({ ...m, num: '0' + (i + 1), noIcon: !m.icon, delay: ((i % 2) * 0.35).toFixed(2) + 's', delay2: ((i % 2) * 0.35 + 0.2).toFixed(2) + 's' }));

  return (
    <>
<section id="more" style={{ paddingTop: "128px" }}>
<div className="wrap">
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap", marginBottom: "36px" }}>
<div>
<p className="lbl" style={{ margin: "0 0 16px" }}>04 / More projects</p>
<h2 className="serif" style={{ margin: "0", fontSize: "56px", lineHeight: "1", fontWeight: "300" }}>Smaller apps, <em style={{ color: "#D6A36F" }}>same care.</em></h2>
</div>
<p style={{ margin: "0", maxWidth: "360px", fontSize: "15px", lineHeight: "1.6", color: "#A39A8F" }}>Four more Flutter apps, each shown with its real app icon and the first screen it opens on.</p>
</div>
<div className="g2m">
{more.map((m, mIndex) => (
<Fragment key={mIndex}>
<article className="card mp" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
<div className="mp-vis">
<div className="mp-glow" aria-hidden="true" style={{ background: `radial-gradient(60% 70% at 70% 55%, ${m.glow}, transparent 70%)` }}></div>
<div className="mp-iconwrap">
<span className="mp-ring" aria-hidden="true" style={{ borderColor: m.accent, animationDelay: m.delay }}></span>
<span className="mp-ring r2" aria-hidden="true" style={{ borderColor: m.accent, animationDelay: m.delay2 }}></span>
{m.icon && (
<><img loading="lazy" className="mp-icon" src={m.icon} alt={`${m.name} app icon`} style={{ animationDelay: m.delay }} /></>
)}
{m.noIcon && (
<><span className="mp-icon mp-svgicon" style={{ animationDelay: m.delay }} role="img" aria-label={`${m.name} app icon`}><svg viewBox="0 0 24 24" width="52%" height="52%" aria-hidden="true"><path fill="#FFC72C" d="M12 5v8.55c-.94-.54-2.1-.75-3.33-.32-1.34.48-2.37 1.67-2.61 3.07-.46 2.74 1.86 5.08 4.59 4.65 1.96-.31 3.35-2.11 3.35-4.1V7h2c1.1 0 2-.9 2-2s-.9-2-2-2h-2c-1.1 0-2 .9-2 2z"></path></svg></span></>
)}
<span className="mono mp-cap">APP ICON</span>
</div>
<div className="mp-path" aria-hidden="true"><span className="mp-spark" style={{ background: m.accent, boxShadow: `0 0 12px ${m.accent}`, animationDelay: m.delay }}></span></div>
<div className="mp-phone">
<div className="mp-screen">
<div className="mp-load" style={{ background: m.bg, animationDelay: m.delay }}>
{m.icon && (
<><img loading="lazy" src={m.icon} alt="" style={{ width: "54px", height: "54px", borderRadius: "14px" }} /></>
)}
{m.noIcon && (
<><span className="mp-svgicon" style={{ width: "54px", height: "54px", borderRadius: "14px" }}><svg viewBox="0 0 24 24" width="52%" height="52%" aria-hidden="true"><path fill="#FFC72C" d="M12 5v8.55c-.94-.54-2.1-.75-3.33-.32-1.34.48-2.37 1.67-2.61 3.07-.46 2.74 1.86 5.08 4.59 4.65 1.96-.31 3.35-2.11 3.35-4.1V7h2c1.1 0 2-.9 2-2s-.9-2-2-2h-2c-1.1 0-2 .9-2 2z"></path></svg></span></>
)}
<span className="mp-bar"><span style={{ background: m.accent, animationDelay: m.delay }}></span></span>
</div>
<img loading="lazy" className="mp-splash" src={m.splash} alt={`${m.name} launch screen`} style={{ animationDelay: m.delay }} />
<span className="mp-island" aria-hidden="true"></span>
</div>
<span className="mono mp-cap" style={{ left: "50%", transform: "translateX(-50%)", bottom: "-26px" }}>LAUNCH SCREEN</span>
</div>
</div>
<div style={{ padding: "26px 28px 28px", display: "flex", flexDirection: "column", gap: "12px", flex: "1" }}>
<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
<h3 className="mono" style={{ margin: "0", fontSize: "18px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>{m.name}</h3>
<span className="mono" style={{ fontSize: "12px", color: "#7E766C", letterSpacing: ".14em" }}>{m.num}</span>
</div>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.5", color: "#DCD3C7" }}>{m.tagline}</p>
<ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
{m.hl.map((h, hIndex) => (
<Fragment key={hIndex}><li style={{ display: "flex", gap: "10px", fontSize: "14px", lineHeight: "1.55", color: "#A39A8F" }}><span style={{ flex: "none", marginTop: "9px", width: "12px", height: "1px", background: "#C9935F" }}></span>{h}</li></Fragment>
))}
</ul>
<div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "2px" }}>{m.stack.map((s, sIndex) => (
<Fragment key={sIndex}><span className="tag" style={{ height: "26px", fontSize: "10.5px" }}>{s}</span></Fragment>
))}</div>
<div style={{ marginTop: "auto", paddingTop: "8px" }}><a href={m.repo} target="_blank" rel="noopener noreferrer" className="btn btn-o" data-cursor="View" style={{ height: "44px", fontSize: "11px" }}>GitHub
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg></a></div>
</div>
</article>
</Fragment>
))}
</div>
<div style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>
<a href="https://github.com/DuminduMalinga?tab=repositories" className="btn ghb" data-cursor="View" target="_blank" rel="noopener noreferrer">
<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"></path></svg>
<span>More projects on GitHub</span>
<span className="ghb-arrow" aria-hidden="true">↗</span>
</a>
</div>

</div>
</section>
    </>
  );
}
