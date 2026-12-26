"use client";

import { type PhotoKey } from "@/data/cafe";
import { useCafe } from "./CafeProvider";

export default function Hero() {
  const c = useCafe();
  return (
<section className="hero" id="hero" aria-labelledby="hero-title">
<div className="wrap hero-grid">
<div className="hero-heading">
<p className="pill"><span className="pill-dot" aria-hidden="true"></span>{"Authentic Vietnamese Coffee"}</p>
<h1 id="hero-title">{"Cà Phê Xanh."}</h1>
<p className="phonetic"><span>{"/ kah · fey · sahn /"}</span><br />{"Traditional Phin, Matcha & Homemade Tiramisu."}</p>
</div>
<div className="hero-side">
<p>{"Good coffee takes its time. Pull up a chair for slow-dripped Vietnamese coffee, a cup of matcha, and something sweet under the lanterns."}</p>
<div className="actions">
<a className="btn btn-primary" href="#offerings">{"Explore Offerings"}</a>
<a className="btn btn-secondary" href="#branches">{"Find a Branch"}</a>
</div>
</div>
<div className="hero-visual">
<div className="hero-card">
<button className="photo-btn hero-main" type="button" data-photo="phin" aria-label="View photo: Traditional Phin filters at the Cà Phê Xanh bar" onClick={(e) => c.openPhoto("phin" as PhotoKey, e.currentTarget)}>
<img src="/images/phin.webp" width={938} height={346} alt="Traditional metal Phin filters brewing Vietnamese coffee at the Cà Phê Xanh bar" fetchPriority="high" />
</button>
<div className="hero-lower">
<button className="photo-btn hero-cups" type="button" data-photo="matcha-egg-cups" aria-label="View photo: Matcha and Brûléed Egg Coffee" onClick={(e) => c.openPhoto("matcha-egg-cups" as PhotoKey, e.currentTarget)}>
<img src="/images/matcha-egg-cups.webp" width={900} height={1200} alt="Cà Phê Xanh Matcha and Brûléed Egg Coffee on rattan coasters" fetchPriority="high" />
</button>
<button className="photo-btn hero-lantern" type="button" data-photo="lantern" aria-label="View photo: Lantern-lit Cà Phê Xanh façade" onClick={(e) => c.openPhoto("lantern" as PhotoKey, e.currentTarget)}>
<img src="/images/lantern.webp" width={360} height={474} alt="Two people in conical hats outside the lantern-lit Cà Phê Xanh café" />
</button>
</div>
<a className="hero-rating" href="https://www.google.com/maps/place/C%C3%A0+Ph%C3%AA+Xanh+-+Tomas+Morato/@14.63275,121.0343388,17z/data=!4m8!3m7!1s0x3397b70072878ddd:0xe6f524a03ab92ad0!8m2!3d14.63275!4d121.0343388!9m1!1b1!16s%2Fg%2F11nqz0qqpm" target="_blank" rel="noopener noreferrer"><strong>{"4.8"}</strong><svg className="gold-star" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.49l-5.87 3.09 1.12-6.54L2.5 9.41l6.56-.95Z"></path></svg><span>{"· 788 Google Reviews"}</span><svg className="ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg></a>
</div>
</div>
</div>
</section>
  );
}
