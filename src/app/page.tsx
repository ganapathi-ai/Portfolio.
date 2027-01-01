"use client";

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ResumeRequestSection from "@/components/ResumeRequestSection";
import ProjectsSection from "@/components/ProjectsSection";
import InternshipsSection from "@/components/InternshipsSection";
import ResearchSection from "@/components/ResearchSection";
import CertificationsSection from "@/components/CertificationsSection";
import Footer from "@/components/Footer";
import { SectionId } from "@/data/portfolio";
import { asset } from "@/lib/assets";

const SECTION_BACKGROUNDS: Record<
  SectionId,
  { src: string; overlayClass: string }
> = {
  about: {
    src: "/assets/images/bg_about.jpg",
    overlayClass: "bg-gradient-to-r from-[#1B0B3B]/60 via-[#2E1065]/35 to-transparent",
  },
  resume: {
    src: "/assets/images/bg_resume.jpg",
    overlayClass: "bg-[#1B0B3B]/28",
  },
  projects: {
    src: "/assets/images/bg_projects.jpg",
    overlayClass: "bg-[#1B0B3B]/38",
  },
  internships: {
    src: "/assets/images/bg_internships.jpg",
    overlayClass: "bg-[#1B0B3B]/35",
  },
  research: {
    src: "/assets/images/bg_research.jpg",
    overlayClass: "bg-[#1B0B3B]/42",
  },
  certifications: {
    src: "/assets/images/bg_certifications.jpg",
    overlayClass: "bg-[#1B0B3B]/30",
  },
};

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<SectionId>("about");
  const currentBg = SECTION_BACKGROUNDS[activeSection];

  const { scrollYProgress } = useScroll();
  const splitShift = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const lowerGlowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.72, 0.88, 0.96]);

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Fixed Crossfading Background + Smooth Scroll-Reactive Upper/Lower Half Contrast */}
      <div
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-arctic"
        aria-hidden="true"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={asset(currentBg.src)}
              alt=""
              className="w-full h-full object-cover object-center"
            />
            <div className={`absolute inset-0 ${currentBg.overlayClass}`} />
          </motion.div>
        </AnimatePresence>

        {/* Continuous smooth-blending Upper Half (Deep Electric Purple) -> Lower Half (Luminous Magenta-Lavender) */}
        <motion.div
          style={{ y: splitShift }}
          className="absolute -inset-x-0 -top-[10%] h-[120%] bg-[linear-gradient(180deg,rgba(27,11,59,0.88)_0%,rgba(46,16,101,0.72)_34%,rgba(124,58,237,0.28)_52%,rgba(236,72,153,0.26)_70%,rgba(233,213,255,0.58)_100%)]"
        />
        <motion.div
          style={{ opacity: lowerGlowOpacity }}
          className="absolute bottom-0 left-0 right-0 h-[48vh] bg-gradient-to-t from-[#E9D5FF]/55 via-[#FBCFE8]/25 to-transparent"
        />

        {/* Single Cone-Shaped Natural Sunlight Shaft Shifted Rightward from Top (with subtle warm yellow-gold complement) */}
        <div
          className="absolute -top-12 left-[14vw] w-[76vw] h-[105vh] bg-gradient-to-br from-white/24 via-amber-200/12 to-transparent blur-2xl"
          style={{ clipPath: "polygon(8% 0%, 22% 0%, 94% 100%, 38% 100%)" }}
        />
      </div>

      <Navbar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-[92px] pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeSection === "about" && <HeroSection />}
            {activeSection === "resume" && <ResumeRequestSection />}
            {activeSection === "projects" && <ProjectsSection />}
            {activeSection === "internships" && <InternshipsSection />}
            {activeSection === "research" && <ResearchSection />}
            {activeSection === "certifications" && <CertificationsSection />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
