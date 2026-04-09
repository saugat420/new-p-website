import { navItems } from "@/lib/site-data";
import { ButtonLink } from "./button-link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-400/10 text-base font-bold text-cyan-300">
            MA
          </span>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-400">
              Meta Ads Agency
            </p>
            <p className="text-base font-semibold text-white">ScaleAxis</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-slate-300 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <ButtonLink href="#final-cta" className="hidden md:inline-flex">
          Book a Free Strategy Call
        </ButtonLink>
      </div>
    </header>
  );
}
