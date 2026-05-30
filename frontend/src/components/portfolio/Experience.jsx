import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { resume } from "@/data/resume";

export default function Experience() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="experience"
      data-testid="experience-section"
      className="relative py-24 md:py-36 border-t border-[#2a2a2a]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center gap-3 mb-12">
          <span className="h-px w-8 bg-[#FF5A36]" />
          <span className="text-xs uppercase tracking-[0.28em] text-[#FF5A36]">
            02 · Experience
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <h2 className="lg:col-span-7 font-serif text-4xl md:text-6xl leading-[1.02] tracking-tight">
            A track record built<br />
            <span className="italic">shift by shift.</span>
          </h2>
          <p className="lg:col-span-5 lg:pt-4 text-[#a3a3a3] text-base md:text-lg leading-relaxed">
            From fine-dining service to high-volume QSR and food production —
            each role sharpened a different muscle: composure, accuracy, speed,
            empathy.
          </p>
        </div>

        <ul className="border-t border-[#2a2a2a]">
          {resume.experience.map((job, i) => {
            const isOpen = open === i;
            return (
              <li
                key={job.company}
                data-testid={`experience-item-${i}`}
                className="border-b border-[#2a2a2a]"
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full group grid grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 text-left items-baseline hover:bg-[#141414]/40 transition-colors px-2 -mx-2"
                  data-testid={`experience-toggle-${i}`}
                >
                  <span className="col-span-3 md:col-span-2 font-serif text-2xl md:text-4xl text-[#737373] group-hover:text-[#FF5A36] transition-colors">
                    {job.year}
                  </span>
                  <div className="col-span-7 md:col-span-8">
                    <div className="font-serif text-2xl md:text-3xl tracking-tight text-[#fafafa]">
                      {job.role}
                    </div>
                    <div className="mt-1 text-sm md:text-base text-[#a3a3a3]">
                      {job.company} · {job.period}
                    </div>
                  </div>
                  <span className="col-span-2 flex justify-end">
                    <span className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-[#2a2a2a] text-[#fafafa] group-hover:border-[#FF5A36] group-hover:text-[#FF5A36] transition">
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-12 gap-4 md:gap-8 pb-10 pt-2">
                        <div className="hidden md:block md:col-span-2" />
                        <ul className="col-span-12 md:col-span-8 space-y-3">
                          {job.bullets.map((b, bi) => (
                            <li
                              key={bi}
                              className="flex gap-3 text-[#a3a3a3] text-base leading-relaxed"
                            >
                              <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-[#FF5A36] flex-shrink-0" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
