"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { INTERNSHIPS } from "@/data/portfolio";
import { asset } from "@/lib/assets";

export default function InternshipsSection() {
  return (
    <section className="py-4">
      <div className="border-b border-white/[0.12] pb-6 mb-7">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-pink-300">
          Industry Experience
        </span>
        <h1 className="font-heading font-bold text-3xl sm:text-4xl mt-1 text-white tracking-tight">
          Internships
        </h1>
        <p className="text-sm text-purple-200/80 mt-1">
          Hands-on AI engineering, healthcare analytics, and business intelligence roles
        </p>
      </div>

      <div className="space-y-4">
        {INTERNSHIPS.map((intern, idx) => (
          <motion.article
            key={intern.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="glass-layer rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-[280px_1fr] hover:border-[#EC4899]/40 transition-colors"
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

            <div className="p-6 flex flex-col justify-center">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h2 className="font-heading font-semibold text-lg text-[#130829]">
                  {intern.role}
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#5B4580] font-mono">
                  {intern.period && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#BE185D]" />
                      {intern.period}
                    </span>
                  )}
                  {intern.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#5B4580]" />
                      {intern.location}
                    </span>
                  )}
                </div>
              </div>

              {intern.bullets.length > 0 && (
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#2E1A4D] mb-4">
                  {intern.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#EC4899] mt-2 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {intern.pills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#130829]/10">
                  {intern.pills.map((pill) => (
                    <span
                      key={pill}
                      className="px-2 py-0.5 rounded bg-[#130829]/[0.06] font-mono text-[11px] text-[#3B2266]"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
