// Mock data for portfolio - Replace with actual data later

export const personalInfo = {
  name: "Shamoil Rao",
  title: "Flutter Developer",
  tagline: "Building production-grade mobile & web applications",
  email: "53srao786@gmail.com",
  phone: "+91 8435510384",
  location: "Indore, India",
  bio: "Experienced Flutter Developer with a proven track record of delivering production-grade mobile and web applications. Proficient in Flutter/Dart, GetX, and Firebase. Skilled in REST/WebSocket integrations, backend collaboration (FastAPI, PostgreSQL), and CI/CD deployments (Docker, Nginx on VPS). Emphasizes modular architecture, animation-rich UI/UX, and performance optimization.",
  social: {
    linkedin: "https://linkedin.com/in/shamoilrao",
    github: "https://github.com/ShamoilRao44",
    email: "mailto:53srao786@gmail.com"
  },
  imageUrl: "/images/profile/shamoil.jpg", // ← ADD YOUR PHOTO HERE (shamoil.jpg or shamoil.png)
  resumeUrl: "/resume.pdf" // ← ADD YOUR RESUME HERE as /public/resume.pdf
};

export const skills = [
  { name: "Flutter", category: "Framework", icon: "Smartphone" },
  { name: "Dart", category: "Language", icon: "Code2" },
  { name: "C++", category: "Language", icon: "Code" },
  { name: "FastAPI", category: "Backend", icon: "Server" },
  { name: "PostgreSQL", category: "Database", icon: "Database" },
  { name: "Firebase", category: "Backend", icon: "Flame" },
  { name: "Docker", category: "DevOps", icon: "Container" },
  { name: "Git/GitHub", category: "Tools", icon: "GitBranch" },
  { name: "GetX", category: "State Management", icon: "Zap" },
  { name: "Nginx", category: "DevOps", icon: "ServerCog" },
  { name: "Hive", category: "Database", icon: "Box" },
  { name: "WebSocket", category: "Tools", icon: "Radio" }
];

export const experience = [
  {
    id: 1,
    company: "weQRed",
    role: "Flutter Developer Intern",
    location: "Remote (Indore, IN)",
    duration: "Feb 2024 - Present",
    description: [
      "Developed and optimized a Flutter web application hosted on a VPS using Docker, enhancing deployment efficiency and scalability.",
      "Integrated Firebase services and Hive for local data storage, ensuring offline support and data synchronization.",
      "Utilized GetX for state management, leading to reduced rebuilds and improved app performance.",
      "Implemented custom animations using flutter_animate to boost user engagement and UI experience."
    ],
    current: true
  },
  {
    id: 2,
    company: "OEPP Innovation Pvt. Ltd.",
    role: "Flutter Developer Intern",
    location: "Remote (Indore, IN)",
    duration: "Jul 2023 - Oct 2023",
    description: [
      "Built and maintained Flutter mobile applications, integrating RESTful APIs for dynamic data retrieval.",
      "Designed a modular UI architecture for improved maintainability and code reusability.",
      "Optimized application performance, achieving a 30% reduction in startup time through efficient caching strategies.",
      "Collaborated within a team environment using Git for version control."
    ],
    current: false
  }
];

export const projects = [
  {
    id: 1,
    title: "weQRed - Restaurant Management",
    description: "A SaaS-based restaurant service software enabling QR-based order management and payment processing.",
    tech: ["Flutter", "FastAPI", "PostgreSQL", "Docker"],
    features: [
      "Real-time WebSocket communication for instant order updates and kitchen synchronization.",
      "CI/CD pipelines for automated deployment on Docker and VPS, ensuring reliability and seamless updates."
    ],
    imageUrl: "/images/projects/weqred.jpg", // Add your project image here
    demoUrl: "https://your-live-demo-link.com", // ← REPLACE WITH YOUR LIVE DEMO URL
    githubUrl: "https://github.com/yourusername/weqred" // ← REPLACE WITH YOUR GITHUB REPO URL
  },
  {
    id: 2,
    title: "Tethys - Factory Management",
    description: "An end-to-end platform for factory operations, focusing on tracking workforce efficiency, production, and inventory.",
    tech: ["Flutter", "GetX", "Web Dashboard"],
    features: [
      "Efficient state management using GetX for seamless UI updates and optimal performance.",
      "Comprehensive tracking of workforce, production metrics, and inventory management."
    ],
    imageUrl: "/images/projects/tethys.jpg", // Add your project image here
    demoUrl: "https://your-live-demo-link.com", // ← REPLACE WITH YOUR LIVE DEMO URL
    githubUrl: "https://github.com/yourusername/tethys" // ← REPLACE WITH YOUR GITHUB REPO URL
  },
  {
    id: 3,
    title: "Natural Himalayas Portfolio",
    description: "A custom portfolio website developed for an organic frozen foods brand to showcase products and company vision.",
    tech: ["Flutter Web", "FastAPI", "PostgreSQL", "Docker"],
    features: [
      "Interactive UI animations using Flutter Animate to enhance user engagement and aesthetics.",
      "Hosted on a VPS with SSL integration for secure and smooth performance."
    ],
    imageUrl: "/images/projects/natural-himalayas.jpg", // Add your project image here
    demoUrl: "https://your-live-demo-link.com", // ← REPLACE WITH YOUR LIVE DEMO URL
    githubUrl: "https://github.com/yourusername/natural-himalayas" // ← REPLACE WITH YOUR GITHUB REPO URL
  }
];

export const education = [
  {
    id: 1,
    degree: "B.Tech in Computer Science and Information Technology",
    institution: "Acropolis Institute of Technology and Research",
    location: "Indore",
    duration: "Aug 2021 - July 2025",
    cgpa: "7.41",
    logoUrl: "/images/education/aitr-logo.png" // ← ADD COLLEGE LOGO HERE (aitr-logo.png or .jpg)
  },
  {
    id: 2,
    degree: "Higher Secondary Education",
    institution: "Carmel Convent Senior Secondary School",
    location: "Nimach",
    duration: "Mar 2018 - July 2020",
    cgpa: "7.3",
    logoUrl: "/images/education/carmel-logo.png" // ← ADD SCHOOL LOGO HERE (carmel-logo.png or .jpg)
  }
];

export const achievements = [
  {
    id: 1,
    title: "Co-Founder of Flutter Development Club",
    description: "Established and led a community of app developers within the CSIT branch of AITR.",
    year: "2022"
  },
  {
    id: 2,
    title: "Workshop Instructor",
    description: "Conducted workshops on Flutter and Git/GitHub, providing guidance on app development and version control to students.",
    year: "2023"
  },
  {
    id: 3,
    title: "1st Prize in Sabrang Kavi Sammelan",
    description: "Awarded for showcasing original Urdu poetry at AITR's cultural fest.",
    year: "2023"
  }
];