"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ABOUT_CONTENT, CONTACT_CONTENT, MENU_ITEMS } from "@/data/portfolio";
import { SectionId } from "@/types/portfolio";
import { AtmosphericBackground } from "./AtmosphericBackground";
import { MainMenuScreen } from "./MainMenuScreen";
import { SectionShell } from "./SectionShell";
import { AboutSection } from "./sections/AboutSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { SkillsSection } from "./sections/SkillsSection";
import { ExperienceSection } from "./sections/ExperienceSection";
import { EducationSection } from "./sections/EducationSection";
import { ContactSection } from "./sections/ContactSection";

const SECTION_META: Record<
  Exclude<SectionId, "menu">,
  { title: string; subtitle: string }
> = {
  about: {
    title: ABOUT_CONTENT.title,
    subtitle: "01 // NEW GAME — BIOGRAPHY",
  },
  projects: {
    title: "MISSION SELECTION",
    subtitle: "02 // PROJECTS ARCHIVE",
  },
  skills: {
    title: "SKILL INVENTORY",
    subtitle: "03 // EQUIPPED STACK",
  },
  experience: {
    title: "MISSION LOG",
    subtitle: "04 // EXPERIENCE & LEADERSHIP",
  },
  education: {
    title: "EDUCATION",
    subtitle: "05 // ACADEMIC FOUNDATION",
  },
  contact: {
    title: CONTACT_CONTENT.title,
    subtitle: "06 // COMMUNICATION TERMINAL",
  },
};

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tagName = target.tagName;
  return (
    tagName === "INPUT" ||
    tagName === "TEXTAREA" ||
    tagName === "SELECT" ||
    target.isContentEditable
  );
}

export function PortfolioApp() {
  const [activeSection, setActiveSection] = useState<SectionId>("menu");
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const handleNavigate = useCallback((section: Exclude<SectionId, "menu">) => {
    const idx = MENU_ITEMS.findIndex((item) => item.id === section);
    if (idx !== -1) {
      setSelectedIndex(idx);
    }
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleBackToMenu = useCallback(() => {
    setActiveSection("menu");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isEditableTarget(e.target)) {
        return;
      }

      if (activeSection === "menu") {
        if (e.key === "ArrowUp") {
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev === 0 ? MENU_ITEMS.length - 1 : prev - 1
          );
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev === MENU_ITEMS.length - 1 ? 0 : prev + 1
          );
        } else if (e.key === "Enter") {
          e.preventDefault();
          const targetItem = MENU_ITEMS[selectedIndex];
          if (targetItem) {
            handleNavigate(targetItem.id);
          }
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        handleBackToMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSection, selectedIndex, handleNavigate, handleBackToMenu]);

  const renderSectionContent = (section: Exclude<SectionId, "menu">) => {
    switch (section) {
      case "about":
        return <AboutSection />;
      case "projects":
        return <ProjectsSection />;
      case "skills":
        return <SkillsSection />;
      case "experience":
        return <ExperienceSection />;
      case "education":
        return <EducationSection />;
      case "contact":
        return <ContactSection />;
    }
  };

  return (
    <div className="relative min-h-screen w-full text-slate-100">
      <AtmosphericBackground isSectionActive={activeSection !== "menu"} />

      <AnimatePresence mode="wait">
        {activeSection === "menu" ? (
          <MainMenuScreen
            key="menu"
            selectedIndex={selectedIndex}
            onSelectIndex={setSelectedIndex}
            onNavigate={handleNavigate}
          />
        ) : (
          <SectionShell
            key={activeSection}
            sectionId={activeSection}
            title={SECTION_META[activeSection].title}
            subtitle={SECTION_META[activeSection].subtitle}
            onBackToMenu={handleBackToMenu}
            onNavigate={handleNavigate}
          >
            {renderSectionContent(activeSection)}
          </SectionShell>
        )}
      </AnimatePresence>
    </div>
  );
}
