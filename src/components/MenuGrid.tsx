"use client";

import { useState } from "react";
import { MenuSection as MenuSectionType } from "@/types/menu";
import MenuSection from "@/components/MenuSection";
import clsx from "clsx";

interface MenuGridProps {
  sections: MenuSectionType[];
}

export default function MenuGrid({ sections }: MenuGridProps) {
  const [activeSection, setActiveSection] = useState<string>("all");

  const visibleSections =
    activeSection === "all"
      ? sections
      : sections.filter((s) => s.id === activeSection);

  return (
    <div>
      {/* Tab Navigation */}
      <div className="flex flex-wrap justify-center gap-3 mb-14">
        <button
          onClick={() => setActiveSection("all")}
          className={clsx(
            "px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border",
            activeSection === "all"
              ? "bg-amber-600 text-white border-amber-600 shadow-lg shadow-amber-200"
              : "bg-white text-stone-600 border-stone-200 hover:border-amber-400 hover:text-amber-600"
          )}
        >
          All
        </button>
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={clsx(
              "px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border flex items-center gap-2",
              activeSection === section.id
                ? "bg-amber-600 text-white border-amber-600 shadow-lg shadow-amber-200"
                : "bg-white text-stone-600 border-stone-200 hover:border-amber-400 hover:text-amber-600"
            )}
          >
            <span>{section.icon}</span>
            {section.title}
          </button>
        ))}
      </div>

      {/* Menu Sections */}
      <div className="space-y-20">
        {visibleSections.map((section) => (
          <MenuSection key={section.id} section={section} />
        ))}
      </div>
    </div>
  );
}
