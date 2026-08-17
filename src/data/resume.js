// Portfolio content lives here so UI components remain presentational.
export const PROFILE = { name: "Ansh Soni Verma", role: "Full Stack Developer", location: "Dehradun, Uttarakhand", email: "anshsoni2407@gmail.com", github: "https://github.com/anshsoniverma", linkedin: "https://linkedin.com/in/anshsoniverma" };
export const STATS = [["20+", "API endpoints"], ["30%", "faster delivery"], ["100%", "endpoint coverage"], ["3", "shipped projects"]];
export const SKILL_GROUPS = [
  { from: "./frontend", items: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "JavaScript (ES6+)", "Context API"] },
  { from: "./backend", items: ["Node.js", "Express.js", "REST API", "JWT", "bcrypt"] },
  { from: "./database", items: ["MongoDB", "Mongoose", "MySQL", "Sequelize", "Schema Design", "Query Optimization"] },
  { from: "./tooling", items: ["Git", "GitHub", "GitLab", "Vercel", "Render", "Postman", "Figma", "VS Code"] },
];
export const EXPERIENCE = [
  { hash: "a1c9f3e", date: "Jan 2026 - Mar 2026", role: "Software Developer Trainee", company: "Acelucid Technologies", lines: ["Built full-stack features with React.js, Node.js, MongoDB", "Designed 10+ RESTful API endpoints with full CRUD operations", "Converted Figma mockups into responsive React components", "Achieved 100% endpoint test coverage before production release"] },
  { hash: "7e2b81d", date: "Oct 2025 - Jan 2026", role: "Software Developer Intern", company: "Agami Technologies", lines: ["Implemented JWT-based authentication across protected routes", "Built reusable React component library, ~30% faster delivery", "Deployed applications on Vercel and Render", "Reduced average bug resolution time by ~25% via DevTools + logging"] },
  { hash: "4f0a6c2", date: "Mar 2023 - Nov 2024", role: "Subject Matter Expert", company: "Ienergizer Pvt. Ltd.", lines: ["Resolved complex technical queries for end users", "Trained junior team members on process and troubleshooting", "Sharpened cross-functional communication for engineering teams"] },
];
export const PROJECTS = [
  { fn: "HireHunt", title: "Hire Hunt - Full-Stack Job Portal", desc: "Dual-role hiring platform. Recruiters post and manage jobs; candidates apply and track status in real time.", bullets: ["JWT + bcrypt auth with Role-Based Access Control (RBAC)", "12+ REST endpoints, normalized MongoDB schemas, indexed queries", "Live status tracking: Applied to Accepted or Rejected"], stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind", "JWT"], demo: "https://hh-frontend-deployment.vercel.app" },
  { fn: "PortfolioClient", title: "Personal Portfolio for Client", desc: "Modern developer portfolio with project showcase, skills, timeline and contact form.", bullets: ["JWT-secured API with user-scoped MongoDB documents", "Framer Motion animations, fully responsive layout", "Express error-handling middleware for graceful failures"], stack: ["React.js", "Tailwind", "Framer Motion"], demo: "https://portfolio-nswn.vercel.app/#home" },
  { fn: "BirthdaySite", title: "Birthday Celebration Website", desc: "Interactive single-page birthday experience with a personalized, animated greeting.", bullets: ["Custom photo gallery + dynamic personalised messages", "Smooth scroll animations, mobile-first responsive design", "Background music support and layered visual effects"], stack: ["React.js", "Tailwind", "Framer Motion"], demo: "https://pratyush-bday.vercel.app" },
];
export const EDUCATION = [
  { degree: "BCA", school: "Uttaranchal University", period: "Jan 2025 - Present" },
  { degree: "B.Com", school: "HNB Garhwal University", period: "Aug 2022 - Jun 2025" },
];
