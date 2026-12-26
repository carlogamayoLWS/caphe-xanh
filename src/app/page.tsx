import { CafeProvider } from "@/components/CafeProvider";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Recognition from "@/components/Recognition";
import Story from "@/components/Story";
import Offerings from "@/components/Offerings";
import Craft from "@/components/Craft";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Branches from "@/components/Branches";
import Connect from "@/components/Connect";
import Footer from "@/components/Footer";
import MobileDock from "@/components/MobileDock";
import Lightbox from "@/components/Lightbox";

export default function Home() {
  return (
    <CafeProvider>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Ticker />
        <Recognition />
        <Story />
        <Offerings />
        <Craft />
        <Gallery />
        <Reviews />
        <Branches />
        <Connect />
      </main>
      <Footer />
      <MobileDock />
      <Lightbox />
    </CafeProvider>
  );
}
