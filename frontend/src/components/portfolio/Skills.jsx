import React from "react";
import { motion } from "framer-motion";
import { resume } from "@/data/resume";

export default function Skills() {
  return (
    <section
      id="skills"
      data-testid="skills-section"
      className="relative py-24 md:py-36 border-t border-[#2a2a2a]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center gap-3 mb-10">
          <span className="h-px w-8 bg-[#FF5A36]" />
          <span className="text-xs uppercase tracking-[0.28em] text-[#FF5A36]">
            03 · Skills
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          <h2 className="lg:col-span-8 font-serif text-4xl md:text-6xl leading-[1.02] tracking-tight">
            What I bring<br />
            <span className="italic">to a team.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-8 gap-5">
          {resume.skillGroups.map((g, i) => (
            <motion.div
              key={g.title}
              data-testid={`skill-group-${i}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className={`${
                i === 0
                  ? "md:col-span-5"
                  : i === 1
                  ? "md:col-span-3"
                  : i === 2
                  ? "md:col-span-3"
                  : "md:col-span-5"
              } group relative bg-[#141414] border border-[#2a2a2a] rounded-sm p-7 md:p-9 hover:border-[#FF5A36]/50 transition-colors`}
            >
              <div className="flex items-start justify-between mb-6">
                <h3 className="font-serif text-2xl md:text-3xl tracking-tight">
                  {g.title}
                </h3>
                <span className="font-mono text-xs text-[#737373]">
                  0{i + 1}
                </span>
              </div>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm px-3 py-1.5 rounded-sm bg-[#1e1e1e] border border-[#2a2a2a] text-[#fafafa] hover:border-[#FF5A36] hover:text-[#FF5A36] transition-colors"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Marquee */}
        <div className="mt-16 overflow-hidden border-y border-[#2a2a2a] py-6 scrollbar-none">
          <div className="flex gap-12 animate-marquee whitespace-nowrap will-change-transform">
            {Array.from({ length: 2 }).flatMap((_, k) =>
              [
                "Customer-first",
                "POS Systems",
                "Stock Control",
                "Microsoft 365",
                "Cash Handling",
                "Reservations",
                "Multitasking",
                "Hygiene & Safety",
                "Team-player",
                "Driving Licence",
              ].map((w, i) => (
                <span
                  key={`${k}-${i}`}
                  className="font-serif italic text-3xl md:text-5xl text-[#fafafa]/70"
                >
                  {w} <span className="text-[#FF5A36] mx-2">•</span>
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
