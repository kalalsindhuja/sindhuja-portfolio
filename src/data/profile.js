export const profile = {
  name: "Kalal Sindhuja",
  role: "Senior Software Engineer",
  location: "Hyderabad, Telangana",
  phone: "789XXXXXXX",
  email: "kalalsindhuja@gmail.com",
  linkedin: "https://www.linkedin.com/in/kalal-sindhuja-467088127/",
  summary:
    "Senior Software Engineer with 6+ years of experience developing and maintaining enterprise web applications using React.js, Angular, JavaScript, TypeScript, HTML and CSS. Experienced in reusable UI architecture, REST API integration, application performance, CI/CD and Agile delivery. Currently contributing to an enterprise Agentic AI platform supporting LLM-powered applications, AI agents, workflow orchestration and conversational experiences."
};

export const skills = [
  {
    category: "Frontend development",
    description: "Building responsive, maintainable interfaces and product experiences.",
    items: ["React.js", "Angular", "JavaScript (ES6+)", "TypeScript", "Redux", "Redux Toolkit", "Context API", "HTML5", "CSS3", "SCSS", "Bootstrap", "Material UI"]
  },
  {
    category: "UI architecture",
    description: "Structuring applications so features and shared components stay manageable.",
    items: ["Reusable components", "Modular architecture", "Nx", "Micro Frontends", "Services", "Directives", "Pipes", "Reactive forms"]
  },
  {
    category: "API integration",
    description: "Connecting frontend workflows to backend services and handling real application states.",
    items: ["REST APIs", "Angular HttpClientModule", "Axios", "Request handling", "Response mapping", "Validation", "Error handling", "Postman"]
  },
  {
    category: "Performance & delivery",
    description: "Improving application responsiveness and supporting reliable releases.",
    items: ["Lazy loading", "Module splitting", "OnPush change detection", "Harness", "Jenkins", "Unit testing", "Release verification"]
  },
  {
    category: "Tools & collaboration",
    description: "Working across product, design and engineering teams.",
    items: ["JIRA", "Git", "Bitbucket", "GitHub", "GitLab", "Figma", "OpenLens", "Mixpanel", "Appcues", "Agile / Scrum"]
  },
  {
    category: "AI-assisted development",
    description: "Using current developer tools to support day-to-day engineering work.",
    items: ["Cursor", "GitHub Copilot", "Claude", "ChatGPT", "Prompt engineering", "Debugging", "Code optimization"]
  }
];

export const experience = [
  {
    company: "Kore.ai",
    role: "Senior Software Engineer",
    period: "December 2023 — Present",
    project: "Agentic AI Platform for Enterprise",
    description:
      "An enterprise-grade platform that enables organizations to build, deploy and manage LLM-powered applications, AI agents, workflow automation and real-time conversational experiences.",
    points: [
      "Develop scalable and responsive web applications using Angular and React.js.",
      "Build reusable components, modules, services, directives and pipes following modular architecture.",
      "Integrate frontend applications with backend REST APIs using Angular HttpClientModule.",
      "Implement reactive forms, validations, dynamic data binding and error handling.",
      "Optimize application performance using lazy loading, module splitting and OnPush change detection.",
      "Contribute to CI/CD pipelines using Harness for automated deployments and release management.",
      "Use AI-assisted tools such as Cursor and GitHub Copilot to improve productivity and code quality.",
      "Convert Figma designs into responsive and pixel-perfect UI implementations.",
      "Collaborate with backend developers, product managers and UI/UX designers in Agile Scrum environments.",
      "Participate in sprint planning, stand-ups, retrospectives and release activities.",
      "Manage frontend deployment activities, unit testing and post-release verification."
    ]
  },
  {
    company: "Kore.ai",
    role: "Software Engineer",
    period: "June 2020 — November 2023",
    project: "Workspace.ai",
    description:
      "A project management and collaboration platform designed to improve team communication and productivity through chats, topics and workspaces.",
    points: [
      "Develop responsive and scalable frontend modules using React.js, JavaScript ES6, HTML5 and CSS3.",
      "Implement Redux-based state management for scalable application state handling.",
      "Integrate frontend applications with backend REST APIs using Axios.",
      "Design and develop reusable, interactive UI components based on Figma designs.",
      "Build modern reusable components using Material UI (MUI).",
      "Use Redux DevTools for application debugging and state tracking.",
      "Perform code reviews and follow frontend engineering best practices to maintain code quality.",
      "Collaborate with backend engineers and UI/UX designers to deliver features within Agile development cycles.",
      "Work with Git, GitHub and GitLab for source control and collaborative software development."
    ]
  }
];

export const projects = [
  {
    number: "01",
    title: "Agentic AI Platform",
    category: "Enterprise product",
    description: "Developing frontend capabilities for an enterprise platform used to build and manage AI agents, LLM-powered applications, workflows and conversational experiences.",
    stack: ["Angular", "React.js", "TypeScript", "REST APIs"],
    highlights: [
      "Build responsive features using Angular and React.js.",
      "Create reusable components, modules, services, directives and pipes.",
      "Integrate frontend features with backend REST APIs.",
      "Implement reactive forms, validation, data binding and error handling.",
      "Improve performance through lazy loading, module splitting and OnPush change detection."
    ],
    visual: "visual-ai"
  },
  {
    number: "02",
    title: "Workspace.ai",
    category: "Collaboration product",
    description: "Frontend development for a project management and collaboration platform built around chats, topics and workspaces.",
    stack: ["React.js", "Redux", "Material UI", "Axios"],
    highlights: [
      "Develop responsive product modules using React.js and JavaScript.",
      "Manage shared application state using Redux.",
      "Integrate REST APIs using Axios.",
      "Build reusable interfaces from Figma designs and Material UI components.",
      "Debug application state and behaviour using Redux DevTools."
    ],
    visual: "visual-workspace"
  },
  {
    number: "03",
    title: "Frontend delivery",
    category: "Engineering practices",
    description: "The engineering work around taking frontend features from implementation through testing, release and post-deployment verification.",
    stack: ["Harness", "CI/CD", "Unit testing", "Agile"],
    highlights: [
      "Contribute to Harness CI/CD pipelines for automated deployments.",
      "Participate in code reviews and engineering discussions.",
      "Coordinate with cross-functional teams during release activities.",
      "Perform unit testing and post-release verification."
    ],
    visual: "visual-delivery"
  }
];

export const education = [
  { degree: "M.Tech — Computer Science", institution: "JNTU College of Engineering, Hyderabad", level: "POSTGRADUATE" },
  { degree: "B.Tech — Computer Science & Engineering", institution: "RGUKT, Basar", level: "UNDERGRADUATE" }
];

export const awards = [
  { title: "Spotlight Award", year: "2024", detail: "For outstanding project contributions." },
  { title: "Outstanding Performance Award", year: "2023", detail: "" }
];
