export const personalInfo = {
  name: "Nitish Rout",
  title: "Frontend Developer",
  roles: ["Frontend Developer", "React Specialist", "UI/UX Enthusiast", "Web Animator"],
  summary:
    "Passionate frontend developer with hands-on experience building responsive, performant web applications. I craft elegant user interfaces with a strong focus on animations, accessibility, and developer experience. I love turning complex ideas into seamless digital experiences.",
  email: "nitishrout@example.com",
  linkedin: "https://linkedin.com/in/nitishrout",
  github: "https://github.com/nitishrout",
  location: "India",
};

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Framer Motion", level: 88 },
      { name: "GSAP", level: 80 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", level: 78 },
      { name: "Express.js", level: 75 },
      { name: "REST APIs", level: 85 },
      { name: "GraphQL", level: 70 },
      { name: "Supabase", level: 80 },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git & GitHub", level: 90 },
      { name: "Vite", level: 88 },
      { name: "Figma", level: 82 },
      { name: "VS Code", level: 95 },
      { name: "Docker", level: 65 },
    ],
  },
  {
    category: "AI Tools",
    items: [
      { name: "ChatGPT", level: 90 },
      { name: "GitHub Copilot", level: 88 },
      { name: "Cursor AI", level: 85 },
      { name: "Midjourney", level: 72 },
    ],
  },
];

export const experiences = [
  {
    company: "Yensi Solutions",
    role: "Frontend Developer",
    duration: "2023 – Present",
    location: "India",
    type: "Full-time",
    achievements: [
      "Built and maintained complex React dashboards with real-time data visualization",
      "Implemented HPGL Dashboard with advanced chart rendering and drill-down analytics",
      "Developed ThermaTrack — an IoT temperature monitoring system with live alerts",
      "Reduced page load times by 40% through code splitting and lazy loading",
      "Led frontend architecture decisions and established coding standards for the team",
    ],
  },
];

export const projects = [
  {
    id: 1,
    name: "HPGL Dashboard",
    description:
      "A comprehensive analytics dashboard for HPGL data with real-time charts, drill-down views, advanced filtering, and exportable reports. Built for enterprise-grade performance with complex data visualization.",
    techStack: ["React", "TypeScript", "Recharts", "Tailwind CSS", "Supabase"],
    image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    color: "from-cyan-500/20 to-blue-600/20",
  },
  {
    id: 2,
    name: "AI Pujari",
    description:
      "An AI-powered religious assistant that provides personalized puja guidance, mantras, and rituals based on user intent. Integrates LLM APIs with a conversational interface and multi-language support.",
    techStack: ["React", "Node.js", "OpenAI API", "Framer Motion", "MongoDB"],
    image: "https://images.pexels.com/photos/3280130/pexels-photo-3280130.jpeg?auto=compress&cs=tinysrgb&w=800",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    color: "from-amber-500/20 to-orange-600/20",
  },
  {
    id: 3,
    name: "ThermaTrack",
    description:
      "IoT-based temperature monitoring system with real-time sensor data, alert thresholds, historical trend analysis, and automated notifications. Built for industrial and healthcare environments.",
    techStack: ["React", "TypeScript", "MQTT", "Chart.js", "Express.js"],
    image: "https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=800",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    color: "from-emerald-500/20 to-teal-600/20",
  },
];

export const certifications = [
  {
    title: "React - The Complete Guide",
    issuer: "Udemy / Maximilian Schwarzmüller",
    year: "2023",
    icon: "award",
    color: "from-blue-500/30 to-cyan-500/30",
  },
  {
    title: "TypeScript Masterclass",
    issuer: "Udemy",
    year: "2023",
    icon: "code",
    color: "from-sky-500/30 to-blue-500/30",
  },
  {
    title: "Next.js & React - The Complete Guide",
    issuer: "Udemy",
    year: "2024",
    icon: "layers",
    color: "from-slate-500/30 to-zinc-500/30",
  },
  {
    title: "Tailwind CSS From Scratch",
    issuer: "Udemy / Brad Traversy",
    year: "2023",
    icon: "palette",
    color: "from-teal-500/30 to-cyan-500/30",
  },
  {
    title: "Node.js API Masterclass",
    issuer: "Udemy",
    year: "2024",
    icon: "server",
    color: "from-green-500/30 to-emerald-500/30",
  },
  {
    title: "Framer Motion & GSAP Animations",
    issuer: "Frontend Masters",
    year: "2024",
    icon: "zap",
    color: "from-amber-500/30 to-yellow-500/30",
  },
];
