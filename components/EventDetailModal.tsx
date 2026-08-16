"use client";

import { useEffect } from "react";
import { IEvent } from "@/lib/types";
import { DEFAULT_EVENT_IMAGE } from "@/lib/constants";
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

export default function EventDetailModal({
  event,
  onClose,
}: {
  event: IEvent;
  onClose: () => void;
}) {
  // Same overlay behavior as the admin Modal: Esc to close, lock page
  // scroll while open, click the backdrop to dismiss.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={event.title}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-border bg-surface animate-fade-up"
      >
        <div className="relative h-52 w-full bg-surface-2 sm:h-64">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={event.imageUrl || DEFAULT_EVENT_IMAGE}
            alt={event.title}
            className="h-full w-full rounded-t-2xl object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = DEFAULT_EVENT_IMAGE;
            }}
          />
          <button
            onClick={onClose}
            aria-label="Close details"
            className="absolute right-3 top-3 rounded-full bg-black/50 p-2 text-white backdrop-blur-sm hover:bg-black/70"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col gap-4 p-6 sm:p-8">
          <CategoryBadge category={event.category} />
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
