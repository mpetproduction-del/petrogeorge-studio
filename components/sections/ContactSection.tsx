"use client"

import { motion, useReducedMotion } from "motion/react"
import { fadeUpItem, staggerContainer } from "@/lib/animate"

export default function ContactSection() {
  const reduce = useReducedMotion()
  const stagger = staggerContainer(reduce)
  const item = fadeUpItem(reduce)

  return (
    <section id="contact" className="bg-[#fafaf9] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.h2
            variants={item}
            className="font-display text-4xl leading-[1.0] tracking-tighter text-[#0a0a0a] md:text-6xl"
          >
            Let&rsquo;s talk about
            <br />
            your site.
          </motion.h2>

          <motion.p
            variants={item}
            className="mt-12 max-w-2xl font-sans text-lg leading-relaxed text-slate-700"
          >
            Got a question about your site? Or something you want fixed on it?
            I read every email.
          </motion.p>

          {/* Giant email — hover transitions to emerald */}
          <motion.div variants={item} className="mt-16">
            <a
              href="mailto:michael@petrogeorge.studio"
              className="inline-block font-sans text-2xl font-medium text-[#0a0a0a] transition-colors duration-300 hover:text-emerald-700 md:text-4xl"
            >
              michael@petrogeorge.studio
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
