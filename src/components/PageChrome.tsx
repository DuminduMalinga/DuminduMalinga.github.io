import { Fragment } from 'react';
import { usePageChrome } from '../lib/usePageChrome';

export default function PageChrome() {
  const { railRef, pctRef, trackRef, fillRef, thumbRef, ringRef, dotRef, railTicks, curLabel } = usePageChrome();
  const curIcon = ({ View: '↗', Scroll: '↓', Email: '✉', Drag: '↕' } as Record<string, string>)[curLabel] || '';

  return (
    <>
<nav ref={railRef} className="srail" aria-label="Page sections">
<span ref={pctRef} className="srail-pct" aria-hidden="true">00</span>
<div ref={trackRef} className="srail-track" data-cursor="Drag">
<span ref={fillRef} className="srail-fill" aria-hidden="true"></span>
<span ref={thumbRef} className="srail-thumb" aria-hidden="true"></span>
{railTicks.map((tk, tkIndex) => (
<Fragment key={tkIndex}><a href={tk.href} className={`srail-tick ${tk.on}`} aria-label={`Go to ${tk.label}`} style={{ top: tk.top }}><span className="srail-lbl">{tk.num} · {tk.label}</span></a></Fragment>
))}
</div>
</nav>
<div ref={ringRef} className="cur-ring" aria-hidden="true"><span className="cur-ic">{curIcon}</span><span className="cur-lbl">{curLabel}</span></div>
<div ref={dotRef} className="cur-dot" aria-hidden="true"></div>
    </>
  );
}
