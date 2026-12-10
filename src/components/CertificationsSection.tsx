"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { PRO_CERTS, CERT_GROUPS, PROFILE } from "@/data/portfolio";
import { asset } from "@/lib/assets";

export default function CertificationsSection() {
  return (
    <section className="py-4">
      <div className="border-b border-white/[0.12] pb-6 mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-pink-300">
            Verified Credentials
          </span>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl mt-1 text-white tracking-tight">
            Certifications
          </h1>
          <p className="text-sm text-purple-200/80 mt-1">
            40+ industry &amp; academic credentials across Google, IBM, AWS, and IIT Ropar
          </p>
        </div>

        <a
          href={PROFILE.credlyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#EC4899] text-white font-medium text-xs hover:bg-[#DB2777] transition-colors w-fit shrink-0"
        >
          Credly Profile
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {PRO_CERTS.map((cert, idx) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.04 }}
            className="relative glass-layer rounded-xl p-5 flex flex-col border-t-2 border-t-[#EC4899] overflow-hidden"
          >
            <img
              src={asset("/assets/images/unique/layer_academic_glow.jpg")}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-[0.08] pointer-events-none"
            />
            <div className="relative z-10 flex flex-col flex-1">
              <span className="inline-block w-fit px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase tracking-wider bg-[#EC4899]/10 text-[#9D174D] border border-[#EC4899]/20 mb-3">
                {cert.issuer}
              </span>
              <h2 className="font-heading font-semibold text-sm text-[#130829] leading-snug mb-1">
                {cert.name}
              </h2>
              <p className="font-mono text-xs text-[#5B4580] mb-2">{cert.sub}</p>
              <p className="text-xs text-[#5B4580] mt-auto pt-2">{cert.detail}</p>
              {cert.link && (
                <a
                  href={asset(cert.link)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#9D174D] mt-3 hover:text-[#130829] transition-colors"
                >
                  Verify
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CERT_GROUPS.map((group, idx) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
            className="glass-layer rounded-xl overflow-hidden flex flex-col"
          >
            {group.image && (
              <div className="h-28 overflow-hidden relative bg-[#130829] border-b border-[#130829]/10">
                <img
                  src={asset(group.image)}
                  alt={group.label}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#130829]/85 via-[#130829]/35 to-transparent" />
                <div className="absolute bottom-3 left-5 flex items-center gap-2 text-white">
                  <Award className="w-4 h-4 text-[#EC4899]" />
                  <span className="font-heading font-semibold text-sm">
                    {group.label}
                  </span>
                </div>
              </div>
            )}

            <div className="p-5 divide-y divide-[#130829]/10">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3 text-xs sm:text-sm"
                >
                  <span className="text-[#2E1A4D] font-medium">{item.name}</span>
                  {item.badge && (
                    <span className="shrink-0 px-2 py-0.5 rounded font-mono text-[10px] font-medium bg-[#130829]/[0.06] text-[#3B2266]">
                      {item.badge}
                    </span>
                  )}
                  {item.link && (
                    <a
                      href={asset(item.link)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 p-1.5 rounded bg-[#130829]/[0.06] text-[#9D174D] hover:bg-[#EC4899] hover:text-white transition-colors"
                      aria-label={`Open ${item.name}`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
