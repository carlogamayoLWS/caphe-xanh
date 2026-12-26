"use client";

import { offerings, categories } from "@/data/cafe";
import { useCafe, tabKeys, filters } from "./CafeProvider";

export default function Offerings() {
  const c = useCafe();
  return (
<section className="section offerings" id="offerings" aria-labelledby="offerings-title">
<div className="wrap">
<div className="section-head">
<div>
<h2 id="offerings-title">{"Something for every kind of craving."}</h2>
</div>
<p>{"Authentic Vietnamese Coffee · Premium Matcha · Homemade Tiramisu"}</p>
</div>
<div className="tabs offering-tabs" role="tablist" aria-label="Offering categories">
<button type="button" role="tab" id="tab-all" data-filter="all" aria-controls="offerings-panel" aria-selected={c.filter === "all"} tabIndex={c.filter === "all" ? 0 : -1} onClick={() => c.chooseFilter("all")} onKeyDown={(e) => tabKeys(e, 0, filters.length, (n) => c.chooseFilter(filters[n]))}>{"All"}</button>
<button type="button" role="tab" id="tab-coffee" data-filter="coffee" aria-controls="offerings-panel" aria-selected={c.filter === "coffee"} tabIndex={c.filter === "coffee" ? 0 : -1} onClick={() => c.chooseFilter("coffee")} onKeyDown={(e) => tabKeys(e, 1, filters.length, (n) => c.chooseFilter(filters[n]))}>{"Vietnamese Coffee"}</button>
<button type="button" role="tab" id="tab-matcha" data-filter="matcha" aria-controls="offerings-panel" aria-selected={c.filter === "matcha"} tabIndex={c.filter === "matcha" ? 0 : -1} onClick={() => c.chooseFilter("matcha")} onKeyDown={(e) => tabKeys(e, 2, filters.length, (n) => c.chooseFilter(filters[n]))}>{"Matcha Series"}</button>
<button type="button" role="tab" id="tab-cacao" data-filter="cacao" aria-controls="offerings-panel" aria-selected={c.filter === "cacao"} tabIndex={c.filter === "cacao" ? 0 : -1} onClick={() => c.chooseFilter("cacao")} onKeyDown={(e) => tabKeys(e, 3, filters.length, (n) => c.chooseFilter(filters[n]))}>{"Cacao Series"}</button>
<button type="button" role="tab" id="tab-tiramisu" data-filter="tiramisu" aria-controls="offerings-panel" aria-selected={c.filter === "tiramisu"} tabIndex={c.filter === "tiramisu" ? 0 : -1} onClick={() => c.chooseFilter("tiramisu")} onKeyDown={(e) => tabKeys(e, 4, filters.length, (n) => c.chooseFilter(filters[n]))}>{"Bánh Tiramisu"}</button>
<button type="button" role="tab" id="tab-limited" data-filter="limited" aria-controls="offerings-panel" aria-selected={c.filter === "limited"} tabIndex={c.filter === "limited" ? 0 : -1} onClick={() => c.chooseFilter("limited")} onKeyDown={(e) => tabKeys(e, 5, filters.length, (n) => c.chooseFilter(filters[n]))}>{"Limited Editions"}</button>
</div>
<div className="offering-layout" id="offerings-panel" role="tabpanel" aria-labelledby={"tab-" + c.filter} tabIndex={0} data-view={c.visible.length === 1 ? "single" : c.visible.length === 3 ? "triple" : c.filter} data-selected={c.featured.id}>
<div className="offering-feature">
<div className="feature-media" id="feature-media" data-kind={c.featured.image}>
<img id="feature-img" src={"/images/" + c.featured.image + ".webp"} width={392} height={328} alt={c.featured.alt} />
<div className="matcha-art" id="matcha-art" hidden={true}>
<svg viewBox="0 0 160 160" aria-hidden="true"><path d="M80 132C35 124 25 80 39 37c39 4 65 31 57 70"></path><path d="M80 132c-3-47 17-83 55-99 15 48-5 91-55 99Z"></path><path d="M80 132C78 103 67 77 48 57M80 132c12-31 27-53 43-72"></path></svg>
<span>{"Matcha"}</span>
</div>
</div>
<div className="feature-caption">
<div><p className="feature-category" id="feature-category">{c.featured.caption}</p><h3 id="feature-title">{c.featured.title}</h3></div>
<button type="button" className="icon-btn" id="feature-zoom" aria-label="Enlarge featured photo" onClick={(e) => c.openPhoto(c.featured.photo, e.currentTarget)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"></path></svg></button>
</div>
</div>
<div className="offering-list" id="offering-list">{offerings.map((o) => (
     <button key={o.id} type="button" className={"offering offering-" + o.id} data-offering={o.id}
       aria-pressed={c.featured.id === o.id}
       hidden={c.filter !== "all" && o.category !== c.filter}
       onClick={() => c.setSelected(o.id)}>
       <span className="offering-thumb">
         <img src={"/images/" + o.image.replace("-full", "") + ".webp"} width={96} height={96} alt="" loading="lazy" />
       </span>
       <span className="offering-body">
         <span className="offering-title"><h3>{o.title}</h3></span>
         <span className="offering-desc">{o.description}</span>
         <span className="badges">
           {o.badges.map((b) => <span key={b} className={b === "New" || b === "Limited edition" ? "badge special" : "badge"}>{b}</span>)}
         </span>
       </span>
     </button>
   ))}</div>
<div className={c.visible.length === 1 ? "mobile-offerings reel is-single" : "mobile-offerings reel"} id="mobile-offerings" {...c.reelProps("mobile-offerings", "Signature offerings")}>{offerings.map((o) => (
     <article key={o.id} className="mobile-offering" data-mobile-offering={o.id}
       hidden={c.filter !== "all" && o.category !== c.filter}>
       <button type="button" className="photo-btn mobile-offering-photo" data-photo={o.photo} data-kind={o.image}
         aria-label={"Enlarge photo: " + o.title} onClick={(e) => c.openPhoto(o.photo, e.currentTarget)}>
         <img src={"/images/" + o.image + ".webp"} width={640} height={640} alt={o.alt} loading="lazy" />
         <span className="zoom-chip" aria-hidden="true">
           <svg viewBox="0 0 24 24"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></svg>
         </span>
       </button>
       <div className="mobile-offering-body">
         <p className="mobile-category">{categories[o.category]}</p>
         <h3>{o.title}</h3>
         <p className="mobile-note">{o.description}</p>
         <div className="badges">
           {o.badges.map((b) => <span key={b} className={b === "New" || b === "Limited edition" ? "badge special" : "badge"}>{b}</span>)}
         </div>
       </div>
     </article>
   ))}</div>
</div>
<div className="reel-controls" data-controls="mobile-offerings" hidden={c.labels["mobile-offerings"].length < 2}>
<div className="dots" id="mobile-offerings-dots" role="group" aria-label="Offerings">{c.labels["mobile-offerings"].map((title, i) => (
     <button key={i} type="button" aria-label={"Show " + (i + 1) + " of " + c.labels["mobile-offerings"].length + ": " + title}
       aria-controls="mobile-offerings" aria-current={c.reelActive["mobile-offerings"] === i}
       onClick={(e) => c.goReel("mobile-offerings", i, e.detail === 0)} />
   ))}</div>
<div className="reel-arrows">
<button type="button" className="icon-btn" data-reel="mobile-offerings" data-step="-1" aria-label="Previous: Offerings" disabled={c.reelActive["mobile-offerings"] === 0} onClick={(e) => c.goReel("mobile-offerings", c.reelActive["mobile-offerings"] + (-1), e.detail === 0)}><svg className="" viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"></path></svg></button>
<button type="button" className="icon-btn" data-reel="mobile-offerings" data-step="1" aria-label="Next: Offerings" disabled={c.reelActive["mobile-offerings"] === c.labels["mobile-offerings"].length - 1} onClick={(e) => c.goReel("mobile-offerings", c.reelActive["mobile-offerings"] + (1), e.detail === 0)}><svg className="" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"></path></svg></button>
</div>
</div>
<div className="offering-foot">
<p id="offering-status" role="status" aria-live="polite">{c.filter === "all" ? "Showing all " + c.visible.length + " offerings" : "Showing " + c.visible.length + (c.visible.length === 1 ? " offering" : " offerings") + " in " + categories[c.filter]}</p>
<a className="text-link" href="https://www.facebook.com/caphexanhviet" target="_blank" rel="noopener noreferrer">{"Ask about current prices and availability on Facebook"}</a>
</div>
</div>
</section>
  );
}
