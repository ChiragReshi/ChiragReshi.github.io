export const profile = {
  name: 'Chirag Reshi',
  monogram: 'CR',
  greeting: 'HELLO, WORLD',
  roleHeadline: 'Software Test Engineer & SDET',
  titles: ['Software Test Engineer', 'QA Automation Engineer', 'SDET'],
  heroTagline:
    'I build reliable automation frameworks and bring a developer’s mindset to software quality.',
  company: 'Stryker',
  location: 'Gurugram, Haryana, India',
  email: 'chiragreshi@gmail.com',
  github: 'https://github.com/ChiragReshi',
  githubUsername: 'ChiragReshi',
  linkedin: 'https://www.linkedin.com/in/chirag-reshi-295915169',
  // Set to true only when you want to display an open-to-opportunities indicator
  showAvailability: false,
  availabilityLabel: 'Open to SDET & QA Automation collaborations',
  // Place your actual resume at public/resume.pdf and flip this to true
  hasResume: false,
  resumePath: `${import.meta.env.BASE_URL}resume.pdf`,
  // Place a licensed instrumental track at public/audio/ambient.mp3 and flip this to true
  hasAudio: false,
  audioPath: `${import.meta.env.BASE_URL}audio/ambient.mp3`,
  audioTitle: 'Late-Night Test Suite',
  audioSubtitle: 'Minimal Electronic · Instrumental',
  summary: [
    'I am a Software Test Engineer at Stryker with a development background in Java microservices. I build and enhance automation frameworks for web and mobile applications using Selenium, Appium, BDD, Java, and Spring Boot.',
    'Because I started on the backend development side, I approach quality engineering with an eye toward maintainable architecture, readable test design, and dependable release workflows.',
    'Outside of daily test automation, I care about Agile collaboration, performance testing fundamentals with JMeter, and continuously improving software reliability across the full development lifecycle.',
  ],
  codeCard: [
    { key: 'role', value: '"Software Test Engineer"' },
    { key: 'company', value: '"Stryker"' },
    { key: 'focus', value: '["QA Automation", "SDET"]' },
    { key: 'languages', value: '["Java", "Python", "C#"]' },
    { key: 'tools', value: '["Selenium", "Appium", "Cucumber"]' },
    { key: 'mindset', value: '"Build reliable systems"' },
  ],
  education: [
    {
      degree: 'Master of Engineering in Computer Science',
      institution: 'Thapar Institute of Engineering & Technology',
      period: 'August 2023 – July 2025',
    },
    {
      degree: 'Bachelor of Engineering in Computer Science',
      institution: 'Model Institute of Engineering and Technology',
      period: '2018 – 2022',
    },
  ],
  achievement: {
    title: 'Best Practices Award — SGTC Software Verification Roadshow',
    organization: 'Stryker',
    url: 'https://lnkd.in/p/gQctayyr',
    description:
      'Team win in the Best Practices category recognizing collaborative engineering and disciplined software verification approaches.',
  },
  certifications: [
    {
      name: 'AWS Academy Graduate – AWS Academy Cloud Foundations',
      issuer: 'Amazon Web Services',
      url: 'https://www.credly.com/badges/6831d178-c9b8-43d9-b68f-9b6b6f3066e0',
    },
    {
      name: 'Architecting with Google Compute Engine Specialization',
      issuer: 'Coursera / Google Cloud',
    },
    {
      name: 'Cloud Computing',
      issuer: 'NPTEL',
    },
    {
      name: 'The Joy of Computing Using Python',
      issuer: 'NPTEL',
    },
  ],
  navItems: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ],
} as const;
