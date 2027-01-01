export interface Milestone {
  id: string;
  phase: string;
  title: string;
  description: string;
  marker: string;
}

export const milestones: Milestone[] = [
  {
    id: 'school',
    phase: 'School',
    title: 'Schooling in Dera Allah Yar',
    description:
      'Studied in Dera Allah Yar, Jaffarabad, Balochistan — where access to technology meant building things yourself.',
    marker: '01',
  },
  {
    id: 'matric',
    phase: 'Matriculation',
    title: 'Matriculation with 94%',
    description:
      'Completed matriculation with a 94% result, the point at which computing stopped being a subject and started being a direction.',
    marker: '02',
  },
  {
    id: 'ics',
    phase: 'ICS',
    title: 'Entry into ICS (Grade 11)',
    description:
      'Chose Intermediate in Computer Science — the formal route into programming, and the structure around self-directed building.',
    marker: '03',
  },
  {
    id: 'development',
    phase: 'Engineering',
    title: 'Learning software development',
    description:
      'Moved from tutorials to real interfaces: component architecture, responsive layout, state, and the discipline of shipping a working page.',
    marker: '04',
  },
  {
    id: 'sixora',
    phase: 'Founding',
    title: 'Founding Sixora Technologies',
    description:
      'Founded a team-led technology initiative with a public portfolio, shared standards and a project process that begins with the problem.',
    marker: '05',
  },
  {
    id: 'projects',
    phase: 'Building',
    title: 'Building practical projects',
    description:
      'Shipped real platforms — most visibly a school platform used for admissions, notices and achievements in the district.',
    marker: '06',
  },
  {
    id: 'ai',
    phase: 'AI & automation',
    title: 'Exploring AI and automation',
    description:
      'Started treating AI as infrastructure: provider interfaces, staged pipelines, and workflows where each step can be inspected.',
    marker: '07',
  },
  {
    id: 'nova',
    phase: 'Now',
    title: 'Developing NOVA',
    description:
      'Building an all-in-one personal AI assistant for web, desktop and Android — architecting the system before the surface.',
    marker: '08',
  },
];
