import { useState } from 'react';
import { site } from '../data/site';

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <>
<div aria-hidden="true" style={{ position: "sticky", top: "0", zIndex: "60", height: "3px", width: "100%", background: "rgba(237,224,206,.05)" }}>
<div id="scroll-progress" style={{ height: "3px", width: "0%", background: "linear-gradient(90deg,#C9935F,#F5C451)", boxShadow: "0 0 10px rgba(245,196,81,.5)" }}></div>
</div>
<header style={{ position: "sticky", top: "14px", zIndex: "50", display: "flex", justifyContent: "center", padding: "0 24px", marginTop: "11px" }}>
<nav className="nav glass mainnav" aria-label="Main" style={{ display: "flex", alignItems: "center", gap: "28px", height: "60px", padding: "0 8px 0 22px", borderRadius: "999px", background: "rgba(19,17,15,.72)" }}>
<a href="#top" aria-label="Dumindu Malinga, home" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "0" }}>
<span className="serif" style={{ fontSize: "26px", color: "#E2B887", fontStyle: "italic", lineHeight: "1" }}>DM</span>
<span className="mono" style={{ fontSize: "10px", letterSpacing: ".18em", color: "#A39A8F", lineHeight: "1.3" }}>DUMINDU<br />MALINGA</span>
</a>
<span aria-hidden="true" style={{ width: "1px", height: "22px", background: "rgba(237,224,206,.12)" }}></span>
<div className="navlinks" style={{ display: "flex", gap: "22px" }}>
<a href="#work">Work</a>
<a href="#skills">Skills</a>
<a href="#about">About</a>
<a href="#contact">Contact</a>
</div>
<a href={site.cvUrl} download="Dumindu_Malinga_CV.pdf" className="btn btn-p" style={{ height: "44px", padding: "0 18px" }}>CV
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12"></path><path d="m7 10 5 5 5-5"></path><path d="M5 21h14"></path></svg>
</a>
<button type="button" className="menubtn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(v => !v)}>
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 8h16M4 16h16'}></path></svg>
</button>
</nav>
{open && (
<div id="mobile-menu" className="nav mobile-menu">
{[['#work', 'Work'], ['#skills', 'Skills'], ['#about', 'About'], ['#journey', 'Journey'], ['#contact', 'Contact']].map(([href, label]) => (
<a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
))}
</div>
)}
</header>
    </>
  );
}
