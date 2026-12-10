"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { PROFILE, SKILLS, EDUCATION, ACHIEVEMENTS } from "@/data/portfolio";
import { asset } from "@/lib/assets";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function HeroSection() {
  return (
    <section className="py-4">
      {/* Unboxed Editorial Hero — Restrained typography & clean portrait framing */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.06 } },
        }}
        className="py-8 sm:py-12 border-b border-white/[0.12]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-12 items-center">
          <div>
            <motion.p
              variants={fadeUp}
              className="font-mono text-xs uppercase tracking-[0.18em] text-pink-300/90 mb-4"
            >
              Ganapathi Kakarla · Portfolio
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="font-heading font-bold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight text-white mb-4"
            >
              Data Scientist <br />
              <span className="text-gradient-arctic">&amp; AI Engineer</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-sm sm:text-base font-medium text-purple-100/90 mb-4"
            >
              {PROFILE.subtitle}
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-purple-100/80 text-sm sm:text-base leading-relaxed max-w-xl mb-7"
            >
              {PROFILE.bio}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-2 mb-7 font-mono text-xs"
            >
              {PROFILE.badges.map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1 rounded-md bg-white/[0.06] border border-white/[0.12] text-purple-100"
                >
                  {badge}
                </span>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-purple-200/85 font-mono"
            >
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-white hover:text-pink-300 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#EC4899]" />
                {PROFILE.email}
              </a>
              <span className="inline-flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#EC4899]" />
                {PROFILE.phone}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#EC4899]" />
                {PROFILE.location}
              </span>
            </motion.div>
          </div>

          {/* Softly Blended Portrait (edges melt smoothly into the dark purple surroundings) */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center lg:items-end"
          >
            <div className="relative w-72 sm:w-80">
              {/* Subtle ambient glow behind portrait */}
              <div className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-[#EC4899]/15 via-[#7C3AED]/10 to-transparent blur-2xl" />

              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={asset(PROFILE.photo)}
                  alt={PROFILE.name}
                  className="w-full h-[350px] sm:h-[380px] object-cover object-top saturate-[0.94] [mask-image:radial-gradient(ellipse_88%_90%_at_50%_46%,black_58%,transparent_98%)] [-webkit-mask-image:radial-gradient(ellipse_88%_90%_at_50%_46%,black_58%,transparent_98%)]"
                />
                {/* Soft bottom & side purple blend so desk & edges merge into surroundings */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#130829]/85 via-transparent to-[#130829]/20" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#130829]/35 via-transparent to-[#130829]/35" />
              </div>

              <div className="mt-2 px-2 flex items-center justify-between text-xs font-mono text-purple-200/80">
                <span className="text-white/90 font-medium">{PROFILE.name}</span>
                <span className="inline-flex items-center gap-1.5 text-pink-300/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EC4899]" />
                  Bangalore
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Lower Section: Hairline Editorial Bento */}
      <div className="mt-12">
        <div className="mb-6 flex items-baseline justify-between border-b border-white/15 pb-3">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-pink-300">
              01 · Capabilities
            </span>
            <h2 className="font-heading font-semibold text-xl sm:text-2xl text-white mt-0.5">
              Technical &amp; Domain Stack
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILLS.map((skill, idx) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className={`relative glass-layer rounded-xl p-5 overflow-hidden group hover:border-[#EC4899]/40 transition-colors ${
                idx === 0 || idx === SKILLS.length - 1 ? "lg:col-span-2" : ""
              }`}
            >
              {skill.bg && (
                <img
                  src={asset(skill.bg)}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover opacity-[0.14] group-hover:opacity-[0.20] transition-opacity duration-500 pointer-events-none"
                />
              )}
              <div className="relative z-10">
                <h3 className="font-heading font-semibold text-sm sm:text-base text-[#130829] mb-3">
                  {skill.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#130829]/[0.06] border border-[#130829]/10 text-[#2E1A4D]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Education & Achievements — Clean Ledger Split */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="glass-layer rounded-xl p-6">
          <div className="flex items-center justify-between border-b border-[#130829]/10 pb-3 mb-4">
            <h2 className="font-heading font-semibold text-base text-[#130829]">
              Education
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B5294]">
              Academic
            </span>
          </div>
          <div className="divide-y divide-[#130829]/10">
            {EDUCATION.map((edu, idx) => (
              <div key={`${edu.school}-${idx}`} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-[#130829]">
                    {edu.school}
                  </p>
                  <span className="font-mono text-xs text-[#BE185D] shrink-0">
                    {edu.year}
                  </span>
                </div>
                {edu.degree && (
                  <p className="text-xs text-[#3B2266] mt-0.5">{edu.degree}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="glass-layer rounded-xl p-6">
          <div className="flex items-center justify-between border-b border-[#130829]/10 pb-3 mb-4">
            <h2 className="font-heading font-semibold text-base text-[#130829]">
              Key Achievements
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B5294]">
              Highlights
            </span>
          </div>
          <div className="divide-y divide-[#130829]/10">
            {ACHIEVEMENTS.map((ach) => (
              <div key={ach.title} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
                <span className="text-base leading-none mt-0.5">{ach.icon}</span>
                <div>
                  <strong className="block text-sm font-semibold text-[#130829]">
                    {ach.title}
                  </strong>
                  <span className="text-xs text-[#3B2266]">{ach.subtitle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
