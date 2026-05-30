import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { resume } from "@/data/resume";

const AVATAR =
  "https://static.prod-images.emergentagent.com/jobs/f6cf8edf-36fc-4717-9dbd-b271f64716ba/images/5ee85f049c4d0268d7dfd4b5e8863fff30d59d2af7b4db1e7b38489315d50087.png";
const BG =
  "https://static.prod-images.emergentagent.com/jobs/f6cf8edf-36fc-4717-9dbd-b271f64716ba/images/e6e961f156733b0a7b20c3f47f19146b8ed6275fe65380f7106c7a90917b6bf4.png";

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const handlePrint = () => window.print();

  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-screen pt-28 md:pt-32 pb-16 flex items-center"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-0">
        <img
          src={BG}
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/80 to-[#0a0a0a]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 w-full">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
        >
          {/* Left column */}
          <div className="lg:col-span-8">
            <motion.div
              variants={item}
              className="flex items-center gap-3 mb-8"
            >
              <span className="h-px w-10 bg-[#FF5A36]" />
              <span className="text-xs uppercase tracking-[0.28em] text-[#FF5A36]">
                Portfolio · 2026
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              data-testid="hero-name"
              className="font-serif text-[15vw] sm:text-7xl md:text-8xl lg:text-[8.5rem] xl:text-[10rem] leading-[0.88] tracking-tighter text-[#fafafa]"
              style={{ fontWeight: 400 }}
            >
              Mohabbat
              <br />
              <span className="italic text-[#FF5A36]">Khan.</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-8 max-w-2xl text-base md:text-lg text-[#a3a3a3] leading-relaxed"
            >
              {resume.tagline}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <button
                data-testid="hero-download-cv"
                onClick={handlePrint}
                className="group inline-flex items-center gap-3 bg-[#FF5A36] text-[#0a0a0a] px-6 py-3.5 text-sm font-medium rounded-sm hover:bg-[#FF7A5C] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-15px_rgba(255,90,54,0.7)]"
              >
                <Download size={16} strokeWidth={2} />
                Download CV (PDF)
              </button>
              <a
                data-testid="hero-contact-cta"
                href="#contact"
                className="group inline-flex items-center gap-3 border border-[#2a2a2a] text-[#fafafa] px-6 py-3.5 text-sm font-medium rounded-sm hover:border-[#fafafa] hover:bg-[#141414] transition-all"
              >
                Get in touch
                <span className="inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.2em] text-[#737373]"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin size={12} /> London, UK
              </span>
              <span>·</span>
              <span>4+ Years Experience</span>
              <span>·</span>
              <span>Available Now</span>
              <span>·</span>
              <span>UK Driving Licence</span>
            </motion.div>
          </div>

          {/* Right column — avatar */}
          <motion.div
            variants={item}
            className="lg:col-span-4 flex justify-center lg:justify-end"
          >
            <div
              data-testid="hero-avatar"
              className="relative w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80"
            >
              <div className="absolute inset-0 rounded-full bg-[#FF5A36]/20 blur-3xl" />
              <img
                src={AVATAR}
                alt="Mohabbat — abstract 3D monogram"
                className="relative w-full h-full object-contain animate-float drop-shadow-[0_20px_50px_rgba(255,90,54,0.35)]"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll cue */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-[#737373] text-xs uppercase tracking-[0.3em] hover:text-[#fafafa] transition-colors"
        >
          Scroll
          <ArrowDown size={14} className="animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
