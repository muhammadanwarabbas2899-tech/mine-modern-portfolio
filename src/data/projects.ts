export type ProjectStatus = 'Live' | 'In development' | 'Active experiment';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  category: string;
  year: string;
  status: ProjectStatus;
  summary: string;
  problem: string;
  approach: string;
  progress: string;
  technologies: string[];
  links: ProjectLink[];
  accent: 'crimson' | 'bone' | 'ash' | 'grid';
  credit: string;
  artwork: string;
}

export const projects: Project[] = [
  {
    slug: 'sixora-technologies',
    index: '01',
    title: 'Sixora Technologies',
    category: 'Technology initiative',
    year: '2026',
    status: 'Live',
    summary:
      'A team-led technology initiative exploring digital services, web and application development, and practical technology projects.',
    problem:
      'Small organisations and early founders in the region need credible digital work — websites, tools and product thinking — without access to large agencies.',
    approach:
      'Founded Sixora Technologies as a collaborative team structure: shared design standards, a public portfolio site, and a project process that starts from the problem rather than the template.',
    progress:
      'The organisation is active as a team-led initiative. The public portfolio site is live; client work is presented only where it genuinely exists.',
    technologies: ['React', 'TypeScript', 'Web development', 'Application development'],
    links: [
      { label: 'Website', href: 'https://portfolio.sixoratechnologies.wuaze.com/' },
      { label: 'GitHub', href: 'https://github.com/muhammadanwarabbas2899-tech/team-portfolio' },
    ],
    accent: 'crimson',
    credit: 'Founder & CEO — Anwar Abbas',
    artwork: 'radial',
  },
  {
    slug: 'dawn-public-school',
    index: '02',
    title: 'Dawn Public School',
    category: 'Education platform',
    year: '2026',
    status: 'Live',
    summary:
      'A digital platform for Dawn Public School in Dera Allah Yar, Balochistan — covering school information, admissions, achievements, gallery, notices and administrative management.',
    problem:
      'Parents in the district had no reliable place to find admissions information, school notices or achievements; administration was handled through informal channels.',
    approach:
      'A structured, parent-facing platform with clear information architecture: admissions as a guided path, achievements presented as verified records, and an administrative layer for notices and content updates.',
    progress:
      'Deployed and publicly reachable. The achievement record states that six batches have passed, with more than 100 students studying in various BRCs and cadet colleges across Pakistan. No student data or administrative credentials are published.',
    technologies: ['Web platform', 'Content management', 'Responsive design', 'Static hosting'],
    links: [{ label: 'Website', href: 'https://dawn-public-school.pages.dev/' }],
    accent: 'bone',
    credit: 'Developed for Dawn Public School, Dera Allah Yar',
    artwork: 'columns',
  },
  {
    slug: 'notreal-ai',
    index: '03',
    title: 'NotReal-AI',
    category: 'AI content automation',
    year: '2026',
    status: 'Active experiment',
    summary:
      'An AI-assisted YouTube content automation initiative exploring research, scriptwriting, narration, visual generation, video editing, rendering and publishing workflows.',
    problem:
      'Producing consistent video content requires many chained disciplines — research, writing, voice, visuals, editing, rendering and publishing — each with its own tooling.',
    approach:
      'Rather than treating generation as one prompt, the experiment decomposes the pipeline into stages, with each stage producing an inspectable artefact that a human can review before the next runs.',
    progress:
      'Actively being explored. End-to-end autonomous publishing is not claimed as complete — stages are being tested individually and the publishing step remains a workflow question, not a finished feature.',
    technologies: ['AI-assisted scripting', 'Text-to-speech', 'Image generation', 'Video pipelines'],
    links: [],
    accent: 'ash',
    credit: 'Personal experiment',
    artwork: 'bands',
  },
  {
    slug: 'nova',
    index: '04',
    title: 'NOVA',
    category: 'Personal AI assistant',
    year: '2026 — present',
    status: 'In development',
    summary:
      'An all-in-one personal AI assistant in development, intended for Android, web and desktop — focused on intelligent assistance, research, productivity, development support and workflow automation.',
    problem:
      'Personal AI tools are usually fragmented: a chat window, a separate notes app, a separate automation tool. Getting a single assistant that remembers context across platforms is still hard, and most options assume paid APIs.',
    approach:
      'A modular monorepo: React + TypeScript client, a Python FastAPI service layer, a configurable model-provider interface (local-first via open-source models), modular long-term memory, and voice input and output processed locally wherever possible. Consequential actions require explicit approval.',
    progress:
      'In active development. The architecture, model-provider abstraction, memory layer and core service are being built first; the product is not a finished commercial application and is presented as an ongoing build.',
    technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'Local AI models', 'Cross-platform clients'],
    links: [],
    accent: 'grid',
    credit: 'Personal product build',
    artwork: 'grid',
  },
];

export const getProject = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);
