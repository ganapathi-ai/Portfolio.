"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { asset } from "@/lib/assets";
import TextReveal from "@/components/TextReveal";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "healthcare", label: "Healthcare" },
  { id: "analytics", label: "Analytics" },
  { id: "genai", label: "GenAI / ML" },
  { id: "ux", label: "UX / BI" },
];

export default function ProjectsSection() {
  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section className="py-4">
      <div className="border-b border-white/[0.12] pb-6 mb-7 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FDE047]">
            Deployed Work
          </span>
          <TextReveal
            text="Live Projects"
            variant="letter-focus"
            as="h1"
            className="font-heading font-bold text-3xl sm:text-4xl mt-1 text-white tracking-tight"
          />
          <TextReveal
            text="End-to-end ML systems, deployed dashboards, and AI applications"
            variant="blur-rise"
            as="p"
            delay={0.28}
            className="text-sm text-purple-200/80 mt-1"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 bg-[#130829]/70 p-1 rounded-lg border border-white/10">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`relative px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  active
                    ? "text-white"
                    : "text-purple-200/75 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-[#EC4899] -z-10"
                  />
                )}
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((proj, pIdx) => (
            <motion.article
              layout
              key={proj.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="glass-layer rounded-xl overflow-hidden flex flex-col group hover:border-[#EC4899]/40 transition-colors"
            >
              <div className="relative aspect-video overflow-hidden bg-[#130829] border-b border-[#130829]/10">
                {proj.image && (
                  <img
                    src={asset(proj.image)}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    loading="lazy"
                  />
                )}
                {proj.link && (
                  <div className="absolute inset-0 bg-[#130829]/75 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#EC4899] text-white text-xs font-medium shadow-md hover:bg-[#DB2777] transition-colors"
                    >
                      {proj.linkLabel.replace("?", "").trim() || "Open Project"}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
                  className="flex flex-wrap gap-1.5 mb-2.5"
                >
                  {proj.tags.map((tag, i) => (
                    <span
                      key={tag}
                      className={`px-2 py-0.5 rounded font-mono text-[11px] font-medium ${
                        i === 0
                          ? "bg-[#EC4899]/20 text-pink-200 border border-[#EC4899]/40"
                          : "bg-white/[0.06] text-purple-200 border border-white/10"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </motion.div>

                <div style={{ perspective: "700px" }} className="flex-1 flex flex-col">
                  {proj.title && (
                    <motion.h3
                      initial={{ opacity: 0, rotateX: 42, y: 18, filter: "blur(6px)" }}
                      whileInView={{ opacity: 1, rotateX: 0, y: 0, filter: "blur(0px)" }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
                      className="origin-bottom font-heading font-semibold text-base text-white mb-2 leading-snug"
                    >
                      {proj.title}
                    </motion.h3>
                  )}

                  <motion.p
                    initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 1.3, delay: 0.16, ease: [0.19, 1, 0.22, 1] }}
                    className="text-xs sm:text-sm text-purple-100/85 leading-relaxed mb-4 flex-1"
                  >
                    {proj.desc}
                  </motion.p>
                </div>

                {proj.metrics.length > 0 && (
                  <div className="pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
                    {proj.metrics.map((m, mIdx) => (
                      <motion.span
                        key={m}
                        initial={{ opacity: 0, scale: 0.88, y: 10 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{ duration: 0.85, delay: 0.25 + mIdx * 0.08, ease: [0.19, 1, 0.22, 1] }}
                        className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 font-mono text-[11px] text-[#FDE047]"
                      >
                        {m}
                      </motion.span>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
