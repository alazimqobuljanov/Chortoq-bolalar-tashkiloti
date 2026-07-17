import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Directions from "@/components/Directions";
import TestSection from "@/components/TestSection";
import ApplicationSection from "@/components/ApplicationSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Stats />
        <About />
        <Directions />
        <TestSection />
        <ApplicationSection />
      </main>
      <Footer />
    </>
  );
}
