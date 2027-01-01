"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { PRO_CERTS, CERT_GROUPS, PROFILE } from "@/data/portfolio";
import { asset } from "@/lib/assets";
import TextReveal from "@/components/TextReveal";

function getOrgTheme(issuer: string) {
  const key = issuer.toLowerCase();
  if (key.includes("google")) {
    // Google 4-Color Brand Palette: Blue (#4285F4) + Green (#34A853) + Yellow (#FBBC05) + Red (#EA4335)
    return {
      cardStyle: {
        background:
          "linear-gradient(135deg, rgba(24,58,118,0.92) 0%, rgba(19,68,52,0.88) 42%, rgba(92,68,14,0.82) 74%, rgba(98,28,28,0.88) 100%)",
      },
      cardBorder: "border-[#4285F4]/45",
      topAccent:
        "bg-gradient-to-r from-[#4285F4] via-[#34A853] via-[#FBBC05] to-[#EA4335]",
      pill: "bg-[#4285F4]/20 text-[#BFDBFE] border-[#60A5FA]/40",
      subText: "text-[#A7F3D0]",
      linkText: "text-[#FDE68A] hover:text-white",
    };
  }
  if (key.includes("ibm")) {
    // IBM Brand Palette: Cobalt (#0F62FE) + Cyan (#1192E8) + Carbon Slate (#161616)
    return {
      cardStyle: {
        background:
          "linear-gradient(135deg, rgba(7,32,86,0.94) 0%, rgba(0,45,156,0.88) 52%, rgba(10,58,92,0.90) 100%)",
      },
      cardBorder: "border-[#4589FF]/45",
      topAccent: "bg-gradient-to-r from-[#0F62FE] via-[#4589FF] to-[#1192E8]",
      pill: "bg-[#0F62FE]/25 text-[#D0E2FF] border-[#4589FF]/45",
      subText: "text-[#A6C8FF]",
      linkText: "text-[#A6C8FF] hover:text-white",
    };
  }
  // Johns Hopkins University: Heritage Blue (#002D72) + Spirit Blue (#68ACE5) + Academic Gold (#A68324)
  return {
    cardStyle: {
      background:
        "linear-gradient(135deg, rgba(0,30,78,0.94) 0%, rgba(18,58,108,0.88) 60%, rgba(74,56,16,0.86) 100%)",
    },
    cardBorder: "border-[#68ACE5]/45",
    topAccent: "bg-gradient-to-r from-[#68ACE5] via-[#002D72] to-[#D4AF37]",
    pill: "bg-[#68ACE5]/20 text-[#DBEAFE] border-[#68ACE5]/45",
    subText: "text-[#93C5FD]",
    linkText: "text-[#FDE68A] hover:text-white",
  };
}

function OrgLogoStamp({ issuer }: { issuer: string }) {
  const key = issuer.toLowerCase();

  if (key.includes("google")) {
    return (
      <div
        className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 backdrop-blur-sm grid place-items-center shadow-inner shrink-0"
        aria-label="Google"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
      </div>
    );
  }

  if (key.includes("ibm")) {
    return (
      <div
        className="w-14 h-11 rounded-xl bg-white/10 border border-[#78A9FF]/30 backdrop-blur-sm grid place-items-center shadow-inner shrink-0 px-1.5"
        aria-label="IBM"
      >
        <svg viewBox="0 0 64 26" className="w-full h-5">
          {/* Iconic 8-bar IBM-inspired striped stamp */}
          <defs>
            <pattern
              id="ibm-stripes"
              width="64"
              height="3.2"
              patternUnits="userSpaceOnUse"
            >
              <rect width="64" height="1.9" fill="#FFFFFF" />
              <rect y="1.9" width="64" height="1.3" fill="transparent" />
            </pattern>
          </defs>
          <text
            x="32"
            y="21"
            textAnchor="middle"
            fontFamily="monospace"
            fontWeight="900"
            fontSize="24"
            letterSpacing="1.5"
            fill="url(#ibm-stripes)"
          >
            IBM
          </text>
        </svg>
      </div>
    );
  }

  // Johns Hopkins University Shield Stamp
  return (
    <div
      className="w-11 h-11 rounded-xl bg-white/10 border border-[#D4AF37]/45 backdrop-blur-sm grid place-items-center shadow-inner shrink-0"
      aria-label="Johns Hopkins University"
    >
      <svg viewBox="0 0 32 36" className="w-6 h-7">
        <path
          d="M4 4h24v13c0 8.5-5.2 13.8-12 16.5C9.2 30.8 4 25.5 4 17V4z"
          fill="#002D72"
          stroke="#D4AF37"
          strokeWidth="2"
        />
        <path d="M4 11h24" stroke="#68ACE5" strokeWidth="1.5" />
        <text
          x="16"
          y="23"
          textAnchor="middle"
          fontFamily="sans-serif"
          fontWeight="800"
          fontSize="8.5"
          fill="#FDE68A"
        >
          JHU
        </text>
      </svg>
    </div>
  );
}

