import CategoryBadge from "./CategoryBadge";
import { IEvent } from "@/lib/types";

function formatDateTime(value: string) {
  return new Date(value).toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function EventCard({
  event,
  onSelect,
}: {
  event: IEvent;
  onSelect?: (event: IEvent) => void;
}) {
  return (
    <article
      onClick={() => onSelect?.(event)}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all hover:border-accent-violet/50 hover:-translate-y-0.5 ${
        onSelect ? "cursor-pointer" : ""
      }`}
    >
      <div className="relative h-44 w-full overflow-hidden bg-surface-2">
        {event.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={event.imageUrl}
            alt={event.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "data:image/svg+xml;base64," +
                btoa(
                  `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='200'><rect width='400' height='200' fill='#1c1c2a'/><text x='50%' y='50%' fill='#8a8a9e' font-family='sans-serif' font-size='14' text-anchor='middle'>Image unavailable</text></svg>`
                );
            }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-display text-sm text-muted">Pulse</span>
          </div>
        )}
        <div className="absolute top-3 left-3">
          <CategoryBadge category={event.category} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-lg font-semibold leading-snug line-clamp-2">
          {event.title}
        </h3>
        <p className="text-sm text-muted line-clamp-2">{event.description}</p>

        <div className="mt-auto flex flex-col gap-1.5 pt-2 text-sm text-muted font-mono">
          <span>{formatDateTime(String(event.time))}</span>
          <span className="truncate">{event.venue}</span>
        </div>

        {event.registrationLink ? (
          <a
            href={event.registrationLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-accent-violet to-accent-cyan px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Register Now →
          </a>
        ) : (
          <span className="mt-2 inline-flex cursor-not-allowed items-center justify-center rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-muted">
            Registration opening soon
          </span>
        )}
      </div>
    </article>
  );
}
