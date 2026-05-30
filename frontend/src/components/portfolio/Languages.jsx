import React from "react";
import { motion } from "framer-motion";
import { resume } from "@/data/resume";

export default function Languages() {
  return (
    <section
      id="languages"
      data-testid="languages-section"
      className="relative py-24 md:py-36 border-t border-[#2a2a2a]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center gap-3 mb-10">
          <span className="h-px w-8 bg-[#FF5A36]" />
          <span className="text-xs uppercase tracking-[0.28em] text-[#FF5A36]">
            05 · Languages
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <h2 className="lg:col-span-6 font-serif text-4xl md:text-6xl leading-[1.02] tracking-tight">
            Four languages,<br />
            <span className="italic">one warm welcome.</span>
          </h2>
          <p className="lg:col-span-6 lg:pt-4 text-[#a3a3a3] text-base md:text-lg leading-relaxed">
            Equally comfortable greeting guests in English, Bengali, Italian
            and Spanish — a real advantage in London's diverse hospitality
            scene.
          </p>
        </div>

        <ul className="mt-14 divide-y divide-[#2a2a2a] border-t border-b border-[#2a2a2a]">
          {resume.languages.map((l, i) => (
            <motion.li
              key={l.name}
              data-testid={`language-item-${i}`}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="grid grid-cols-12 items-center py-6 gap-4"
            >
              <span className="col-span-5 md:col-span-4 font-serif text-2xl md:text-4xl tracking-tight">
                {l.name}
              </span>
              <span className="col-span-3 md:col-span-3 text-xs md:text-sm uppercase tracking-[0.2em] text-[#a3a3a3]">
                {l.label}
              </span>
              <div className="col-span-4 md:col-span-5 flex justify-end gap-1.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-2.5 w-6 md:w-10 rounded-[2px] ${
                      idx < l.level
                        ? "bg-[#FF5A36]"
                        : "bg-[#1e1e1e] border border-[#2a2a2a]"
                    }`}
                  />
                ))}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
