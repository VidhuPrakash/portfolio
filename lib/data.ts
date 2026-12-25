export const personalInfo = {
  name: "Vidhu Prakash",
  title: "Software Engineer",
  subtitle: "Full Stack Developer",
  description:
    "Full-stack developer with 3+ years of experience designing, building, and deploying web applications across front-end and back-end. Hands-on with RAG-based AI features and agentic AI development, with a focus on shipping practical, production-ready solutions. Proficient in building performant, responsive, and AI-integrated applications, prioritizing clean architecture, maintainability, and real-world usability. Comfortable owning features end-to-end from initial design through production deployment.",
  location: "Kerala, India",
  email: "connect@vidhuprakash.dev",
  phone: "+91 7559887249",
  image: "/profile-image.jpg",
  resume: "https://drive.google.com/file/d/1WyzNOVfBzlXrSWpWrfaqVp7sKB09Mhiq/view?usp=sharing",
  social: {
    linkedin: "https://linkedin.com/in/fullstackdev-vidhuprakashtp",
    github: "https://github.com/VidhuPrakash",
    instagram: "https://www.instagram.com/vidhu.prakashhh",
    facebook: "https://www.facebook.com/vidhu.prakashhh/",
  },
  aboutOne: `I'm a full-stack developer with 3+ years of experience designing, building, and deploying web applications. I'm hands-on with RAG-based AI features and agentic AI development, with a focus on shipping practical, production-ready solutions.`,
  aboutTwo: `When I'm not working, I dig into AI products, explore new AI tools, and build my own AI-powered projects. I enjoy owning things end-to-end, from the initial idea all the way through to production deployment.`,
  fullName: "Vidhu Prakash T P",
  role: "freelance full stack developer",
  headline: "Full-stack developer with 3+ years of experience. I work on RAG features and agentic AI, and ship things people can use.",
  freelance: "Open to freelance work. Projects for clients across the world, mostly in India.",
  buildLead: "I build",
  buildTail: "from first design to production",
  whatsappMessage: "Hi Vidhu, I have an idea I want to turn into a product.",
  loader: "You are about to see the portfolio of",
};
export const experiences = [
  {
    id: 1,
    title: "Software Development Engineer II",
    company: "Fletten Labs",
    location: "Mukkam, Calicut, Kerala",
    period: "Apr 2026 - Present",
    description:
      "Promoted to SDE II in April 2026. Take end-to-end ownership of features from initial design through production deployment, along with management-side responsibilities.",
    achievements: [
      "Led projects by breaking them into tasks, assigning them to colleagues for collaborative delivery, and reviewing their code",
      "Took part in client meetings and ran regular sync calls, cutting blocked task time by an estimated 20%",
      "Built AI solutions and gained hands-on experience in mobile app development, including Google Play Console",
    ],
  },
  {
    id: 4,
    title: "Software Development Engineer I",
    company: "Profile Business Solutions",
    location: "Mukkam, Calicut, Kerala",
    period: "Jul 2025 - Apr 2026",
    description:
      "Joined a lean startup engineering team, with hands-on exposure to DevOps practices. Built and shipped full-stack features across Next.js/React front ends and Node.js/Hono.js backend services.",
    achievements: [
      "Promoted to SDE II after strong performance and improved project handover processes",
      "Managed and deployed services on AWS EC2, improving release velocity by 50% through automated deployments",
      "Built quick MVPs to demonstrate product capabilities to clients",
      "Gained hands-on exposure to Cloudflare Workers and DevOps practices",
    ],
  },
  {
    id: 2,
    title: "Junior Software Developer",
    company: "Techfriar Technologies",
    location: "Infopark Kochi, Kerala",
    period: "June 2024 – Jul 2025",
    description:
      "Leveraged Next.js, Node.js, Express.js, PostgreSQL, and GraphQL for full-stack development in a cross-functional Agile team. Applied Scrum and Kanban methodologies to streamline development and improve website performance by 40%.",
    achievements: [
      "Took on greater ownership after the promotion, handling more complex technical problems",
      "Reviewed task submissions from interns and collaborated within a 30-member team across multiple client projects",
      "Designed and implemented an optimized data model to reduce latency, improving system performance by 30% and user interaction by 25%",
      "Integrated Cashfree Payment Gateway and Aadhaar/GSTIN verification services for onboarding and compliance",
      "Delivered high-quality software solutions to clients",
      "Expertise in database normalization and server performance optimization",
    ],
  },
  {
    id: 3,
    title: "Software Development Trainee",
    company: "Techfriar Technologies",
    location: "Infopark Kochi, Kerala",
    period: "Aug 2023 – June 2024",
    description:
      "Joined as a full-time intern while completing the final year of a Diploma in Computer Engineering. Focused on front-end optimization with responsive design, back-end bug fixes, and interactive feature development to improve engagement and reduce bounce rate.",
    achievements: [
      "Directed design and implementation of interactive components with React.js, improving site speed by 30%",
      "Collaborated on 5+ interactive features, increasing engagement",
      "Optimized JavaScript code to reduce server load by 20%",
      "Reduced bounce rate by 15% through UI/UX improvements",
      "Worked on real-world live client projects",
      "Expertise in RESTful API and database design",
    ],
  },
];
export const personalProjects = [
  {
    id: 1,
    title: "Clauva AI",
    subtitle: "AI-Powered Legal Contract Analysis Platform",
    description:
      "Planned, built, and shipped an AI-powered legal contract analysis platform end-to-end (solo), deployed on AWS EC2 with Docker. Features a dual RAG pipeline: a Retrieve-Rerank-Generate flow for contract Q&A (bi-encoder fetch + CrossEncoder rerank + Llama 3.3 70B via Groq) and a semantic risk scanner cross-referencing clauses against 41 CUAD lawyer-labeled categories. Supports multilingual risk output in 7 languages via NLLB-200 on Hugging Face Inference API, with severity ratings (HIGH/MEDIUM/LOW) assigned deterministically. Enforces RBAC with an admin panel, per-contract Q&A history in Supabase with Row-Level Security, and a pluggable LLM provider system supporting Groq, Ollama, and Hugging Face.",
    tech: [
      "Next.js",
      "FastAPI",
      "ChromaDB",
      "Groq",
      "Supabase",
      "Docker",
      "AWS EC2",
    ],
    github: ["https://github.com/VidhuPrakash/clauva_ai"],
    live: "https://clauva-ai.vidhuprakash.dev/",
    featured: true,
    type: "personal",
  },
  {
    id: 2,
    title: "Patient-Care",
    subtitle: "Patient Management tool",
    description:
      "A frontend-only patient registration application built with Next.js, PGlite (a WebAssembly-based PostgreSQL database), and Ant Design. The app allows users to register, list, update, and delete patient records, with data persisted in the browser using IndexedDB. It supports real-time synchronization across multiple browser tabs using PGlite's multi-tab worker and BroadcastChannel for seamless data updates. This project demonstrates a modern, client-side approach to managing patient data without a backend server, making it lightweight and suitable for offline-first scenarios.",
    image: "",
    tech: ["Next.js", "PGLite", "Ant Design"],
    github: ["https://github.com/VidhuPrakash/Patient-care"],
    live: "https://patient-care-three.vercel.app/",
    featured: false,
    type: "personal",
  },
  {
    id: 3,
    title: "Chat app",
    subtitle: "Chat Platform",
    description:
      "Interactive chat platform with real-time messaging, user authentication, and group conversations. Built with Next.js, Socket.io, and mongoDb for a secure and efficient messaging experience.",
    tech: [
      "Next.js",
      "TypeScript",
      "Socket.io",
      "mongoDb",
      "express.js",
      "node.js",
    ],
    github: [
      "https://github.com/VidhuPrakash/chat_app_frontend",
      "https://github.com/VidhuPrakash/chat_app_backend",
    ],
    live: "https://chat-app-frontend-cyan.vercel.app",
    featured: true,
    type: "personal",
  },
  {
    id: 4,
    title: "FilyZone",
    subtitle: "Movie Platform",
    description:
      "Interactive movie platform with a user-friendly interface for movie discovery, and personalized recommendations. Built with Next.js, Tailwind CSS, and TMDB API.",
    tech: ["Next.js", "Tailwind CSS", "TMDB API", "MongoDB"],
    github: ["https://github.com/VidhuPrakash/FilyZone-MoviePlatform"],
    live: null,
    featured: true,
    type: "personal",
  },
  {
    id: 5,
    title: "Vehicle Booking",
    subtitle: "Vehicle Rental Platform",
    description:
      "Vehicle rental platform with a user-friendly interface for vehicle discovery, and personalized recommendations. Built with MERN stack.",
    tech: ["MongoDb", "Express.js", "React", "Node.js", "Bootstrap"],
    github: ["https://github.com/VidhuPrakash/Vehicle_booking_mern"],
    live: null,
    featured: true,
    type: "personal",
  },
  {
    id: 6,
    title: "The IN-Planet",
    subtitle: "Indian Destination Platform",
    description:
      "THE IN-Planet is indian tour destination guide where you can find destiantions in North,East,West and South india with form validation using javascript.a static web page which is developed for learning html,css,js,boostarp",
    tech: ["HTML", "CSS", "Javascript", "Bootstrap"],
    github: [
      "https://github.com/VidhuPrakash/The_IN-Planet?tab=readme-ov-file",
    ],
    live: "https://vidhuprakash.github.io/The_IN-Planet/",
    featured: false,
    type: "personal",
  },
];

