"use client";

import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Play, Pause, ChevronRight } from "lucide-react";
import { SKILLS } from "@/data/portfolio";
import { asset } from "@/lib/assets";
import TextReveal from "@/components/TextReveal";

interface DomainPalette {
  accent: string;
  secondary: string;
  glow: string;
  bgGradient: string;
  ringBorder: string;
}

// National Geographic x Apple color moods — light translucent edge scrims so landscapes shine vividly
const DOMAIN_PALETTES: DomainPalette[] = [
  {
    // 01 Cardiac Care & Cardiovascular Diagnostics -> Clinical Rose-Magenta + Cyan
    accent: "#FB7185",
    secondary: "#22D3EE",
    glow: "rgba(251, 113, 133, 0.34)",
    bgGradient:
      "radial-gradient(circle at 50% 50%, rgba(42, 12, 34, 0.14) 0%, rgba(19, 8, 41, 0.56) 100%)",
    ringBorder: "rgba(251, 113, 133, 0.55)",
  },
  {
    // 02 Healthcare AI & Informatics -> Electric Cyan + Gold
    accent: "#34D399",
    secondary: "#FDE047",
    glow: "rgba(16, 185, 129, 0.28)",
    bgGradient:
      "radial-gradient(circle at 50% 50%, rgba(6, 28, 20, 0.14) 0%, rgba(6, 28, 20, 0.56) 100%)",
    ringBorder: "rgba(52, 211, 153, 0.55)",
  },
  {
    // 02 Programming & Data -> Egyptian Pyramids (Golden Amber)
    accent: "#FBBF24",
    secondary: "#FDE68A",
    glow: "rgba(245, 158, 11, 0.28)",
    bgGradient:
      "radial-gradient(circle at 50% 50%, rgba(30, 18, 6, 0.12) 0%, rgba(20, 12, 24, 0.54) 100%)",
    ringBorder: "rgba(251, 191, 36, 0.55)",
  },
  {
    // 03 ML & Deep Learning -> Himalayan Twilight Vista (Burnt Orange & Violet)
    accent: "#FB923C",
    secondary: "#FACC15",
    glow: "rgba(249, 115, 22, 0.28)",
    bgGradient:
      "radial-gradient(circle at 50% 50%, rgba(24, 12, 28, 0.12) 0%, rgba(18, 10, 32, 0.56) 100%)",
    ringBorder: "rgba(251, 146, 60, 0.55)",
  },
  {
    // 04 GenAI & Agentic AI -> Northern Lights (Purple & Cyan)
    accent: "#22D3EE",
    secondary: "#EC4899",
    glow: "rgba(168, 85, 247, 0.28)",
    bgGradient:
      "radial-gradient(circle at 50% 50%, rgba(14, 12, 34, 0.12) 0%, rgba(16, 10, 36, 0.54) 100%)",
    ringBorder: "rgba(34, 211, 238, 0.55)",
  },
  {
    // 05 MLOps & Deployment -> Mountain Highway (Slate Blue)
    accent: "#60A5FA",
    secondary: "#FDE047",
    glow: "rgba(96, 165, 250, 0.28)",
    bgGradient:
      "radial-gradient(circle at 50% 50%, rgba(12, 18, 36, 0.14) 0%, rgba(14, 14, 34, 0.56) 100%)",
    ringBorder: "rgba(96, 165, 250, 0.55)",
  },
  {
    // 06 Visualization & BI -> Vinicunca Rainbow Mountains (Turquoise & Amber)
    accent: "#2DD4BF",
    secondary: "#FACC15",
    glow: "rgba(45, 212, 191, 0.28)",
    bgGradient:
      "radial-gradient(circle at 50% 50%, rgba(12, 24, 28, 0.12) 0%, rgba(16, 14, 30, 0.54) 100%)",
    ringBorder: "rgba(45, 212, 191, 0.55)",
  },
  {
    // 07 UX & Product Analytics -> Japanese Zen Garden (Emerald & Gold)
    accent: "#38BDF8",
    secondary: "#FDE047",
    glow: "rgba(56, 189, 248, 0.28)",
    bgGradient:
      "radial-gradient(circle at 50% 50%, rgba(12, 22, 28, 0.14) 0%, rgba(14, 14, 30, 0.56) 100%)",
    ringBorder: "rgba(56, 189, 248, 0.55)",
  },
];

