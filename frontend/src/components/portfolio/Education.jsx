import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { resume } from "@/data/resume";

export default function Education() {
  return (
    <section
      id="education"
      data-testid="education-section"
      className="relative py-24 md:py-36 border-t border-[#2a2a2a]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center gap-3 mb-10">
          <span className="h-px w-8 bg-[#FF5A36]" />
          <span className="text-xs uppercase tracking-[0.28em] text-[#FF5A36]">
            04 · Education
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.05] tracking-tight">
              Studied to think.<br />
              <span className="italic text-[#a3a3a3]">
                Worked to deliver.
              </span>
            </h2>
            <p className="mt-6 text-[#a3a3a3] leading-relaxed">
              A computer-science background paired with hands-on operational
              experience — comfortable with new software, processes and people.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {resume.education.map((e, i) => (
              <motion.div
                key={e.degree}
                data-testid={`education-item-${i}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="group flex items-start gap-5 border border-[#2a2a2a] bg-[#141414] rounded-sm p-6 md:p-8 hover:border-[#FF5A36]/50 transition-colors"
              >
                <div className="h-11 w-11 inline-flex items-center justify-center rounded-sm bg-[#1e1e1e] border border-[#2a2a2a] text-[#FF5A36] flex-shrink-0">
                  <GraduationCap size={20} strokeWidth={1.5} />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl md:text-2xl tracking-tight">
                      {e.degree}
                    </h3>
                    {e.grade && (
                      <span className="text-xs uppercase tracking-[0.18em] text-[#FF5A36] font-medium">
                        {e.grade}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-sm text-[#a3a3a3]">
                    {e.school}
                    {e.period ? ` · ${e.period}` : ""}
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div
              data-testid="certifications-block"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="border border-[#2a2a2a] bg-[#141414] rounded-sm p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="h-9 w-9 inline-flex items-center justify-center rounded-sm bg-[#1e1e1e] border border-[#2a2a2a] text-[#FF5A36]">
                  <Award size={16} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl tracking-tight">
                  Certifications
                </h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {resume.certifications.map((c) => (
                  <li
                    key={c}
                    className="text-sm px-3 py-1.5 rounded-sm bg-[#1e1e1e] border border-[#2a2a2a] text-[#fafafa]"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
