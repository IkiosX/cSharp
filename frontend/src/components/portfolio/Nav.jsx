import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "languages", label: "Languages" },
  { id: "contact", label: "Contact" },
];

export default function Nav({ time }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handlePrint = () => {
    setOpen(false);
    setTimeout(() => window.print(), 80);
  };

  return (
    <>
      <header
        data-testid="site-nav"
        className={`fixed top-0 inset-x-0 z-50 no-print transition-all duration-500 ${
          scrolled
            ? "bg-[#0a0a0a]/80 backdrop-blur-md border-b border-[#2a2a2a]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <a
            href="#top"
            data-testid="nav-logo"
            className="flex items-center gap-3 group"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#FF5A36] text-[#0a0a0a] font-serif text-lg font-semibold group-hover:rotate-6 transition-transform">
              M
            </span>
            <span className="hidden sm:flex flex-col leading-tight">
              <span className="text-sm font-medium tracking-tight">
                Mohabbat Khan
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#737373]">
                {time || "London"}
              </span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.id}
                data-testid={`nav-link-${l.id}`}
                href={`#${l.id}`}
                className="text-sm text-[#a3a3a3] hover:text-[#fafafa] transition-colors link-underline"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              data-testid="nav-download-cv"
              onClick={handlePrint}
              className="hidden md:inline-flex items-center gap-2 bg-[#FF5A36] text-[#0a0a0a] px-4 py-2 text-sm font-medium rounded-sm hover:bg-[#FF7A5C] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_rgba(255,90,54,0.6)]"
            >
              <Download size={14} strokeWidth={2} />
              Download CV
            </button>
            <button
              data-testid="nav-menu-toggle"
              className="md:hidden h-9 w-9 inline-flex items-center justify-center rounded-sm border border-[#2a2a2a] text-[#fafafa]"
              onClick={() => setOpen((s) => !s)}
              aria-label="Toggle menu"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 inset-x-0 z-40 md:hidden no-print bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#2a2a2a]"
            data-testid="mobile-menu"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.id}
                  data-testid={`mobile-nav-link-${l.id}`}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="text-lg font-serif text-[#fafafa] py-1"
                >
                  {l.label}
                </a>
              ))}
              <button
                data-testid="mobile-download-cv"
                onClick={handlePrint}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-[#FF5A36] text-[#0a0a0a] px-4 py-3 text-sm font-medium rounded-sm"
              >
                <Download size={14} />
                Download CV
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
