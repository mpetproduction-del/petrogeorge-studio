import type { Variants, Easing } from "motion/react"

/** Shared easing — preserved as literal `Easing` type, not widened to `string` */
export const ease: Easing = "circOut"

/**
 * Standard fade-up reveal variant.
 * When `reduce` is true, skips motion so the content is immediately visible.
 */
export const fadeUpItem = (reduce: boolean | null): Variants => ({
  hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
})

/**
 * Parent stagger container.
 * `delayChildren` is useful for the hero where the whole reveal is delayed slightly.
 */
export const staggerContainer = (
  reduce: boolean | null,
  delayChildren = 0
): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: reduce ? 0 : 0.08,
      ...(delayChildren > 0 ? { delayChildren } : {}),
    },
  },
})