function getGroupTheme(label: string) {
  const key = label.toLowerCase();
  if (key.includes("genai")) {
    return {
      cardBg:
        "bg-gradient-to-br from-[#2B0A3D] via-[#4A0D52] to-[#130829] border-[#EC4899]/45",
      topAccent: "bg-gradient-to-r from-[#EC4899] via-[#A855F7] to-[#22D3EE]",
      badge: "bg-[#EC4899]/25 text-[#FBCFE8] border-[#EC4899]/40",
      linkBtn:
        "bg-white/10 text-[#FBCFE8] hover:bg-[#EC4899] hover:text-white",
      stampCode: "LLM",
      stampBorder: "border-[#EC4899]/45 text-[#FBCFE8]",
    };
  }
  if (key.includes("agentic") || key.includes("rag")) {
    return {
      cardBg:
        "bg-gradient-to-br from-[#0A2540] via-[#131B4D] to-[#130829] border-[#22D3EE]/45",
      topAccent: "bg-gradient-to-r from-[#22D3EE] via-[#6366F1] to-[#EC4899]",
      badge: "bg-[#22D3EE]/20 text-[#A5F3FC] border-[#22D3EE]/40",
      linkBtn:
        "bg-white/10 text-[#A5F3FC] hover:bg-[#22D3EE] hover:text-[#130829]",
      stampCode: "RAG",
      stampBorder: "border-[#22D3EE]/45 text-[#A5F3FC]",
    };
  }
  if (key.includes("deep learning")) {
    return {
      cardBg:
        "bg-gradient-to-br from-[#07193B] via-[#002D9C] to-[#101336] border-[#4589FF]/45",
      topAccent: "bg-gradient-to-r from-[#0F62FE] via-[#4589FF] to-[#A855F7]",
      badge: "bg-[#4589FF]/25 text-[#D0E2FF] border-[#4589FF]/45",
      linkBtn:
        "bg-white/10 text-[#D0E2FF] hover:bg-[#0F62FE] hover:text-white",
      stampCode: "DL",
      stampBorder: "border-[#4589FF]/50 text-[#D0E2FF]",
    };
  }
  if (key.includes("machine learning")) {
    return {
      cardBg:
        "bg-gradient-to-br from-[#0B2B2B] via-[#0F2F4A] to-[#10162E] border-[#34D399]/45",
      topAccent: "bg-gradient-to-r from-[#4285F4] via-[#34A853] to-[#FBBC05]",
      badge: "bg-[#34D399]/20 text-[#A7F3D0] border-[#34D399]/40",
      linkBtn:
        "bg-white/10 text-[#A7F3D0] hover:bg-[#34D399] hover:text-[#130829]",
      stampCode: "ML",
      stampBorder: "border-[#34D399]/45 text-[#A7F3D0]",
    };
  }
  return {
    cardBg:
      "bg-gradient-to-br from-[#2B1726] via-[#3D1B36] to-[#130829] border-[#FACC15]/45",
    topAccent: "bg-gradient-to-r from-[#FACC15] via-[#F59E0B] to-[#EC4899]",
    badge: "bg-[#FACC15]/20 text-[#FEF08A] border-[#FACC15]/45",
    linkBtn:
      "bg-white/10 text-[#FEF08A] hover:bg-[#FACC15] hover:text-[#130829]",
    stampCode: "HONOR",
    stampBorder: "border-[#FACC15]/45 text-[#FEF08A]",
  };
}

