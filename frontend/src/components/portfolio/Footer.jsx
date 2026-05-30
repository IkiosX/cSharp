import React from "react";
import { ArrowUpRight } from "lucide-react";
import { resume } from "@/data/resume";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="relative border-t border-[#2a2a2a] no-print"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-7">
            <p className="font-serif text-3xl md:text-5xl leading-[1.05] tracking-tight">
              Thanks for stopping by.<br />
              <span className="italic text-[#FF5A36]">Have a brilliant day.</span>
            </p>
          </div>
          <div className="md:col-span-5 md:text-right space-y-3">
            <a
              href={`mailto:${resume.email}`}
              data-testid="footer-email"
              className="inline-flex items-center gap-2 text-[#fafafa] hover:text-[#FF5A36] transition-colors link-underline"
            >
              {resume.email}
              <ArrowUpRight size={14} />
            </a>
            <div className="text-sm text-[#737373]">{resume.phone}</div>
            <div className="text-sm text-[#737373]">{resume.location}</div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#2a2a2a] flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs uppercase tracking-[0.22em] text-[#737373]">
          <span>© {new Date().getFullYear()} Mohabbat Khan</span>
          <span>Designed & built with care · London</span>
        </div>
      </div>
    </footer>
  );
}
