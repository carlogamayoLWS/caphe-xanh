export const categories = {
  "coffee": "Vietnamese Coffee",
  "matcha": "Matcha Series",
  "cacao": "Cacao Series",
  "tiramisu": "Dessert",
  "limited": "Limited Editions"
} as const;
export type Category = keyof typeof categories;

export const offerings = [
  {
    "id": "egg",
    "category": "coffee",
    "title": "Egg Series",
    "description": "Velvety whipped egg cream, lightly brûléed, layered over bold Vietnamese coffee brewed on traditional Phin.",
    "badges": [
      "Velvety",
      "Brûléed",
      "Phin-brewed"
    ],
    "image": "egg-real",
    "photo": "egg-real",
    "alt": "Signature Cà Phê Xanh brûléed egg coffee on a woven coaster",
    "caption": "Vietnamese Coffee — Signature Brûléed Egg Coffee",
    "fit": "cover"
  },
  {
    "id": "salt",
    "category": "coffee",
    "title": "Seasalt Series",
    "description": "Smooth, savory-sweet sea salt cream balanced against rich, slow-dripped Vietnamese coffee.",
    "badges": [
      "Savory-sweet",
      "Creamy",
      "Phin-brewed"
    ],
    "image": "phin-detail",
    "photo": "phin",
    "alt": "Traditional Phin filters at the Cà Phê Xanh bar",
    "caption": "Vietnamese Coffee — Our traditional Phin bar",
    "fit": "contain"
  },
  {
    "id": "phin",
    "category": "coffee",
    "title": "Traditional Phin Coffee",
    "description": "Authentic Vietnamese coffee, brewed fresh and dripped slowly through traditional metal Phin filters.",
    "badges": [
      "Bold",
      "Slow-dripped",
      "Traditional"
    ],
    "image": "phin-detail",
    "photo": "phin",
    "alt": "Traditional Phin filters at the Cà Phê Xanh bar",
    "caption": "Vietnamese Coffee — Our traditional Phin bar",
    "fit": "contain"
  },
  {
    "id": "matcha",
    "category": "matcha",
    "title": "Matcha Series",
    "description": "Premium ceremonial-style matcha with velvety cream and a dusting of matcha powder, served in our signature Cà Phê Xanh cup.",
    "badges": [
      "Premium matcha",
      "Creamy",
      "Hot or iced"
    ],
    "image": "matcha-real",
    "photo": "matcha-real",
    "alt": "Cà Phê Xanh iced matcha with velvety cream on a woven coaster",
    "caption": "Matcha Series — Signature Cà Phê Xanh Matcha",
    "fit": "cover"
  },
  {
    "id": "cacao",
    "category": "cacao",
    "title": "Cacao Series",
    "description": "Meet our newest series: refreshing Mint Cacao and Egg Cacao, a rich cacao drink topped with our signature egg cream.",
    "badges": [
      "New",
      "Mint Cacao",
      "Egg Cacao"
    ],
    "image": "cacao",
    "photo": "cacao",
    "alt": "Mint Cacao, Cacao, and Egg Cacao drinks at Cà Phê Xanh",
    "caption": "Cacao Series — New at Cà Phê Xanh",
    "fit": "contain"
  },
  {
    "id": "tiramisu",
    "category": "tiramisu",
    "title": "Bánh Tiramisu",
    "description": "Homemade Classic Cocoa and Matcha Bánh Tiramisu — soft, creamy layers dusted generously with cocoa or matcha.",
    "badges": [
      "Homemade",
      "Classic & Matcha",
      "Dessert"
    ],
    "image": "tiramisu-spread-sq",
    "photo": "tiramisu-spread",
    "alt": "Homemade Classic and Matcha Bánh Tiramisu at the Cà Phê Xanh counter",
    "caption": "Dessert — Homemade Classic & Matcha Bánh Tiramisu",
    "fit": "cover"
  },
  {
    "id": "waffle",
    "category": "limited",
    "title": "Waffle Cup",
    "description": "A limited-edition crisp, edible waffle cup, available with the Egg Series and Seasalt Series.",
    "badges": [
      "Limited edition",
      "Egg Series",
      "Seasalt Series"
    ],
    "image": "waffle-full",
    "photo": "waffle",
    "alt": "Signature egg coffee in a limited-edition waffle cup",
    "caption": "Limited Editions — Signature egg coffee pictured",
    "fit": "cover"
  }
] as const;
export const photos = {
  "phin": {
    "src": "/images/phin.webp",
    "alt": "Traditional metal Phin filters brewing Vietnamese coffee at the Cà Phê Xanh bar",
    "caption": "The traditional Phin bar"
  },
  "lantern": {
    "src": "/images/lantern.webp",
    "alt": "Two people in conical hats outside the lantern-lit Cà Phê Xanh café",
    "caption": "Evenings under the lanterns"
  },
  "opening": {
    "src": "/images/opening.webp",
    "alt": "Four people celebrating outside Cà Phê Xanh beneath its thatched awning",
    "caption": "Celebrating together"
  },
  "tiramisu": {
    "src": "/images/tiramisu-spread.webp",
    "alt": "Homemade Bánh Tiramisu, Cà Phê Xanh classic tiramisu",
    "caption": "Homemade Bánh Tiramisu"
  },
  "waffle": {
    "src": "/images/waffle-full.webp",
    "alt": "Signature egg coffee served in a waffle cone",
    "caption": "Signature egg coffee in a waffle cup"
  },
  "barista": {
    "src": "/images/barista.webp",
    "alt": "A Cà Phê Xanh barista preparing a drink behind the counter",
    "caption": "Behind the bar"
  },
  "cacao": {
    "src": "/images/cacao.webp",
    "alt": "Cà Phê Xanh cacao drinks: Mint Cacao, Cacao, and Egg Cacao",
    "caption": "The new Cacao Series"
  },
  "matcha-real": {
    "src": "/images/matcha-real.webp",
    "alt": "Cà Phê Xanh iced matcha with velvety cream on a woven coaster",
    "caption": "Matcha Series — Signature Cà Phê Xanh Matcha"
  },
  "egg-real": {
    "src": "/images/egg-real.webp",
    "alt": "Signature Cà Phê Xanh brûléed egg coffee on a woven coaster",
    "caption": "Signature Brûléed Egg Coffee"
  },
  "matcha-egg-cups": {
    "src": "/images/matcha-egg-cups.webp",
    "alt": "Cà Phê Xanh signature Matcha and Brûléed Egg Coffee cups on rattan coasters",
    "caption": "Matcha Series & Brûléed Egg Coffee"
  },
  "tiramisu-spread": {
    "src": "/images/tiramisu-spread.webp",
    "alt": "Homemade Classic and Matcha Bánh Tiramisu at the Cà Phê Xanh counter",
    "caption": "Homemade Classic & Matcha Bánh Tiramisu"
  }
} as const;
export type PhotoKey = keyof typeof photos;
export const photoOrder: PhotoKey[] = [
  "lantern",
  "phin",
  "opening",
  "tiramisu",
  "waffle",
  "barista",
  "cacao",
  "egg-real",
  "matcha-real",
  "matcha-egg-cups"
];
export const branches = [
  {
    "city": "Quezon City",
    "title": "Tomas Morato",
    "address": "84 Scout Fernandez corner Tomas Morato, Quezon City (at the back of Chili's)",
    "hours": [
      [
        "Monday – Friday",
        "10:00 AM – 12:00 MN"
      ],
      [
        "Saturday – Sunday",
        "10:00 AM – 2:00 AM"
      ]
    ],
    "late": true,
    "amenities": [
      "Two-floor café",
      "Indoor air-conditioned seating",
      "Outdoor pet-friendly seating",
      "Limited parking",
      "Shopee Food delivery"
    ],
    "link": "https://www.google.com/maps/place/C%C3%A0+Ph%C3%AA+Xanh+-+Tomas+Morato/@14.63275,121.0343388,17z/data=!4m8!3m7!1s0x3397b70072878ddd:0xe6f524a03ab92ad0!8m2!3d14.63275!4d121.0343388!9m1!1b1!16s%2Fg%2F11nqz0qqpm",
    "query": "14.63275,121.0343388 (Cà Phê Xanh - Tomas Morato)"
  },
  {
    "city": "Santiago City, Isabela",
    "title": "Victory Norte",
    "address": "28 Alonzo Street, Victory Norte, Santiago City, Isabela (beside Kambal Inasal & Pan De Norte Bread Haus)",
    "hours": [
      [
        "Open daily",
        "1:00 PM – 10:00 PM"
      ]
    ],
    "late": false,
    "amenities": [],
    "link": "https://www.google.com/maps/search/?api=1&query=28+Alonzo+Street+Victory+Norte+Santiago+City+Isabela",
    "query": "28 Alonzo Street Victory Norte Santiago City Isabela"
  },
  {
    "city": "Santiago City, Isabela",
    "title": "Rizal Pop-Up",
    "address": "P-4 Gonzaga Street, Rizal, Santiago City, Isabela (in front of Savemore Rizal)",
    "hours": [
      [
        "Open daily",
        "1:00 PM – 10:00 PM"
      ]
    ],
    "late": false,
    "amenities": [
      "Pop-up location"
    ],
    "link": "https://www.google.com/maps/search/?api=1&query=P-4+Gonzaga+Street+Rizal+Santiago+City+Isabela",
    "query": "P-4 Gonzaga Street Rizal Santiago City Isabela"
  }
];
export type ReelId = "mobile-offerings" | "gallery-reel" | "reviews-reel";
export const reelLabels: Record<ReelId, string[]> = {
  "mobile-offerings": [
    "Egg Series",
    "Seasalt Series",
    "Traditional Phin Coffee",
    "Matcha Series",
    "Cacao Series",
    "Bánh Tiramisu",
    "Waffle Cup"
  ],
  "gallery-reel": [
    "Evenings under the lanterns",
    "The traditional Phin bar",
    "Celebrating together",
    "Homemade Bánh Tiramisu",
    "Egg coffee in a waffle cup",
    "Behind the bar",
    "The new Cacao Series"
  ],
  "reviews-reel": [
    "Alex",
    "Juliana",
    "Ghreii Viana",
    "Heon"
  ]
};

const productionUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "http://localhost:3000";
export const siteUrl = productionUrl.startsWith("http")
  ? productionUrl.replace(/[/]$/, "")
  : "https://" + productionUrl;
