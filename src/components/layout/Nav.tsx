import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navItems } from '../../lib/site';

export function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink-800/80 bg-ink-950/80 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <Link to="/" className="group flex items-center gap-3" aria-label="Anwar Abbas — home">
          <span className="flex h-8 w-8 items-center justify-center bg-crimson font-display text-sm font-bold text-bone">
            AA
          </span>
          <span className="hidden font-display text-[15px] font-semibold tracking-tight sm:block">
            Anwar Abbas
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-200 ${
                  isActive ? 'text-bone' : 'text-ash hover:text-bone'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-2 left-0 h-px w-full bg-crimson"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden rounded-full border border-ink-600 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors hover:border-crimson hover:text-crimson md:inline-block"
          >
            Start a project
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span
              className={`h-px w-5 bg-bone transition-transform duration-300 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
            />
            <span
              className={`h-px w-5 bg-bone transition-transform duration-300 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-ink-800 bg-ink-950 lg:hidden"
        >
          <nav aria-label="Mobile" className="container-x flex flex-col py-4">
            {navItems.map((item, i) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-baseline justify-between border-b border-ink-800 py-5 font-display text-2xl font-semibold tracking-tight transition-colors ${
                    isActive ? 'text-crimson' : 'text-bone'
                  }`
                }
              >
                {item.label}
                <span className="font-mono text-[11px] text-ash">0{i + 1}</span>
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-bone px-6 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-950"
            >
              Start a project
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
