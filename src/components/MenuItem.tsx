import { MenuItem as MenuItemType } from "@/types/menu";
import clsx from "clsx";

interface MenuItemProps {
  item: MenuItemType;
}

export default function MenuItem({ item }: MenuItemProps) {
  return (
    <div className="menu-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 flex flex-col">
      {/* Image */}
      {item.imageUrl && (
        <div className="relative h-52 overflow-hidden">
          <img
            src={item.imageUrl}
            alt={item.name}
            className="menu-card-image w-full h-full object-cover transition-transform duration-500"
          />
          {/* Signature badge */}
          {item.isSignature && (
            <div className="absolute top-3 left-3 bg-amber-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
              Chef&apos;s Signature
            </div>
          )}
          {/* Price overlay */}
          <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm text-stone-900 font-bold text-lg px-3 py-1 rounded-full shadow">
            ${item.price}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Name + Price (when no image) */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <h4 className="font-display text-lg text-stone-900 leading-snug group-hover:text-amber-700 transition-colors">
            {item.name}
          </h4>
          {!item.imageUrl && (
            <span className="font-bold text-amber-600 text-lg whitespace-nowrap">
              ${item.price}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-stone-500 text-sm leading-relaxed flex-1">
          {item.description}
        </p>

        {/* Dietary tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          {item.isVegetarian && (
            <DietTag label="Vegetarian" color="green" symbol="🌿" />
          )}
          {item.isVegan && <DietTag label="Vegan" color="emerald" symbol="🌱" />}
          {item.isGlutenFree && (
            <DietTag label="GF" color="blue" symbol="✦" />
          )}
          {item.tags?.map((tag) => (
            <span
              key={tag}
              className="text-xs text-stone-400 bg-stone-50 border border-stone-100 rounded-full px-2.5 py-0.5 capitalize"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function DietTag({
  label,
  color,
  symbol,
}: {
  label: string;
  color: string;
  symbol: string;
}) {
  const colorMap: Record<string, string> = {
    green: "text-green-700 bg-green-50 border-green-200",
    emerald: "text-emerald-700 bg-emerald-50 border-emerald-200",
    blue: "text-blue-700 bg-blue-50 border-blue-200",
  };

  return (
    <span
      className={clsx(
        "text-xs font-medium border rounded-full px-2.5 py-0.5 flex items-center gap-1",
        colorMap[color] ?? "text-stone-600 bg-stone-50 border-stone-200"
      )}
    >
      <span>{symbol}</span>
      {label}
    </span>
  );
}
