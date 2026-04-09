import { ButtonLink } from "@/components/button-link";

export function FinalCtaSection() {
  return (
    <section id="final-cta" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.16),transparent_28%),linear-gradient(180deg,#020617_0%,#020817_100%)]" />
      <div className="relative mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
        <div className="rounded-[2rem] border border-cyan-300/20 bg-slate-900/80 px-8 py-12 shadow-[0_40px_120px_rgba(4,10,25,0.7)] backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">
            Ready to scale
          </p>
          <h2 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Book your free Meta Ads strategy call and see where your lead system is leaking.
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            We will review your offer, funnel, ad approach, and biggest conversion gaps so you leave with a clearer path to more leads and more profitable growth.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="https://cal.com" className="sm:min-w-64">
              Book Your Free Meta Ads Strategy Call
            </ButtonLink>
            <ButtonLink href="#case-studies" variant="secondary">
              Review More Results
            </ButtonLink>
          </div>

          <div className="mt-8 flex flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:gap-8">
            <span>Limited strategy slots this month</span>
            <span>No pressure sales call</span>
            <span>Clear action plan focused on ROI</span>
          </div>
        </div>
      </div>
    </section>
  );
}
