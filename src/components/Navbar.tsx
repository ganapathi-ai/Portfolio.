"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PROFILE, SectionId } from "@/data/portfolio";

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "resume", label: "Resume" },
  { id: "projects", label: "Projects" },
  { id: "internships", label: "Internships" },
  { id: "research", label: "Research" },
  { id: "certifications", label: "Certifications" },
];

interface NavbarProps {
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
}

export default function Navbar({ activeSection, onSelectSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id: SectionId) => {
    setMobileOpen(false);
    onSelectSection(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#130829]/88 backdrop-blur-md border-b border-white/[0.08]">
      <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
        <button
          onClick={() => handleSelect("about")}
          className="flex items-center gap-3 group text-left"
        >
          <span className="w-8 h-8 rounded-md bg-white/10 border border-white/15 text-white font-mono font-semibold text-xs grid place-items-center group-hover:border-pink-400/50 transition-colors">
            {PROFILE.monogram}
          </span>
          <span className="font-heading font-medium text-sm text-white tracking-tight whitespace-nowrap">
            {PROFILE.name}
          </span>
        </button>

        {/* Desktop Nav — Clean hairline underline active indicator */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => handleSelect(item.id)}
                  className={`relative px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-purple-200/70 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute left-3 right-3 -bottom-[1px] h-[2px] bg-[#EC4899]"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-md text-white hover:bg-white/10 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#130829]/95 backdrop-blur-md border-b border-white/[0.08] overflow-hidden"
          >
            <ul className="px-5 py-3 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleSelect(item.id)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeSection === item.id
                        ? "bg-white/10 text-white border-l-2 border-[#EC4899]"
                        : "text-purple-200/75 hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
