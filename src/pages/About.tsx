import { Seo } from '../components/Seo';
import { Reveal } from '../components/ui/Reveal';
import { ArrowLink } from '../components/ui/ArrowLink';
import { profile, interests } from '../data/profile';

export default function About() {
  return (
    <>
      <Seo
        title="About — Anwar Abbas"
        description="Anwar Abbas is a Grade 11 ICS student, founder of Sixora Technologies and a builder from Dera Allah Yar, Balochistan."
        path="/about"
      />

      <header className="container-x border-b border-ink-800 pb-16 pt-16 md:pb-24 md:pt-24">
        <p className="eyebrow">About</p>
        <h1 className="display-lg mt-6 max-w-4xl">
          I build because the thing I wanted didn&apos;t exist.
        </h1>
      </header>

      <section className="container-x grid gap-16 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-4">
          <Reveal>
            <div className="sticky top-32 space-y-6">
              <div className="border-t border-ink-700 pt-4">
                <p className="eyebrow">Location</p>
                <p className="mt-2 text-sm text-bone">{profile.location}</p>
              </div>
              <div className="border-t border-ink-700 pt-4">
                <p className="eyebrow">Education</p>
                <p className="mt-2 text-sm text-bone">{profile.education}</p>
                <p className="mt-1 text-sm text-ash">{profile.matriculation}</p>
              </div>
              <div className="border-t border-ink-700 pt-4">
                <p className="eyebrow">Founder</p>
                <p className="mt-2 text-sm text-bone">{profile.company}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-8">
          <Reveal>
            <p className="font-display text-3xl font-medium leading-tight tracking-tight md:text-4xl">
              {profile.brandLine}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-12 space-y-6 text-base leading-relaxed text-ash md:text-lg">
              <p>
                I am Anwar Abbas, from Dera Allah Yar in Jaffarabad, Balochistan. I am in Grade 11, studying ICS
                — Intermediate in Computer Science — and I build software alongside it. I completed matriculation
                with a 94% result, which was the point where computing stopped being a subject and became a
                direction.
              </p>
              <p>
                Where I live, a lot of software that people in bigger cities take for granted simply does not
                exist locally. That is the founding frustration behind most of what I build: if a school in my
                district needs a proper platform for admissions and notices, waiting for someone else is not a
                strategy.
              </p>
              <p>
                So I learned by building. I started with interfaces, then the systems behind them: application
                structure, backends, and increasingly, AI as a component inside a working product rather than a
                demo. I founded {' '}
                <span className="text-bone">Sixora Technologies</span>, a team-led technology initiative, so that
                project work could happen under shared standards instead of one-off scripts.
              </p>
              <p>
                My approach is straightforward: start from the problem, decide what the smallest honest version
                looks like, then ship it and keep going. I would rather present something that works and states
                its limits than something polished that does not.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-14">
              <p className="eyebrow">What I think about</p>
              <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {interests.map((item) => (
                  <li key={item} className="flex items-baseline gap-3 border-b border-ink-800 pb-3 text-sm text-bone">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-crimson" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-14 border-l-2 border-crimson pl-6">
              <p className="eyebrow">Current ambition</p>
              <p className="mt-3 text-base leading-relaxed text-bone md:text-lg">
                Build products that are genuinely useful at scale — starting with NOVA, a personal AI assistant
                designed to run locally and across platforms — and keep Sixora Technologies growing into a team
                that delivers real work for real clients.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-14 flex flex-wrap gap-3">
              <ArrowLink to="/projects">See what I have built</ArrowLink>
              <ArrowLink to="/journey" variant="outline">The timeline</ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