export const companyProjects = [
  {
    id: 7,
    title: "FoYu Gifts E-commerce",
    subtitle: "Online store, mobile app and custom services",
    description:
      "E-commerce for FoYu Gifts, personalised and corporate gifts in Kerala. The online store is a customised Shopify theme. A native Expo mobile app, still in development, reads the catalog through the Shopify Storefront API and previews your text and photo on personalised products. Custom services around the store include a CRM for leads and quotes, and services for customer uploads, account deletion requests and restock alerts.",
    tech: ["Shopify", "Liquid", "Expo", "React Native", "Next.js", "Hono", "Drizzle ORM", "PostgreSQL", "Turborepo"],
    github: null,
    live: "https://foyugifts.com",
    featured: true,
    type: "company",
  },
  {
    id: 8,
    title: "Flemory",
    subtitle: "Project management and client delivery platform (under development)",
    description:
      "Under development. Flemory is a project management and client delivery platform for services organisations, from client onboarding to project handover. Flem, its AI agent, answers clients in the portal and lets staff run Flemory by chat within their own permissions. When a client request clearly fits the approved scope, Flem creates the task and assigns it to the eligible team member with the fewest open tasks. Unclear requests go to a person. Also: rule-based automations, recurring tasks, an MCP server for Claude, chat, time tracking and a client interaction log. WhatsApp answering is planned.",
    tech: ["NestJS", "Next.js", "TypeScript", "PostgreSQL", "Prisma ORM", "Better Auth", "Socket.io", "Claude API", "Turborepo"],
    github: null,
    live: null,
    featured: true,
    type: "company",
  },
  {
    id: 1,
    title: "PBS Project Manager",
    subtitle: "Multi-Tenant B2B Project Management Platform",
    description:
      "Architected a multi-tenant B2B SaaS platform supporting cross-organisation collaboration, built within a Turborepo monorepo with Next.js App Router and a Hono.js backend. Developed a hierarchical task system covering Projects, Key Activities, Tasks, and Sub-tasks, plus a Daily Timesheet module with full-day and half-day leave support, hours tracking, and manager approval workflows. Enforced five-tier RBAC (Owner, Admin, Manager, Employee, Vendor) with granular permission checks at the Hono.js middleware layer using better-auth, and applied SWR for optimistic UI updates.",
    tech: [
      "Next.js",
      "Hono.js",
      "TypeScript",
      "Turborepo",
      "PostgreSQL",
      "Better Auth",
      "SWR",
    ],
    github: null,
    live: "https://pm.pbsprofile.com",
    featured: true,
    type: "company",
  },
  {
    id: 5,
    title: "LMS Platform",
    subtitle: "Learning Management System",
    description:
      "Learning Management System platform for managing and delivering educational content, courses, and assessments.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Node.js"],
    github: ["https://github.com/VidhuPrakash/LMS"],
    live: null,
    featured: true,
    type: "Freelance",
  },
  {
    id: 6,
    title: "ERP Stock Management Tool",
    subtitle: "Clothing Stock Management ERP",
    description:
      "A freelance ERP solution built to handle end-to-end clothing stock management. Enables tracking of inventory, stock movements, and product data with a clean and efficient interface tailored for retail clothing operations.",
    tech: [
      "React.js",
      "Express.js",
      "MongoDB",
      "Node.js",
      "AWS S3",
      "Ant Design",
    ],
    github: null,
    live: "https://erp.dukaandost.com/",
    featured: true,
    type: "Freelance",
  },
  {
    id: 2,
    title: "Company Formation and Marketing Automation Tool",
    subtitle: "Automated company formation and compliance monitoring tool.",
    description:
      "The pilot program successfully automated the entire company formation process. It reduced the time and cost of company formation by 80% and improved compliance by 50%.",
    tech: ["Laravel", "Next.js", "React", "MySQL"],
    github: null,
    live: "https://oneview.ae/",
    featured: true,
    type: "company",
  },
  {
    id: 3,
    title: "Online Job Portal System",
    subtitle: "Job Management Platform",
    description:
      "Developed using Next.js, TypeScript, GraphQL, and PostgreSQL with server-side rendering and optimized data fetching. Features user-specific management panels for Admin, Company, and Candidate roles.",
    image: "/job-portal.png",
    tech: [
      "Next.js",
      "TypeScript",
      "GraphQL",
      "Prisma ORM",
      "PostgreSQL",
      "Node.js",
      "Express.js",
    ],
    github: null,
    live: null,
    featured: true,
    type: "company",
  },
  {
    id: 4,
    title: "Wealth Management System",
    subtitle: "Asset Tracking Platform",
    description:
      "MERN stack platform for tracking asset values across diverse portfolios. Optimized both front-end and back-end for performance improvements.",
    image: "/wealth-management.png",
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
    github: null,
    live: "https://danti.io/",
    featured: false,
    type: "company",
  },
];

