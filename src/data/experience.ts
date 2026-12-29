export interface ExperienceRole {
  title: string;
  period: string;
  type: 'Full-time' | 'Internship';
  highlights: string[];
  tags: string[];
}

export interface ExperienceCompany {
  company: string;
  location: string;
  tenure: string;
  accent: 'blue' | 'purple';
  roles: ExperienceRole[];
}

export const experience: ExperienceCompany[] = [
  {
    company: 'Stryker',
    location: 'Gurugram, Haryana, India',
    tenure: 'July 2024 – Present',
    accent: 'blue',
    roles: [
      {
        title: 'Software Test Engineer',
        period: 'June 2026 – Present',
        type: 'Full-time',
        highlights: [
          'Build and enhance web and mobile automation frameworks.',
          'Maintain automated test suites using Selenium and Appium.',
          'Apply BDD practices to make test scenarios understandable and maintainable.',
          'Collaborate with developers and product teams in Agile environments.',
        ],
        tags: ['Selenium', 'Appium', 'BDD', 'Cucumber', 'Java'],
      },
      {
        title: 'Post Graduate Engineering Trainee',
        period: 'June 2025 – June 2026',
        type: 'Full-time',
        highlights: [
          'Contributed to internal automation framework enhancements.',
          'Supported web and mobile testing workflows.',
          'Gained practical experience with release cycles and quality engineering.',
        ],
        tags: ['Automation', 'Web & Mobile QA', 'Java', 'BDD'],
      },
      {
        title: 'Intern',
        period: 'July 2024 – June 2025',
        type: 'Internship',
        highlights: [
          'Supported automation and software verification activities.',
          'Gained hands-on experience with testing workflows.',
        ],
        tags: ['QA Workflows', 'JMeter', 'Agile'],
      },
    ],
  },
  {
    company: 'Quark Software Inc.',
    location: 'Punjab, India',
    tenure: 'April 2022 – November 2022',
    accent: 'purple',
    roles: [
      {
        title: 'SDE 1',
        period: 'July 2022 – November 2022',
        type: 'Full-time',
        highlights: [
          'Worked on Java-based microservices.',
          'Developed, debugged, documented, and tested backend functionality.',
          'Collaborated with senior engineers on software development tasks.',
        ],
        tags: ['Java', 'Spring Boot', 'Microservices', 'REST APIs'],
      },
      {
        title: 'Research and Development Intern',
        period: 'April 2022 – June 2022',
        type: 'Internship',
        highlights: [
          'Developed small applications and supported debugging and testing.',
          'Worked with the team’s development frameworks.',
        ],
        tags: ['Java', 'Debugging', 'Backend'],
      },
    ],
  },
];
