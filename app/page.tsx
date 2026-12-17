import { Business } from "@/components/sections/Business";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { Products } from "@/components/sections/Products";
import { Stats } from "@/components/sections/Stats";
import { Transparency } from "@/components/sections/Transparency";

export default function Page() {
  return (
    <>
      <Nav />
      <div className="frame">
        <main id="content">
          <Hero />
          <Stats />
          <Products />
          <Transparency />
          <Business />
          <Faq />
        </main>
        <Footer />
      </div>
    </>
  );
}
