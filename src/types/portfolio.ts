export type SectionId =
  | "menu"
  | "about"
  | "projects"
  | "skills"
  | "experience"
  | "education"
  | "contact";

export interface MenuItem {
  id: Exclude<SectionId, "menu">;
  index: string;
  label: string;
  subtitle: string;
}

export interface ProjectItem {
  missionCode: string;
  title: string;
  category: string;
  role?: string;
  description: string;
  highlightsLabel?: "Main Features" | "Main Components";
  highlights?: string[];
  thumbnail: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillCategory {
  category: "FRONTEND" | "BACKEND" | "TOOLS";
  description: string;
  items: {
    name: string;
    iconKey: string;
  }[];
}

export interface ExperienceItem {
  code: string;
  organization: string;
  role: string;
  description: string;
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  focus: string;
}

export interface ContactChannel {
  label: string;
  value: string;
  href?: string;
  placeholderNote?: string;
  iconKey: "mail" | "github" | "linkedin";
}
