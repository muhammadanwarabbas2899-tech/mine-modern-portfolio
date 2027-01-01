import { describe, expect, it } from 'vitest';
import { getProject, projects } from '../data/projects';

describe('project data', () => {
  it('exposes the four documented projects with unique slugs', () => {
    expect(projects).toHaveLength(4);
    const slugs = new Set(projects.map((p) => p.slug));
    expect(slugs.size).toBe(projects.length);
  });

  it('gives every project a distinct artwork variant', () => {
    const variants = new Set(projects.map((p) => p.artwork));
    expect(variants.size).toBe(projects.length);
  });

  it('resolves a project by slug and returns undefined for an unknown one', () => {
    expect(getProject('nova')?.title).toBe('NOVA');
    expect(getProject('does-not-exist')).toBeUndefined();
  });

  it('keeps the verified external links for Sixora and Dawn Public School', () => {
    const sixora = getProject('sixora-technologies');
    const school = getProject('dawn-public-school');
    expect(sixora?.links.map((l) => l.href)).toContain('https://portfolio.sixoratechnologies.wuaze.com/');
    expect(sixora?.links.map((l) => l.href)).toContain(
      'https://github.com/muhammadanwarabbas2899-tech/team-portfolio',
    );
    expect(school?.links[0].href).toBe('https://dawn-public-school.pages.dev/');
  });

  it('does not claim live links for NotReal-AI or NOVA', () => {
    expect(getProject('notreal-ai')?.links).toEqual([]);
    expect(getProject('nova')?.links).toEqual([]);
  });

  it('states an honest status for each project', () => {
    expect(getProject('sixora-technologies')?.status).toBe('Live');
    expect(getProject('dawn-public-school')?.status).toBe('Live');
    expect(getProject('notreal-ai')?.status).toBe('Active experiment');
    expect(getProject('nova')?.status).toBe('In development');
  });
});
