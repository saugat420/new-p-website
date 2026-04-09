import { ButtonLink } from "@/components/button-link";
import { SectionHeading } from "@/components/section-heading";
import { solutionPillars } from "@/lib/site-data";

export function SolutionSection() {
  return (
    <section className="border-y border-white/10 bg-white/[0.02]">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <SectionHeading
            eyebrow="The System"
            title="We turn Meta Ads into a measurable lead generation machine."
            description="Instead of isolated ad campaigns, we build a structured acquisition system that connects targeting, creative, landing pages, retargeting, and optimization into one growth loop."
          />
          <div className="mt-8 rounded-[1.75rem] border border-cyan-300/20 bg-cyan-400/10 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">
              Outcome
            </p>
            <p className="mt-3 text-xl font-semibold text-white">
              More qualified leads. More clarity. More confidence to scale.
            </p>
          </div>
          <div className="mt-8">
            <ButtonLink href="#services">Explore the Growth Stack</ButtonLink>
          </div>
        </div>

        <div className="grid gap-6">
          {solutionPillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6"
            >
              <h3 className="text-2xl font-semibold text-white">{pillar.title}</h3>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-300">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
