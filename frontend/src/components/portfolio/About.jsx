import React from "react";
import { motion } from "framer-motion";
import { resume } from "@/data/resume";

const SECTION_LABEL = "text-xs uppercase tracking-[0.28em] text-[#FF5A36]";

export default function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-24 md:py-36 border-t border-[#2a2a2a]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-[#FF5A36]" />
              <span className={SECTION_LABEL}>01 · About</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.05] tracking-tight">
              The person<br />
              <span className="italic text-[#a3a3a3]">behind the smile.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-8 lg:pt-2"
          >
            <p className="text-lg md:text-xl leading-relaxed text-[#fafafa] font-light">
              {resume.summary}
            </p>

            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-[#2a2a2a]">
              <Stat number="4+" label="Years experience" />
              <Stat number="125+" label="POS transactions / shift" />
              <Stat number="4" label="Languages spoken" />
              <Stat number="2:1" label="BSc Comp. Sci." />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stat({ number, label }) {
  return (
    <div data-testid={`about-stat-${label.replace(/\s+/g, "-").toLowerCase()}`}>
      <div className="font-serif text-4xl md:text-5xl text-[#FF5A36] tracking-tight">
        {number}
      </div>
      <div className="mt-2 text-xs uppercase tracking-[0.18em] text-[#737373]">
        {label}
      </div>
    </div>
  );
}
