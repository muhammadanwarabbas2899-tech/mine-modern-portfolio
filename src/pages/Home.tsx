import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { HeroVisual } from '../components/three/HeroVisual';
import { Reveal } from '../components/ui/Reveal';
import { ArrowLink } from '../components/ui/ArrowLink';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ProjectArt } from '../components/ui/ProjectArt';
import { Marquee } from '../components/ui/Marquee';
import { profile, interests } from '../data/profile';
import { projects } from '../data/projects';
import { capabilityGroups } from '../data/expertise';
import { milestones } from '../data/journey';

export default function Home() {
  return (
    <>
      <Seo
        title="Anwar Abbas — Building Digital Experiences That Move Ideas Forward"
        description="Technology entrepreneur and developer from Dera Allah Yar, Balochistan. Founder of Sixora Technologies, building NOVA and practical digital platforms."
        path="/"
      />

      {/* HERO */}
      <section className="relative isolate flex min-h-[86vh] flex-col justify-end overflow-hidden border-b border-ink-800 pb-14 pt-24 md:min-h-[92vh] md:pb-20">
        <div className="absolute inset-0 -z-10">
          <HeroVisual />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-transparent" />
        </div>

        <div className="container-x relative w-full">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              <p className="eyebrow">Anwar Abbas · Balochistan, Pakistan</p>
              <h1 className="display-xl mt-6">
                Building Digital
                <br />
                Experiences That
                <br />
                <span className="text-crimson">Move Ideas</span> Forward.
              </h1>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-ash md:text-lg">
                &ldquo;{profile.statement}&rdquo;
              </p>
            </div>

            <div className="lg:col-span-3">
              <div className="flex flex-col gap-3">
                <ArrowLink to="/projects">View selected work</ArrowLink>
                <ArrowLink to="/contact" variant="outline">
                  Start a project
                </ArrowLink>
              </div>
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ash">
                {profile.availability}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-ink-800">
        <div className="container-x">
          <Marquee items={interests.slice(0, 6)} />
        </div>
      </div>

      {/* SELECTED PROJECTS */}
      <section className="container-x py-20 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading index="01" label="Selected projects" title="Work you can open, not screenshots of work." />
          <ArrowLink to="/projects" variant="outline">All projects</ArrowLink>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <Link
                to={`/projects/${p.slug}`}
                className="group block border border-ink-800 transition-colors duration-500 hover:border-crimson/60"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-ink-800">
                  <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]">
                    <ProjectArt variant={p.artwork as 'radial' | 'columns' | 'bands' | 'grid'} />
                  </div>
                </div>
                <div className="p-6 md:p-7">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-ash">
                    <span>{p.category}</span>
                    <span>{p.status}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ash">{p.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bone">
                    Read case study
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="border-y border-ink-800 bg-ink-900">
        <div className="container-x grid gap-14 py-20 md:grid-cols-12 md:py-28">
          <Reveal className="md:col-span-4">
            <SectionHeading index="02" label="About" title="A builder from Balochistan." />
          </Reveal>
          <Reveal className="md:col-span-8" delay={0.1}>
            <p className="font-display text-2xl font-medium leading-snug tracking-tight md:text-3xl">
              {profile.brandLine}
            </p>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-ash">
              <p>
                I study in {profile.education.split('—')[0].trim()} and build software outside of it. Most of what I
                know came from wanting a specific thing to exist, then figuring out how to make it work.
              </p>
              <p>
                I founded {profile.company}, a team-led technology initiative, and I build platforms that people
                actually use — from a school system in Dera Allah Yar to an ongoing personal AI assistant.
              </p>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {[
                { k: 'Education', v: profile.education },
                { k: 'Matriculation', v: profile.matriculation },
                { k: 'Founder', v: profile.company },
              ].map((row) => (
                <div key={row.k} className="border-t border-ink-700 pt-4">
                  <p className="eyebrow">{row.k}</p>
                  <p className="mt-2 text-sm text-bone">{row.v}</p>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <ArrowLink to="/about" variant="outline">The full story</ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="container-x py-20 md:py-32">
        <SectionHeading index="03" label="Technical expertise" title="What I build with — and how well, honestly." />
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {capabilityGroups.map((group, i) => (
            <Reveal key={group.id} delay={i * 0.08}>
              <div className="border-t-2 border-crimson pt-5">
                <h3 className="font-display text-xl font-semibold tracking-tight">{group.title}</h3>
                <p className="mt-2 text-sm text-ash">{group.intro}</p>
                <ul className="mt-6 space-y-4">
                  {group.capabilities.map((c) => (
                    <li key={c.name} className="border-b border-ink-800 pb-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm text-bone">{c.name}</span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-crimson">
                          {c.evidence}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <ArrowLink to="/expertise" variant="outline">Capability detail</ArrowLink>
        </div>
      </section>

      {/* CURRENT EXPERIMENTS */}
      <section className="border-y border-ink-800 bg-ink-900">
        <div className="container-x py-20 md:py-28">
          <SectionHeading index="04" label="Current experiments" title="What I am working on right now." />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {projects.slice(2).map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <div className="flex gap-6">
                  <span className="font-mono text-[11px] text-crimson">{p.index}</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ash">{p.progress}</p>
                    <Link
                      to={`/projects/${p.slug}`}
                      className="link-underline mt-4 inline-block font-mono text-[11px] uppercase tracking-[0.2em]"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="container-x py-20 md:py-32">
        <SectionHeading index="05" label="Journey" title="Milestones, in order." />
        <ol className="mt-14">
          {milestones.map((m, i) => (
            <Reveal key={m.id} as="li" delay={i * 0.04} className="border-t border-ink-800">
              <div className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                <span className="font-mono text-[11px] text-crimson md:col-span-1">{m.marker}</span>
                <span className="eyebrow md:col-span-2">{m.phase}</span>
                <h3 className="font-display text-xl font-semibold tracking-tight md:col-span-4">{m.title}</h3>
                <p className="text-sm leading-relaxed text-ash md:col-span-5">{m.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <div className="mt-10">
          <ArrowLink to="/journey" variant="outline">See the timeline</ArrowLink>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-ink-800">
        <div className="container-x py-24 text-center md:py-36">
          <p className="eyebrow">Collaboration</p>
          <h2 className="display-lg mx-auto mt-6 max-w-4xl">
            Let&apos;s build something <span className="text-crimson">worth shipping.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base text-ash">
            Whether it is a web platform, an AI workflow or a product idea that needs structure — I would
            like to hear about it.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ArrowLink to="/contact">Start a conversation</ArrowLink>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center rounded-full border border-ink-600 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors hover:border-crimson hover:text-crimson"
            >
              {profile.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
