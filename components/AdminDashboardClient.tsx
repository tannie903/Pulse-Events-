"use client";

import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { IEvent } from "@/lib/types";
import CategoryBadge from "./CategoryBadge";
import Modal from "./Modal";
import EventForm, { EventFormValues } from "./EventForm";

function formatDateTime(value: string) {
  return new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function AdminDashboardClient({ initialEvents }: { initialEvents: IEvent[] }) {
  const [events, setEvents] = useState<IEvent[]>(initialEvents);
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState<null | "create" | "edit">(null);
  const [activeEvent, setActiveEvent] = useState<IEvent | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<IEvent | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [nowMs] = useState(() => Date.now());

  const stats = useMemo(() => {
    const upcoming = events.filter((e) => new Date(e.time).getTime() >= nowMs).length;
    const past = events.length - upcoming;
    const categoryCounts = events.reduce<Record<string, number>>((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + 1;
      return acc;
    }, {});
    const topCategory =
      Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";
    return { total: events.length, upcoming, past, topCategory };
  }, [events, nowMs]);

  const filtered = useMemo(() => {
    if (!query.trim()) return events;
    return events.filter(
      (e) =>
        e.title.toLowerCase().includes(query.toLowerCase()) ||
        e.venue.toLowerCase().includes(query.toLowerCase())
    );
  }, [events, query]);

  async function handleCreate(values: EventFormValues) {
    setSubmitting(true);
    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create event.");
      setEvents((prev) => [data.event, ...prev]);
      toast.success("Event created");
      setModal(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleEdit(values: EventFormValues) {
    if (!activeEvent) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/events/${activeEvent._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update event.");
      setEvents((prev) => prev.map((e) => (e._id === data.event._id ? data.event : e)));
      toast.success("Event updated");
      setModal(null);
      setActiveEvent(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/events/${deleteTarget._id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete event.");
      setEvents((prev) => prev.filter((e) => e._id !== deleteTarget._id));
      toast.success("Event deleted");
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-muted">Manage every event on Pulse.</p>
        </div>
        <button
          onClick={() => setModal("create")}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-accent-violet to-accent-cyan px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          + New event
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Total events", value: stats.total },
          { label: "Upcoming", value: stats.upcoming },
          { label: "Past", value: stats.past },
          { label: "Top category", value: stats.topCategory },
        ].map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-border bg-[#935073] p-4">
            <p className="font-mono text-2xl font-semibold text-white">{stat.value}</p>
            <p className="mt-1 text-xs text-white/80">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="relative w-full sm:max-w-xs">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your events..."
          className="w-full rounded-lg border border-border bg-surface py-2.5 px-3.5 text-sm placeholder:text-muted focus:border-accent-violet/50"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border py-20 text-center">
          <p className="font-display text-lg">
            {events.length === 0 ? "No events yet" : "No matches"}
          </p>
          <p className="mt-1 text-sm text-muted">
            {events.length === 0
              ? "Create your first event to get it live on the public page."
              : "Try a different search term."}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((event) => {
            const isPast = new Date(event.time).getTime() < nowMs;
            return (
              <div
                key={event._id}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-[#935073] p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {event.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={event.imageUrl}
                      alt=""
                      className="h-14 w-14 shrink-0 rounded-lg object-cover bg-black/15"
                      onError={(e) => ((e.target as HTMLImageElement).style.visibility = "hidden")}
                    />
                  ) : (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-black/15 text-xs text-white/80">
                      —
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate font-medium text-white">{event.title}</p>
                      <CategoryBadge category={event.category} solid />
                      {isPast && (
                        <span className="rounded-full bg-black/45 px-2 py-0.5 text-[10px] uppercase text-white">
                          Past
                        </span>
                      )}
                      {(!event.imageUrl || !event.registrationLink) && (
                        <span className="rounded-full bg-amber-900/70 px-2 py-0.5 text-[10px] uppercase text-amber-100">
                          Needs details
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate font-mono text-xs text-white/80">
                      {formatDateTime(String(event.time))} · {event.venue}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-2 self-end sm:self-auto">
                  <button
                    onClick={() => {
                      setActiveEvent(event);
                      setModal("edit");
                    }}
                    className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-white hover:border-white/50"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setDeleteTarget(event)}
                    className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-500"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {modal === "create" && (
        <Modal title="Create event" onClose={() => setModal(null)}>
          <EventForm onSubmit={handleCreate} onCancel={() => setModal(null)} submitting={submitting} />
        </Modal>
      )}

      {modal === "edit" && activeEvent && (
        <Modal
          title="Edit event"
          onClose={() => {
            setModal(null);
            setActiveEvent(null);
          }}
        >
          <EventForm
            initialEvent={activeEvent}
            onSubmit={handleEdit}
            onCancel={() => {
              setModal(null);
              setActiveEvent(null);
            }}
            submitting={submitting}
          />
        </Modal>
      )}

      {deleteTarget && (
        <Modal title="Delete event?" onClose={() => setDeleteTarget(null)}>
          <p className="text-sm text-muted">
            This will permanently remove{" "}
            <span className="font-medium text-foreground">{deleteTarget.title}</span> and
            take it off the public page. This can&apos;t be undone.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button
              onClick={() => setDeleteTarget(null)}
              className="rounded-lg border border-border px-4 py-2.5 text-sm text-muted hover:text-foreground"
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="rounded-lg bg-red-500/90 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-50"
            >
              {deleting ? "Deleting..." : "Delete event"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}