"use client";

import { IEvent } from "@/lib/types";
import CategoryBadge from "./CategoryBadge";

function formatFullDate(value: string) {
  return new Date(value).toLocaleString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function EventDetailPanel({
  event,
  onClose,
}: {
  event: IEvent;
  onClose: () => void;
}) {
  return (
    <div className="animate-fade-up overflow-hidden rounded-2xl border border-accent-violet/40 bg-surface">
      <div className="h-1 w-full bg-gradient-to-r from-accent-violet to-accent-cyan" />
      <div className="grid grid-cols-1 md:grid-cols-5">
        <div className="relative h-48 w-full bg-surface-2 md:col-span-2 md:h-full">
          {event.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={event.imageUrl}
              alt={event.title}
              className="h-full w-full object-cover"
              onError={(e) => ((e.target as HTMLImageElement).style.visibility = "hidden")}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <span className="font-display text-lg text-muted">Pulse</span>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4 p-6 md:col-span-3 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <CategoryBadge category={event.category} />
            </div>
            <button
              onClick={onClose}
              aria-label="Close details"
              className="shrink-0 rounded-lg p-1.5 text-muted hover:bg-surface-2 hover:text-foreground"
            >
              ✕
            </button>
          </div>

          <h3 className="font-display text-2xl font-bold leading-snug">{event.title}</h3>
          <p className="text-sm leading-relaxed text-muted">{event.description}</p>

          <div className="flex flex-col gap-1 font-mono text-sm text-muted">
            <span>{formatFullDate(String(event.time))}</span>
            <span>{event.venue}</span>
          </div>

          {event.registrationLink ? (
            <a
              href={event.registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex w-fit items-center justify-center rounded-lg bg-gradient-to-r from-accent-violet to-accent-cyan px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Register Now →
            </a>
          ) : (
            <span className="mt-1 inline-flex w-fit cursor-not-allowed items-center justify-center rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-muted">
              Registration opening soon
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
