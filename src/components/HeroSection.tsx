"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { PROFILE, EDUCATION, ACHIEVEMENTS } from "@/data/portfolio";
import { asset } from "@/lib/assets";
import Skills3DShowcase from "@/components/Skills3DShowcase";
import TextReveal from "@/components/TextReveal";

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
            <TextReveal
              text="Portfolio · Bangalore, India"
              variant="letter-focus"
              as="p"
              className="font-mono text-xs uppercase tracking-[0.18em] text-[#FDE047]/90 mb-4"
            />

            <TextReveal
              text="Ganapathi Kakarla"
              variant="hero-3d-cascade"
              as="h1"
              className="font-heading font-bold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight text-white mb-4"
            />

            <div className="mb-4">
              <TextReveal
                text={PROFILE.subtitle}
                variant="mask-skew-up"
                as="p"
                delay={0.42}
                className="text-sm sm:text-base font-medium text-purple-100/95"
              />
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2 h-[1.5px] w-48 origin-left bg-gradient-to-r from-[#FDE047] via-[#EC4899] to-transparent"
              />
            </div>

            <TextReveal
              text={PROFILE.bio}
              variant="curtain-wipe"
              as="p"
              delay={0.65}
              className="text-purple-100/85 text-sm sm:text-base leading-relaxed max-w-xl mb-7"
            />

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

      {/* Lower Section: Interactive 3D Circular & Spiral Skills Simulation */}
      <Skills3DShowcase />

      {/* Education & Achievements — Rich Deep Purple & Organization-Graded Ledger */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="glass-layer rounded-xl p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
            <TextReveal
              text="Education"
              variant="split-slide"
              as="h2"
              className="font-heading font-semibold text-base text-white"
            />
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#FDE047]">
              Academic
            </span>
          </div>
          <div className="space-y-2.5">
            {EDUCATION.map((edu, idx) => {
              // Researched institutional color combinations:
              // 0: IIHMR (Healthcare Teal + Emerald + Gold)
              // 1: Dr. NTR UHS (Medical Royal Blue + Clinical Crimson + Gold)
              // 2: Sri Chaitanya (Academic Navy + Saffron Gold)
              // 3: AP Residential School (Heritage Forest Green + Gold)
              const eduGradients = [
                "linear-gradient(125deg, rgba(11,79,108,0.52) 0%, rgba(20,122,94,0.42) 55%, rgba(122,94,24,0.34) 100%)",
                "linear-gradient(125deg, rgba(16,55,120,0.54) 0%, rgba(110,20,35,0.44) 58%, rgba(130,96,24,0.30) 100%)",
                "linear-gradient(125deg, rgba(17,42,102,0.52) 0%, rgba(102,60,14,0.40) 100%)",
                "linear-gradient(125deg, rgba(18,64,42,0.52) 0%, rgba(92,72,18,0.38) 100%)",
              ];
              return (
                <motion.div
                  key={`${edu.school}-${idx}`}
                  initial={{ opacity: 0, x: -20, filter: "blur(5px)" }}
                  whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.9, delay: idx * 0.12, ease: [0.19, 1, 0.22, 1] }}
                  style={{ background: eduGradients[idx % eduGradients.length] }}
                  className="px-3.5 py-3 rounded-lg border border-white/15"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-white">
                      {edu.school}
                    </p>
                    <span className="font-mono text-xs text-[#FDE047] shrink-0">
                      {edu.year}
                    </span>
                  </div>
                  {edu.degree && (
                    <p className="text-xs text-purple-100/80 mt-0.5">{edu.degree}</p>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="glass-layer rounded-xl p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
            <TextReveal
              text="Key Achievements"
              variant="blur-rise"
              as="h2"
              className="font-heading font-semibold text-base text-white"
            />
            <span className="font-mono text-[11px] uppercase tracking-wider text-pink-300">
              Highlights
            </span>
          </div>
          <div className="space-y-2.5">
            {ACHIEVEMENTS.map((ach, idx) => {
              // Researched achievement domain colors:
              // 0: IIT Ropar NPTEL (IIT Navy + Gold)
              // 1: ORCID Researcher (ORCID Lime-Emerald + Slate)
              // 2: Live ML/AI Deployments (Cloud Cyan + Indigo)
              // 3: Verified Certifications (Prestige Plum + Magenta-Gold)
              const achGradients = [
                "linear-gradient(125deg, rgba(15,44,89,0.56) 0%, rgba(124,90,18,0.40) 100%)",
                "linear-gradient(125deg, rgba(46,89,24,0.50) 0%, rgba(22,42,56,0.55) 100%)",
                "linear-gradient(125deg, rgba(14,58,92,0.54) 0%, rgba(43,28,84,0.54) 100%)",
                "linear-gradient(125deg, rgba(49,22,89,0.54) 0%, rgba(92,22,59,0.48) 100%)",
              ];
              return (
                <motion.div
                  key={ach.title}
                  initial={{ opacity: 0, y: 18, filter: "blur(5px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.9, delay: idx * 0.12, ease: [0.19, 1, 0.22, 1] }}
                  style={{ background: achGradients[idx % achGradients.length] }}
                  className="px-3.5 py-3 rounded-lg border border-white/15 flex items-start gap-3"
                >
                  <span className="text-base leading-none mt-0.5">{ach.icon}</span>
                  <div>
                    <strong className="block text-sm font-semibold text-white">
                      {ach.title}
                    </strong>
                    <span className="text-xs text-purple-100/80">{ach.subtitle}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
