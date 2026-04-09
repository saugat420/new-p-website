import { ButtonLink } from "@/components/button-link";
import { trustBadges } from "@/lib/site-data";

function MetricCard({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend: string;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-[0_20px_80px_rgba(15,23,42,0.55)] backdrop-blur">
      <p className="text-sm text-slate-400">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-4">
        <p className="text-3xl font-semibold text-white">{value}</p>
        <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
          {trend}
        </span>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_26%),radial-gradient(circle_at_80%_10%,rgba(16,185,129,0.12),transparent_22%),linear-gradient(180deg,#020617_0%,#020617_40%,#020817_100%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />

      <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-6 py-20 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200">
            Lead generation built for Meta Ads
          </div>
          <h1 className="mt-8 text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Turn Meta Ads into a predictable pipeline of qualified leads.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            We build and manage Facebook and Instagram ad systems that bring in
            more booked calls, lower acquisition costs, and give your business a
            clear path to scalable growth.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="#final-cta">Book a Free Strategy Call</ButtonLink>
            <ButtonLink href="#case-studies" variant="secondary">
              See Case Studies
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {trustBadges.map((badge) => (
              <div
                key={badge}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300"
              >
                {badge}
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-8 top-8 h-32 w-32 rounded-full bg-cyan-400/25 blur-3xl" />
          <div className="absolute bottom-8 right-8 h-40 w-40 rounded-full bg-emerald-400/15 blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/10 bg-slate-900/80 p-5 shadow-[0_40px_120px_rgba(8,15,33,0.75)] backdrop-blur-xl">
            <div className="flex items-center justify-between rounded-[1.5rem] border border-white/10 bg-slate-950/80 px-5 py-4">
              <div>
                <p className="text-sm text-slate-400">Performance dashboard</p>
                <p className="mt-1 text-lg font-semibold text-white">
                  Qualified lead system
                </p>
              </div>
              <div className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                Live optimization
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <MetricCard label="Cost per lead" value="$43" trend="-31%" />
              <MetricCard label="Booked calls" value="128" trend="+84%" />
              <MetricCard label="ROAS signal" value="4.9x" trend="+2.1x" />
              <MetricCard label="Close-ready leads" value="71%" trend="+18%" />
            </div>

            <div className="mt-5 rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm text-slate-400">Campaign momentum</p>
                  <p className="mt-1 text-xl font-semibold text-white">
                    Predictable growth curve
                  </p>
                </div>
                <p className="text-sm font-semibold text-cyan-300">Last 90 days</p>
              </div>
              <div className="mt-6 flex h-48 items-end gap-3">
                {[24, 38, 31, 54, 61, 72, 88, 94].map((height, index) => (
                  <div key={height} className="flex-1">
                    <div
                      className={`rounded-t-2xl bg-gradient-to-t ${
                        index > 5
                          ? "from-cyan-500 to-cyan-300"
                          : "from-slate-700 to-slate-500"
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
