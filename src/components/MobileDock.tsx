"use client";


import { useCafe } from "./CafeProvider";

export default function MobileDock() {
  const c = useCafe();
  return (
<nav className="mobile-dock" id="mobile-dock" aria-label="Quick navigation">
<a href="#offerings" data-dock="offerings" aria-current={c.activeDock === "offerings" ? "location" : undefined}><svg className="" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z"></path><path d="M17 9h1.5a2.5 2.5 0 0 1 0 5H17M3 22h15M8 3v2M12 3v2"></path></svg><span>{"Offerings"}</span></a>
<a href="#gallery" data-dock="gallery" aria-current={c.activeDock === "gallery" ? "location" : undefined}><svg className="" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width={18} height={16} rx="3"></rect><circle cx="9" cy="10" r="1.5"></circle><path d="m4 18 5-5 4 4 3-3 5 5"></path></svg><span>{"Gallery"}</span></a>
<a href="#branches" data-dock="branches" aria-current={c.activeDock === "branches" ? "location" : undefined}><svg className="" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="2.5"></circle></svg><span>{"Branches"}</span></a>
<a href="https://www.google.com/maps/place/C%C3%A0+Ph%C3%AA+Xanh+-+Tomas+Morato/@14.63275,121.0343388,17z/data=!4m8!3m7!1s0x3397b70072878ddd:0xe6f524a03ab92ad0!8m2!3d14.63275!4d121.0343388!9m1!1b1!16s%2Fg%2F11nqz0qqpm" target="_blank" rel="noopener noreferrer" aria-label="Reviews on Google Maps"><svg className="" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.49l-5.87 3.09 1.12-6.54L2.5 9.41l6.56-.95Z"></path></svg><span>{"Reviews "}<svg className="ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg></span></a>
</nav>
  );
}