export const skillCategories = [
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Shadcn UI",
      "BoardUI",
      "Astryx UI",
      "Tailwind CSS",
      "AntDesign",
      "Bootstrap",
      "Material UI",
      "Redux",
      "Zustand",
      "SWR",
      "Context API",
      "SSR, CSR, SSG",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "Hono.js",
      "NestJS",
      "Python",
      "Django",
      "FastAPI",
      "Wordpress",
      "Shopify",
      "Liquid",
      "Laravel",
      "Prisma ORM",
      "Drizzle ORM",
      "PGLite",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "GraphQL",
      "REST API",
      "Apollo",
      "Socket.io",
      "TanStack Query",
      "Joi",
      "Zod",
      "Swagger",
      "Better Auth",
      "Cashfree",
      "Razorpay",
    ],
  },
  {
    title: "Cloud",
    skills: ["AWS EC2", "AWS S3", "AWS RDS", "Cloudflare Workers", "Cloudflare D1", "VPS", "Vercel", "Docker", "GitHub", "GitHub Actions", "Supabase", "Firebase"],
  },
  {
    title: "Tools",
    skills: [
      "Git",
      "Husky",
      "TurboRepo",
      "Webpack",
      "Vite",
      "Yarn",
      "NPM",
      "Pnpm",
      "Resend",
      "nodemailer",
      "ESLint",
      "Prettier",
      "Biome Lint",
      "Linux",
    ],
  },
  {
    title: "AI / ML",
    skills: ["RAG", "QLoRA", "AI Agents", "Claude API", "Prompt Engineering", "ChromaDB", "Groq", "Agentic Development"],
  },
  {
    title: "Agentic Tools",
    skills: ["Claude Code", "Cursor", "Windsurf", "Antigravity", "OpenCode", "GitHub Copilot"],
  },
  {
    title: "Mobile",
    skills: ["React Native", "Expo", "Flutter", "Firebase", "Google Play Console"],
  },
  {
    title: "Productivity Tools",
    skills: [
      "Jira",
      "Trello",
      "ClickUp",
      "Slack",
      "Microsoft Teams",
      "Excel",
      "VScode",
      "Eraser.io",
      "Keka",
      "Desklog",
    ],
  },
];

