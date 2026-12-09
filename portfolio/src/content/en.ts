import { stackGroups } from './shared'
import type { Content } from './types'

export const en: Content = {
  locale: 'en-GB',
  profile: {
    role: 'Junior Backend Engineer',
    availableNote: 'Open to opportunities',
    taglines: ['Backend Developer', 'Java & Spring Boot', 'Microservices & REST APIs', 'Kubernetes & monitoring'],
    intro: [
      'I work as a junior backend developer at Kinguin, building and maintaining server-side applications - REST APIs and distributed systems in Java and Spring Boot, with MongoDB on the data side.',
      "The other half of the job matters just as much to me: deploying and scaling on Kubernetes, keeping systems stable and bugs short-lived, monitoring and alerting with Prometheus and Grafana. My academic track points the same way - an engineer's degree in computer science, then a master's in cloud technologies and DevOps.",
    ],
    metrics: [
      { value: '2', unit: 'yrs', label: 'in commercial backend' },
      { value: 'B2', unit: '', label: 'English at work' },
    ],
    work: [
      {
        company: 'Kinguin',
        meta: 'Contract',
        location: 'Remote',
        period: 'Aug 2024 / now',
        roles: [
          {
            title: 'Junior Backend Developer',
            period: 'Feb 2025 / now',
            summary: '',
            points: [
              'Develop and maintain distributed microservices for a high-traffic e-commerce platform.',
              'Design and implement RESTful APIs with versioning, consistent contracts and error handling.',
              'Improve application security by fixing vulnerabilities and implementing authorization and resource-ownership checks.',
              'Integrate with third-party providers and take part in migrations to their new API versions.',
              'Investigate production incidents with Grafana and Prometheus, including memory issues in Kubernetes, and write root-cause analyses and remediation plans.',
              'Build metrics and dashboards to monitor business processes.',
            ],
          },
          {
            title: 'Intern Backend Developer',
            period: 'Aug 2024 / Feb 2025',
            summary: '',
            points: [
              'Onboarding into the company and the way its teams work.',
              'Support with software development.',
            ],
          },
        ],
        stack: ['Java', 'Spring Framework', 'MongoDB', 'TypeScript', 'React', 'Prometheus', 'Grafana', 'Docker', 'K8s', 'Helm'],
      },
      {
        company: 'Ideo Software',
        meta: 'Internship',
        location: 'Rzeszów, hybrid',
        period: 'Feb 2024 / Mar 2024',
        roles: [
          {
            title: 'Junior .NET Developer',
            period: 'Feb 2024 / Mar 2024',
            summary:
              'Student internship. Work on an internal microservice-based project.',
            points: [],
          },
        ],
        stack: ['C#', 'ASP.NET'],
      },
      {
        company: 'Ideo Sp. z o.o.',
        meta: 'Internship',
        location: 'Rzeszów, hybrid',
        period: 'Jul 2023',
        roles: [
          {
            title: 'Junior .NET Developer',
            period: 'Jul 2023',
            summary:
              'One-month graduate internship. Work on updating the company internal software.',
            points: [],
          },
        ],
        stack: ['Vue.js', '.NET'],
      },
    ],
    education: [
      {
        school: 'University of Information Technology and Management in Rzeszów',
        degree: "Master's degree",
        field: 'Computer Software Engineering - Cloud Technologies and DevOps',
        period: 'Apr 2025 / Jul 2026',
      },
      {
        school: 'University of Rzeszów',
        degree: "Engineer's degree",
        field: 'Computer Software Engineering',
        period: 'Oct 2021 / Feb 2025',
      },
    ],
    projects: [
      {
        name: 'JobDeck',
        year: '2026',
        summary:
          'A private, single-user job application tracker. Offers move across a Kanban board through recruitment stages, with the full status history kept, and each offer links to the CV that was sent. CVs live in your own Google Drive, which the app reaches with the narrow drive.file scope only. A FastAPI back-end with PostgreSQL serves a React front-end in Polish and English.',
        stack: ['Python 3.12', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
        href: 'https://github.com/Kamil-Matusz/JobDeck',
      },
      {
        name: 'PetroTrend',
        year: '2026',
        summary:
          'A full-stack app for tracking fuel prices (ON, PB95, PB98, LPG) over time, with a dashboard styled after a roadside station price sign. A Spring Boot REST API stores daily readings in PostgreSQL, and the React front-end shows trend charts and a searchable table. As an installable PWA it lets you add readings offline and send them later.',
        stack: ['Java 25', 'Spring Boot', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'Azure'],
        href: 'https://github.com/Kamil-Matusz/PetroTrend',
      },
      {
        name: 'CertiBlock',
        year: '2025-2026',
        summary:
          'The research part of my MSc thesis. A microservice system comparing how efficiently Ethereum and Polygon handle registration and verification of digital certificates. It collects transaction time and cost metrics and visualises the comparison live.',
        stack: ['.NET 9', 'C#', 'PostgreSQL', 'MongoDB', 'RabbitMQ', 'InfluxDB', 'React', 'Docker'],
        href: 'https://github.com/Kamil-Matusz/CertiBlock',
      },
      {
        name: 'Asklepios',
        year: '2024-2025',
        summary:
          'My BEng thesis. A system supporting the daily work of medical facilities: patient records, test results, surgery and operating room scheduling and outpatient clinic operations, with access split by staff role.',
        stack: ['.NET 7', 'C#', 'EF Core', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Hangfire', 'Vue', 'Docker'],
        href: 'https://github.com/Kamil-Matusz/Asklepios',
      },
      {
        name: 'Shot Blasting Machines',
        year: '2024',
        summary:
          'A university team project run in Scrum. A desktop application for a shot blasting machine manufacturer: orders and their personalisation, the production workflow with quality testing, warehouse stock, invoices and task lists.',
        stack: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'Vue', 'TypeScript', 'Electron'],
        href: 'https://github.com/Kamil-Matusz/Shot-Blasting-Machines',
      },
    ],
    stack: [
      { group: 'Back-end', items: stackGroups.backend },
      { group: 'Front-end', items: stackGroups.frontend },
      { group: 'Containers', items: stackGroups.containers },
      { group: 'Cloud', items: stackGroups.cloud },
      { group: 'Databases', items: stackGroups.databases },
    ],
    certifications: [
      {
        name: 'Microsoft Certified: Azure Fundamentals',
        code: 'AZ-900',
        issuer: 'Microsoft',
        icon: 'azure',
        issued: 'November 2023',
        skills: ['Cloud concepts', 'Azure architecture and services', 'Azure management and governance'],
        badge: 'https://learn.microsoft.com/en-us/media/learn/certification/badges/microsoft-certified-fundamentals-badge.svg',
        href: 'https://learn.microsoft.com/en-us/users/kamilmatusz-6173/credentials/84ab5830d1b8a97e',
      },
    ],
  },
  nav: {
    home: { path: '', label: 'Home' },
    experience: { path: 'experience', label: 'Experience' },
    education: { path: 'education', label: 'Education' },
    projects: { path: 'projects', label: 'Projects' },
    stack: { path: 'stack', label: 'Stack' },
    contact: { path: 'contact', label: 'Contact' },
  },
  pages: {
    experience: {
      title: 'Experience',
      lead: 'Where I have worked and what I did there.',
    },
    education: {
      title: 'Education',
      lead: 'Where I studied and what I studied there.',
    },
    projects: {
      title: 'Projects',
      lead: 'Things built outside working hours, and what they taught me.',
    },
    stack: {
      title: 'Stack',
      lead: 'Tools and technologies used.',
    },
    contact: {
      title: 'Contact',
      lead: 'Email is fastest. I reply within one business day.',
    },
  },
  ui: {
    siteTitle: 'Kamil Matusz - Backend Engineer',
    skip: 'Skip to content',
    nav: 'Navigation',
    language: 'Language',
    hello: 'Hi there!',
    iam: "I'm",
    menu: 'Menu',
    backToTop: 'Back to top',
    builtWith: 'Built with React + Vite',
    next: 'Next',
    about: 'About',
    certifications: 'Certifications',
    issuedBy: 'Issued by',
    verify: 'Verify credential',
    back: 'Back',
    home: 'Home page',
    notFoundLead: 'This page is not here. Head back to the start or take a look at the projects.',
  },
}
