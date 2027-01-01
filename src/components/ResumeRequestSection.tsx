"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, Lock } from "lucide-react";
import { CAREER_HIGHLIGHTS, PROFILE } from "@/data/portfolio";
import { asset } from "@/lib/assets";
import TextReveal from "@/components/TextReveal";

export default function ResumeRequestSection() {
  const [copied, setCopied] = useState(false);

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    "Resume Request — Ganapathi Kakarla"
  )}&body=${encodeURIComponent(
    "Hi Ganapathi,\n\nI would like to request a copy of your latest resume.\n\nName:\nCompany / Role:"
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section className="py-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-4xl mx-auto rounded-xl overflow-hidden border border-white/15 shadow-2xl"
      >
        <div className="relative bg-[#130829] text-white p-8 sm:p-12 border-b border-white/10 overflow-hidden">
          <img
            src={asset("/assets/images/unique/layer_vault_desk.jpg")}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
          />
          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#FDE047] mb-3">
              <Lock className="w-3.5 h-3.5 text-[#EC4899]" />
              Private Document · On Request
            </div>
            <TextReveal
              text="Request My Resume"
              variant="curtain-wipe"
              as="h1"
              className="font-heading font-bold text-3xl sm:text-4xl text-white tracking-tight mb-3"
            />
            <TextReveal
              text="My full resume is shared privately via email. Send a quick note with your name, organization, or role and I will reply promptly with the latest PDF."
              variant="blur-rise"
              as="p"
              delay={0.35}
              className="text-purple-200/85 text-sm sm:text-base leading-relaxed"
            />
          </div>
        </div>

        <div className="bg-[#100F18]/95 backdrop-blur-md p-8 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#EC4899] text-white font-medium text-sm hover:bg-[#DB2777] transition-colors"
            >
              <Mail className="w-4 h-4 text-white" />
              Request via Email
            </a>

            <button
              onClick={handleCopy}
              type="button"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/[0.06] border border-white/15 text-white font-medium text-sm hover:border-[#FDE047]/60 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  Email Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#FDE047]" />
                  Copy {PROFILE.email}
                </>
              )}
            </button>
          </div>

          <p className="font-mono text-xs text-purple-200/75 mb-8">
            {copied
              ? `Copied ${PROFILE.email} to clipboard.`
              : "Direct response typically within 24 hours."}
          </p>

          <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {CAREER_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="p-3.5 rounded-lg bg-white/[0.05] border border-white/10"
              >
                <div className="font-heading font-bold text-xl text-[#FDE047]">
                  {item.number}
                </div>
                <div className="text-[11px] font-medium text-purple-200/85 mt-0.5 leading-snug">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
