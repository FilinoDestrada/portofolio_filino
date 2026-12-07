import {
  ContactChannel,
  EducationItem,
  ExperienceItem,
  MenuItem,
  ProjectItem,
  SkillCategory,
} from "@/types/portfolio";

export const PLAYER_PROFILE = {
  fullName: "Filino Mazza Destrada Hutagalung",
  shortBrand: "FILINO MAZZA DESTRADA HUTAGALUNG",
  role: "Frontend Developer",
  academicTitle: "Informatics Engineering Student",
  location: "Indonesia",
  avatar: "/images/avatar-placeholder.svg",
  status: "ONLINE",
  version: "PORTFOLIO VERSION 1.0",
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "about",
    index: "01",
    label: "NEW GAME / ABOUT ME",
    subtitle: "Character Profile & Background",
  },
  {
    id: "projects",
    index: "02",
    label: "PROJECTS",
    subtitle: "Mission Selection & Case Studies",
  },
  {
    id: "skills",
    index: "03",
    label: "SKILL INVENTORY",
    subtitle: "Equipped Technologies & Tools",
  },
  {
    id: "experience",
    index: "04",
    label: "EXPERIENCE",
    subtitle: "Mission Log & Leadership History",
  },
  {
    id: "education",
    index: "05",
    label: "EDUCATION",
    subtitle: "Academic Foundation",
  },
  {
    id: "contact",
    index: "06",
    label: "CONTACT",
    subtitle: "Start a New Connection",
  },
];

