import { Link, useParams } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { ProjectArt } from '../components/ui/ProjectArt';
import { Reveal } from '../components/ui/Reveal';
import { ArrowLink } from '../components/ui/ArrowLink';
import { projects, getProject } from '../data/projects';

function MissingProject() {
  return (
    <section className="container-x py-32">
      <p className="eyebrow">404</p>
      <h1 className="display-md mt-6">That project does not exist.</h1>
      <p className="mt-4 text-ash">The case study you were looking for is not here.</p>
      <div className="mt-8">
        <ArrowLink to="/projects">All projects</ArrowLink>
      </div>
    </section>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProject(slug) : undefined;

  if (!project) {
    return (
      <>
        <Seo title="Project not found — Anwar Abbas" description="This project could not be found." path="/projects" />
        <MissingProject />
      </>
    );
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <Seo
        title={`${project.title} — Anwar Abbas`}
        description={project.summary}
        path={`/projects/${project.slug}`}
        type="article"
      />

      <header className="border-b border-ink-800">
        <div className="container-x pt-12 md:pt-16">
          <Link to="/projects" className="font-mono text-[11px] uppercase tracking-[0.2em] text-ash transition-colors hover:text-bone">
            ← All projects
          </Link>
        </div>
        <div className="container-x grid gap-10 py-10 md:grid-cols-12 md:py-14">
          <div className="md:col-span-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ash">
              <span className="text-crimson">{project.index}</span>
              <span>{project.category}</span>
              <span className="h-1 w-1 rounded-full bg-ink-600" />
              <span>{project.year}</span>
              <span className="h-1 w-1 rounded-full bg-ink-600" />
              <span>{project.status}</span>
            </div>
            <h1 className="display-lg mt-6">{project.title}</h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ash md:text-lg">{project.summary}</p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ash">{project.credit}</p>
          </div>

          <div className="md:col-span-4">
            <div className="border border-ink-800">
              <div className="aspect-[4/3]">
                <ProjectArt variant={project.artwork as 'radial' | 'columns' | 'bands' | 'grid'} />
              </div>
              <p className="border-t border-ink-800 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ash">
                Concept artwork — not a screenshot
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-8 md:col-start-1">
            <div className="space-y-12">
              <Reveal>
                <div>
                  <h2 className="eyebrow">The problem</h2>
                  <p className="mt-4 text-base leading-relaxed text-bone md:text-lg">{project.problem}</p>
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <h2 className="eyebrow">Approach</h2>
                  <p className="mt-4 text-base leading-relaxed text-bone md:text-lg">{project.approach}</p>
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <h2 className="eyebrow">Progress &amp; current state</h2>
                  <p className="mt-4 text-base leading-relaxed text-bone md:text-lg">{project.progress}</p>
                </div>
              </Reveal>
            </div>
          </div>

          <aside className="md:col-span-4">
            <div className="space-y-8 md:sticky md:top-32">
              <div className="border-t border-ink-700 pt-4">
                <p className="eyebrow">Technologies</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <li
                      key={t}
                      className="border border-ink-700 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-ash"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-ink-700 pt-4">
                <p className="eyebrow">Status</p>
                <p className="mt-2 text-sm text-bone">{project.status}</p>
              </div>

              {project.links.length > 0 && (
                <div className="border-t border-ink-700 pt-4">
                  <p className="eyebrow">Links</p>
                  <ul className="mt-3 space-y-2">
                    {project.links.map((l) => (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="link-underline text-sm text-bone"
                        >
                          {l.label} ↗
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-ink-800">
        <div className="container-x flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">Next project</p>
            <Link to={`/projects/${next.slug}`} className="mt-2 block font-display text-2xl font-semibold tracking-tight hover:text-crimson">
              {next.title} →
            </Link>
          </div>
          <ArrowLink to="/contact" variant="outline">Start a project</ArrowLink>
        </div>
      </section>
    </>
  );
}
