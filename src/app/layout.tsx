import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { branches, siteUrl } from "@/data/cafe";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const title = "Cà Phê Xanh — Authentic Vietnamese Coffee on Traditional Phin";
const description = "Cà Phê Xanh serves authentic Vietnamese coffee brewed on traditional Phin, premium matcha, and homemade Bánh Tiramisu in Quezon City and Santiago City, Isabela.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Cà Phê Xanh",
  keywords: ["Cà Phê Xanh", "Vietnamese coffee", "Phin", "Egg Coffee", "Matcha", "Tomas Morato", "Santiago City"],
  alternates: { canonical: "/" },
  icons: { icon: [{ url: "/images/logo.png", type: "image/png" }], apple: "/images/logo.png" },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "/",
    siteName: "Cà Phê Xanh",
    title,
    description,
    images: [{
      url: "/images/matcha-egg-cups.webp",
      width: 900,
      height: 1200,
      alt: "Cà Phê Xanh Matcha and Brûléed Egg Coffee on rattan coasters",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/matcha-egg-cups.webp"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "@id": siteUrl + "/#cafe",
  name: "Cà Phê Xanh",
  description,
  url: siteUrl,
  image: [
    siteUrl + "/images/matcha-egg-cups.webp",
    siteUrl + "/images/phin.webp",
    siteUrl + "/images/lantern.webp",
  ],
  logo: siteUrl + "/images/logo.png",
  telephone: "+639562662094",
  email: "caphexanhviet@gmail.com",
  servesCuisine: ["Vietnamese", "Coffee", "Dessert"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "84 Scout Fernandez corner Tomas Morato",
    addressLocality: "Quezon City",
    addressRegion: "Metro Manila",
    addressCountry: "PH",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 14.63275,
    longitude: 121.0343388,
  },
  hasMap: branches[0].link,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: 4.8,
    reviewCount: 788,
    bestRating: 5,
    worstRating: 1,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((d) => "https://schema.org/" + d),
      opens: "10:00",
      closes: "00:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["https://schema.org/Saturday", "https://schema.org/Sunday"],
      opens: "10:00",
      closes: "02:00",
    },
  ],
  sameAs: [
    "https://www.facebook.com/caphexanhviet",
    "https://www.facebook.com/people/C%C3%A0-Ph%C3%AA-Xanh-Quezon-City/61590608228604/",
    "https://www.instagram.com/caphexanh.ph/",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={cormorant.variable + " " + jakarta.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
