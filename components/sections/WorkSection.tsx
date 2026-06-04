"use client"

import { useRef } from "react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react"
import { fadeUpItem, staggerContainer, ease } from "@/lib/animate"

const features = [
  {
    title: "Performance-first build",
    body: "Every page loads in under a second. No bloat, no unnecessary scripts, nothing that slows the browser down or loses a visitor before they read a word.",
  },
  {
    title: "Structured for search",
    body: "Semantic HTML and schema markup give search engines everything they need to understand and surface the content correctly.",
  },
  {
    title: "Designed for the device",
    body: "The layout is built around the phone, not adapted from the desktop. The most important action is always one tap away.",
  },
]

export default function WorkSection() {
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLDivElement>(null)
  const fadeUp = fadeUpItem(reduce)
  const stagger = staggerContainer(reduce)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const browserY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0px", "0px"] : ["20px", "-20px"]
  )

  return (
    <section
      id="work"
      ref={sectionRef}
      className="scroll-mt-16 bg-[#F4F4F5] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">

        {/* Project label row */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-6 flex items-center justify-between border-b border-slate-200 pb-5"
        >
          <motion.span
            variants={fadeUp}
            className="font-sans text-[10px] uppercase tracking-[0.2em] text-slate-500"
          >
            Wasatch Peak Roofing
          </motion.span>
          <motion.span
            variants={fadeUp}
            className="font-sans text-[10px] uppercase tracking-[0.2em] text-slate-500"
          >
            Brand &amp; Web · 2026
          </motion.span>
        </motion.div>

        {/* Section headline */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-10 md:mb-14"
        >
          <motion.h2
            variants={fadeUp}
            className="font-sans font-extrabold max-w-4xl tracking-tight text-[#0a0a0a]"
            style={{ fontSize: "clamp(2rem, 4.5vw, 4rem)", lineHeight: "1.0" }}
          >
            Wasatch Peak Roofing
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl font-sans text-sm leading-relaxed text-slate-600"
          >
            A complete brand and site for a Utah roofing company. Fast,
            search-ready, built to convert visitors into calls.
          </motion.p>
        </motion.div>

        {/* Browser chrome with parallax */}
        <motion.div style={{ y: browserY }}>
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex items-center justify-between"
          >
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-slate-500">
              Live Demo —
            </span>
            <span className="flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.2em] text-slate-500">
              <span className="size-1.5 rounded-full bg-emerald-700" />
              wasatch-peak-roofing.vercel.app
            </span>
          </motion.div>

          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1, ease }}
          >
            <a
              href="https://wasatch-peak-roofing.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="block transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl shadow-slate-900/15">
                <div className="flex h-10 items-center gap-3 border-b border-slate-200 bg-slate-100 px-4">
                  <div className="flex items-center gap-1.5">
                    <span className="size-3 rounded-full bg-red-400/80" />
                    <span className="size-3 rounded-full bg-yellow-400/80" />
                    <span className="size-3 rounded-full bg-green-400/80" />
                  </div>
                  <div className="flex flex-1 items-center justify-center">
                    <span className="rounded-sm bg-white px-6 py-0.5 font-sans text-xs text-slate-400 ring-1 ring-slate-200">
                      wasatch-peak-roofing.vercel.app
                    </span>
                  </div>
                </div>
                <img
                  src="/demo-screenshot.png"
                  alt="Wasatch Peak Roofing website"
                  className="block h-auto w-full"
                />
              </div>
            </a>
          </motion.div>
        </motion.div>

        {/* Three feature text blocks */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-20 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-3 md:gap-12"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              className="border-l border-slate-200 pl-6"
            >
              <h3 className="font-sans font-semibold mb-3 text-base text-[#0a0a0a]">
                {f.title}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-slate-600">
                {f.body}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Live site link */}
        <motion.div
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16"
        >
          <a
            href="https://wasatch-peak-roofing.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-sans text-sm font-medium text-[#0a0a0a] transition-colors hover:text-slate-500"
          >
            View the live site
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              →
            </span>
          </a>
        </motion.div>

      </div>
    </section>
  )
}
