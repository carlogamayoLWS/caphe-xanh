"use client";


import { useCafe } from "./CafeProvider";

export default function Header() {
  const c = useCafe();
  return (
<header className="header" id="top">
<div className="wrap header-inner">
<a className="brand" href="#top" aria-label="Cà Phê Xanh home">
<img src="/images/logo.png" width={44} height={44} alt="" />
<span>{"Cà Phê Xanh"}</span>
</a>
<nav className={c.menuOpen ? "nav open" : "nav"} id="main-nav" aria-label="Main navigation">
<a href="#story" onClick={() => c.setMenuOpen(false)} aria-current={c.activeNav === "story" ? "true" : undefined}>{"Story"}</a>
<a href="#offerings" onClick={() => c.setMenuOpen(false)} aria-current={c.activeNav === "offerings" ? "true" : undefined}>{"Offerings"}</a>
<a href="#craft" onClick={() => c.setMenuOpen(false)} aria-current={c.activeNav === "craft" ? "true" : undefined}>{"Craft"}</a>
<a href="#gallery" onClick={() => c.setMenuOpen(false)} aria-current={c.activeNav === "gallery" ? "true" : undefined}>{"Gallery"}</a>
<a href="#reviews" onClick={() => c.setMenuOpen(false)} aria-current={c.activeNav === "reviews" ? "true" : undefined}>{"Reviews"}</a>
<a href="#branches" onClick={() => c.setMenuOpen(false)} aria-current={c.activeNav === "branches" ? "true" : undefined}>{"Branches"}</a>
</nav>
<a className="btn btn-primary header-cta" href="#branches">{"Visit Us"}</a>
<button className="menu-toggle" id="menu-toggle" type="button" aria-expanded={c.menuOpen} aria-controls="main-nav" aria-label={c.menuOpen ? "Close navigation" : "Open navigation"} onClick={() => c.setMenuOpen((open) => !open)}>
<svg className="icon-open" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16"></path></svg>
<svg className="icon-close" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"></path></svg>
</button>
</div>
<div className="scroll-progress" id="scroll-progress" aria-hidden="true" ref={c.progressRef}></div>
</header>
  );
}