export const skillsWithIcons = [
  {
    name: "Express.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  }, // [2]
  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  }, // [2]
  {
    name: "Hono.js",
    icon: "https://images.seeklogo.com/logo-png/49/1/hono-logo-png_seeklogo-499529.png",
  },
  {
    name: "Laravel",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMoO1kQEm6tKiQbd-moXfnmzFakSSyYPpdIw&s",
  },
  {
    name: "Wordpress",
    icon: "https://cdn-icons-png.flaticon.com/512/174/174881.png",
  },
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  }, // [1]
  {
    name: "Next.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  }, // [2]
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  }, // [2]
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  }, // [2]
  {
    name: "Tailwind CSS",
    icon: "https://www.svgrepo.com/show/333609/tailwind-css.svg",
  }, // [2]
  {
    name: "Shadcn UI",
    icon: "https://avatars.githubusercontent.com/u/139895814?s=280&v=4",
  }, // [2]
  {
    name: "AntDesign",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/antdesign/antdesign-original.svg",
  }, // [2]
  {
    name: "Bootstrap",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  }, // [2]
  {
    name: "Redux",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
  }, // [2]
  {
    name: "Zustand",
    icon: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAMAAzAMBIgACEQEDEQH/xAAcAAABBAMBAAAAAAAAAAAAAAAAAQMFBgIEBwj/xABJEAACAQMBBQQGBQkHAQkBAAABAgMABBEFBhIhMUETUWFxBxQiMoGRQlKhscEjJDNDYnKC0eEVFlNjkvDx0hdERlRkg5Si0wj/xAAZAQEBAQEBAQAAAAAAAAAAAAAAAQIEAwX/xAAjEQEBAAICAwACAgMAAAAAAAAAAQIRAxIEITFBYROxFCIy/9oADAMBAAIRAxEAPwDuNFFFAUUUh6UC0VXdpdtNn9mGRdZ1FIZH5RKpd8d+6OOK09O9JGyGoSLHBrdurMcBZfYyfjUFuorCKRJYw8bq6NxDKcg1nVBRRRQFFFFAUUUUBRRWL+FAMcczgd9c/wBd9IfadvbbLrDO0LFJtSuTu2sJ7gfpnwWq36Tds5NSuZ9D0q6eHTrdil9PC2HnbrEh6DvP38q51c31zeSwafZW/avGNyC1h4RQL5feTlj1JNTaybWfUNYt7yZm1baLaLU3YYb1WQW0AP7KZH3UumXmo2E63Wxm0OoTTpxbSNUfeEo6hOOCfLBqMt9k9XaHenvLSKUjPZiIsB4E1Fzx3WnX/qd5H2Vwo7SN42O7Iv1lPTjWJlL8r0y48sZux6E2F2utdrtJN1CpguoW7O6tn96J/H5HFWavOPo11ebSfSbaF5G7LVlMM4zwZj7px37wHzPfXo6vR5CiiigKKKKAooooEPKqdt3tJeWM1noOz/ZnW9RzuSScUtYh70reXTP4YNvkdY42dzhVGSe4CuBazrMsseoazv8A53r8hih/ybGMkcD/AJhHyHlUtI1ptT03R7ib+ybddTvyT2utakvavI3UxoeCr3c81o3+tzanw1a0068Td3cSWiKQD9VkAYfAioiR0iQu7BVXmcfZisntdc7AXSaLcGBhnh75Hfu8/srO25jb8iS0HanWNkbwXGku0mnZzLpsrs6Beu4TxHh+Neg9l9odP2m0aHVNMl3oZODK3Bo2HNWHQj+oyONeZ4JRKowrJ3qw4iprZDauXYfUJLuONptPuOFzahse10cePf51qVK9K03NPDApaeVI1AyS7AVxa9292x2hhE2jWkOlabI2FvLqVYUI55DuQW6+6Kql/YQ6hIW1/bN7iUHMkNpayzKeP0XbdXp05U2y7pe7c7L2eRNrdmWHNY37Qj4LmoO69MGx0KMYrye4dfoJAVJ/17orkEltswi7qabfXjDk91chMjyQfjT8N5axoWstn9MUpx35UMxH+o02unSf+27Zjex6rqOO/EP/AOlbdr6Y9kp/0k13Ae54gx+SFq5c+0Fy8Zjez05kI902aYqMk9WlyW0+xGeYSALTZp6C0/b3Za/3RBrNupbksxMR+T4Na3pH2kGi7HXd5YTobmbFvbujA7rPw3v4RlvhXn+S009lOLJYm+tG7L9xrXaylWIRw3koizvCOT2lB+ymzRyTtZ2gstOy9xctux5PzZj95roGgaJb6JaCGAB5W4yzEcXb7wKoGl3cmkXj3M9p2uV3BIhzujr4jNXTStftb8A21wpbrG5wf61z81y/Ds8XpP8Ar6n+AOKrO3Vi01lbXkGFltZRlj1RuBH3fKrBFcLLgY3W6Co3ayRk0SZUwXkZVAPI8c/DhXlx3/Z18+rx3anaUJP716FLEDhLtSGHmMV6n615j2RtpL70gbP2qA7omErY5FV4/cpr05jjmu2PkUtFFFVBRRRQFFFFBXvSDeSafsTrVzC5SVLR9xh0YjANcE1qT84gt1P5O0tYrdRnoqgfjXSmgf0fa4CGOLVj7PTH4V5/MhcB3Ykn3ietZqxNbHaYLm9l1K5jDpbt2duGwQG5s3n0Hxq6HiRkk8agdilKaMQVUHt5OA86njyzXHyW3LT63jYycc/aA2i0CO/Y3lqgW6QHIX9b5+NU4DeyrqMjgwPMV0me5WIADi3QVStfSCW5F3byIWkZkmUDmw6/DGK9OLP8OfyuKT3ETGpUbmSY0GIgWJ3B1Udwp+BFeQI5wG5Ed9N8qB48hyr3ccZSI0bFHUgjhTltOYJN8DI5Ed4rCSRpMb5zgc+tOW0HrBZFYBgMgHrUGFwEErGI7yHiKw+IpCMZGMEcCKfjAe2KgDfVt7xxVDK43gG5Z407dRCGUqvIgEUznmKdmlEgj4HKrgnvoGvj9lMyW6O3aL7Eg5OnA09RRG3p2vz2TLDqx7WDktwvNfMVv7R36XENui3AMSHfwG4NkYH3H51C9MHBB8K0Z7c24L243o+ZiP0fFf5VnpN7ev8169XRvQnpbXm199qrjMFhbiGPh+tfuPgu9/qrudUX0N2lnbbD2ctpKksl0xnuGXpIeanxAAHwq9V6vAUUUUBRRRQFFFFBH7Q2f9oaFqFmf11u6fMGvMMBYwIJF3XwA6nmp/5Fen9a1e00XS7jUtRkEVrAhZ2PPyA6k15gF5Df3V3cW8LxRTTPKiuOO6zE/fmpVi47FStJp00RH6KYj58ambi4EYwnvcie6qXsxfyWupyWhOEuo8xn9peY+I+6t7V9UFoIZ1feTtTG8Z4ceh+Bx8DXJnhbnqPpcXLjOI9rWo+q2pkjbfnDZVFPEkcx5VV2LyXU9yzsWmIYg9Dy4fZ8qzkd5biWaRstK28R0B8Kx869sMescfLy3koop6CJZQy74EnDcB5Hzpt0ZHKMCGHQitvMbjbm/g7g60iMVYMhIOcginrWfsd5ZMFG5j8abk7MSvuElSfZoFnk7aQPuhW645GsQWUllO7w4+VMvKFMahWaSQ4SNRlmPgKsllsrDBCLja6WaCY8U0y0Ydqw6GRuSD7T4dQrXbx9oI0JkkP0IwWPyFStpoGvXkDTW2h37IPdLoE3v9RGPjVjg1YWMfZaHZ22mw/wCSu9I37znia1bm9u7olrm6nlJ6tITWey9UVLs1tBF+k0W7AxwK7rA/I1F3Iks5RHfQzWrk4AnjZM+WRg1ZVlkX3ZHHkxGKye4mkUrNI0qkYIlO+MfGnY6qwOPlWnqV96lGm6gd5CeB8OtS13o7IGk0whDza3b3G8vqn7KhLiFNTjKEmCeFsFXHFf6VqJVk2F2tn2W1JNQtt6TTLkj160Hd/iKOjD7a9IWN5Bf2sV1aSrLBMoeN1PBga8r2cAtrZIQ29ujnjHGuh+iDao6VqS7OX8v5ndtmxLH9FLzMfk3Tx4da1Kxp22isQSegpcnuqhaKQHNLQFBoqG2t1yPZ3Z291SY/oIzuL9ZzwVfMkig5R6Xda/vHtVZ7J2s6pY2jCW/lLYUPjkf3R9p8Ko186zXqSxALEi9kigYxGOXD4D50mktMNNvNSumJvNSlZWLcyvBmPlxA/iPdSVmtQgysscg4PE4dSOhFZzO000ksmC8hy3DhWNFRd/gUUUUQVnJK8oXfbO7yNQkOpzveLvKogaQxjz/3ipigO4U3NMIk3sFmPBUHEsTyFOVL7JRxC5n1mZFddPk3LdWGfy56/wAIqb0qb021/ulbqrKsm0Mqb1zM4Depbwz2SdN4DGTWizM7FnJZySSxPEnxNEjvI5eRizuS7sTksSckmsTjBzyrLUhq5uYLSIy3U6RoOrnGfAd/kKSzOpaivaaXoeo3EOCe3aLsoiB3O2BW3sXBYTNPq10qXeqCZo44JlylkoPPd6seeTwxVhvrtpczX0xKp+smfgvlnhXNzeTOO9ZN13eN4WXNO1uoqPrRjmjgvLea1mf3FlAIfwVhkGtjy5Vr6pdjWr60W0BNnav2hnI4StjAC948a2BggEcq9sMrlhLlNVz8uGOGdxxu4Kita0s3Si6tsLexD2WH6wdxqVo/R5aVazuhdwbw4MD7aHmppbt+zhMgdkljIeJ095XB9kjxzindaV7PVIJc/m1xlCAoG61TGx1obzaEzyL+Q06A3JT60nKMeW9x+Fat1NsTHd06Al9rmoabAdqbueGeZA39n2DdiUUjnI49rePPAxjNasmnIsmLHU9Y068U4jlF9JcqD3Mjk57uHGlecySM8rlpJDvEseJPfQAxO8DxGSTmue8uW9x34+NhJ7WHYPbiXVNTuNndcEMes2q534WylwoHvAc1PXB76vdcLVpLb0kbMPCytNdu4eR19vdHTPdnNd0rpxu5twcmPTK4lPKuOf/wBA6ozx6Rs/E5HrEhuJwrY9heABHicn+Gux15w9J122o+k/UyzAx2MMdvHj90E//ZmrTCJuRuMkIGFhQIB3HmftJpmiisNCiiigKP5cqKOuKCLTSFW97USExg72McalKKKDCZzHEz7uSAd0fWPQVO6RiLZ/T7dM5KtNJn67HJ+zHzqBuSVgJQKx6Anhz+zzqyqoRVVB7AG6vgKlahfCiijFZjZmW0t5n7SSFDJjG/ybHdnnWrNZW63lrIIUPvKd4bx6Y4n76kK1NS9lIJMuu5OmSncTjHxzj7elNQ3dabdFMXF3Ba/p5ADnG6OJPwqA1HaF3AitEcFzuhsjJ8M8l+HHyqyWs2yLNRVFsrxu2eRj7SOd10zwOOpzxz/OrxGxMSk+ySKWaJdo7aS3FzpMw6xESg9Rjn9ma19mdRhsNajaZwLa+iEW+eW+Dwz58R8alL1O1sriPON6Nhn4VULBFm01YplYrjBU8PjVk3jol65SuuosbuGUAsuV4fR8KeXcziWRY05s7clHjXMbfWNT0+1eGO59ZtezIaG4znGOO64wQa6ns3sfe7VaXY6hrWpRLpNzAsvqVnvb0gYA7ryMcjuIXn314/w3bs/y8dfsz6NNITXtqrrapxvWlmPVLIlMdoR7zZPPBJwfHHSuuCmLK0gsrWO1tII4IIlCpHGoVVHcBT9dMmo+fllcrsteU7uc3e0u0F0xLdrqEpUnu32/DFerK8lWoK3upITkreSAnv4mlI2qKKKyopHdY0Z3bdVRlj3ClptrdL69sNPlfs4rq5RJJMElEz7RwOPLNBP6Ds/DdWkOo67JKLedN610+ElHmH0ZHce4p6DiTzqcOlbPbpjTQIGQAqXM0xbe/e3s/wDBrauHeSSW47COOSThEoHujkF8lAAx+z40ikQqsMI91Qoz1PT+f/Nc+XJlb6d+Hj49Z2+qZrunLp912mlxSmz5yRyS7xhHAbyk4JXJPPvHjWkMH3TkdCKvdxDFdRTREAiVdxv2uhHlx++ue2cZhSSA4/IyvHnyJFenHl2jn5uLpdk1LeFpIVXfxx3SeY++rSrBwHGMMOGOXwquSKGidCeDArk9M1LaLJ2umQEc0G42RjiOH8q3l8eWJzUrsWNm8+6WYYCjvY8BVWjku5/y13LcMJSWBVsDAxnA+OM1adTs1v7KS3brgjj1HEVXJHmM8glja3lCgFMcQB9UfUHTvJq4/DLezcV7fYkJmmjCkbirLnOPe5gk/RHnwzT00tzcbsL3dyhMu66zbu7ugbzMSvIKONa8U/NLRJjOqDEQjOc54ZHcuM+JNa10zRSGGYyW8bBY8SKQWQneZj5kCr6TV1svZLLHMzyztlDImW9vicIp6ZPWlt+yXIiRpBHux76vugHrjPxOfw5pbXhkulFtA91K8xIiiQknAxGAMeRqxaZsRqVtbRNrtxFpMeS/YtiS5kyMfox7vAkZYjyoygdHsU1G5QopESEF2ByBungD3k/1q7+VYxW1pZRrb6fC0MCDADHeZzxyzHvPyrKsW7ekmmpqz9lpd2/1YWPPwqs6fk24JGMgGpba2fd01LZT7dzIFx4Difw+dRsC7sS45GrPjOQuONvKP8tvuNejPRYc+j3Qj/6UD7TXnO5IFtMT/ht91ei/RVA1t6PNCjdsk2of4MSw+w1uM1a6KKKqCvKMqdhtDr0DDDR6hMCP42H4V6urzb6R7D+y/SXqqBQsV8iXUWOuR7RP8QepSIaiiistCkjnFnqNjePns4JcyEc1Uggn4ZpaOYIIBBGKLPToEKoURs7yKo3GLcx31gQe1kC8WU7oI6Ow/BcfOqZpWq32kIYrbcntuawysRuH9lsHh4GtsbSXuAU062RgxYF5mcAnqOFc94rt3TyMNTad1S+XSbB53P5ONTujx5Ko8SeNUi1RlhUynMjEvIe9icmnryW51G7W41Kftin6ONRupH4gd/iaSvXDHrHNy8ne+gwyhA50uk3S218Y3O7HcHA8G6f78qQc61rqESq0ePEccVt4/Fr+ym5reCdcTwxyKPrqDUbo2pmcerXb/nK8nIwJB3+fePjUtnjwrHt6NPTraCObUBBHGgO6uEHcuePhxrC6ZYtOsbt4YnMEkbGORd5Tx3cEHmOIp2zkZdYvIGKhXjjlTAwTzU/hS6uFSwEe4HDSooQ9TvZ/r8K5MrZzafY48McvD3+r/ack129KoluttZhDlfVLdYiOGOBHEcDUYcksScljkk8z599KeZ45zSV17fH1BSEgAksFGOZpe/wqta5qvrhaytG/IZxNKPpfsirIW6al7c/2lqLXAOYo/wAnB4jq1PAY4DlTcEQjUEAAYwB3Cna082tqbbtlKBzYbox3mvVWztj/AGZoGmWB52tpFCf4VA/CvOWyGmtrG2GjaeYhLF24nmU8txOPH44+denRzrUSloooqoK5D6etIPYaZtFEB+aP2FxwwSjn2ST4Hp+0a69UXtLo8WvaDfaXP7tzEyA9x6H50HmjyzRTUCzQvNZXY3bq0kMUy4xgjhn407WGhRRR99AUYrLdPZdpyHIZ61jRR0o+BAPLNZwgNIAx3Qe+srh+0k4Y3RwFA2OdLNAyxRuxXL8QOuKQYyN7O71x3VnPKZpGf3QeQoI+eHtOJHtg5yOee/zrcstauIMR3i9unISJ748x186RgG50xLEHJyMdMiifEwTaahJFPaXRiuYshWA6HmGU9K2FtZXuUnvLkzNHns0SMIikjGccST45qsNbnII3TjlnmKyInVeDPj9ljWes3t6/y5deu/S3MQoy2FHeTitC61iyt8gS9rIPoRe0f5Cq41s7KO1VyrcR2hJH21kkBKgHCjw41dRjtTt9qF3qQaP2re2/w0PtN+8fwFN29uqcCoC/VHKnY41UjHE9DWZBU4bORzyMVWSUeFFYww3OoXkOn6cN67upVghGPpHmT3ADmenOg6j6CdFaW51DaGZR2ZHqts31gDl2HhnA+FdjqM2c0iDQtFs9LtuMdvEE3sY3j1PxOak62yKKKKApDyNLRQcN9NmzT6XqqbU2CZtbndiv1HJX5K/x5eY8ao2QeI5V6h1KwtdSsLiyvYllt50KSI3Ig15o2o0G62O1xtJud42kpL2VyeUid3mM4NSxY1aPx4Vh2nQgfCs8g8qypyaQO43RhFGFFN0UUUtIOAxRT4RUt95xl5Pc8PGgYoop227MTBpThVG98e6gSaFod0OfaIyR9Wmye/HxFZyu0sryNzNZWqhphv43BxbPdQNNFunDKVPPHhSdmpzxOOtOzv2szvnmfsrHdOM8ceFEZ3RSV13CwVF3RwpjsxniSaVmCglgO+nb7EaxRAYITL8OZNBhCE9YiU4wDxNNTHemkI5F8isAMUxPOEwin2j17qGyzyhfZDAcCS3RQOddf9DGx726/wB5dThKzTIUsY35xRHmx8W+7zNU30X7DS7UahFqOoREaLBJksx4XTqfdHeAeZ+HfXolFVFCqoAAwABgAVqRkoGKWiiqCiiigKKKKAqD2x2Zsdq9Dm0zUF4N7UUoHtQuOTD/AHxGRU5RQeVdotG1TZLURp2tRhgf0F0vuTL/ADrWilBGUPwNentpdB03aPTH0/V7YTQtxB5NGfrKehrhW1nos1vZ0yXOms2p6cvEMi/l4l7mUe9gdR8hyqWLFfhHayKq58R4U5OytIeyUCNeAI61EwXhPPJPI7vAjzraVsngcHuFZU/WTMWADEkAYAPSm4u0klVEZsscYz9tE7BZmWIsVHAHPXvorLGeFL402hZ2CDmxxyp66mAKxRHeSMY3/rnqaDCisYi0kgXlnrw4Us0mZD2XBBwXhQL0/r1p27kMarBGcAcXIPM1plieZzT9nGJbhVfO5glj4CgYJyc9x4ZrOWRpXaSZst1NNSzxiRsADjkAHGKbjjn1G5W0sbW4urhjwjgUk58vxNNIbnuOkZIH1qtvo89H13tZKt3qCyW+jBgWc+y1yB9FPA9T8qtOw/ofcSJfbXFCobeTTojlf/cbr+6OHf3V2OONI0VI1CoowqgYAFakZNWdrBY20NrZwpDBEgSONBhVUdK2KKKoKKKKAooooCiiigKKKKArFuY51lRQc+239Ful7RM95p5Gnam3EzRr7Eh/bX8RxrkGt7C7XaBvi80qS5tl/wC8WB7VfPHvAeYFeoKTBzmg8gx3sscgUSbr/VYYYfDnTguiOG59ten9d2S0LaBQNV0y3mIOQ+7h8+Yqpal6Gdm7rjZS3tg2c/kpd5fk2RU0u3D/AFpc43G+YpRdR5wcj4V1if0HRcfVtemwR+tgU/ditM+g6/5DaK3x0zZn/rqaNuZm6i6Fj8KQ3SAcnrpZ9BuoH/xFb/8Awz/11t2noMTP5/tBcN3+rwqnyzmmjbkrXZAOEAwMnerOwh1DV5xbaVbXN7M3Dctoy2B4nkPnXfdL9EeyViyPNZyXrgcTcylgfHHKrnY6faafF2Vjaw28f1YkCg/Kro24vsv6GtQu8T7T3HqUX/lLZg8h/efkPhnzFdZ2d2Z0jZu19X0eyS3U8Wbm7n9pjxNTIoqoByooooCiiigKKKKAooooP//Z",
  }, // [2]

  // Backend
  // [2]
  {
    name: "Prisma ORM",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
  }, // [2]
  {
    name: "Drizzle ORM",
    icon: "https://images.opencollective.com/drizzle-orm/9405e48/logo/256.png",
  }, // [2]
  {
    name: "PGLite",
    icon: "https://pglite.dev/img/brand/icon-light.svg",
  }, // [2]
  {
    name: "PostgreSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  }, // [2]
  {
    name: "MongoDB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  }, // [2]
  {
    name: "Redis",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
  }, // [2]
  {
    name: "GraphQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg",
  }, // [2]
  {
    name: "REST API",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swagger/swagger-original.svg",
  }, // [2]
  {
    name: "Apollo",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apollographql/apollographql-original.svg",
  }, // [2]
  {
    name: "Socket.io",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg",
  }, // [2]
  {
    name: "Firebase",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg",
  }, // [2]
  {
    name: "Joi",
    icon: "https://assets.blackslate.io/posts/01/VrwAENW7swawB0I.png",
  }, // [2]
  {
    name: "Zod",
    icon: "https://zod.dev/logo/logo-glow.png",
  }, // [2]
  {
    name: "Better Auth",
    icon: "https://www.better-auth.com/_next/static/media/better-auth-logo-light.c58bb6b7.png",
  }, // [2]

  // Tools
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  }, // [2]
  {
    name: "Cloudflare",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cloudflare/cloudflare-original.svg",
  }, // [2]
  {
    name: "Vercel",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
  }, // [2]
  {
    name: "AWS S3",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT33H8yKyHcKan9j0gzV_oag8xlPLRjU5mCCA&s",
  }, // [2]
  {
    name: "Docker",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  }, // [2]
  {
    name: "Husky",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  }, // [2]
  {
    name: "TurboRepo",
    icon: "https://images.seeklogo.com/logo-png/42/1/turborepo-logo-png_seeklogo-428038.png",
  }, // [2]
  {
    name: "Webpack",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/webpack/webpack-original.svg",
  }, // [2]
  {
    name: "Yarn",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/yarn/yarn-original.svg",
  }, // [2]
  {
    name: "NPM",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg",
  }, // [2]
  {
    name: "Pnpm",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg",
  }, // [2]
  {
    name: "Linux",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
  }, // [2]
];

