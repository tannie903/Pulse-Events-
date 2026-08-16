import { EventCategory } from "@/lib/types";

const CATEGORY_STYLES: Record<EventCategory, { bg: string; text: string; dot: string }> = {
  Tech: { bg: "bg-cat-tech/10", text: "text-cat-tech", dot: "bg-cat-tech" },
  Cultural: { bg: "bg-cat-cultural/10", text: "text-cat-cultural", dot: "bg-cat-cultural" },
  Sports: { bg: "bg-cat-sports/10", text: "text-cat-sports", dot: "bg-cat-sports" },
  Workshop: { bg: "bg-cat-workshop/10", text: "text-cat-workshop", dot: "bg-cat-workshop" },
  Other: { bg: "bg-cat-other/10", text: "text-cat-other", dot: "bg-cat-other" },
};

export default function CategoryBadge({
  category,
  solid = false,
}: {
  category: EventCategory;
  solid?: boolean;
}) {
  const style = CATEGORY_STYLES[category] ?? CATEGORY_STYLES.Other;

  if (solid) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1 text-xs font-medium text-white">
        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
        {category}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${style.bg} ${style.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {category}
    </span>
  );
}
