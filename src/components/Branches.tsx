"use client";

import { branches } from "@/data/cafe";
import { useCafe, tabKeys } from "./CafeProvider";

export default function Branches() {
  const c = useCafe();
  return (
<section className="section branches" id="branches" aria-labelledby="branches-title">
<div className="wrap">
<div className="section-head">
<h2 id="branches-title">{"Come sit with us."}</h2>
<p>{"Find Cà Phê Xanh in Quezon City and Santiago City, Isabela."}</p>
</div>
<div className="branch-layout">
<div className="branch-tabs" role="tablist" aria-label="Cà Phê Xanh branches" aria-orientation={c.mobile ? "horizontal" : "vertical"}>
<button type="button" role="tab" id="branch-tab-0" data-branch="0" aria-controls="branch-panel" aria-selected={c.branchIndex === 0} tabIndex={c.branchIndex === 0 ? 0 : -1} onClick={() => c.chooseBranch(0)} onKeyDown={(e) => tabKeys(e, 0, branches.length, c.chooseBranch)}><span><strong><span className="branch-desktop">{"Tomas Morato, QC"}</span><span className="branch-mobile">{"Tomas Morato · QC"}</span></strong><small>{"Quezon City"}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"></path></svg></button>
<button type="button" role="tab" id="branch-tab-1" data-branch="1" aria-controls="branch-panel" aria-selected={c.branchIndex === 1} tabIndex={c.branchIndex === 1 ? 0 : -1} onClick={() => c.chooseBranch(1)} onKeyDown={(e) => tabKeys(e, 1, branches.length, c.chooseBranch)}><span><strong><span className="branch-desktop">{"Victory Norte, Santiago"}</span><span className="branch-mobile">{"Victory Norte"}</span></strong><small>{"Santiago City, Isabela"}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"></path></svg></button>
<button type="button" role="tab" id="branch-tab-2" data-branch="2" aria-controls="branch-panel" aria-selected={c.branchIndex === 2} tabIndex={c.branchIndex === 2 ? 0 : -1} onClick={() => c.chooseBranch(2)} onKeyDown={(e) => tabKeys(e, 2, branches.length, c.chooseBranch)}><span><strong><span className="branch-desktop">{"Rizal Pop-Up, Santiago"}</span><span className="branch-mobile">{"Rizal Pop-Up"}</span></strong><small>{"Santiago City, Isabela"}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"></path></svg></button>
</div>
<div className="branch-panel" id="branch-panel" role="tabpanel" aria-labelledby={"branch-tab-" + c.branchIndex} tabIndex={0}>
<div className="branch-content">
<div className="branch-address">
<div className="branch-meta"><p className="branch-city" id="branch-city">{c.branch.city}</p><p className="open-status" id="open-status" data-open={c.openStatus ? String(c.openStatus.open) : undefined} title={c.openStatus ? "Based on Philippine time (UTC+8)" : undefined}><span className="status-dot" aria-hidden="true"></span><span id="open-status-text">{c.openStatus?.text ?? "Open daily · 10 AM – 12 MN"}</span></p></div>
<h3 id="branch-title">{c.branch.title}</h3>
<address id="branch-address">{c.branch.address}</address>
<ul className="amenities" id="branch-amenities" hidden={!c.branch.amenities.length}>{c.branch.amenities.map((a) => <li key={a}>{a}</li>)}</ul>
</div>
<div className="branch-hours">
<h4>{"Opening hours"}</h4>
<dl id="branch-hours">{c.branch.hours.map(([day, time]) => <div key={day}><dt>{day}</dt><dd>{time}</dd></div>)}</dl>
<p className="late-note" id="late-note" hidden={!c.branch.late}>{"Open late on Saturdays and Sundays, until 2:00 AM"}</p>
</div>
</div>
<div className="branch-actions">
<a className="btn btn-primary" id="directions" href={c.branch.link} target="_blank" rel="noopener noreferrer">
<svg className="" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="2.5"></circle></svg><span>{"Get Directions"}</span>
</a>
<a className="btn btn-secondary" href="tel:+639562662094" id="call-cafe"><svg className="" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3h3l1.5 4.5-2.2 1.6a14 14 0 0 0 6 6l1.6-2.2 4.5 1.5v3A3 3 0 0 1 18 20.5C9.5 20 4 14.5 3.5 6A3 3 0 0 1 6.6 3Z"></path></svg><span>{"Call Café"}</span></a>
<button className="btn btn-secondary map-toggle" type="button" id="map-toggle" aria-expanded={c.mapOpen} aria-controls="map-wrap" onClick={() => c.setMapOpen((open) => !open)}>{c.mapOpen ? "Hide Google Map" : "Show Google Map"}</button>
</div>
<div className="map-wrap" id="map-wrap" hidden={!c.mapOpen}>{c.mapOpen && (
     <iframe key={c.branchIndex} title={"Google Map — Cà Phê Xanh, " + c.branch.title}
       loading="lazy" referrerPolicy="no-referrer-when-downgrade"
       src={"https://maps.google.com/maps?q=" + encodeURIComponent(c.branch.query) + "&output=embed"} />
   )}</div>
</div>
</div>
<p className="sr-only" id="branch-status" role="status" aria-live="polite">{c.branchChanged ? "Showing " + c.branch.title + ", " + c.branch.city : ""}</p>
</div>
</section>
  );
}
