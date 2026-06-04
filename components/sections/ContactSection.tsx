"use client"

import { motion, useReducedMotion } from "motion/react"
import { fadeUpItem, staggerContainer } from "@/lib/animate"

export default function ContactSection() {
  const reduce = useReducedMotion()
  const stagger = staggerContainer(reduce)
  const item = fadeUpItem(reduce)

  return (
    <section id="contact" className="scroll-mt-16 bg-[#F4F4F5] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.h2
            variants={item}
            className="font-sans font-extrabold tracking-tight text-[#0a0a0a]"
            style={{ fontSize: "clamp(2.2rem, 5vw, 5rem)", lineHeight: "1.0" }}
          >
            Let&rsquo;s talk about
            <br />
            your project.
          </motion.h2>

          <motion.p
            variants={item}
            className="mt-10 max-w-lg font-sans text-sm leading-relaxed text-slate-600 md:mt-12"
          >
            Have a project in mind, or want to know if we&rsquo;d be a good
            fit? Every email gets a reply.
          </motion.p>

          <motion.div variants={item} className="mt-14">
            <a
              href="mailto:michael@petrogeorge.studio"
              className="inline-block font-sans text-xl font-medium text-[#0a0a0a] transition-colors duration-300 hover:text-emerald-700 md:text-3xl"
            >
              michael@petrogeorge.studio
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
