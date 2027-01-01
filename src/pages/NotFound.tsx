import { Seo } from '../components/Seo';
import { ArrowLink } from '../components/ui/ArrowLink';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found — Anwar Abbas" description="This page could not be found." path="/404" />
      <section className="container-x py-32">
        <p className="eyebrow">Error 404</p>
        <h1 className="display-lg mt-6">This page went missing.</h1>
        <p className="mt-6 max-w-md text-base text-ash">
          The address may be outdated, or the page was moved. The work is still where you left it.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ArrowLink to="/">Back home</ArrowLink>
          <ArrowLink to="/projects" variant="outline">Projects</ArrowLink>
        </div>
      </section>
    </>
  );
}
