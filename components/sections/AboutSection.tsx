"use client"

import { motion, useReducedMotion } from "motion/react"
import { fadeUpItem, staggerContainer, ease } from "@/lib/animate"

export default function AboutSection() {
  const reduce = useReducedMotion()
  const stagger = staggerContainer(reduce)
  const item = fadeUpItem(reduce)

  return (
    <section className="bg-[#fafaf9] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-20 xl:gap-28">

          {/* ── Left col: portrait (5/12) ── */}
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease }}
            className="lg:col-span-5"
          >
            <div
              className="relative w-full max-w-sm border border-slate-200 bg-slate-100 lg:max-w-none"
              style={{ aspectRatio: "4 / 5" }}
            >
              <img
                src="/owner-photo.jpg"
                alt="Michael Petrogeorge"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* ── Right col: text (7/12) ── */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col gap-6 lg:col-span-7 lg:pt-2"
          >
            <motion.h2
              variants={item}
              className="font-display text-3xl leading-tight tracking-tighter text-[#0a0a0a] md:text-5xl"
            >
              The person who designs your site is the person who picks up the phone.
            </motion.h2>

            <motion.p
              variants={item}
              className="max-w-2xl font-sans text-lg leading-relaxed text-slate-700 md:text-xl"
            >
              I&rsquo;m Michael. I&rsquo;m based in Salt Lake City and I build
              websites for roofing contractors. Most local roofers are paying
              for sites that don&rsquo;t load on phones, don&rsquo;t show up on
              Google, and don&rsquo;t make it easy to get a quote. I rebuild
              those sites — fast load times, real lead capture, local SEO that
              actually works. Custom design, no templates. One project at a
              time.
            </motion.p>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
