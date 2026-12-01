import { site } from '../data/site';

export default function Footer() {
  return (
    <>
<footer style={{ borderTop: "1px solid rgba(237,224,206,.08)", padding: "48px 0 40px" }}>
<div className="wrap foot">
<div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
<span className="serif" style={{ fontSize: "40px", fontStyle: "italic", color: "#E2B887", lineHeight: "1" }}>DM</span>
<div><div className="mono" style={{ fontSize: "12px", letterSpacing: ".18em" }}>DUMINDU MALINGA</div><div className="mono" style={{ fontSize: "11px", color: "#A39A8F", marginTop: "4px" }}>© {new Date().getFullYear()} Dumindu Malinga · Matale, Sri Lanka</div></div>
</div>
<div><div className="lbl" style={{ fontSize: "10px", marginBottom: "12px" }}>Navigate</div><div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px" }}><a href="#work" style={{ color: "#B9B0A4", textDecoration: "none" }}>Work</a><a href="#skills" style={{ color: "#B9B0A4", textDecoration: "none" }}>Skills</a><a href="#about" style={{ color: "#B9B0A4", textDecoration: "none" }}>About</a></div></div>
<div><div className="lbl" style={{ fontSize: "10px", marginBottom: "12px" }}>Resources</div><div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px" }}><a href={site.cvUrl} download="Dumindu_Malinga_CV.pdf" style={{ color: "#B9B0A4", textDecoration: "none" }}>CV (PDF)</a><a href="#journey" style={{ color: "#B9B0A4", textDecoration: "none" }}>Journey</a><a href="#contact" style={{ color: "#B9B0A4", textDecoration: "none" }}>Contact</a></div></div>
<div><div className="lbl" style={{ fontSize: "10px", marginBottom: "12px" }}>Follow</div><div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px" }}><a href={site.github} target="_blank" rel="noopener noreferrer" style={{ color: "#B9B0A4", textDecoration: "none" }}>GitHub</a><a href={site.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "#B9B0A4", textDecoration: "none" }}>LinkedIn</a></div></div>
</div>
</footer>
    </>
  );
}
