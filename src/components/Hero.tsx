import { site } from '../data/site';

export default function Hero() {
  return (
    <>
<section id="top" className="grid-bg" style={{ position: "relative", marginTop: "-74px", paddingTop: "120px", minHeight: "900px" }}>
<div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "radial-gradient(900px 600px at 72% 40%, rgba(201,147,95,.16), transparent 65%), linear-gradient(180deg, rgba(11,10,9,0) 70%, #0B0A09 100%)" }}></div>
<div className="wrap hero-grid" style={{ position: "relative" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "28px", paddingBottom: "40px", position: "relative", zIndex: "3" }}>
<div className="glass" style={{ display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: "10px", height: "36px", padding: "0 16px", borderRadius: "999px" }}>
<span className="dot"></span>
<span className="mono" style={{ fontSize: "12px", letterSpacing: ".06em", color: "#DCD3C7" }}>Available for internship — immediate start</span>
</div>
<div>
<p className="lbl" style={{ margin: "0 0 18px" }}>I design · I build · I ship</p>
<h1 className="serif hname" style={{ margin: "0", fontSize: "128px", lineHeight: ".9", fontWeight: "300", letterSpacing: "-0.025em" }}>Dumindu<br /><em style={{ color: "#D6A36F", fontWeight: "300" }}>Malinga</em></h1>
</div>
<p className="mono" style={{ margin: "0", fontSize: "14px", letterSpacing: ".16em", textTransform: "uppercase", color: "#EFE8DE" }}>Flutter &amp; Mobile App Developer</p>
<p style={{ margin: "0", maxWidth: "460px", fontSize: "18px", lineHeight: "1.6", color: "#B9B0A4" }}>I build Flutter apps for <strong style={{ color: "#EFE8DE", fontWeight: "500" }}>Android and iOS</strong> that feel fast, look sharp, and keep working offline.</p>
<div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }} aria-label="Platforms and core tools"><span className="tag">Android</span><span className="tag">iOS</span><span className="tag">Flutter · Dart</span><span className="tag">Riverpod · Provider</span><span className="tag">Supabase · SQLite</span></div>
<div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
<a href="#work" className="btn btn-p" data-cursor="View">View projects
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path></svg>
</a>
<a href={site.cvUrl} download="Dumindu_Malinga_CV.pdf" className="btn btn-o">Download CV
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M12 3v12"></path><path d="m7 10 5 5 5-5"></path><path d="M5 21h14"></path></svg>
</a>
</div>
<div style={{ display: "flex", gap: "10px" }}>
<a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icbtn" style={{ width: "40px", height: "40px" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"></path></svg></a>
<a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icbtn" style={{ width: "40px", height: "40px" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg></a>
<a href={`mailto:${site.email}`} aria-label="Email" className="icbtn" style={{ width: "40px", height: "40px" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-10 6L2 7"></path></svg></a>
</div>
</div>


<div className="hvis" style={{ position: "relative", height: "760px" }}>
<svg aria-hidden="true" viewBox="0 0 600 760" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }} fill="none">
<circle cx="300" cy="330" r="250" stroke="rgba(201,147,95,.22)" strokeWidth="1"></circle>
<circle cx="300" cy="330" r="190" stroke="rgba(201,147,95,.12)" strokeWidth="1" strokeDasharray="2 6"></circle>
<path d="M50 330a250 250 0 0 1 120-214" stroke="#E2B887" strokeWidth="1.4"></path>
<circle cx="170" cy="116" r="3" fill="#F3D3A8"></circle>
</svg>
<div className="hportrait" style={{ position: "absolute", left: "50%", top: "40px", transform: "translateX(-50%)", width: "470px", height: "588px" }}>
<img src="/design/portrait.png" alt="Portrait of Dumindu Malinga" fetchPriority="high" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "sepia(.45) saturate(1.1) brightness(.92) contrast(1.05)", WebkitMaskImage: "radial-gradient(75% 70% at 50% 38%, #000 55%, transparent 100%)", maskImage: "radial-gradient(75% 70% at 50% 38%, #000 55%, transparent 100%)" }} />
</div>

<div aria-hidden="true" style={{ position: "absolute", right: "10px", top: "20px", width: "112px", height: "112px" }}>
<svg className="spin" viewBox="0 0 112 112" style={{ width: "112px", height: "112px" }}><defs><path id="bc" d="M56 56m-42 0a42 42 0 1 1 84 0a42 42 0 1 1-84 0"></path></defs><text fontFamily="JetBrains Mono" fontSize="8.4" letterSpacing="2.6" fill="#C9935F"><textPath href="#bc">FLUTTER · MOBILE · DEVELOPER ·</textPath></text></svg>
<span className="serif" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", fontStyle: "italic", color: "#E2B887" }}>DM</span>
</div>
<div style={{ position: "absolute", right: "0", bottom: "40px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
<span aria-hidden="true" style={{ width: "22px", height: "36px", borderRadius: "999px", border: "1px solid rgba(237,224,206,.3)", display: "flex", justifyContent: "center", paddingTop: "7px" }}><span style={{ width: "2px", height: "8px", borderRadius: "2px", background: "#E2B887" }}></span></span>
<span className="mono" style={{ fontSize: "10px", letterSpacing: ".2em", color: "#A39A8F", textAlign: "center", lineHeight: "1.5" }}>SCROLL<br />DOWN</span>
</div>
</div>
</div>
</section>
    </>
  );
}
