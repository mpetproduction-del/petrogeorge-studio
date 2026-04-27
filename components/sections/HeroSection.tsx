"use client"

import { motion, useReducedMotion } from "motion/react"
import { fadeUpItem, staggerContainer } from "@/lib/animate"

export default function HeroSection() {
  const reduce = useReducedMotion()
  const container = staggerContainer(reduce, 0.1)
  const item = fadeUpItem(reduce)

  return (
    <section className="bg-[#fafaf9]">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">

        {/* ── Top bar ── */}
        <div className="flex items-center justify-between pt-7 md:pt-9">
          <span className="font-sans text-sm font-medium tracking-tight text-[#0a0a0a]">
            Petrogeorge Studio
          </span>
          <div className="flex items-center gap-2">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-700" />
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-slate-500">
              Open for new projects
            </span>
          </div>
        </div>

        {/* ── Main headline block ── */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mt-24 pb-24 md:mt-32 md:pb-32"
        >
          {/* 10-of-12-column span — right side intentionally breathes */}
          <div className="grid grid-cols-12">
            <motion.h1
              variants={item}
              className="font-display col-span-12 text-5xl leading-[0.95] tracking-tighter text-[#0a0a0a] md:col-span-10 md:text-7xl lg:text-8xl"
            >
              I build websites for
              <br />
              roofing contractors.
            </motion.h1>
          </div>

          {/* Subhead — deliberately constrained */}
          <motion.p
            variants={item}
            className="mt-10 max-w-xl font-sans text-lg leading-relaxed text-slate-600 md:mt-12 md:text-xl"
          >
            Most roofers are paying for sites that lose them money. I build the
            kind that ranks locally and turns visitors into estimate requests.
          </motion.p>

          {/* CTA — editorial text link, not a button */}
          <motion.div variants={item} className="mt-14 md:mt-16">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 font-sans text-base font-medium text-[#0a0a0a]"
            >
              <span className="relative">
                See a recent project
                <span
                  aria-hidden
                  className="absolute -bottom-0.5 left-0 h-px bg-emerald-700"
                  style={{ width: "calc(100% + 10px)" }}
                />
              </span>
              <span className="text-slate-400 transition-transform duration-300 group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
          </motion.div>
        </motion.div>


      </div>
    </section>
  )
}
