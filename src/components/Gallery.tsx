"use client";

import { type PhotoKey } from "@/data/cafe";
import { useCafe } from "./CafeProvider";
import type { CSSProperties } from "react";

export default function Gallery() {
  const c = useCafe();
  return (
<section className="section gallery-section" id="gallery" aria-labelledby="gallery-title">
<div className="wrap">
<div className="section-head">
<h2 id="gallery-title">{"Life at the café."}</h2>
<a className="text-link" href="https://www.instagram.com/caphexanh.ph/" target="_blank" rel="noopener noreferrer">{"More on Instagram @caphexanh.ph"}</a>
</div>
<div className="gallery" id="gallery-reel" {...c.reelProps("gallery-reel", "Café gallery photos")}>
<div className="gallery-row"><button style={({"--ratio": "0.7595"} as CSSProperties)} className="photo-btn gallery-tile g1" type="button" data-photo="lantern" onClick={(e) => c.openPhoto("lantern" as PhotoKey, e.currentTarget)}><img src="/images/lantern.webp" width={360} height={474} alt="Lantern-lit Cà Phê Xanh façade with two people in conical hats" loading="lazy" /><span>{"Evenings under the lanterns"}</span></button><button style={({"--ratio": "2.7110"} as CSSProperties)} className="photo-btn gallery-tile g2" type="button" data-photo="phin" onClick={(e) => c.openPhoto("phin" as PhotoKey, e.currentTarget)}><img src="/images/phin.webp" width={938} height={346} alt="Traditional Phin filters lined up at the coffee bar" loading="lazy" /><span>{"The traditional Phin bar"}</span></button><button style={({"--ratio": "0.7500"} as CSSProperties)} className="photo-btn gallery-tile g3" type="button" data-photo="opening" onClick={(e) => c.openPhoto("opening" as PhotoKey, e.currentTarget)}><img src="/images/opening.webp" width={480} height={640} alt="Friends celebrating at the Cà Phê Xanh opening" loading="lazy" /><span>{"Celebrating together"}</span></button></div>
<div className="gallery-row"><button style={({"--ratio": "1.5769"} as CSSProperties)} className="photo-btn gallery-tile g4" type="button" data-photo="tiramisu" onClick={(e) => c.openPhoto("tiramisu" as PhotoKey, e.currentTarget)}><img src="/images/tiramisu-spread.webp" width={410} height={260} alt="A slice of homemade Bánh Tiramisu dusted with cocoa" loading="lazy" /><span>{"Homemade Bánh Tiramisu"}</span></button><button style={({"--ratio": "1.1951"} as CSSProperties)} className="photo-btn gallery-tile g5" type="button" data-photo="waffle" onClick={(e) => c.openPhoto("waffle" as PhotoKey, e.currentTarget)}><img src="/images/waffle.webp" width={392} height={328} alt="Egg coffee in an edible waffle cup" loading="lazy" /><span>{"Egg coffee in a waffle cup"}</span></button><button style={({"--ratio": "0.8471"} as CSSProperties)} className="photo-btn gallery-tile g6" type="button" data-photo="barista" onClick={(e) => c.openPhoto("barista" as PhotoKey, e.currentTarget)}><img src="/images/barista.webp" width={360} height={425} alt="Barista preparing coffee at the counter" loading="lazy" /><span>{"Behind the bar"}</span></button><button style={({"--ratio": "1.0000"} as CSSProperties)} className="photo-btn gallery-tile g7" type="button" data-photo="cacao" onClick={(e) => c.openPhoto("cacao" as PhotoKey, e.currentTarget)}><img src="/images/cacao.webp" width={640} height={640} alt="Cà Phê Xanh cacao drinks: Mint Cacao, Cacao, and Egg Cacao" loading="lazy" /><span>{"The new Cacao Series"}</span></button></div>
</div>
<div className="reel-controls" data-controls="gallery-reel" hidden={c.labels["gallery-reel"].length < 2}>
<div className="dots" id="gallery-reel-dots" role="group" aria-label="Gallery">{c.labels["gallery-reel"].map((title, i) => (
     <button key={i} type="button" aria-label={"Show " + (i + 1) + " of " + c.labels["gallery-reel"].length + ": " + title}
       aria-controls="gallery-reel" aria-current={c.reelActive["gallery-reel"] === i}
       onClick={(e) => c.goReel("gallery-reel", i, e.detail === 0)} />
   ))}</div>
<div className="reel-arrows">
<button type="button" className="icon-btn" data-reel="gallery-reel" data-step="-1" aria-label="Previous: Gallery" disabled={c.reelActive["gallery-reel"] === 0} onClick={(e) => c.goReel("gallery-reel", c.reelActive["gallery-reel"] + (-1), e.detail === 0)}><svg className="" viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"></path></svg></button>
<button type="button" className="icon-btn" data-reel="gallery-reel" data-step="1" aria-label="Next: Gallery" disabled={c.reelActive["gallery-reel"] === c.labels["gallery-reel"].length - 1} onClick={(e) => c.goReel("gallery-reel", c.reelActive["gallery-reel"] + (1), e.detail === 0)}><svg className="" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"></path></svg></button>
</div>
</div>
</div>
</section>
  );
}
