"use client";

import { motion } from "framer-motion";
import { BookOpen, ExternalLink } from "lucide-react";
import { RESEARCH_PAPERS, PROFILE } from "@/data/portfolio";
import { asset } from "@/lib/assets";
import TextReveal from "@/components/TextReveal";

export default function ResearchSection() {
  return (
    <section className="py-4">
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 items-start">
        <div className="relative rounded-xl bg-[#130829]/92 backdrop-blur-md text-white p-6 border border-white/15 lg:sticky lg:top-24 overflow-hidden">
          <img
            src={asset("/assets/images/bg_research.jpg")}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
          />
          <div className="relative z-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FDE047]">
              Academic Contributions
            </span>
            <TextReveal
              text="Published Research"
              variant="vertical-drop"
              as="h1"
              className="font-heading font-bold text-2xl sm:text-3xl mt-1 mb-3 text-white tracking-tight"
            />
            <TextReveal
              text="Peer-reviewed publications across Healthcare Operations, Supply Chain Analytics, Retail Optimization, and Finance."
              variant="blur-rise"
              as="p"
              delay={0.35}
              className="text-xs sm:text-sm text-purple-200/85 leading-relaxed mb-5"
            />

            <div className="space-y-2 mb-5 text-xs font-mono text-purple-100">
              <div className="px-3 py-2 rounded-md bg-white/[0.06] border border-white/10">
                4 Peer-Reviewed Papers
              </div>
              <div className="px-3 py-2 rounded-md bg-white/[0.06] border border-white/10">
                Healthcare Ops · Supply Chain · Retail · Finance
              </div>
            </div>

            <a
              href={PROFILE.orcidUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-md bg-[#EC4899] text-white font-medium text-xs hover:bg-[#DB2777] transition-colors"
            >
              ORCID: 0009-0001-9222-6620
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="space-y-4">
          {RESEARCH_PAPERS.map((paper, idx) => (
            <motion.article
              key={paper.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="glass-layer rounded-xl p-6 border-l-2 border-l-[#EC4899] flex flex-col sm:flex-row gap-4 hover:border-[#EC4899]/50 transition-colors"
            >
              <div className="shrink-0 font-mono font-semibold text-lg text-[#FDE047] pt-0.5">
                0{idx + 1}
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[11px] font-medium text-pink-200 bg-[#EC4899]/20 border border-[#EC4899]/35 px-2.5 py-0.5 rounded">
                    {paper.journal}
                  </span>
                  <span className="font-mono text-xs text-purple-200/75">
                    {paper.date}
                  </span>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 14, filter: "blur(5px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.95, delay: 0.1 + idx * 0.08, ease: [0.19, 1, 0.22, 1] }}
                >
                  <h2 className="font-heading font-semibold text-base text-white mb-2 leading-snug">
                    {paper.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-purple-100/85 leading-relaxed mb-4">
                    {paper.abstract}
                  </p>
                </motion.div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {paper.domains.map((d) => (
                      <span
                        key={d}
                        className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 font-mono text-[11px] text-purple-100"
                      >
                        {d}
                      </span>
                    ))}
                  </div>

                  {paper.link && (
                    <a
                      href={paper.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#FDE047] hover:text-white transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      {paper.linkLabel || "Read Paper"}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
