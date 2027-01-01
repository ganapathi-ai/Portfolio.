"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { INTERNSHIPS } from "@/data/portfolio";
import { asset } from "@/lib/assets";
import TextReveal from "@/components/TextReveal";

export default function InternshipsSection() {
  return (
    <section className="py-4">
      <div className="border-b border-white/[0.12] pb-6 mb-7">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FDE047]">
          Industry Experience
        </span>
        <TextReveal
          text="Internships"
          variant="slide-rail"
          as="h1"
          className="font-heading font-bold text-3xl sm:text-4xl mt-1 text-white tracking-tight"
        />
        <TextReveal
          text="Hands-on AI engineering, healthcare analytics, and business intelligence roles"
          variant="curtain-wipe"
          as="p"
          delay={0.28}
          className="text-sm text-purple-200/80 mt-1"
        />
      </div>

      <div className="space-y-4">
        {INTERNSHIPS.map((intern, idx) => {
          const orgGradients = [
            "linear-gradient(120deg, rgba(29,53,87,0.72) 0%, rgba(20,108,120,0.45) 55%, rgba(16,15,24,0.92) 100%)",
            "linear-gradient(120deg, rgba(46,16,101,0.72) 0%, rgba(112,26,78,0.52) 55%, rgba(16,15,24,0.92) 100%)",
            "linear-gradient(120deg, rgba(13,59,102,0.72) 0%, rgba(15,82,87,0.48) 55%, rgba(16,15,24,0.92) 100%)",
            "linear-gradient(120deg, rgba(16,42,84,0.72) 0%, rgba(107,66,20,0.45) 55%, rgba(16,15,24,0.92) 100%)",
          ];
          return (
          <motion.article
            key={intern.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            style={{ background: orgGradients[idx % orgGradients.length] }}
            className="rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-[280px_1fr] border border-white/12 hover:border-[#EC4899]/40 transition-colors"
          >
            {intern.image && (
              <div className="relative min-h-[170px] lg:min-h-full overflow-hidden bg-[#130829] border-b lg:border-b-0 lg:border-r border-[#130829]/10">
                <img
                  src={asset(intern.image)}
                  alt={intern.org}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#130829]/85 via-[#130829]/25 to-transparent" />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#130829]/85 border border-white/15 text-pink-300 font-mono text-[11px]">
                  0{idx + 1}
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-white">
                    <Briefcase className="w-3.5 h-3.5 text-[#EC4899]" />
                    {intern.org}
                  </span>
                </div>
              </div>
            )}

            <motion.div
              initial={{ opacity: 0, x: 24, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.1 + idx * 0.08, ease: [0.19, 1, 0.22, 1] }}
              className="p-6 flex flex-col justify-center"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h2 className="font-heading font-semibold text-lg text-white">
                  {intern.role}
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-xs text-purple-200/80 font-mono">
                  {intern.period && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#FDE047]" />
                      {intern.period}
                    </span>
                  )}
                  {intern.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-pink-300" />
                      {intern.location}
                    </span>
                  )}
                </div>
              </div>

              {intern.bullets.length > 0 && (
                <ul className="space-y-1.5 text-xs sm:text-sm text-purple-100/85 mb-4">
                  {intern.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#EC4899] mt-2 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {intern.pills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                  {intern.pills.map((pill) => (
                    <span
                      key={pill}
                      className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 font-mono text-[11px] text-purple-100"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.article>
          );
        })}
      </div>
    </section>
  );
}
