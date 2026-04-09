import { ButtonLink } from "@/components/button-link";
import { SectionHeading } from "@/components/section-heading";
import { processSteps } from "@/lib/site-data";

export function ProcessSection() {
  return (
    <section id="process" className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="How It Works"
            title="A clean four-step process that makes growth easier to understand and easier to trust."
            description="Clarity converts. When prospects can see the path from audit to scale, they are much more likely to take the next step."
          />
          <div className="mt-8 rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 to-emerald-400/10 p-6">
            <p className="text-base leading-7 text-slate-200">
              Limited onboarding capacity keeps execution tight. We only open a
              small number of new client slots each month.
            </p>
          </div>
          <div className="mt-8">
            <ButtonLink href="#final-cta">Reserve a Strategy Call</ButtonLink>
          </div>
        </div>

        <div className="grid gap-6">
          {processSteps.map((step) => (
            <article
              key={step.step}
              className="grid gap-4 rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6 md:grid-cols-[88px_1fr]"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-400/10 text-lg font-semibold text-cyan-200">
                {step.step}
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-base leading-7 text-slate-300">{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
