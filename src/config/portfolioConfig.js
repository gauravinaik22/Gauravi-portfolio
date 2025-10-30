// src/config/portfolioConfig.js

const portfolioConfig = {
  // ==================== PERSONAL INFORMATION ====================
  personalInfo: {
    name: "Gauravi Naik",
    firstName: "Gauravi",
    lastName: "Naik",
    email: "naikgauravi84@gmail.com",
    tagline: "Exploring, creating, and growing through technology",
    bio: "A passionate and curious learner currently pursuing B.Tech in IoT. Gauravi enjoys merging creativity with technology — from designing apps to building IoT prototypes. With experience in sponsorship, PR, and creative teams, she thrives on turning innovative ideas into impactful solutions.",
    profileImage: `${process.env.PUBLIC_URL}/my-photo.jpg`, // Add your image in public folder
    location: "Mumbai, Maharashtra, India",
  },

  // ==================== SOCIAL LINKS ====================
  socialLinks: {
    github: "https://github.com/gauravinaik22",
    linkedin: "https://www.linkedin.com/in/gauravi-naik-21694530b/",
    twitter: "https://twitter.com/",
    instagram: "https://www.instagram.com/",
    portfolio: "", // Add live portfolio URL after deployment
  },

  // ==================== NAVIGATION ====================
  navigation: {
    logo: "Gauravi Naik",
    menuItems: [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
      { name: "About", path: "/about" },
      { name: "Certificates", path: "/certifications" },
    ],
  },

  // ==================== EXPERIENCE & ACHIEVEMENTS ====================
  experiences: [
    {
      title: "Vice Chairperson - IEI Committee",
      tech: "",
      description: "Part of the working committee managing creative campaigns and sponsorship outreach for technical events under IEI.",
      gradient: "from-amber-400 to-orange-500",
      borderColor: "border-amber-400",
    },
    {
      title: "Creative Team Member - Zephyr & TSDW Events",
      tech: "Canva, Photoshop, Event Branding",
      description: "Designed event posters, digital creatives, and assisted in organizing cultural and technical events.",
      gradient: "from-pink-400 to-rose-500",
      borderColor: "border-pink-400",
    },
    {
      title: "IoT Prototype Developer",
      tech: "Arduino, ESP8266, Sensors",
      description: "Built and tested small-scale IoT prototypes for academic and personal projects, focusing on automation and environmental monitoring.",
      gradient: "from-blue-400 to-indigo-500",
      borderColor: "border-blue-400",
    },
  ],

  // ==================== SKILLS ====================
  skills: [
    { name: "C++", level: 85 },
    { name: "Arduino / ESP8266", level: 90 },
    { name: "React / Tailwind CSS", level: 80 },
    { name: "Python", level: 75 },
    { name: "Canva / Photoshop", level: 85 },
    { name: "Public Relations & Sponsorship", level: 90 },
  ],

  // ==================== CERTIFICATIONS ====================
  certifications: [
    
  ],

  // ==================== AREAS OF INTEREST ====================
  interests: [
    // { name: "App Development", emoji: "", color: "bg-blue-100 dark:bg-blue-900/30" },
    { name: "IoT & Hardware", emoji: "", color: "bg-green-100 dark:bg-green-900/30" },
    { name: "AI & ML", emoji: "", color: "bg-pink-100 dark:bg-pink-900/30" },
    { name: "Creative Design", emoji: "", color: "bg-purple-100 dark:bg-purple-900/30" },
    // { name: "Cloud & Automation", emoji: "", color: "bg-indigo-100 dark:bg-indigo-900/30" },
    { name: "Public Relations", emoji: "", color: "bg-yellow-100 dark:bg-yellow-900/30" },
  ],

  // ==================== JOURNEY / TIMELINE ====================
  journey: [
    {
      year: "2025",
      title: "Portfolio Website Launch",
      description: "Developed and deployed personal React-based portfolio showcasing projects and certifications.",
      color: "indigo",
    },
    
    {
      year: "2022",
      title: "Joined B.Tech in IoT",
      description: "Began journey in technology with a focus on IoT and embedded systems.",
      color: "green",
    },
  ],

  // ==================== PROJECTS ====================
  projects: [
  ],

  // ==================== FOOTER ====================
  footer: {
    copyrightText: "© 2025 Gauravi Naik · All rights reserved.",
    tagline: "Building, Learning & Evolving",
    subtitle: "Let's Connect",
  },
};

export default portfolioConfig;
