export type Evidence = 'Demonstrated' | 'Familiar' | 'Learning' | 'Exploring';

export interface Capability {
  name: string;
  evidence: Evidence;
  note: string;
}

export interface CapabilityGroup {
  id: string;
  title: string;
  intro: string;
  capabilities: Capability[];
}

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: 'development',
    title: 'Development',
    intro: 'Building interfaces and services that hold up in real use.',
    capabilities: [
      {
        name: 'Frontend development',
        evidence: 'Demonstrated',
        note: 'Component-driven interfaces in React and TypeScript with responsive layout and motion.',
      },
      {
        name: 'Backend development',
        evidence: 'Familiar',
        note: 'Service layers and APIs, including a FastAPI backend for NOVA.',
      },
      {
        name: 'Web applications',
        evidence: 'Demonstrated',
        note: 'Multi-page and routed applications for Dawn Public School and Sixora Technologies.',
      },
      {
        name: 'Application development',
        evidence: 'Learning',
        note: 'Cross-platform client work for NOVA across web, desktop and Android.',
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI and Automation',
    intro: 'Using models as components in a system, not as a demo.',
    capabilities: [
      {
        name: 'AI-assisted development',
        evidence: 'Demonstrated',
        note: 'Applied in day-to-day building and in the NotReal-AI content pipeline experiments.',
      },
      {
        name: 'AI agents',
        evidence: 'Learning',
        note: 'Permission-based tool architecture and provider abstraction in NOVA.',
      },
      {
        name: 'Workflow automation',
        evidence: 'Familiar',
        note: 'Staged pipelines where each step produces a reviewable artefact.',
      },
      {
        name: 'Intelligent applications',
        evidence: 'Learning',
        note: 'Memory, retrieval and streaming responses inside a larger product surface.',
      },
    ],
  },
  {
    id: 'creative',
    title: 'Creative Technology',
    intro: 'Interface work where craft and engineering meet.',
    capabilities: [
      {
        name: 'Interactive interfaces',
        evidence: 'Demonstrated',
        note: 'This site and the Sixora portfolio are built around interaction, not decoration.',
      },
      {
        name: 'Motion design',
        evidence: 'Familiar',
        note: 'A consistent motion language: entrances, scroll-driven reveals and page transitions.',
      },
      {
        name: 'Digital experiences',
        evidence: 'Familiar',
        note: 'Editorial layouts, custom graphics and layered composition.',
      },
      {
        name: 'Product experimentation',
        evidence: 'Demonstrated',
        note: 'NotReal-AI and NOVA are exploratory builds with honestly stated status.',
      },
    ],
  },
];

export const evidenceLegend: { label: Evidence; meaning: string }[] = [
  { label: 'Demonstrated', meaning: 'Visible in a shipped project.' },
  { label: 'Familiar', meaning: 'Used in work, still deepening.' },
  { label: 'Learning', meaning: 'Actively studying and building with it.' },
  { label: 'Exploring', meaning: 'An interest I have not built with yet.' },
];