// Services: the rotating hero line and the second screen.
export const builds = ["Web Apps", "Mobile Apps", "Custom Applications", "AI Solutions", "Backend Servers", "ERP Systems", "HRMS Solutions", "CRM Systems", "SaaS Products", "E-commerce Stores", "LMS Platforms", "WhatsApp Automation"];

// Shown under Contact, and repeated as structured data and in llms.txt. Keep every answer true to this file.
export const faqs = [
  {
    q: "Who is Vidhu Prakash?",
    a: `Vidhu Prakash T P is a full-stack developer from Kerala, India, with 3+ years of experience, and currently a ${experiences[0].title} at ${experiences[0].company}.`,
  },
  { q: "What can Vidhu Prakash build?", a: `${builds.join(", ")}.` },
  {
    q: "What has Vidhu Prakash built?",
    a: "Selected work includes Clauva AI (contract analysis), PBS Project Manager (B2B project management), FoYu Gifts (an online store, with the mobile app still in development), an ERP stock management tool and Flemory (AI project management, under development).",
  },
  {
    q: "Which technologies does Vidhu Prakash work with?",
    a: "React, Next.js and TypeScript on the front end, Node.js, Python and PostgreSQL on the back end, RAG and AI agents for AI features, and React Native and Flutter for mobile.",
  },
  {
    q: "Is Vidhu Prakash open to freelance work?",
    a: `Yes, with projects for clients across the world, mostly in India. Send the form on this page or email ${personalInfo.email}.`,
  },
];

