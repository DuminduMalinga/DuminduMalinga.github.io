export default function About() {
  return (
    <>
<section id="about" className="wrap" style={{ paddingTop: "128px" }}>
<div className="g2" style={{ alignItems: "start" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
<p className="lbl" style={{ margin: "0" }}>01 / About me</p>
<h2 className="serif" style={{ margin: "0", fontSize: "64px", lineHeight: "1.02", fontWeight: "300" }}>Mobile first.<br /><em style={{ color: "#D6A36F" }}>Built with precision.</em></h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.7", color: "#B9B0A4" }}>Third-year IT undergraduate at Rajarata University of Sri Lanka (BSc IT, 2023–present), studying the Bachelor of IT at UCSC alongside it (2024–present). I build mobile apps in Flutter for Android and iOS: state with Riverpod and Provider, navigation with go_router, local data in SQLite, and backends on Supabase and REST APIs. I care about the details users feel: quick launches, clear screens, and apps that still work without a connection.</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "14px 24px" }}>
<div style={{ display: "flex", gap: "10px", alignItems: "center", fontSize: "15px", color: "#DCD3C7" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9935F" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="m8 12 3 3 5-6"></path></svg>Android and iOS from one codebase</div>
<div style={{ display: "flex", gap: "10px", alignItems: "center", fontSize: "15px", color: "#DCD3C7" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9935F" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="m8 12 3 3 5-6"></path></svg>Offline-first with SQLite</div>
<div style={{ display: "flex", gap: "10px", alignItems: "center", fontSize: "15px", color: "#DCD3C7" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9935F" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="m8 12 3 3 5-6"></path></svg>Supabase auth, storage and RLS</div>
<div style={{ display: "flex", gap: "10px", alignItems: "center", fontSize: "15px", color: "#DCD3C7" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9935F" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="m8 12 3 3 5-6"></path></svg>Unit and widget tests</div>
</div>
<div><a href="#journey" className="btn btn-o">My journey
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path></svg></a></div>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
<div className="card grid-sm" style={{ gridColumn: "span 2", aspectRatio: "1600 / 797", position: "relative", overflow: "hidden", borderColor: "rgba(201,147,95,.3)" }}>
<img loading="lazy" src="/design/workspace.jpg" alt="Dumindu's room and workspace: dual-monitor desk, bookshelves, guitar and a goals whiteboard" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 50%" }} />
<div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(11,10,9,.78) 0%, rgba(11,10,9,.25) 45%, rgba(11,10,9,0) 70%), linear-gradient(0deg, rgba(11,10,9,.7) 0%, rgba(11,10,9,0) 45%)" }}></div>
<div aria-hidden="true" style={{ position: "absolute", inset: "0", borderRadius: "18px", boxShadow: "inset 0 0 0 1px rgba(201,147,95,.25), inset 0 0 60px rgba(201,147,95,.12)" }}></div>
<div className="mono term" style={{ position: "absolute", left: "18px", top: "16px", padding: "10px 12px", borderRadius: "12px", background: "rgba(11,10,9,.78)", border: "1px solid rgba(201,147,95,.3)", backdropFilter: "blur(8px)", fontSize: "10.5px", lineHeight: "1.7", color: "#CFC6BA" }}>
<div><span style={{ color: "#C9935F" }}>$</span> flutter run -d android</div>
<div style={{ color: "#A39A8F" }}>Launching lib/main.dart…</div>
<div><span style={{ color: "#7FC58A" }}>✓</span> Hot reload <span style={{ color: "#F5C451" }}>done</span></div>
</div>
<span className="mono plat" style={{ position: "absolute", right: "18px", bottom: "18px", fontSize: "9.5px", letterSpacing: ".16em", color: "#EFE8DE", background: "rgba(11,10,9,.7)", padding: "6px 10px", borderRadius: "999px", border: "1px solid rgba(237,224,206,.15)" }}>iOS · ANDROID · WEB</span>
<div style={{ position: "absolute", left: "22px", bottom: "20px" }} className="glass">
<div style={{ display: "flex", gap: "10px", alignItems: "center", padding: "10px 14px", borderRadius: "12px" }}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9935F" strokeWidth="1.6" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"></path><circle cx="12" cy="9.5" r="2.5"></circle></svg>
<div><div className="mono" style={{ fontSize: "9px", letterSpacing: ".18em", color: "#A39A8F" }}>BASED IN</div><div className="mono" style={{ fontSize: "12px", letterSpacing: ".1em", color: "#EFE8DE" }}>MATALE, SRI LANKA</div></div>
</div>
</div>
</div>
<div className="card" style={{ padding: "22px" }}>
<p className="lbl" style={{ margin: "0 0 18px" }}>Education</p>
<div className="edu" style={{ display: "flex", flexDirection: "column", gap: "18px", paddingLeft: "16px", position: "relative" }}>
<span className="edu-line" aria-hidden="true"></span><span className="edu-spark" aria-hidden="true"></span>
<div className="edu-it" style={{ position: "relative", animationDelay: ".25s" }}><span className="edu-dot" style={{ position: "absolute", left: "-21px", top: "5px", width: "9px", height: "9px", borderRadius: "50%", background: "#C9935F" }}></span><div className="mono" style={{ fontSize: "11px", color: "#C9935F" }}>2023 — <span className="edu-live">PRESENT</span></div><div className="edu-t" style={{ fontSize: "15px", marginTop: "4px" }}>BSc in IT</div><div className="muted" style={{ fontSize: "13px" }}>Rajarata University of Sri Lanka</div></div>
<div className="edu-it" style={{ position: "relative", animationDelay: ".55s" }}><span className="edu-dot d2" style={{ position: "absolute", left: "-21px", top: "5px", width: "9px", height: "9px", borderRadius: "50%", border: "1px solid #C9935F", background: "#0B0A09" }}></span><div className="mono" style={{ fontSize: "11px", color: "#C9935F" }}>2024 — <span className="edu-live">PRESENT</span></div><div className="edu-t" style={{ fontSize: "15px", marginTop: "4px" }}>Bachelor of IT (BIT)</div><div className="muted" style={{ fontSize: "13px" }}>UCSC, University of Colombo</div></div>
</div>
</div>
<div style={{ display: "grid", gap: "16px" }}>
<div className="card" style={{ padding: "18px 20px" }}><div className="serif" style={{ fontSize: "40px", lineHeight: "1", color: "#F5C451" }}>13</div><div className="mono" style={{ fontSize: "10px", letterSpacing: ".16em", color: "#A39A8F", marginTop: "6px" }}>MOBILE APPS · 11 FLUTTER + 2 ANDROID</div></div>
<div className="card" style={{ padding: "18px 20px" }}><div className="serif" style={{ fontSize: "40px", lineHeight: "1" }}>EN / SI</div><div className="mono" style={{ fontSize: "10px", letterSpacing: ".16em", color: "#A39A8F", marginTop: "6px" }}>ENGLISH · SINHALA</div></div>
</div>
</div>
</div>
</section>
    </>
  );
}
