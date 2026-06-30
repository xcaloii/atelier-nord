import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { Studio } from "./components/Studio";
import { Marquee } from "./components/Marquee";
import { Work } from "./components/Work";
import { Services } from "./components/Services";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Studio />
        <Marquee />
        <Work />
        <Services />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