export const stats = [
  { number: "50+", label: "Technologies" },
  { number: "10+", label: "Projects" },
  { number: "2+", label: "Years Exp" },
  { number: "∞", label: "Coffee Cups" },
];

export const education = [
  {
    id: 1,
    degree: "Diploma in Computer Engineering",
    institution: "AKNM Government Polytechnic College Thirurangadi",
    location: "Kerala, India",
    period: "2021 – 2024",
    gpa: "8.0 CGPA",
    description:
      "Comprehensive knowledge in software development, hardware systems, networking, embedded systems, and computer architecture through hands-on projects and industrial training.",
    achievements: [
      "Practical experience in application development and network programming",
      "Industrial training exposure in IT and engineering sectors",
    ],
  },
  {
    id: 2,
    degree: "Higher Secondary Education - Commerce and Business Studies",
    institution: "GHSS Kavanur",
    period: "2019 – 2021",
    description:
      "Studied the Commerce stream with Business Studies, covering how businesses are organised and run. Finished in 2021 and moved on to a Diploma in Computer Engineering.",
  },
];
export const certificates = [
  {
    id: 3,
    title: "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents",
    issuer: "Udemy",
    issueDate: "Mar 2026",
    certificateId: "UC-ec2d0b7f-2edd-4ed5-bbcb-6ae72efd2c48",
    expiryDate: null,
    iframeLink:
      "https://udemy-certificate.s3.amazonaws.com/image/UC-ec2d0b7f-2edd-4ed5-bbcb-6ae72efd2c48.jpg",
    verificationLink:
      "https://www.udemy.com/certificate/UC-ec2d0b7f-2edd-4ed5-bbcb-6ae72efd2c48/",
    description:
      "Transformer architectures, fine-tuning, prompt engineering, RAG pipelines, and deploying LLM applications in production. Skills directly applied in Clauva AI.",
    skills: [
      "LLM Engineering",
      "RAG",
      "QLoRA",
      "AI Agents",
      "Prompt Engineering",
    ],
  },
  {
    id: 1,
    title: "HackerRank Certified Software Engineer",
    issuer: "HackerRank",
    issueDate: "Feb 2025",
    certificateId: "F48EA52EC866",
    expiryDate: null,
    iframeLink:
      "https://user-images.githubusercontent.com/1194257/65596422-1cef2080-df97-11e9-9abb-a225204d1805.png",
    verificationLink:
      "https://www.hackerrank.com/certificates/iframe/f48ea52ec866",
    description:
      "Validated proficiency in core software engineering skills including data structures, MySQL database management, and REST API design.",
    skills: ["Data Structures", "MySQL", "REST API"],
  },
  {
    id: 2,
    title: "Responsible AI: Applying AI Principles with Google Cloud",
    issuer: "Simplilearn",
    issueDate: "Jan 2025",
    certificateId: "7816461",
    expiryDate: null,
    iframeLink:
      "https://assets.bitdegree.org/online-learning-platforms/storage/media/simplilearn-reviews-logo-big.o.png?tr=w-250",
    verificationLink: "https://simpli-web.app.link/e/Xcyj4QlgRVb",
    description:
      "Gained practical skills to design, implement, and manage responsible AI systems focusing on fairness, transparency, governance, and bias mitigation.",
    skills: ["Ethical AI", "Google Cloud AI", "Bias Mitigation"],
  },
];

