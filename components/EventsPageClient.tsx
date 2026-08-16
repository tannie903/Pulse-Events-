"use client";

import { useMemo, useState } from "react";
import { IEvent, EVENT_CATEGORIES } from "@/lib/types";
import CategoryBadge from "./CategoryBadge";
import CountdownBadge from "./CountdownBadge";
import EventCard from "./EventCard";
import EventDetailPanel from "./EventDetailPanel";
import PulseDivider from "./PulseDivider";

function formatFullDate(value: string) {
  return new Date(value).toLocaleString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function EventsPageClient({ events }: { events: IEvent[] }) {
  const [nextEvent, ...restEvents] = events;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [selected, setSelected] = useState<IEvent | null>(null);

  const gridEvents = nextEvent ? restEvents : events;

  const filtered = useMemo(() => {
    return gridEvents.filter((event) => {
      const matchesCategory = category === "All" || event.category === category;
      const matchesQuery =
        query.trim() === "" ||
        event.title.toLowerCase().includes(query.toLowerCase()) ||
        event.venue.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [gridEvents, query, category]);

  function handleSelect(event: IEvent) {
    setSelected((prev) => (prev?._id === event._id ? null : event));
  }

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-14 pb-8 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-cyan">
          Campus events, live
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
          Upcoming events
        </h1>
        <p className="mt-4 max-w-xl text-muted">
          Every talk, workshop, fest, and match happening around campus. Click any event to see
          the full details.
        </p>
      </section>

      {nextEvent ? (
        <section className="mx-auto max-w-6xl px-5 sm:px-8">
          <div
            onClick={() => handleSelect(nextEvent)}
            className="cursor-pointer overflow-hidden rounded-3xl border border-border bg-surface transition-colors hover:border-accent-violet/50"
          >
            <div className="grid grid-cols-1 md:grid-cols-5">
              <div className="relative h-56 bg-surface-2 md:col-span-2 md:h-full">
                {nextEvent.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={nextEvent.imageUrl}
                    alt={nextEvent.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="font-display text-lg text-muted">Pulse</span>
                  </div>
                )}
              </div>
              <div className="flex flex-col justify-center gap-4 p-6 md:col-span-3 md:p-10">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-accent-violet/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-violet">
                    Next up
                  </span>
                  <CategoryBadge category={nextEvent.category} />
                </div>
                <h2 className="font-display text-2xl font-bold sm:text-3xl">{nextEvent.title}</h2>
                <p className="max-w-lg text-sm text-muted line-clamp-2">{nextEvent.description}</p>
                <p className="font-mono text-sm text-muted">
                  {formatFullDate(String(nextEvent.time))} · {nextEvent.venue}
                </p>
                <CountdownBadge time={String(nextEvent.time)} />
                <span className="mt-1 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-accent-cyan">
                  View details ↓
                </span>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <PulseDivider />
      </div>

      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <h2 className="mb-6 font-display text-xl font-semibold">
          {nextEvent ? "All upcoming events" : "Upcoming events"}
        </h2>

        {events.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border py-24 text-center">
            <p className="font-display text-lg">Nothing on the radar yet</p>
            <p className="mt-1 text-sm text-muted">
              Check back soon, new events are added regularly.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-xs">
                <svg
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z"
                  />
                </svg>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search events or venues..."
                  className="w-full rounded-lg border border-border bg-surface py-2.5 pl-9 pr-3 text-sm placeholder:text-muted focus:border-accent-violet/50"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {["All", ...EVENT_CATEGORIES].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      category === cat
                        ? "border-accent-violet bg-accent-violet/15 text-foreground"
                        : "border-border text-muted hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border py-20 text-center">
                <p className="font-display text-lg text-foreground">No events match your search</p>
                <p className="mt-1 text-sm text-muted">Try a different keyword or category.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((event, i) => (
                  <div
                    key={event._id}
                    className="animate-fade-up"
                    style={{ animationDelay: `${Math.min(i * 60, 300)}ms` }}
                  >
                    <EventCard event={event} onSelect={handleSelect} />
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {selected ? (
          <div className="mt-8">
            <EventDetailPanel event={selected} onClose={() => setSelected(null)} />
          </div>
        ) : null}
      </section>
    </>
  );
}
