import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';
import { navItems } from '../../lib/site';

export function Footer() {
  return (
    <footer className="border-t border-ink-800 bg-ink-950">
      <div className="container-x py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="eyebrow">Let&apos;s build something</p>
            <h2 className="display-md mt-5 max-w-md">
              Have an idea worth building?
            </h2>
            <a
              href={`mailto:${profile.email}`}
              className="link-underline mt-6 inline-block font-display text-xl font-semibold tracking-tight md:text-2xl"
            >
              {profile.email}
            </a>
          </div>

          <div>
            <p className="eyebrow">Navigate</p>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-ash transition-colors hover:text-bone"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Elsewhere</p>
            <ul className="mt-5 space-y-3">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                    className="text-sm text-ash transition-colors hover:text-bone"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 text-sm text-ash">{profile.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-ink-800 pt-8 text-[11px] text-ash sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono uppercase tracking-[0.2em]">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono uppercase tracking-[0.2em]">
            Built from scratch · React · TypeScript · Three.js
          </p>
        </div>
      </div>
    </footer>
  );
}
