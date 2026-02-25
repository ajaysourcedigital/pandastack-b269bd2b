import { MenuSection as MenuSectionType } from "@/types/menu";
import MenuItem from "@/components/MenuItem";

interface MenuSectionProps {
  section: MenuSectionType;
}

export default function MenuSection({ section }: MenuSectionProps) {
  return (
    <div>
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-8">
        <span className="text-3xl">{section.icon}</span>
        <div>
          <h3 className="font-display text-3xl md:text-4xl text-stone-900">
            {section.title}
          </h3>
          {section.subtitle && (
            <p className="text-stone-400 text-sm mt-0.5">{section.subtitle}</p>
          )}
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-stone-200 to-transparent ml-4" />
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {section.items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
