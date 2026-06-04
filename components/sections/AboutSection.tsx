"use client"

import { motion, useReducedMotion } from "motion/react"
import { fadeUpItem, staggerContainer, ease } from "@/lib/animate"

export default function AboutSection() {
  const reduce = useReducedMotion()
  const stagger = staggerContainer(reduce)
  const item = fadeUpItem(reduce)

  return (
    <section id="about" className="scroll-mt-16 bg-[#F4F4F5] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-20 xl:gap-28">

          {/* Portrait */}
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

          {/* Text */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col gap-6 lg:col-span-7 lg:pt-2"
          >
            <motion.h2
              variants={item}
              className="font-sans font-extrabold tracking-tight text-[#0a0a0a]"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)", lineHeight: "1.1" }}
            >
              One studio. One person responsible for all of it.
            </motion.h2>

            <motion.p
              variants={item}
              className="max-w-2xl font-sans text-sm leading-relaxed text-slate-600 md:text-base"
            >
              I&rsquo;m Michael. I design identities and build websites. No
              subcontractors, no account managers, no templates. You work
              directly with me from the first conversation to launch — and
              after.
            </motion.p>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