export const ABOUT_CONTENT = {
  title: "CHARACTER PROFILE",
  description:
    "I'm an Informatics Engineering student passionate about frontend development, modern web technologies, and creating meaningful digital experiences.",
  introduction:
    "Focused on crafting clean, responsive, and intuitive web interfaces where visual restraint meets solid engineering. I enjoy translating complex requirements into structured, accessible frontend architectures.",
  careerInterests: [
    "Frontend Web Development",
    "Modern React & Next.js Architectures",
    "Interactive UI/UX Engineering",
    "Design Systems & Responsive Interfaces",
  ],
  strengths: [
    {
      title: "Structured Problem Solving",
      detail:
        "Breaking down interface and application requirements into maintainable components.",
    },
    {
      title: "Team Collaboration & Leadership",
      detail:
        "Experience contributing in engineering teams and leading student organization programs.",
    },
    {
      title: "Attention to Visual Clarity",
      detail:
        "Prioritizing readability, spacing, and purposeful motion over unnecessary clutter.",
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    missionCode: "MISSION 01",
    title: "Diskominfo Kabupaten Bekasi",
    category: "Internship Project",
    role: "Frontend Developer Intern",
    description:
      "Contributed to the frontend development of a team project during my internship at Diskominfo Kabupaten Bekasi. Focused on developing user interfaces and implementing frontend components using Next.js.",
    thumbnail: "/images/mission-01.svg",
    tags: ["Next.js", "React", "JavaScript / TypeScript"],
  },
  {
    missionCode: "MISSION 02",
    title: "AfterCredits",
    category: "Web Development",
    description:
      "A movie community platform designed for film enthusiasts to share reviews, discuss movie endings, discover hidden gems, and explore personalized movie recommendations. Inspired by Letterboxd, IMDb, and Rotten Tomatoes.",
    highlightsLabel: "Main Features",
    highlights: [
      "Movie reviews and ratings",
      "Ending Discussion Zone",
      "Hidden Gem Finder",
      "Movie Taste Profile",
      "Daily Movie Recommendations",
    ],
    thumbnail: "/images/mission-02.svg",
    tags: ["Laravel", "PHP", "MySQL"],
  },
  {
    missionCode: "MISSION 03",
    title: "IoT RFID Attendance System",
    category: "IoT Development",
    description:
      "An IoT-based attendance system that uses RFID technology to identify users through RFID cards. The system reads card data using an RFID reader and processes attendance records automatically, making attendance management more efficient and reducing manual recording.",
    highlightsLabel: "Main Components",
    highlights: [
      "RFID Reader",
      "RFID Cards",
      "Microcontroller",
      "Attendance Data Processing",
      "Attendance Record Storage",
    ],
    thumbnail: "/images/mission-03.svg",
    tags: ["RFID", "Microcontroller (ESP32 / Arduino)", "IoT", "Database"],
  },
  {
    missionCode: "MISSION 04",
    title: "Campus Room Booking System",
    category: "Web Development",
    description:
      "A campus room booking platform designed to help students view room availability and request reservations for campus facilities more easily.",
    highlightsLabel: "Main Features",
    highlights: [
      "Room availability information",
      "Room booking management",
      "Campus facility information",
    ],
    thumbnail: "/images/mission-04.svg",
    tags: ["Web Development", "[Framework & Database]"],
  },
  {
    missionCode: "MISSION 05",
    title: "Skill Swap Platform",
    category: "Web Development",
    description:
      "A student skill-sharing platform that allows university students to exchange knowledge, find learning partners, develop new skills, and discover internship opportunities.",
    highlightsLabel: "Main Features",
    highlights: [
      "Student skill-sharing",
      "Learning partner discovery",
      "Student collaboration",
      "Internship information",
    ],
    thumbnail: "/images/mission-05.svg",
    tags: ["Web Development", "[Framework & Database]"],
  },
];

export const SKILL_INVENTORY: SkillCategory[] = [
  {
    category: "FRONTEND",
    description: "Core interface languages, frameworks, and styling systems.",
    items: [
      { name: "HTML", iconKey: "code" },
      { name: "CSS", iconKey: "palette" },
      { name: "JavaScript", iconKey: "braces" },
      { name: "React", iconKey: "atom" },
      { name: "Next.js", iconKey: "layers" },
      { name: "Tailwind CSS", iconKey: "wind" },
    ],
  },
  {
    category: "BACKEND",
    description: "Server-side frameworks, APIs, and relational databases.",
    items: [
      { name: "Laravel", iconKey: "server" },
      { name: "REST API", iconKey: "network" },
      { name: "MySQL", iconKey: "database" },
    ],
  },
  {
    category: "TOOLS",
    description: "Version control and daily development environment.",
    items: [
      { name: "Git", iconKey: "git-branch" },
      { name: "GitHub", iconKey: "github" },
      { name: "VS Code", iconKey: "terminal" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    code: "LOG 01",
    organization: "Diskominfo Kabupaten Bekasi",
    role: "Frontend Developer Intern",
    description:
      "Contributed to frontend development within a team project using Next.js.",
    tags: ["Next.js", "Frontend Development", "Team Collaboration"],
  },
  {
    code: "LOG 02",
    organization: "Paramadina Social Care",
    role: "Head of Education Development Center",
    description:
      "Led a team of 10 members and coordinated educational and social programs.",
    tags: ["Leadership", "Program Coordination", "Team Management"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Informatics Engineering",
    institution: "[UNIVERSITY NAME]",
    period: "[EDUCATION PERIOD]",
    focus:
      "Undergraduate studies focused on software engineering, web technologies, and user-centered system design.",
  },
];

export const CONTACT_CONTENT: {
  title: string;
  description: string;
  channels: ContactChannel[];
} = {
  title: "START A NEW CONNECTION",
  description:
    "I'm open to collaboration, internship opportunities, and new challenges.",
  channels: [
    {
      label: "Email",
      value: "[EMAIL ADDRESS PLACEHOLDER]",
      placeholderNote: "Replace with your email address",
      iconKey: "mail",
    },
    {
      label: "GitHub",
      value: "[GITHUB PROFILE PLACEHOLDER]",
      placeholderNote: "Replace with your GitHub profile URL",
      iconKey: "github",
    },
    {
      label: "LinkedIn",
      value: "[LINKEDIN PROFILE PLACEHOLDER]",
      placeholderNote: "Replace with your LinkedIn profile URL",
      iconKey: "linkedin",
    },
  ],
};
