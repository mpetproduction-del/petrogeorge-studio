export default function FooterSection() {
  return (
    <footer className="border-t border-slate-200 bg-[#F4F4F5] py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-12">

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">

          {/* Wordmark + tagline */}
          <div className="md:col-span-7">
            <p className="font-sans font-extrabold text-3xl tracking-tight text-[#0a0a0a] md:text-4xl">
              Petrogeorge Studio
            </p>
            <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-slate-600">
              Brand and web design. Built one project at a time.
            </p>
          </div>

          {/* Email */}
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

        <div className="mt-16 border-t border-slate-200 pt-8">
          <p className="font-sans text-xs text-slate-500">
            © 2026 Petrogeorge Studio
          </p>
        </div>

      </div>
    </footer>
  )
}
