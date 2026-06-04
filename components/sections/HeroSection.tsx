"use client"

import { motion, useReducedMotion } from "motion/react"
import { fadeUpItem, staggerContainer } from "@/lib/animate"

export default function HeroSection() {
  const reduce = useReducedMotion()
  const container = staggerContainer(reduce, 0.1)
  const item = fadeUpItem(reduce)

  return (
    <section className="relative overflow-hidden bg-[#F4F4F5]">

      {/* ── Orb — absolutely positioned to section, bleeds off right edge ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute hidden md:block"
        style={{
          width: "420px",
          height: "420px",
          right: "-50px",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 0,
        }}
      >
        {/* Float wrapper */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            animation: reduce ? "none" : "heroOrbFloat 10s ease-in-out infinite",
          }}
        >
          {/* Main sphere — no blur, defined silhouette */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "9999px",
              background:
                "radial-gradient(circle at 30% 25%, #FDFCFB 0%, #EDE5DC 38%, #D4D0CC 68%, #C4C6CC 100%)",
              boxShadow:
                "0 60px 90px -20px rgba(80, 70, 60, 0.20), 0 20px 40px -10px rgba(80, 70, 60, 0.10)",
            }}
          />

          {/* Accent dot — warm, blurred, floats near bottom-right of sphere */}
          <div
            style={{
              position: "absolute",
              width: "88px",
              height: "88px",
              borderRadius: "9999px",
              bottom: "20px",
              right: "-18px",
              background:
                "radial-gradient(circle at 35% 35%, #DDD0BE 0%, #C8B89A 100%)",
              filter: "blur(18px)",
              opacity: 0.85,
              animation: reduce
                ? "none"
                : "accentDotFloat 13s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      {/* ── Text content ── */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="flex min-h-[calc(100vh-3.5rem)] items-center">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex w-full flex-col py-20 md:py-0"
          >
            {/* Headline — constrained to 62% on desktop */}
            <motion.h1
              variants={item}
              className="font-sans font-bold tracking-tight text-[#0a0a0a] md:w-[62%]"
              style={{
                fontSize: "clamp(2.6rem, 5.5vw, 5.8rem)",
                lineHeight: "0.97",
              }}
            >
              A brand and
              {/* Controlled break: desktop only */}
              <br className="hidden md:block" />
              {" "}web design studio.
            </motion.h1>

            {/* Subline — tight gap, 16px, 40ch */}
            <motion.p
              variants={item}
              className="mt-5 font-sans text-base leading-snug text-slate-500 md:mt-6"
              style={{ maxWidth: "40ch" }}
            >
              Identity and websites for businesses that care how they look.
              Fully remote.
            </motion.p>

            {/* See work */}
            <motion.div variants={item} className="mt-10 md:mt-11">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 font-sans text-sm font-medium text-[#0a0a0a] transition-colors duration-200 hover:text-slate-500"
              >
                See work
                <span className="transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes heroOrbFloat {
          0%   { transform: translateY(0px)   translateX(0px);  }
          30%  { transform: translateY(-14px) translateX(5px);  }
          65%  { transform: translateY(8px)   translateX(-4px); }
          100% { transform: translateY(0px)   translateX(0px);  }
        }
        @keyframes accentDotFloat {
          0%   { transform: translate(0px,   0px);  }
          40%  { transform: translate(-7px, -12px); }
          70%  { transform: translate(4px,  -5px);  }
          100% { transform: translate(0px,   0px);  }
        }
      `}</style>
    </section>
  )
}
