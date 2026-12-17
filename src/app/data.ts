export const profile = {
    name: 'Rivan Jarjes',
    role: 'Incoming Software Developer @ Google, A Thinking Ape · CS @ TMU',
    location: 'Toronto, ON',
    bio: [
        "I'm a Computer Science student at Toronto Metropolitan University who likes building backend and distributed systems, cloud infrastructure, and developer tooling, and has built autonomous AI agents and cloud-native services across industry and academic research.",
        "Next, I'm interning on tools and infrastructure at [A Thinking Ape](https://www.athinkingape.com) starting in January 2027, then joining Google Kubernetes Engine at [Google](https://cloud.google.com) in summer 2027.",
        "Alongside that, I'm a part-time research assistant at the University of Toronto, building [SCORE](#project-score), a learning platform used by hundreds of students. Before this, I was a software developer intern at [Geotab](https://www.geotab.com), where I worked on infrastructure.",
    ],
    links: [
        { label: 'GitHub', href: 'https://github.com/rivanjarjes' },
        { label: 'LinkedIn', href: 'https://linkedin.com/in/rivanjarjes' },
        { label: 'Email', href: 'mailto:rivanjarjes@gmail.com' },
        { label: 'Resume', href: '/resume.pdf' },
    ],
};

export interface Experience {
    company: string;
    href?: string;
    role: string;
    location: string;
    start: string;
    end: string;
    summary?: string;
    tags?: string[];
    project?: string;
}

export const experience: Experience[] = [
    {
        company: 'Google',
        href: 'https://cloud.google.com',
        role: 'Incoming Software Engineer Intern, Google Kubernetes Engine',
        location: 'Kitchener, ON',
        start: 'May 2027',
        end: 'Aug 2027',
        summary: 'Will be working on Google Kubernetes Engine (GKE) as a software engineering intern on Google Cloud.',
    },
    {
        company: 'A Thinking Ape',
        href: 'https://www.athinkingape.com',
        role: 'Incoming Software Engineer Intern, Tools & Infrastructure',
        location: 'Remote',
        start: 'Jan 2027',
        end: 'Apr 2027',
        summary: 'Will be working on tools and infrastructure as a software engineering intern.',
    },
    {
        company: 'Geotab',
        href: 'https://www.geotab.com',
        role: 'Software Developer Intern',
        location: 'Oakville, ON',
        start: 'Sep 2025',
        end: 'Dec 2026',
        tags: [
            'Autonomous AI Agents',
            'Developer Tooling',
            'Observability',
            'CI/CD',
            'Python',
            'Kubernetes',
            'Grafana',
            'Prometheus',
            '.NET',
            'React',
            'TypeScript',
        ],
    },
    {
        company: 'University of Toronto',
        href: 'https://www.utoronto.ca',
        role: 'Research Assistant, Software Engineering & Applied AI',
        location: 'Toronto, ON',
        start: 'May 2025',
        end: 'Present',
        project: 'SCORE',
        tags: [
            'Full-Stack',
            'Distributed Systems',
            'Event-Driven Architecture',
            'Real-Time',
            'FastAPI',
            'Next.js',
            'PostgreSQL',
            'Redis',
            'GCP Cloud Run',
            'Pub/Sub',
        ],
    },
];

export const volunteering: Experience[] = [
    {
        company: 'Metropolitan Game Studios',
        href: 'https://metropolitangamestudios.ca',
        role: 'Web Developer',
        location: 'Toronto, ON',
        start: 'Apr 2025',
        end: 'Apr 2026',
        tags: ['Web Development', 'Next.js', 'React', 'Tailwind CSS'],
    },
];

export interface Project {
    name: string;
    year: string;
    description: string;
    stack: string[];
    links: { label: string; href: string }[];
}

export const projects: Project[] = [
    {
        name: 'SCORE',
        year: '2025–Present',
        description:
            'AI-powered collaborative learning platform developed at TMU and the University of Toronto, serving 400+ students and 6 instructors. Features agent-driven activity generation, visual activity authoring, real-time classroom synchronization, and asynchronous semantic analysis of student responses using embeddings, clustering, and LLMs.',
        stack: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Google Cloud'],
        links: [{ label: 'Live', href: 'https://scorelearning.org' }],
    },
    {
        name: 'image2taxonomy',
        year: '2025',
        description:
            "Event-driven product classifier. A Rails + Sidekiq/Redis pipeline dispatches merchant images to a Go microservice hosting Qwen3-VL, constrained by a GBNF grammar generated from Shopify's product taxonomy so it only returns schema-valid categories.",
        stack: ['Ruby on Rails', 'Go', 'Redis', 'Sidekiq'],
        links: [{ label: 'GitHub', href: 'https://github.com/RivanJarjes/image2taxonomy' }],
    },
    {
        name: 'arc-tools-web',
        year: '2025',
        description:
            'Browser-based simulator for ARC, a subset of the SPARC assembly language, used by TMU Computer Architecture students, with instruction execution, register/memory inspection, breakpoints, syntax validation, and step-through debugging.',
        stack: ['TypeScript', 'Next.js', 'React'],
        links: [
            { label: 'GitHub', href: 'https://github.com/RivanJarjes/arc-tools-web' },
            { label: 'Live', href: '/arc-simulator' },
        ],
    },
    {
        name: 'textEditor',
        year: '2025',
        description:
            'Text editor written from scratch in C++ using a piece table buffer, with native macOS file dialogs and clipboard integration.',
        stack: ['C++', 'SFML', 'Cocoa'],
        links: [{ label: 'GitHub', href: 'https://github.com/RivanJarjes/textEditor' }],
    },
];

export const education = {
    school: 'Toronto Metropolitan University',
    degree: 'B.Sc. (Honours) Computer Science, Co-op',
    start: 'Sep 2024',
    end: 'Aug 2028',
    details: [
        '2× NSERC Undergraduate Student Research Award (2025–26)',
        "Dean's List (2024–26)",
    ],
};

export const skills: { label: string; items: string[] }[] = [
    { label: 'Languages', items: ['Python', 'Go', 'TypeScript', 'JavaScript', 'C#', 'SQL', 'C/C++'] },
    { label: 'Frameworks & APIs', items: ['React', 'Next.js', 'FastAPI', '.NET', 'Ruby on Rails', 'WebSockets', 'REST APIs'] },
    {
        label: 'Infrastructure',
        items: ['GCP', 'AWS', 'Kubernetes', 'Docker', 'Cloud Run', 'Pub/Sub', 'Grafana', 'Prometheus'],
    },
    { label: 'Tools', items: ['PostgreSQL', 'Redis', 'Git', 'CI/CD', 'Linux', 'pytest', 'xUnit'] },
];