export type Chapter = {
  id: string;
  year?: number; // left out for an in-between note, which is not a checkpoint
  month?: string;
  act?: string; // set on the first chapter of an act
  title: string;
  place?: string;
  story: string;
  image?: string; // a photo in public/journey/, e.g. "/journey/born.jpg"
  alt?: string; // what the photo shows
  ratio?: number; // the photo's width / height, so it is shown whole
  cut?: boolean; // a short, near-black scene
};

// The "My Journey" page, in order.
export const journey: Chapter[] = [
  {
    id: "born",
    image: "/journey/born.webp",
    ratio: 676 / 676,
    alt: "Vidhu Prakash as a young child",
    year: 2003,
    act: "Act one: before the code",
    title: "The opening shot",
    story: "Every film needs a first frame, and mine is dated 2003. No script, no code, no job titles yet. Only the start of the story.",
  },
  {
    id: "growing-up",
    title: "Growing up",
    place: "Childhood and school",
    story: "Between the opening shot and the first milestone come the quiet years. Childhood first, then school: the 10th, followed by higher secondary studies. No big set pieces yet, just the lead character growing up.",
  },
  {
    id: "commerce",
    year: 2021,
    title: "Commerce first",
    place: "Higher secondary, Commerce with Business Studies",
    story: "I finished higher secondary in Commerce with Business Studies. On paper, this was a business story. The very next scene changes the genre.",
  },
  {
    id: "polytechnic",
    year: 2021,
    act: "Act two: learning the craft",
    title: "The plot twist",
    place: "AKNM Government Polytechnic College, Thirurangadi",
    story: "Same year, new genre. I joined the college for a Diploma in Computer Engineering, and programming walked into the story. Application development, networks, hardware and embedded systems filled the frames that followed. Programming never left.",
  },
  {
    id: "montage",
    title: "The training montage",
    place: "Self-taught, one day at a time",
    story: "This is the montage between the big scenes. I learned a lot of new skills: HTML, CSS, JavaScript, Node.js, Python, Django, Flutter and more. Every day I tried to teach myself a new technology, and I kept practicing code. No big reveal yet. Just one line after another, until the next scene.",
  },
  {
    id: "techfest",
    image: "/journey/techfest.webp",
    ratio: 1400 / 749,
    alt: "Certificate of merit: first prize in C programming at ICONIX'24, a state level fest",
    year: 2023,
    title: "The first big win",
    place: "State Level Polytechnic Colleges Techfest",
    story: "C programming and problem solving, at the State Level Polytechnic Colleges Techfest. This was the first tech contest of my life, and I cracked it on the first try: first prize, with a cash award. Then it clicked. I had the potential to crack interviews.",
  },
  {
    id: "trainee",
    image: "/journey/techfriar.webp",
    ratio: 492 / 258,
    alt: "Techfriar logo",
    year: 2023,
    month: "August",
    title: "First day on set",
    place: "Techfriar Technologies, Infopark Kochi",
    story: "Techfriar was the first company I ever interviewed with, and I cracked it on the first try. Still in the final year of my diploma, I joined as a Software Development Trainee, my first industry job. Live client projects, React on my screen and real work at stake.",
  },
  {
    id: "diploma",
    image: "/journey/college.webp",
    ratio: 1268 / 708,
    alt: "A college group photo, everyone in maroon tops and white and gold",
    year: 2024,
    title: "Curtain on the classroom",
    place: "AKNM Government Polytechnic College, Thirurangadi",
    story: "Diploma in Computer Engineering, complete, with a CGPA of 8.0. One chapter closed while the next was already rolling.",
  },
  {
    id: "junior",
    image: "/journey/first-team-table.webp",
    ratio: 720 / 1248,
    alt: "Laptops on a meeting room table, with two colleagues beside them",
    year: 2024,
    month: "June",
    title: "The trainee badge comes off",
    place: "Techfriar Technologies, Infopark Kochi",
    story: "I was promoted to Junior Software Developer, with a full-time offer. The problems grew with the title: Next.js, Node.js, PostgreSQL and GraphQL, payment and identity verification integrations, and reviewing the interns' work inside a team of 30.",
  },
  {
    id: "farewell",
    image: "/journey/team.webp",
    ratio: 1252 / 716,
    alt: "The Techfriar team in a group photo",
    year: 2025,
    month: "July",
    act: "Act three: into the product",
    title: "Fade out",
    story: "I resigned from Techfriar. Almost two years there had turned a student into a developer. Cut to black.",
    cut: true,
  },
  {
    id: "sde1",
    image: "/journey/pbs.webp",
    ratio: 720 / 480,
    alt: "The PBS sign of Profile Business Solutions",
    year: 2025,
    month: "July",
    title: "A new location",
    place: "Profile Business Solutions, Mukkam, Calicut",
    story: "Same month, new scene. I joined as Software Development Engineer I (SDE-1). A lean team, and features that were mine from the first design to production.",
  },
  {
    id: "campus",
    image: "/journey/chief-guest.webp",
    ratio: 720 / 720,
    alt: "Vidhu Prakash receiving a memento at the department association event",
    title: "Honor from campus as chief guest",
    place: "AKNM Government Polytechnic College, Thirurangadi",
    story: "The story loops back to where act two began. My college honored me as chief guest, to inaugurate my department association. I gave a short talk with some tech guidance, and told the little story of my life.",
  },
  {
    id: "sde2",
    image: "/journey/fletten.webp",
    ratio: 540 / 304,
    alt: "Fletten logo",
    year: 2026,
    month: "April",
    title: "Level two",
    place: "Fletten, formerly Profile Business Solutions",
    story: "I was promoted to Software Development Engineer II (SDE-2). The role reaches past the code: leading projects, sharing tasks with colleagues, reviewing code, joining client calls, deploying on AWS and building quick MVPs and AI solutions. The story is still being written.",
  },
];

