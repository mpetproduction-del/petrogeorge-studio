export default function FooterSection() {
  return (
    <footer className="border-t border-slate-200 bg-[#fafaf9] py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-12">

        {/* ── Main two-column block ── */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">

          {/* Left col (7/12): wordmark + tagline */}
          <div className="md:col-span-7">
            <p className="font-display text-4xl leading-tight tracking-tight text-[#0a0a0a] md:text-5xl">
              Petrogeorge Studio
            </p>
            <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-slate-600">
              Websites for roofing contractors. Built one at a time.
            </p>
          </div>

          {/* Right col (5/12): contact links */}
          <div className="md:col-span-5 md:text-right">
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-slate-500">
              Get in Touch
            </p>
            <div className="mt-4 flex flex-col gap-2 md:items-end">
              <a
                href="mailto:michael@petrogeorge.studio"
                className="font-sans text-base font-medium text-[#0a0a0a] transition-colors duration-300 hover:text-emerald-700"
              >
                michael@petrogeorge.studio
              </a>
            </div>
          </div>

        </div>

        {/* ── Bottom strip ── */}
        <div className="mt-16 border-t border-slate-200 pt-8">
          <div className="flex items-center justify-between">
            <p className="font-sans text-xs text-slate-500">
              © 2026 Petrogeorge Studio
            </p>
            <p className="font-sans text-xs text-slate-500">
              Salt Lake City, UT
            </p>
          </div>
        </div>

      </div>
    </footer>
  )
}
