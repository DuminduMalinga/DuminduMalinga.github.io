import { Fragment } from 'react';
import { TECH } from '../data/content';

export default function Marquee() {
  const marquee = TECH.concat(TECH);

  return (
    <>
<section aria-label="Technologies" style={{ marginTop: "56px", borderTop: "1px solid rgba(237,224,206,.08)", borderBottom: "1px solid rgba(237,224,206,.08)", padding: "22px 0", overflow: "hidden" }}>
<div className="marq mono" style={{ fontSize: "13px", letterSpacing: ".12em", color: "#BDB4A8", textTransform: "uppercase" }}>
{marquee.map((t, tIndex) => (
<Fragment key={tIndex}><span style={{ display: "inline-flex", alignItems: "center", gap: "12px" }}><span style={{ width: "6px", height: "6px", transform: "rotate(45deg)", border: "1px solid #C9935F" }}></span>{t}</span></Fragment>
))}
</div>
</section>
    </>
  );
}
