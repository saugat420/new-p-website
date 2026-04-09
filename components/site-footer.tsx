export function SiteFooter() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p>© 2026 ScaleAxis. Meta Ads lead generation for service businesses.</p>
        <div className="flex gap-5">
          <a href="#services" className="transition hover:text-white">
            Services
          </a>
          <a href="#case-studies" className="transition hover:text-white">
            Results
          </a>
          <a href="#faq" className="transition hover:text-white">
            FAQ
          </a>
        </div>
      </div>
    </footer>
  );
}
