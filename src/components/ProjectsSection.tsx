"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { asset } from "@/lib/assets";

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
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-pink-300">
            Deployed Work
          </span>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl mt-1 text-white tracking-tight">
            Live Projects
          </h1>
          <p className="text-sm text-purple-200/80 mt-1">
            End-to-end ML systems, deployed dashboards, and AI applications
          </p>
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
          {filtered.map((proj) => (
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
                <div className="flex flex-wrap gap-1.5 mb-2.5">
                  {proj.tags.map((tag, i) => (
                    <span
                      key={tag}
                      className={`px-2 py-0.5 rounded font-mono text-[11px] font-medium ${
                        i === 0
                          ? "bg-[#EC4899]/12 text-[#9D174D] border border-[#EC4899]/25"
                          : "bg-[#130829]/[0.06] text-[#3B2266] border border-[#130829]/10"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {proj.title && (
                  <h3 className="font-heading font-semibold text-base text-[#130829] mb-2 leading-snug">
                    {proj.title}
                  </h3>
                )}

                <p className="text-xs sm:text-sm text-[#2E1A4D] leading-relaxed mb-4 flex-1">
                  {proj.desc}
                </p>

                {proj.metrics.length > 0 && (
                  <div className="pt-3 border-t border-[#130829]/10 flex flex-wrap gap-1.5">
                    {proj.metrics.map((m) => (
                      <span
                        key={m}
                        className="px-2 py-0.5 rounded bg-[#130829]/[0.05] font-mono text-[11px] text-[#3B2266]"
                      >
                        {m}
                      </span>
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
