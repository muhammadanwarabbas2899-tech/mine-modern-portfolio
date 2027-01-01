import { Seo } from '../components/Seo';
import { Reveal } from '../components/ui/Reveal';
import { ArrowLink } from '../components/ui/ArrowLink';
import { milestones } from '../data/journey';

export default function Journey() {
  return (
    <>
      <Seo
        title="Journey — Anwar Abbas"
        description="Milestones: matriculation with 94%, ICS in Grade 11, learning software development, founding Sixora Technologies, exploring AI and building NOVA."
        path="/journey"
      />

      <header className="container-x border-b border-ink-800 pb-16 pt-16 md:pb-24 md:pt-24">
        <p className="eyebrow">Journey</p>
        <h1 className="display-lg mt-6 max-w-4xl">
          A sequence, <span className="text-crimson">not a résumé.</span>
        </h1>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-ash">
          These are milestones in order rather than dates I would be inventing. Each one changed what I could
          build next.
        </p>
      </header>

      <section className="container-x py-16 md:py-24">
        <ol className="relative">
          <span
            aria-hidden="true"
            className="absolute left-[7px] top-2 hidden h-[calc(100%-1rem)] w-px bg-ink-700 md:block"
          />
          {milestones.map((m, i) => (
            <Reveal key={m.id} as="li" delay={i * 0.04} className="relative pb-14 md:pl-14">
              <span
                aria-hidden="true"
                className="absolute left-0 top-1.5 hidden h-4 w-4 items-center justify-center rounded-full border border-crimson bg-ink-950 md:flex"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
              </span>

              <div className="grid gap-3 md:grid-cols-12 md:items-baseline md:gap-8">
                <span className="font-mono text-[11px] text-crimson md:col-span-1">{m.marker}</span>
                <span className="eyebrow md:col-span-2">{m.phase}</span>
                <h2 className="font-display text-2xl font-semibold tracking-tight md:col-span-4 md:text-3xl">
                  {m.title}
                </h2>
                <p className="text-sm leading-relaxed text-ash md:col-span-5 md:text-base">{m.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="mt-8 flex flex-wrap gap-3">
          <ArrowLink to="/projects">See the projects</ArrowLink>
          <ArrowLink to="/contact" variant="outline">Get in touch</ArrowLink>
        </div>
      </section>
    </>
  );
}