export default function Skills3DShowcase() {
  const [activeIdx, setActiveIdx] = useState(0); // 01 Healthcare AI & Informatics first!
  const [phase, setPhase] = useState<"circular" | "spiral">("circular");
  const [playing, setPlaying] = useState(true);

  const activeSkill = SKILLS[activeIdx];
  const palette = DOMAIN_PALETTES[activeIdx % DOMAIN_PALETTES.length];

  // Smoothly alternate between circular and spiral 3D formations automatically (no visible mode labels)
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setPhase((prev) => (prev === "circular" ? "spiral" : "circular"));
    }, 5500);
    return () => clearInterval(timer);
  }, [playing]);

  // Pointer-reactive 3D stage tilt
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 140, damping: 20 });
  const tiltY = useSpring(rawTiltY, { stiffness: 140, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltX.set(-py * 12);
    rawTiltY.set(px * 14);
  };

  const handleMouseLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const tags = activeSkill.tags;
  const innerCount = Math.min(6, tags.length);

  return (
    <div className="mt-12">
      {/* Header */}
      <div className="mb-6 flex items-end justify-between gap-4 border-b border-white/15 pb-3">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FACC15]">
            01 · Capabilities
          </span>
          <TextReveal
            text="Skills & Tech Stack"
            variant="blur-rise"
            as="h2"
            className="font-heading font-semibold text-xl sm:text-2xl text-white mt-0.5"
          />
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause 3D simulation" : "Play 3D simulation"}
          className="p-2 rounded-lg bg-[#130829]/80 border border-white/15 text-purple-200 hover:text-white hover:border-[#FACC15]/60 transition-colors"
        >
          {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
      </div>

      {/* Logical Order Domain Selector Strip (01 Cardiac Care first!) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
        {SKILLS.map((group, idx) => {
          const isSelected = idx === activeIdx;
          const p = DOMAIN_PALETTES[idx % DOMAIN_PALETTES.length];
          return (
            <button
              key={group.title}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`text-left px-3 py-2.5 rounded-lg border transition-all ${
                isSelected
                  ? "bg-[#130829]/95 text-white shadow-lg"
                  : "bg-[#130829]/65 border-white/10 text-purple-200/75 hover:text-white hover:border-white/25"
              }`}
              style={
                isSelected
                  ? {
                      borderColor: p.accent,
                      boxShadow: `0 0 22px -6px ${p.glow}`,
                    }
                  : undefined
              }
            >
              <div className="flex items-center justify-between font-mono text-[10px] mb-1">
                <span style={{ color: isSelected ? p.secondary : p.accent }}>
                  0{idx + 1}
                </span>
                <span className="opacity-65">{group.tags.length}</span>
              </div>
              <div className="text-xs font-medium leading-snug line-clamp-2">
                {group.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* 3D Simulation Stage + Revealable Skills Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-5 items-stretch">
        {/* Left: 3D Stage with Contextual Background Image + Domain Gradient */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative min-h-[390px] sm:min-h-[430px] rounded-xl bg-[#110624] border border-white/12 overflow-hidden flex items-center justify-center"
          style={{ perspective: "1100px" }}
        >
          {/* Crossfading Contextual Tech-Stack Background Image + Gradient */}
          <AnimatePresence mode="sync">
            <motion.div
              key={`bg-${activeSkill.title}`}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              className="absolute inset-0 pointer-events-none"
            >
              {activeSkill.bg && (
                <img
                  src={asset(activeSkill.bg)}
                  alt=""
                  className="w-full h-full object-cover opacity-90 saturate-[1.12] contrast-[1.05] transition-transform duration-1000"
                />
              )}
              <div
                className="absolute inset-0"
                style={{ background: palette.bgGradient }}
              />
            </motion.div>
          </AnimatePresence>

          <div
            className="pointer-events-none absolute w-72 h-72 rounded-full blur-3xl transition-colors duration-500"
            style={{ background: palette.glow }}
          />

          {/* 3D Tilt Wrapper */}
          <motion.div
            style={{
              rotateX: tiltX,
              rotateY: tiltY,
              transformStyle: "preserve-3d",
            }}
            className="relative w-full h-full flex items-center justify-center"
          >
            {/* Central 3D Core Hub (no mode text!) */}
            <motion.div
              key={`core-${activeSkill.title}`}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="relative z-20 w-32 h-32 rounded-full bg-[#130829]/92 border flex flex-col items-center justify-center text-center px-3 shadow-2xl"
              style={{
                borderColor: palette.accent,
                boxShadow: `0 0 36px ${palette.glow}`,
              }}
            >
              <span
                className="font-mono text-[10px] uppercase tracking-widest mb-1"
                style={{ color: palette.secondary }}
              >
                0{activeIdx + 1} · Stack
              </span>
              <span className="font-heading font-semibold text-xs text-white leading-tight">
                {activeSkill.title}
              </span>
            </motion.div>

            {/* Smoothly Morphing 3D Plane (Circular -> Spiral -> Circular) */}
            <AnimatePresence mode="wait">
              {phase === "circular" ? (
                <motion.div
                  key={`sim-circular-${activeIdx}`}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: "rotateX(58deg) rotateZ(-12deg)",
                  }}
                >
                  {/* Inner Ring */}
                  <div
                    className="absolute rounded-full border"
                    style={{
                      width: 240,
                      height: 240,
                      borderColor: palette.ringBorder,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <motion.div
                      className="absolute inset-0"
                      style={{ transformStyle: "preserve-3d" }}
                      animate={playing ? { rotate: 360 } : undefined}
                      transition={{
                        duration: 24,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      {tags.slice(0, innerCount).map((tag, i) => {
                        const angle = (i * 360) / innerCount;
                        return (
                          <div
                            key={tag}
                            className="absolute top-1/2 left-1/2"
                            style={{
                              transformStyle: "preserve-3d",
                              transform: `rotate(${angle}deg) translate(120px) rotate(-${angle}deg)`,
                            }}
                          >
                            <motion.div
                              style={{ transformStyle: "preserve-3d" }}
                              animate={playing ? { rotate: -360 } : undefined}
                              transition={{
                                duration: 24,
                                repeat: Infinity,
                                ease: "linear",
                              }}
                            >
                              <div
                                className="-translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md font-mono text-[11px] font-medium text-white whitespace-nowrap shadow-lg border backdrop-blur-md"
                                style={{
                                  backgroundColor: "rgba(19, 8, 41, 0.90)",
                                  borderColor: palette.accent,
                                  transform: "rotateZ(12deg) rotateX(-58deg)",
                                }}
                              >
                                {tag}
                              </div>
                            </motion.div>
                          </div>
                        );
                      })}
                    </motion.div>
                  </div>

                  {/* Outer Ring */}
                  {tags.length > innerCount && (
                    <div
                      className="absolute rounded-full border border-dashed"
                      style={{
                        width: 390,
                        height: 390,
                        borderColor: palette.ringBorder,
                        transformStyle: "preserve-3d",
                      }}
                    >
                      <motion.div
                        className="absolute inset-0"
                        style={{ transformStyle: "preserve-3d" }}
                        animate={playing ? { rotate: -360 } : undefined}
                        transition={{
                          duration: 36,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      >
                        {tags.slice(innerCount).map((tag, i) => {
                          const totalOuter = tags.length - innerCount;
                          const angle = (i * 360) / totalOuter;
                          return (
                            <div
                              key={tag}
                              className="absolute top-1/2 left-1/2"
                              style={{
                                transformStyle: "preserve-3d",
                                transform: `rotate(${angle}deg) translate(195px) rotate(-${angle}deg)`,
                              }}
                            >
                              <motion.div
                                style={{ transformStyle: "preserve-3d" }}
                                animate={playing ? { rotate: 360 } : undefined}
                                transition={{
                                  duration: 36,
                                  repeat: Infinity,
                                  ease: "linear",
                                }}
                              >
                                <div
                                  className="-translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md font-mono text-[11px] text-purple-100 whitespace-nowrap shadow-md border backdrop-blur-md"
                                  style={{
                                    backgroundColor: "rgba(19, 8, 41, 0.88)",
                                    borderColor: palette.secondary,
                                    transform: "rotateZ(12deg) rotateX(-58deg)",
                                  }}
                                >
                                  {tag}
                                </div>
                              </motion.div>
                            </div>
                          );
                        })}
                      </motion.div>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key={`sim-spiral-${activeIdx}`}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: "rotateX(48deg) rotateY(14deg)",
                  }}
                >
                  <motion.div
                    className="relative w-[380px] h-[380px]"
                    style={{ transformStyle: "preserve-3d" }}
                    animate={playing ? { rotate: 360 } : undefined}
                    transition={{
                      duration: 30,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    {tags.map((tag, i) => {
                      const angle = i * 137.5;
                      const radius = 68 + i * 10.5;
                      const zDepth = (i - tags.length / 2) * 8;
                      return (
                        <div
                          key={tag}
                          className="absolute top-1/2 left-1/2"
                          style={{
                            transformStyle: "preserve-3d",
                            transform: `rotate(${angle}deg) translate(${radius}px) translateZ(${zDepth}px) rotate(-${angle}deg)`,
                          }}
                        >
                          <motion.div
                            style={{ transformStyle: "preserve-3d" }}
                            animate={playing ? { rotate: -360 } : undefined}
                            transition={{
                              duration: 30,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          >
                            <div
                              className="-translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md font-mono text-[11px] font-medium text-white whitespace-nowrap shadow-lg border backdrop-blur-md"
                              style={{
                                backgroundColor: "rgba(19, 8, 41, 0.90)",
                                borderColor:
                                  i % 2 === 0 ? palette.accent : palette.secondary,
                                transform: "rotateY(-14deg) rotateX(-48deg)",
                              }}
                            >
                              {tag}
                            </div>
                          </motion.div>
                        </div>
                      );
                    })}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-purple-200/75">
            <span>Move cursor to tilt 3D plane</span>
            <span style={{ color: palette.secondary }}>
              {tags.length} capabilities
            </span>
          </div>
        </div>

        {/* Right: Spiral-Staggered Revealable Skills Inspector */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSkill.title}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.28 }}
            className="glass-layer rounded-xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <div>
                  <span
                    className="font-mono text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border border-white/15"
                    style={{
                      backgroundColor: "rgba(19, 8, 41, 0.9)",
                      color: palette.secondary,
                    }}
                  >
                    Domain 0{activeIdx + 1}
                  </span>
                  <TextReveal
                    text={activeSkill.title}
                    variant="blur-rise"
                    as="h3"
                    className="font-heading font-bold text-lg text-white mt-2"
                  />
                </div>
                <span className="font-mono text-xs text-purple-200/80">
                  {tags.length} skills
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.86, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: i * 0.03,
                      ease: "easeOut",
                    }}
                    className="px-3 py-1.5 rounded-md font-mono text-xs font-medium border transition-colors"
                    style={{
                      backgroundColor:
                        i < 4 ? "rgba(19, 8, 41, 0.95)" : "rgba(255, 255, 255, 0.06)",
                      color: i < 4 ? palette.accent : "#FAF5FF",
                      borderColor:
                        i < 4 ? palette.accent : "rgba(255, 255, 255, 0.14)",
                    }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-purple-200/80">
              <span>Next stack</span>
              <button
                type="button"
                onClick={() => setActiveIdx((activeIdx + 1) % SKILLS.length)}
                className="inline-flex items-center gap-1 font-semibold text-white hover:text-[#FDE047] transition-colors"
              >
                {SKILLS[(activeIdx + 1) % SKILLS.length].title}
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
