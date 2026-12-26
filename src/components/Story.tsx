"use client";

import { type PhotoKey } from "@/data/cafe";
import { useCafe } from "./CafeProvider";

export default function Story() {
  const c = useCafe();
  return (
<section className="section story" id="story" aria-labelledby="story-title">
<div className="wrap story-grid">
<div className="story-photos">
<figure className="story-a">
<button className="photo-btn fill" type="button" data-photo="opening" aria-label="View photo: Celebrating the Cà Phê Xanh opening" onClick={(e) => c.openPhoto("opening" as PhotoKey, e.currentTarget)}>
<img src="/images/opening.webp" width={480} height={640} alt="Four people celebrating outside Cà Phê Xanh beneath its thatched awning" loading="lazy" />
</button>
</figure>
<figure className="story-b">
<button className="photo-btn fill" type="button" data-photo="lantern" aria-label="View photo: Evening at Cà Phê Xanh" onClick={(e) => c.openPhoto("lantern" as PhotoKey, e.currentTarget)}>
<img src="/images/lantern.webp" width={360} height={474} alt="Cà Phê Xanh entrance decorated with hanging Vietnamese lanterns" loading="lazy" />
</button>
</figure>
</div>
<div className="story-copy">
<h2 id="story-title">{"A little piece of Vietnam, closer to home."}</h2>
<p className="lead">{"From a dream in Santiago City to a two-floor Vietnamese café in Tomas Morato — bringing slow-dripped Phin coffee, homemade Bánh Tiramisu, and warm Vietnamese vibes right here in the Philippines."}</p>
<p>{"In Vietnamese, "}<em>{"xanh"}</em>{" means green. At Cà Phê Xanh, you’ll find it in our name, in the plants around our entrance, and in every cup of matcha. Come for the coffee, stay for the conversation."}</p>
<div className="story-proof">
<div><strong>{"92%"}</strong><span>{"recommend Cà Phê Xanh on Facebook"}</span></div>
<div><strong>{"21K"}</strong><span>{"Facebook followers"}</span></div>
<div><strong>{"8.2K+"}</strong><span>{"Instagram followers"}</span></div>
</div>
</div>
</div>
</section>
  );
}
