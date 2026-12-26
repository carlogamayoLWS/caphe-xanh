"use client";

import { type PhotoKey } from "@/data/cafe";
import { useCafe } from "./CafeProvider";

export default function Craft() {
  const c = useCafe();
  return (
<section className="section craft" id="craft" aria-labelledby="craft-title">
<div className="wrap">
<div className="craft-grid">
<div className="craft-copy">
<h2 id="craft-title">{"The art of the slow drip."}</h2>
<p className="lead">{"A Phin is a small metal filter that sits right on top of your cup. Hot water passes through the coffee, drop by drop, until you have a bold Vietnamese brew."}</p>
<ol className="craft-steps">
<li><span className="step">{"1"}</span><div><h3>{"Set the Phin"}</h3><p>{"Ground coffee is placed in a traditional metal Phin filter and topped with hot water."}</p></div></li>
<li><span className="step">{"2"}</span><div><h3>{"Let it drip"}</h3><p>{"Gravity does the work, drawing a rich, full-bodied coffee into the cup below."}</p></div></li>
<li><span className="step">{"3"}</span><div><h3>{"Make it yours"}</h3><p>{"Enjoy traditional Phin coffee, or try it with whipped egg cream or sweet and savory seasalt cream."}</p></div></li>
</ol>
</div>
<div className="craft-photos">
<figure className="craft-wide">
<button className="photo-btn" type="button" data-photo="phin" aria-label="View photo: Phin filters on the bar" onClick={(e) => c.openPhoto("phin" as PhotoKey, e.currentTarget)}>
<img src="/images/phin.webp" width={938} height={346} alt="A row of metal Phin filters dripping coffee" loading="lazy" />
</button>
<figcaption>{"Freshly brewed on traditional Phin"}</figcaption>
</figure>
<div className="craft-lower">
<figure className="craft-barista">
<button className="photo-btn fill" type="button" data-photo="barista" aria-label="View photo: Preparing drinks behind the bar" onClick={(e) => c.openPhoto("barista" as PhotoKey, e.currentTarget)}>
<img src="/images/barista.webp" width={360} height={425} alt="A Cà Phê Xanh barista preparing a drink behind the counter" loading="lazy" />
</button>
</figure>
<div className="craft-note"><p>{"Slow down. Stay a while. There’s always another cup to share."}</p></div>
</div>
</div>
</div>
</div>
</section>
  );
}
