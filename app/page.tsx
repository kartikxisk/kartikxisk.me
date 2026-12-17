import { BriefForm } from "@/components/home/brief-form";
import { BriefProvider } from "@/components/home/brief-context";
import { Hero } from "@/components/home/hero";
import { Offer } from "@/components/home/offer";
import { Work } from "@/components/home/work";
import { Footer } from "@/components/site/footer";
import { Nav } from "@/components/site/nav";

export default function Home() {
  return (
    <BriefProvider>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Offer />
        <BriefForm />
      </main>
      <Footer />
    </BriefProvider>
  );
}
