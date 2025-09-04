import Header from "@/components/app/Header";
import Footer from "@/components/app/Footer";
import Portfolio from "@/components/app/Portfolio";
import About from "@/components/app/About";
import Testimonials from "@/components/app/Testimonials";
import Contact from "@/components/app/Contact";
import AnimatedHero from "@/components/app/AnimatedHero";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <AnimatedHero />
        
        <Portfolio />
        <About />
        <Testimonials />

        <Contact />
      </main>
      <Footer />
    </div>
  );
}
