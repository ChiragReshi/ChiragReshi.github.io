export interface SkillItem {
  name: string;
  description: string;
  primary?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  accent: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'automation',
    title: 'Automation',
    summary: 'Core daily tools for building maintainable web, mobile, and BDD test suites.',
    accent: '#7AA2F7',
    items: [
      { name: 'Selenium', description: 'Web UI automation and cross-browser test suites.', primary: true },
      { name: 'Appium', description: 'Mobile application automation workflows.', primary: true },
      { name: 'Cucumber', description: 'Readable Gherkin feature files and step definitions.', primary: true },
      { name: 'BDD', description: 'Behavior-driven scenarios shared across QA and engineering.', primary: true },
      { name: 'Test Framework Development', description: 'Modular architecture and reusable test utilities.', primary: true },
      { name: 'JMeter', description: 'Exposure to performance and load testing workflows.' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    summary: 'Object-oriented and scripting languages used for automation and backend engineering.',
    accent: '#BB9AF7',
    items: [
      { name: 'Java', description: 'Primary language for automation frameworks and microservices.', primary: true },
      { name: 'Python', description: 'Scripting, ML exploration, and analytical tasks.' },
      { name: 'C#', description: 'Supplementary programming experience.' },
      { name: 'C++', description: 'Computer science fundamentals and problem solving.' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    summary: 'Developer background supporting API reasoning, debugging, and system reliability.',
    accent: '#7DCFFF',
    items: [
      { name: 'Spring Boot', description: 'Java backend service development and debugging.', primary: true },
      { name: 'Java Microservices', description: 'Production service development experience at Quark.' },
      { name: 'REST APIs', description: 'Endpoint verification, integration testing, and contracts.' },
    ],
  },
  {
    id: 'cloud-delivery',
    title: 'Cloud & Delivery',
    summary: 'Collaborative delivery practices and foundational cloud knowledge.',
    accent: '#9ECE6A',
    items: [
      { name: 'Git', description: 'Version control, branching, and pull-request workflows.', primary: true },
      { name: 'Agile', description: 'Iterative sprint collaboration with product and dev teams.', primary: true },
      { name: 'CI/CD', description: 'Automated verification integrated into release pipelines.' },
      { name: 'AWS', description: 'AWS Academy Graduate – Cloud Foundations.' },
      { name: 'Google Cloud', description: 'Architecting with Google Compute Engine specialization.' },
    ],
  },
];