function getCertLineOrg(name: string) {
  const n = name.toLowerCase();
  if (n.includes("aws")) {
    return {
      org: "AWS",
      rowStyle: "bg-gradient-to-r from-[#FF9900]/18 via-[#232F3E]/65 to-[#130829]/70 border-l-2 border-l-[#FF9900]",
      pill: "bg-[#FF9900]/20 text-[#FDE68A] border-[#FF9900]/40",
    };
  }
  if (n.includes("iit ropar") || n.includes("nptel")) {
    return {
      org: "IIT Ropar",
      rowStyle: "bg-gradient-to-r from-[#FACC15]/18 via-[#2E1065]/65 to-[#130829]/70 border-l-2 border-l-[#FACC15]",
      pill: "bg-[#FACC15]/20 text-[#FEF08A] border-[#FACC15]/40",
    };
  }
  if (n.includes("google.org") || n.includes("adira")) {
    return {
      org: "Google.org",
      rowStyle: "bg-gradient-to-r from-[#34A853]/18 via-[#1A365D]/65 to-[#130829]/70 border-l-2 border-l-[#34A853]",
      pill: "bg-[#34A853]/20 text-[#A7F3D0] border-[#34A853]/40",
    };
  }
  if (
    n.includes("google") ||
    n.includes("nuts and bolts") ||
    n.includes("power of statistics") ||
    n.includes("regression analysis") ||
    n.includes("foundations of data science") ||
    n.includes("go beyond the numbers") ||
    n.includes("accelerate your job search") ||
    n.includes("maximize productivity")
  ) {
    // Multi-color Google row gradient (Blue -> Green -> Amber -> Red)
    return {
      org: "Google",
      rowStyle:
        "bg-[linear-gradient(95deg,rgba(66,133,244,0.22)_0%,rgba(52,168,83,0.18)_38%,rgba(251,188,5,0.14)_72%,rgba(234,67,53,0.16)_100%)] border-l-2 border-l-[#34A853]",
      pill: "bg-[#4285F4]/20 text-[#BFDBFE] border-[#60A5FA]/40",
    };
  }
  if (n.includes("resilience")) {
    return {
      org: "Coursera",
      rowStyle:
        "bg-gradient-to-r from-[#115E59]/35 via-[#3B1D60]/45 to-[#130829]/70 border-l-2 border-l-[#2DD4BF]",
      pill: "bg-[#2DD4BF]/20 text-[#99F6E4] border-[#2DD4BF]/40",
    };
  }
  // IBM AI / GenAI / RAG / Deep Learning / ML courses: IBM Cobalt + Cyan + Slate
  return {
    org: "IBM",
    rowStyle:
      "bg-[linear-gradient(95deg,rgba(15,98,254,0.26)_0%,rgba(17,146,232,0.18)_55%,rgba(22,22,36,0.75)_100%)] border-l-2 border-l-[#4589FF]",
    pill: "bg-[#0F62FE]/25 text-[#D0E2FF] border-[#4589FF]/45",
  };
}

function MiniOrgStamp({ org }: { org: string }) {
  if (org === "Google" || org === "Google.org") {
    return (
      <span
        title={org}
        className="w-6 h-6 rounded bg-white/10 border border-white/15 grid place-items-center shrink-0"
      >
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
      </span>
    );
  }
  if (org === "IBM") {
    return (
      <span
        title="IBM"
        className="px-1.5 h-6 rounded bg-[#0F62FE]/25 border border-[#4589FF]/40 grid place-items-center font-mono text-[9px] font-extrabold tracking-wider text-[#D0E2FF] shrink-0"
      >
        IBM
      </span>
    );
  }
  if (org === "AWS") {
    return (
      <span
        title="AWS"
        className="px-1.5 h-6 rounded bg-[#FF9900]/20 border border-[#FF9900]/45 grid place-items-center font-mono text-[9px] font-extrabold tracking-wider text-[#FDE68A] shrink-0"
      >
        AWS
      </span>
    );
  }
  if (org === "IIT Ropar") {
    return (
      <span
        title="IIT Ropar (NPTEL)"
        className="px-1.5 h-6 rounded bg-[#FACC15]/20 border border-[#FACC15]/45 grid place-items-center font-mono text-[9px] font-extrabold tracking-wider text-[#FEF08A] shrink-0"
      >
        IIT
      </span>
    );
  }
  return (
    <span
      title={org}
      className="px-1.5 h-6 rounded bg-[#EC4899]/20 border border-[#EC4899]/40 grid place-items-center font-mono text-[9px] font-bold text-[#FBCFE8] shrink-0"
    >
      {org}
    </span>
  );
}

