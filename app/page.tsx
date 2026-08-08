import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Services from "@/sections/Services";
import Team from "@/sections/Team";
import Gallery from "@/sections/Gallery";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <Hero />
      <About />
      <Services />
      <Team />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}