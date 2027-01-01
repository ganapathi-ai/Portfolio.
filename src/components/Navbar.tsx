"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Eye } from "lucide-react";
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
  const [visitCount, setVisitCount] = useState<number | null>(null);

  useEffect(() => {
    // Exclude owner visits when ?owner=true or owner flag is saved in localStorage
    const params = new URLSearchParams(window.location.search);
    if (params.get("owner") === "true") {
      localStorage.setItem("gk_portfolio_owner", "1");
    } else if (params.get("owner") === "false") {
      localStorage.removeItem("gk_portfolio_owner");
    }

    const isOwner = localStorage.getItem("gk_portfolio_owner") === "1";
    const alreadyCounted = sessionStorage.getItem("gk_session_counted") === "1";
    const endpoint =
      !isOwner && !alreadyCounted
        ? "https://api.counterapi.dev/v1/ganapathi-kakarla-portfolio/visits/up"
        : "https://api.counterapi.dev/v1/ganapathi-kakarla-portfolio/visits";

    fetch(endpoint)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.count === "number") {
          setVisitCount(data.count);
          if (!isOwner) sessionStorage.setItem("gk_session_counted", "1");
        }
      })
      .catch(() => {
        const local = Number(localStorage.getItem("gk_local_visits") || "1");
        if (!isOwner && !alreadyCounted) {
          localStorage.setItem("gk_local_visits", String(local + 1));
          sessionStorage.setItem("gk_session_counted", "1");
          setVisitCount(local + 1);
        } else {
          setVisitCount(local);
        }
      });
  }, []);

  const handleSelect = (id: SectionId) => {
    setMobileOpen(false);
    onSelectSection(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#130829]/88 backdrop-blur-md border-b border-white/[0.08]">
      <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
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

          {visitCount !== null && (
            <span
              title="Portfolio visitor count (excludes owner)"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[11px] text-[#FDE047]"
            >
              <Eye className="w-3 h-3 text-[#EC4899]" />
              {visitCount.toLocaleString()} visits
            </span>
          )}
        </div>

        {/* Desktop Nav */}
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
