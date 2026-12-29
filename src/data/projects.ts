export type ProjectVisualType = 'movies' | 'portfolio' | 'profile';

export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  details: string[];
  tags: string[];
  visual: ProjectVisualType;
  published: boolean;
  repoUrl?: string;
  demoUrl?: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio',
    shortDescription:
      'Responsive portfolio presenting QA automation experience, technical skills, achievements, and selected work.',
    details: [
      'Built a responsive React and TypeScript portfolio for professional experience and selected work.',
      'Added interactive project details, a simulated console, and an animated automation pipeline.',
      'Designed the page with accessible motion controls and reduced-motion support.',
    ],
    tags: ['React', 'TypeScript', 'Motion'],
    visual: 'portfolio',
    published: true,
    repoUrl: 'https://github.com/ChiragReshi/ChiragReshi.github.io',
  },
  {
    id: 'github-profile',
    title: 'GitHub Profile README',
    shortDescription:
      'Animated profile README highlighting QA experience, technical skills, education, achievements, and selected projects.',
    details: [
      'Created a profile landing page with animated SVG sections for the tech stack, test runs, and experience.',
      'Summarized certifications, education, work history, and selected project work in one place.',
    ],
    tags: ['Markdown', 'SVG', 'GitHub'],
    visual: 'profile',
    published: true,
    repoUrl: 'https://github.com/ChiragReshi/ChiragReshi',
  },
  {
    id: 'movies-recommendation-system',
    title: 'Movies Recommendation System',
    shortDescription:
      'Content-based movie recommendation system exploring similarity matching to surface relevant film suggestions.',
    details: [
      'Built a content-based recommender that compares movie metadata to surface similar films.',
      'Structured the project cleanly for reproducible exploration and future improvements.',
    ],
    tags: ['Python', 'Machine Learning', 'Recommendation System'],
    visual: 'movies',
    published: true,
    repoUrl: 'https://github.com/ChiragReshi/Movies-Recommendation-System',
  },
];

export const publishedProjects = projects.filter((p) => p.published).slice(0, 3);
