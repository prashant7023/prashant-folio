import Hero from "./components/hero-section/Hero";
import Works from "./components/work-section/Works";
import About from "./components/about-section/About";
import Contact from "./components/contact+footer/Contact";
import Footer from "./components/contact+footer/Footer";
import Cursor from "./components/ui/Cursor";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Works />
        <About />
        <Contact />
      </main>
      <Footer />
      <Cursor />
    </>
  );
}
