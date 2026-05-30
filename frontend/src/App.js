import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Nav from "@/components/portfolio/Nav";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Experience from "@/components/portfolio/Experience";
import Skills from "@/components/portfolio/Skills";
import Education from "@/components/portfolio/Education";
import Languages from "@/components/portfolio/Languages";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";
import PrintCV from "@/components/portfolio/PrintCV";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 22,
    mass: 0.4,
  });

  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const opts = {
        timeZone: "Europe/London",
        hour: "2-digit",
        minute: "2-digit",
      };
      setTime(new Intl.DateTimeFormat("en-GB", opts).format(d) + " London");
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="App grain min-h-screen bg-[#0a0a0a] text-[#fafafa] overflow-x-hidden">
      <motion.div
        data-testid="scroll-progress-bar"
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#FF5A36] origin-left z-[60] no-print"
        style={{ scaleX }}
      />

      <Nav time={time} />

      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Languages />
        <Contact />
      </main>

      <Footer />

      <PrintCV />
      <Toaster position="bottom-right" theme="dark" />
    </div>
  );
}
