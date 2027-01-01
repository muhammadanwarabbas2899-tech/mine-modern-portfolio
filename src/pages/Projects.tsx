import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { Reveal } from '../components/ui/Reveal';
import { ProjectArt } from '../components/ui/ProjectArt';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <>
      <Seo
        title="Projects — Anwar Abbas"
        description="Sixora Technologies, Dawn Public School, NotReal-AI and NOVA — projects by Anwar Abbas with honest status and verified links."
        path="/projects"
      />

      <header className="container-x border-b border-ink-800 pb-16 pt-16 md:pb-24 md:pt-24">
        <p className="eyebrow">Projects · {String(projects.length).padStart(2, '0')} entries</p>
        <h1 className="display-lg mt-6 max-w-4xl">
          Real work, <span className="text-crimson">real status.</span>
        </h1>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-ash">
          Every project below states what it does, what was actually built, and how far it has got. Where
          something is unfinished, it says so.
        </p>
      </header>

      <div>
        {projects.map((p) => (
          <Reveal key={p.slug} as="article" className="border-b border-ink-800">
            <Link to={`/projects/${p.slug}`} className="group block">
              <div className="container-x grid gap-8 py-12 md:grid-cols-12 md:items-center md:py-16">
                <div className="md:col-span-1">
                  <span className="font-mono text-[11px] text-crimson">{p.index}</span>
                </div>

                <div className="order-3 md:order-none md:col-span-5">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ash">
                    <span>{p.category}</span>
                    <span className="h-1 w-1 rounded-full bg-ink-600" />
                    <span className={p.status === 'Live' ? 'text-bone' : 'text-ash'}>{p.status}</span>
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-5xl">
                    {p.title}
                  </h2>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-ash">{p.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bone">
                    Open case study
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </div>

                <div className="order-2 md:order-none md:col-span-6">
                  <div className="overflow-hidden border border-ink-800">
                    <div className="aspect-[16/9] transition-transform duration-700 group-hover:scale-[1.03]">
                      <ProjectArt variant={p.artwork as 'radial' | 'columns' | 'bands' | 'grid'} />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <section className="container-x py-16 md:py-20">
        <p className="max-w-2xl text-sm leading-relaxed text-ash">
          Concept artwork above is original geometric illustration, not fabricated screenshots. Live links are
          provided inside each case study where a deployed site exists.
        </p>
      </section>
    </>
  );
}
