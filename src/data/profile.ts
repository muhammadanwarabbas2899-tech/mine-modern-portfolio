export interface Profile {
  name: string;
  role: string;
  location: string;
  email: string;
  statement: string;
  brandLine: string;
  availability: string;
  education: string;
  matriculation: string;
  company: string;
  socials: { label: string; href: string }[];
}

export const profile: Profile = {
  name: 'Anwar Abbas',
  role: 'Technology builder · Founder, Sixora Technologies',
  location: 'Dera Allah Yar, Jaffarabad, Balochistan, Pakistan',
  email: 'sixoratechnologies@gmail.com',
  brandLine: 'A technology-driven builder turning ambitious ideas into functional digital experiences.',
  statement:
    'I explore technology, engineer digital solutions, and turn ambitious ideas into meaningful products.',
  availability: 'Open to collaboration on web, AI and product work.',
  education: 'Grade 11 — ICS (Intermediate in Computer Science)',
  matriculation: 'Matriculation — 94%',
  company: 'Sixora Technologies',
  socials: [
    { label: 'GitHub', href: 'https://github.com/muhammadanwarabbas2899-tech' },
    { label: 'Email', href: 'mailto:sixoratechnologies@gmail.com' },
  ],
};

export const interests: string[] = [
  'Full-stack web development',
  'Frontend and backend engineering',
  'Application development',
  'Artificial intelligence',
  'AI agents and automation',
  'Digital product engineering',
  'Creative technology',
  'Business and entrepreneurship',
];
