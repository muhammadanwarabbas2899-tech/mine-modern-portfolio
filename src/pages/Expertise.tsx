import { Seo } from '../components/Seo';
import { Reveal } from '../components/ui/Reveal';
import { ArrowLink } from '../components/ui/ArrowLink';
import { capabilityGroups, evidenceLegend } from '../data/expertise';

export default function Expertise() {
  return (
    <>
      <Seo
        title="Expertise — Anwar Abbas"
        description="Capabilities across development, AI and automation, and creative technology — with honest evidence levels for each."
        path="/expertise"
      />

      <header className="container-x border-b border-ink-800 pb-16 pt-16 md:pb-24 md:pt-24">
        <p className="eyebrow">Expertise</p>
        <h1 className="display-lg mt-6 max-w-4xl">
          Capability, <span className="text-crimson">stated honestly.</span>
        </h1>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-ash">
          No proficiency percentages. Each capability is labelled by what I can actually point to — a shipped
          project, working familiarity, or active study.
        </p>
      </header>

      <section className="border-b border-ink-800 bg-ink-900">
        <div className="container-x grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {evidenceLegend.map((e) => (
            <div key={e.label}>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-crimson">{e.label}</p>
              <p className="mt-2 text-sm text-ash">{e.meaning}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x py-16 md:py-24">
        <div className="space-y-20">
          {capabilityGroups.map((group, gi) => (
            <Reveal key={group.id} delay={gi * 0.05}>
              <div className="grid gap-10 md:grid-cols-12">
                <div className="md:col-span-3">
                  <span className="font-mono text-[11px] text-crimson">0{gi + 1}</span>
                  <h2 className="display-md mt-4">{group.title}</h2>
                  <p className="mt-4 text-sm leading-relaxed text-ash">{group.intro}</p>
                </div>

                <div className="md:col-span-9">
                  <ul>
                    {group.capabilities.map((c) => (
                      <li key={c.name} className="border-t border-ink-800 py-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                          <h3 className="font-display text-xl font-semibold tracking-tight md:text-2xl">
                            {c.name}
                          </h3>
                          <span className="border border-ink-700 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-crimson">
                            {c.evidence}
                          </span>
                        </div>
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ash">{c.note}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <ArrowLink to="/contact">Work with me on something</ArrowLink>
        </div>
      </section>
    </>
  );
}
