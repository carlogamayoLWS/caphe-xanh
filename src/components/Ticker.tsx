"use client";

import { useCafe } from "./CafeProvider";

export default function Ticker() {
  const c = useCafe();
  return (
<div className={c.tickerPaused ? "ticker paused" : "ticker"} id="ticker">
<div className="ticker-window">
<div className="ticker-track">
<div className="ticker-group"><span>{"Traditional Phin Brew"}</span><i aria-hidden="true"></i><span>{"Brûléed Egg Coffee"}</span><i aria-hidden="true"></i><span>{"Signature Matcha"}</span><i aria-hidden="true"></i><span>{"Homemade Bánh Tiramisu"}</span><i aria-hidden="true"></i><span>{"Open til 2 AM Weekends"}</span><i aria-hidden="true"></i><span>{"Tomas Morato & Santiago City"}</span><i aria-hidden="true"></i></div>
<div className="ticker-group" aria-hidden="true"><span>{"Traditional Phin Brew"}</span><i aria-hidden="true"></i><span>{"Brûléed Egg Coffee"}</span><i aria-hidden="true"></i><span>{"Signature Matcha"}</span><i aria-hidden="true"></i><span>{"Homemade Bánh Tiramisu"}</span><i aria-hidden="true"></i><span>{"Open til 2 AM Weekends"}</span><i aria-hidden="true"></i><span>{"Tomas Morato & Santiago City"}</span><i aria-hidden="true"></i></div>
</div>
</div>
<button className="ticker-toggle" id="ticker-toggle" type="button" aria-label={c.tickerPaused ? "Resume scrolling highlights" : "Pause scrolling highlights"} aria-pressed={c.tickerPaused} onClick={() => c.setTickerPaused((paused) => !paused)}>
<svg className="pause-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"></path></svg>
<svg className="play-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7Z"></path></svg>
</button>
</div>
  );
}
