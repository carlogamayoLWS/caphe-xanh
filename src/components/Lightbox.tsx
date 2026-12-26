"use client";

import { photos, photoOrder } from "@/data/cafe";
import { useCafe } from "./CafeProvider";

export default function Lightbox() {
  const c = useCafe();
  return (
<dialog className="lightbox" id="lightbox" aria-labelledby="lightbox-caption" ref={c.dialogRef} onClose={c.photoClosed} onClick={(e) => { if (e.target === e.currentTarget) c.closePhoto(); }} onKeyDown={(e) => {
     if (e.key === "ArrowRight") { e.preventDefault(); c.showPhoto(1); }
     if (e.key === "ArrowLeft") { e.preventDefault(); c.showPhoto(-1); }
     if (e.key === "Tab") {
       const controls = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>("button")).filter((b) => !b.hidden);
       const first = controls[0], last = controls[controls.length - 1];
       if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
       else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
     }
   }}>
<div className="lightbox-top">
<p id="lightbox-count" aria-live="polite">{c.photoIndex + 1}{" / "}{photoOrder.length}</p>
<button type="button" className="lb-btn" id="lb-close" aria-label="Close photo viewer" onClick={c.closePhoto}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"></path></svg></button>
</div>
<div className="lightbox-stage" id="lightbox-stage" onClick={(e) => { if (e.target === e.currentTarget) c.closePhoto(); }} onTouchStart={(e) => {
     if (e.touches.length === 1) c.touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
   }} onTouchEnd={(e) => {
     const start = c.touchStart.current;
     if (!start) return;
     const t = e.changedTouches[0];
     const dx = t.clientX - start.x, dy = t.clientY - start.y;
     if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) c.showPhoto(dx < 0 ? 1 : -1);
     c.touchStart.current = null;
   }}>
<button type="button" className="lb-btn lb-prev" id="lb-prev" aria-label="Previous photo" onClick={() => c.showPhoto(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"></path></svg></button>
<img id="lightbox-img" src={photos[photoOrder[c.photoIndex]].src} alt={photos[photoOrder[c.photoIndex]].alt} />
<button type="button" className="lb-btn lb-next" id="lb-next" aria-label="Next photo" onClick={() => c.showPhoto(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"></path></svg></button>
</div>
<p className="lightbox-caption" id="lightbox-caption">{photos[photoOrder[c.photoIndex]].caption}</p>
</dialog>
  );
}