/** Used by page metadata, structured data and llms.txt, so they cannot drift apart. */
export const seo = {
  service: "Freelance full stack development",
  region: "Kerala",
  country: "IN",
  areas: [
    { type: "City", name: "Malappuram" },
    { type: "City", name: "Kozhikode", alternateName: "Calicut" },
    { type: "State", name: "Kerala" },
    { type: "Country", name: "India" },
  ],
  knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  url: "https://www.vidhuprakash.dev",
  title: "Vidhu Prakash | Freelance Full Stack Developer in Kerala, India",
  description:
    "Freelance full stack developer from Kerala, India, serving Malappuram, Calicut and clients worldwide: web apps, online stores, mobile apps and AI.",
};

/** Big project screens under Selected work, in this order. `title` must match a project above. */
export type Featured = { title: string; status?: string; summary: string; kind: "pipe" | "flow" | "tree"; steps: [name: string, note: string][] };

export const featuredProjects: Featured[] = [
  {
    title: "Flemory",
    status: "Under development",
    summary: "AI project management and client delivery for services teams. Flem, the built-in AI agent, answers clients and assigns their clear, in-scope requests automatically.",
    kind: "pipe",
    steps: [["Client asks", "Portal chat"], ["Flem checks", "Approved scope"], ["Auto-assign", "Fewest open tasks"]],
  },
  {
    title: "FoYu Gifts E-commerce",
    summary: "Online store, mobile app and custom services for a personalised and corporate gifts business in Kerala. The app is still in development.",
    kind: "flow",
    steps: [["Online store", "Shopify"], ["Mobile app", "Expo"], ["Custom services", "CRM and more"]],
  },
  {
    title: "Clauva AI",
    summary: "Contract analysis with two RAG pipelines: clause Q&A and risk scoring. Planned, built and shipped solo.",
    kind: "pipe",
    steps: [["Retrieve", "Bi-encoder fetch"], ["Rerank", "CrossEncoder"], ["Generate", "Llama 3.3 70B via Groq"]],
  },
  {
    title: "PBS Project Manager",
    summary: "B2B project management platform with daily timesheets, manager approval and five access roles.",
    kind: "tree",
    steps: [["Project", ""], ["Key activity", ""], ["Task", ""], ["Sub-task", ""]],
  },
  {
    title: "ERP Stock Management Tool",
    summary: "Clothing stock management, built as a freelance project for retail operations.",
    kind: "flow",
    steps: [["Inventory", ""], ["Stock movements", ""], ["Product data", ""]],
  },
];

/** The idea button blends through these, 5 seconds each. */
export const pitches: [ask: string, answer: string][] = [
  ["Have an idea?", "Click to turn it into a product"],
  ["Want to build a product?", "Click to plan and build it together"],
  ["Need a business solution?", "Click to build what your business needs"],
];

/** The two rows of the stack that slide past after the first screen. */
export const stackRows = [
  "Next.js  React  TypeScript  Node.js  Hono.js  PostgreSQL",
  "FastAPI  ChromaDB  Supabase  Docker  AWS EC2  RAG",
];

/** Words around the journey. The chapters themselves are in `journey`. */
export const journeyPage = {
  label: "My Journey",
  title: "My journey: from school to software engineer",
  description: `The journey of ${personalInfo.name} from 2003 to today: school, a computer engineering diploma, Techfriar Technologies and Fletten, told scene by scene.`,
  intro: "Born in 2003. Still in production.",
  outro: "The next scene is not written yet. Have an idea? It could be yours.",
};
