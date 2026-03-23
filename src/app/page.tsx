import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Tools from "@/components/Tools";
import Workflow from "@/components/Workflow";
import Stats from "@/components/Stats";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-hidden selection:bg-white selection:text-black">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Tools />
      <Workflow />
      <Stats />
      <Contact />
      <Footer />
    </main>
  );
}
