"use client";

import { motion } from "framer-motion";

export type RevealVariant =
  | "hero-3d-cascade"
  | "mask-skew-up"
  | "curtain-wipe"
  | "letter-focus"
  | "slide-rail"
  | "vertical-drop"
  | "perspective-flip"
  | "blur-rise"
  | "split-slide";

interface TextRevealProps {
  text: string;
  variant: RevealVariant;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

const SLOW_EASE = [0.19, 1, 0.22, 1] as const;

export default function TextReveal({
  text,
  variant,
  className = "",
  delay = 0,
  as = "h1",
}: TextRevealProps) {
  const Tag = motion[as];

  // 0. About Hero Name: Slow, majestic per-character 3D spring cascade
  if (variant === "hero-3d-cascade") {
    const words = text.split(" ");
    return (
      <div style={{ perspective: "1000px" }}>
        <Tag
          className={`flex flex-wrap gap-x-[0.3em] ${className}`}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.06, delayChildren: delay },
            },
          }}
        >
          {words.map((word, wIdx) => (
            <span
              key={wIdx}
              className="inline-flex overflow-hidden py-1"
              style={{ transformStyle: "preserve-3d" }}
            >
              {word.split("").map((char, cIdx) => (
                <motion.span
                  key={cIdx}
                  className={`inline-block origin-bottom will-change-transform ${
                    wIdx === words.length - 1 ? "text-gradient-arctic" : ""
                  }`}
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: "115%",
                      rotateX: 76,
                      scale: 0.84,
                      filter: "blur(9px)",
                    },
                    visible: {
                      opacity: 1,
                      y: "0%",
                      rotateX: 0,
                      scale: 1,
                      filter: "blur(0px)",
                      transition: {
                        type: "spring",
                        stiffness: 115,
                        damping: 19,
                        mass: 1.1,
                      },
                    },
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          ))}
        </Tag>
      </div>
    );
  }

  // 1. About Subtitle: Slow word-by-word clip mask + skew + blur-to-focus
  if (variant === "mask-skew-up") {
    const words = text.split(" ");
    return (
      <Tag
        className={`flex flex-wrap gap-x-[0.28em] ${className}`}
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.085, delayChildren: delay },
          },
        }}
      >
        {words.map((word, i) => (
          <span key={i} className="overflow-hidden inline-block py-0.5">
            <motion.span
              className="inline-block origin-left will-change-transform"
              variants={{
                hidden: { opacity: 0, y: "110%", skewY: 7, filter: "blur(8px)" },
                visible: {
                  opacity: 1,
                  y: "0%",
                  skewY: 0,
                  filter: "blur(0px)",
                  transition: { duration: 1.15, ease: SLOW_EASE },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </Tag>
    );
  }

  // 2. Resume: Slow horizontal editorial curtain wipe
  if (variant === "curtain-wipe") {
    return (
      <Tag
        className={className}
        initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.2 }}
        animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
        transition={{ duration: 1.35, delay, ease: SLOW_EASE }}
      >
        {text}
      </Tag>
    );
  }

  // 3. Projects: Slow optical letter-spacing contraction + blur sharpen
  if (variant === "letter-focus") {
    return (
      <Tag
        className={className}
        initial={{ opacity: 0, letterSpacing: "0.24em", filter: "blur(10px)" }}
        animate={{ opacity: 1, letterSpacing: "-0.02em", filter: "blur(0px)" }}
        transition={{ duration: 1.3, delay, ease: SLOW_EASE }}
      >
        {text}
      </Tag>
    );
  }

  // 4. Internships: Slow kinetic horizontal rail slide
  if (variant === "slide-rail") {
    return (
      <Tag
        className={className}
        initial={{ opacity: 0, x: -46, skewX: -6 }}
        animate={{ opacity: 1, x: 0, skewX: 0 }}
        transition={{ duration: 1.25, delay, ease: SLOW_EASE }}
      >
        {text}
      </Tag>
    );
  }

  // 5. Research: Slow vertical academic curtain drop
  if (variant === "vertical-drop") {
    return (
      <Tag
        className={className}
        initial={{ clipPath: "inset(0 0 100% 0)", y: -16, opacity: 0.15 }}
        animate={{ clipPath: "inset(0 0 0% 0)", y: 0, opacity: 1 }}
        transition={{ duration: 1.3, delay, ease: SLOW_EASE }}
      >
        {text}
      </Tag>
    );
  }

  // 6. Certifications: Slow 3D perspective unfold
  if (variant === "perspective-flip") {
    return (
      <div style={{ perspective: "900px" }}>
        <Tag
          className={`origin-bottom ${className}`}
          initial={{ opacity: 0, rotateX: 60, y: 18 }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          transition={{ duration: 1.35, delay, ease: SLOW_EASE }}
        >
          {text}
        </Tag>
      </div>
    );
  }

  // 7. Education / Achievements: Slow split-slide
  if (variant === "split-slide") {
    return (
      <Tag
        className={className}
        initial={{ opacity: 0, x: -24, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.15, delay, ease: SLOW_EASE }}
      >
        {text}
      </Tag>
    );
  }

  // 8. Skills & Secondary Headings: Slow upward blur-rise
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 20, filter: "blur(9px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1.25, delay, ease: SLOW_EASE }}
    >
      {text}
    </Tag>
  );
}
