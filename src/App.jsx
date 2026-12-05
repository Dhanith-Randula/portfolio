import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechMarquee from "./components/TechMarquee";
import Services from "./components/Services";
import Projects from "./components/Projects";
import CareerTimeline from "./components/CareerTimeline";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <div className="px-4 py-6 sm:px-6">
        <main className="mx-auto max-w-5xl overflow-clip rounded-3xl border border-sky-400/50 bg-ink/40 backdrop-blur-xl shadow-[0_0_30px_rgba(56,189,248,0.25),inset_0_0_24px_rgba(56,189,248,0.06)]">
          <Hero />
          <TechMarquee />
          <Services />
          <Projects />
          <CareerTimeline />
          <Skills />
          <Certifications />
          <Contact />
        </main>
      </div>
      <Footer />
    </>
  );
}