export default function CertificationsSection() {
  return (
    <section className="py-4">
      <div className="border-b border-white/[0.12] pb-6 mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FDE047]">
            Verified Credentials
          </span>
          <TextReveal
            text="Certifications"
            variant="perspective-flip"
            as="h1"
            className="font-heading font-bold text-3xl sm:text-4xl mt-1 text-white tracking-tight"
          />
          <TextReveal
            text="40+ industry & academic credentials across Google, IBM, Johns Hopkins, AWS, and IIT Ropar"
            variant="slide-rail"
            as="p"
            delay={0.3}
            className="text-sm text-purple-200/80 mt-1"
          />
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

      {/* Authoritative Organization-Branded Professional Certificates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-7">
        {PRO_CERTS.map((cert, idx) => {
          const theme = getOrgTheme(cert.issuer);
          return (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              whileHover={{ y: -3 }}
              style={theme.cardStyle}
              className={`relative rounded-xl p-5 flex flex-col border shadow-xl overflow-hidden text-white ${theme.cardBorder}`}
            >
              {/* Top Organization Color Bar */}
              <div className={`absolute top-0 left-0 right-0 h-1 ${theme.topAccent}`} />

              {/* Subtle right-side radial glow behind logo stamp */}
              <div className="pointer-events-none -right-8 -top-8 absolute w-36 h-36 rounded-full bg-white/[0.06] blur-2xl" />

              <div className="relative z-10 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span
                    className={`inline-block w-fit px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold uppercase tracking-wider border ${theme.pill}`}
                  >
                    {cert.issuer}
                  </span>
                  <OrgLogoStamp issuer={cert.issuer} />
                </div>

                <div style={{ perspective: "750px" }}>
                  <motion.h2
                    initial={{ opacity: 0, rotateX: 44, y: 18, filter: "blur(6px)" }}
                    whileInView={{ opacity: 1, rotateX: 0, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 1.15, delay: 0.08 + idx * 0.08, ease: [0.19, 1, 0.22, 1] }}
                    className="origin-bottom font-heading font-bold text-base text-white leading-snug mb-1"
                  >
                    {cert.name}
                  </motion.h2>
                </div>
                <motion.p
                  initial={{ opacity: 0, x: -16, filter: "blur(4px)" }}
                  whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 1.2, delay: 0.18 + idx * 0.08, ease: [0.19, 1, 0.22, 1] }}
                  className={`font-mono text-xs mb-2 ${theme.subText}`}
                >
                  {cert.sub}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 1.05, delay: 0.26 + idx * 0.08, ease: [0.19, 1, 0.22, 1] }}
                  className="text-xs text-white/75 mt-auto pt-2"
                >
                  {cert.detail}
                </motion.p>

                {cert.link && (
                  <a
                    href={asset(cert.link)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold mt-3 transition-colors ${theme.linkText}`}
                  >
                    Verify Credential
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Grouped Certifications with Domain Gradients & Right-Side Stamps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CERT_GROUPS.map((group, idx) => {
          const gTheme = getGroupTheme(group.label);
          return (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="relative rounded-xl overflow-hidden flex flex-col border border-white/10 bg-[#100F18]/92 shadow-xl text-white"
            >
              <div className={`absolute top-0 left-0 right-0 h-1 z-20 ${gTheme.topAccent}`} />

              {group.image && (
                <div className="h-28 overflow-hidden relative bg-[#130829] border-b border-white/10">
                  <img
                    src={asset(group.image)}
                    alt={group.label}
                    className="w-full h-full object-cover opacity-75"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#130829]/90 via-[#130829]/45 to-transparent" />
                  <div className="absolute inset-x-5 bottom-3 flex items-center justify-between gap-3 text-white">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#FDE047]" />
                      <span className="font-heading font-semibold text-sm sm:text-base">
                        {group.label}
                      </span>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-lg bg-[#130829]/75 backdrop-blur-md border font-mono text-[10px] font-bold tracking-widest uppercase ${gTheme.stampBorder}`}
                    >
                      {gTheme.stampCode}
                    </span>
                  </div>
                </div>
              )}

              <div className="p-4 space-y-2 bg-[#130829]/85">
                {group.items.map((item, itemIdx) => {
                  const lineOrg = getCertLineOrg(item.name);
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -20, filter: "blur(4px)" }}
                      whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 1.05,
                        delay: itemIdx * 0.05,
                        ease: [0.19, 1, 0.22, 1],
                      }}
                      className={`px-3 py-2.5 rounded-lg flex items-center justify-between gap-3 text-xs sm:text-sm ${lineOrg.rowStyle}`}
                    >
                      <span className="text-white/95 font-medium leading-snug">
                        {item.name}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        {item.badge && (
                          <span
                            className={`px-2 py-0.5 rounded font-mono text-[10px] font-semibold border ${lineOrg.pill}`}
                          >
                            {item.badge}
                          </span>
                        )}
                        <MiniOrgStamp org={lineOrg.org} />
                        {item.link && (
                          <a
                            href={asset(item.link)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded bg-white/10 text-white/85 hover:bg-[#EC4899] hover:text-white transition-colors"
                            aria-label={`Open ${item.name}`}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
