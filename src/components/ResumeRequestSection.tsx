"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, Lock } from "lucide-react";
import { CAREER_HIGHLIGHTS, PROFILE } from "@/data/portfolio";
import { asset } from "@/lib/assets";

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
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-pink-300 mb-3">
              <Lock className="w-3.5 h-3.5 text-[#EC4899]" />
              Private Document · On Request
            </div>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl text-white tracking-tight mb-3">
              Request My Resume
            </h1>
            <p className="text-purple-200/85 text-sm sm:text-base leading-relaxed">
              My full resume is shared privately via email. Send a quick note
              with your name, organization, or role and I will reply promptly
              with the latest PDF.
            </p>
          </div>
        </div>

        <div className="bg-[#ECE7F6]/94 backdrop-blur-md p-8 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#130829] text-white font-medium text-sm hover:bg-[#2E1065] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#EC4899]" />
              Request via Email
            </a>

            <button
              onClick={handleCopy}
              type="button"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-transparent border border-[#130829]/20 text-[#130829] font-medium text-sm hover:border-[#EC4899]/60 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-700" />
                  Email Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#BE185D]" />
                  Copy {PROFILE.email}
                </>
              )}
            </button>
          </div>

          <p className="font-mono text-xs text-[#5B4580] mb-8">
            {copied
              ? `Copied ${PROFILE.email} to clipboard.`
              : "Direct response typically within 24 hours."}
          </p>

          <div className="pt-6 border-t border-[#130829]/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {CAREER_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="p-3.5 rounded-lg bg-[#130829]/[0.04] border border-[#130829]/10"
              >
                <div className="font-heading font-bold text-xl text-[#130829]">
                  {item.number}
                </div>
                <div className="text-[11px] font-medium text-[#3B2266] mt-0.5 leading-snug">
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
