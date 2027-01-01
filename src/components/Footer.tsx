"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#130829]/92 backdrop-blur-md border-t border-white/[0.08] mt-12">
      <motion.div
        initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
        className="max-w-6xl mx-auto px-5 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-purple-200/75 font-mono"
      >
        <div className="flex items-center gap-3">
          <span className="w-6 h-6 rounded bg-white/10 border border-white/15 text-white font-semibold text-[11px] grid place-items-center">
            {PROFILE.monogram}
          </span>
          <span>
            {PROFILE.name} · {PROFILE.location}
          </span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-white hover:text-pink-300 transition-colors"
          >
            {PROFILE.email}
          </a>
          <span>{PROFILE.phone}</span>
        </div>
      </motion.div>
    </footer>
  );
}
