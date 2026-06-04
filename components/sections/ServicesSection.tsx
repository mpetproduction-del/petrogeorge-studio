"use client"

import { motion, useReducedMotion } from "motion/react"
import { fadeUpItem, staggerContainer } from "@/lib/animate"

const services = [
  {
    num: "01",
    title: "Brand",
    body: "Marks, color, type, and voice. We build identities that hold up in use. On cards, sites, signage, and anywhere else the business shows up.",
  },
  {
    num: "02",
    title: "Web",
    body: "Designed and built from scratch. Fast, clean, and easy to manage. No page builders, no templates, no compromise on how it looks.",
  },
]

export default function ServicesSection() {
  const reduce = useReducedMotion()
  const stagger = staggerContainer(reduce)
  const item = fadeUpItem(reduce)

  return (
    <section id="services" className="scroll-mt-16 bg-[#F4F4F5] py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-12">

        <motion.p
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 font-sans text-[10px] uppercase tracking-[0.2em] text-slate-500"
        >
          Services
        </motion.p>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={item}
              className="border-t border-[#0a0a0a] pt-10 pb-14 md:pr-20"
            >
              <span className="font-sans text-[11px] tabular-nums text-slate-400">
                {s.num}
              </span>
              <h3
                className="font-sans font-extrabold tracking-tight text-[#0a0a0a] mt-6"
                style={{ fontSize: "clamp(2.8rem, 5vw, 4rem)" }}
              >
                {s.title}
              </h3>
              <p className="mt-6 max-w-sm font-sans text-sm leading-relaxed text-slate-600">
                {s.body}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
