import { useState, type FormEvent } from 'react';
import { Seo } from '../components/Seo';
import { profile } from '../data/profile';
import {
  BUDGETS,
  CATEGORIES,
  emptyDraft,
  hasErrors,
  validateContact,
  type ContactDraft,
  type ContactErrors,
} from '../lib/contactValidation';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
  const [draft, setDraft] = useState<ContactDraft>(emptyDraft);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [failure, setFailure] = useState<string>('');

  const update = <K extends keyof ContactDraft>(key: K, value: ContactDraft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateContact(draft);
    setErrors(found);
    if (hasErrors(found)) {
      setStatus('idle');
      return;
    }

    setStatus('submitting');
    setFailure('');

    try {
      // Delivery endpoint is intentionally not wired to a provider in this build.
      // See README "Contact form integration" for the two supported options.
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      });
      if (!res.ok) throw new Error(`Request failed with ${res.status}`);
      setStatus('success');
      setDraft(emptyDraft);
    } catch {
      setStatus('error');
      setFailure(
        'This form is not connected to a delivery service yet, so your message was not sent. Please email me directly instead.',
      );
    }
  };

  const fieldError = (key: keyof ContactDraft) =>
    errors[key] ? (
      <p id={`${key}-error`} role="alert" className="mt-2 font-mono text-[11px] text-crimson-soft">
        {errors[key]}
      </p>
    ) : null;

  return (
    <>
      <Seo
        title="Contact — Anwar Abbas"
        description="Start a project conversation with Anwar Abbas — web development, application development, AI and automation."
        path="/contact"
      />

      <header className="container-x border-b border-ink-800 pb-16 pt-16 md:pb-24 md:pt-24">
        <p className="eyebrow">Contact</p>
        <h1 className="display-lg mt-6 max-w-3xl">
          Tell me about the <span className="text-crimson">idea.</span>
        </h1>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-ash">
          I read everything. If the project fits what I do, I will reply with concrete next steps rather than a
          generic pitch.
        </p>
      </header>

      <section className="container-x grid gap-14 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-8">
          {status === 'success' ? (
            <div role="status" className="border border-crimson/40 bg-ink-900 p-8">
              <p className="eyebrow text-crimson">Received</p>
              <h2 className="display-md mt-4">Thank you — I&apos;ll be in touch.</h2>
              <p className="mt-4 text-sm leading-relaxed text-ash">
                Your message was submitted successfully. I usually reply within a couple of days.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-bone underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="space-y-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="eyebrow block">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={draft.name}
                    onChange={(e) => update('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className="mt-3 w-full border-b border-ink-600 bg-transparent py-3 text-base text-bone outline-none transition-colors focus:border-crimson"
                  />
                  {fieldError('name')}
                </div>

                <div>
                  <label htmlFor="email" className="eyebrow block">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={draft.email}
                    onChange={(e) => update('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className="mt-3 w-full border-b border-ink-600 bg-transparent py-3 text-base text-bone outline-none transition-colors focus:border-crimson"
                  />
                  {fieldError('email')}
                </div>
              </div>

              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="category" className="eyebrow block">
                    Project category
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={draft.category}
                    onChange={(e) => update('category', e.target.value)}
                    aria-invalid={Boolean(errors.category)}
                    aria-describedby={errors.category ? 'category-error' : undefined}
                    className="mt-3 w-full border-b border-ink-600 bg-ink-950 py-3 text-base text-bone outline-none transition-colors focus:border-crimson"
                  >
                    <option value="">Select a category</option>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  {fieldError('category')}
                </div>

                <div>
                  <label htmlFor="budget" className="eyebrow block">
                    Budget range <span className="normal-case tracking-normal">(optional)</span>
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={draft.budget}
                    onChange={(e) => update('budget', e.target.value)}
                    className="mt-3 w-full border-b border-ink-600 bg-ink-950 py-3 text-base text-bone outline-none transition-colors focus:border-crimson"
                  >
                    <option value="">Select a range</option>
                    {BUDGETS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="eyebrow block">
                  Project description
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={draft.message}
                  onChange={(e) => update('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  placeholder="What are you building, and what does done look like?"
                  className="mt-3 w-full resize-y border-b border-ink-600 bg-transparent py-3 text-base text-bone placeholder:text-ash/60 outline-none transition-colors focus:border-crimson"
                />
                {fieldError('message')}
              </div>

              {status === 'error' && (
                <div role="alert" className="border border-crimson/50 bg-ink-900 p-5">
                  <p className="text-sm leading-relaxed text-bone">{failure}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-3 rounded-full bg-bone px-7 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-950 transition-colors hover:bg-crimson hover:text-bone disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'submitting' ? 'Sending…' : 'Send message'}
                  <span aria-hidden="true">→</span>
                </button>
                <p className="text-xs text-ash">
                  Prefer email? <a className="link-underline text-bone" href={`mailto:${profile.email}`}>{profile.email}</a>
                </p>
              </div>
            </form>
          )}
        </div>

        <aside className="md:col-span-4">
          <div className="space-y-8">
            <div className="border-t border-ink-700 pt-4">
              <p className="eyebrow">Email</p>
              <a href={`mailto:${profile.email}`} className="link-underline mt-2 inline-block text-sm text-bone">
                {profile.email}
              </a>
            </div>
            <div className="border-t border-ink-700 pt-4">
              <p className="eyebrow">Based in</p>
              <p className="mt-2 text-sm text-bone">{profile.location}</p>
            </div>
            <div className="border-t border-ink-700 pt-4">
              <p className="eyebrow">Good fit</p>
              <ul className="mt-3 space-y-2 text-sm text-ash">
                <li>Web platforms and applications</li>
                <li>AI and automation workflows</li>
                <li>Product collaboration</li>
              </ul>
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
