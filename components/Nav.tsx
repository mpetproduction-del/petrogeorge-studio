export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-[#F4F4F5] border-b border-slate-200/70">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex items-center justify-between h-14">
          <a
            href="/"
            className="font-sans text-sm font-medium tracking-tight text-[#0a0a0a]"
          >
            Petrogeorge Studio
          </a>

          <nav className="flex items-center gap-6 md:gap-8">
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#work"
                className="font-sans text-sm text-slate-500 hover:text-[#0a0a0a] transition-colors duration-200"
              >
                Work
              </a>
              <a
                href="#services"
                className="font-sans text-sm text-slate-500 hover:text-[#0a0a0a] transition-colors duration-200"
              >
                Services
              </a>
            </div>
            <a
              href="#contact"
              className="font-sans text-sm font-medium text-white bg-[#0a0a0a] px-4 py-1.5 rounded-full hover:bg-slate-700 transition-colors duration-200"
            >
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
