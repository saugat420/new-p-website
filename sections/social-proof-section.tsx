import { SectionHeading } from "@/components/section-heading";
import { logos, stats } from "@/lib/site-data";

export function SocialProofSection() {
  return (
    <section className="border-y border-white/10 bg-white/[0.02]">
      <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
        <SectionHeading
          eyebrow="Authority Signals"
          title="Built to earn trust fast and reinforce confidence before the call."
          description="Strong buyers look for proof, clarity, and process. We place all three throughout the experience."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6 text-center"
            >
              <p className="text-4xl font-semibold tracking-tight text-white">{stat.value}</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">{stat.label}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-[2rem] border border-white/10 bg-slate-950/70 p-8">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.28em] text-slate-400">
            Trusted by growth-minded brands
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {logos.map((logo) => (
              <div
                key={logo}
                className="rounded-2xl border border-white/10 bg-white/4 px-5 py-4 text-center text-sm font-semibold text-slate-200"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
