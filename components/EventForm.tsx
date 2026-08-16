"use client";

import { useState } from "react";
import { EVENT_CATEGORIES, IEvent } from "@/lib/types";

export interface EventFormValues {
  title: string;
  description: string;
  time: string; // datetime-local string
  venue: string;
  category: string;
  imageUrl: string;
  registrationLink: string;
}

function toDatetimeLocal(value?: string) {
  if (!value) return "";
  const d = new Date(value);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export default function EventForm({
  initialEvent,
  onSubmit,
  onCancel,
  submitting,
}: {
  initialEvent?: IEvent;
  onSubmit: (values: EventFormValues) => void;
  onCancel: () => void;
  submitting: boolean;
}) {
  const [values, setValues] = useState<EventFormValues>({
    title: initialEvent?.title ?? "",
    description: initialEvent?.description ?? "",
    time: toDatetimeLocal(initialEvent?.time as unknown as string),
    venue: initialEvent?.venue ?? "",
    category: initialEvent?.category ?? "Tech",
    imageUrl: initialEvent?.imageUrl ?? "",
    registrationLink: initialEvent?.registrationLink ?? "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof EventFormValues, string>>>({});

  function update<K extends keyof EventFormValues>(key: K, value: EventFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof EventFormValues, string>> = {};

    if (!values.title.trim()) next.title = "Title is required.";
    else if (values.title.length > 120) next.title = "Keep it under 120 characters.";

    if (!values.description.trim()) next.description = "Description is required.";
    else if (values.description.length > 2000) next.description = "Keep it under 2000 characters.";

    if (!values.time) next.time = "Date & time is required.";

    if (!values.venue.trim()) next.venue = "Venue is required.";

    if (values.imageUrl.trim() && !/^https?:\/\/.+/i.test(values.imageUrl))
      next.imageUrl = "Must be a valid URL.";

    if (values.registrationLink.trim() && !/^https?:\/\/.+/i.test(values.registrationLink))
      next.registrationLink = "Must be a valid URL starting with http(s)://";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) onSubmit(values);
  }

  const inputClass = (field: keyof EventFormValues) =>
    `w-full rounded-lg border bg-surface-2 px-3.5 py-2.5 text-sm focus:border-accent-violet/50 ${
      errors[field] ? "border-red-500/60" : "border-border"
    }`;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="mb-1.5 block text-xs font-medium text-muted">Event title</label>
        <input
          value={values.title}
          onChange={(e) => update("title", e.target.value)}
          className={inputClass("title")}
          placeholder="Annual Hackathon 2026"
        />
        {errors.title && <p className="mt-1 text-xs text-red-400">{errors.title}</p>}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-muted">Description</label>
        <textarea
          value={values.description}
          onChange={(e) => update("description", e.target.value)}
          rows={3}
          className={inputClass("description")}
          placeholder="What's this event about?"
        />
        {errors.description && <p className="mt-1 text-xs text-red-400">{errors.description}</p>}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-muted">Date & time</label>
          <input
            type="datetime-local"
            value={values.time}
            onChange={(e) => update("time", e.target.value)}
            className={inputClass("time")}
          />
          {errors.time && <p className="mt-1 text-xs text-red-400">{errors.time}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-muted">Category</label>
          <select
            value={values.category}
            onChange={(e) => update("category", e.target.value)}
            className={inputClass("category")}
          >
            {EVENT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-muted">Venue</label>
        <input
          value={values.venue}
          onChange={(e) => update("venue", e.target.value)}
          className={inputClass("venue")}
          placeholder="Main Auditorium"
        />
        {errors.venue && <p className="mt-1 text-xs text-red-400">{errors.venue}</p>}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-muted">
          Banner image URL <span className="text-muted/70">(optional — add anytime)</span>
        </label>
        <input
          value={values.imageUrl}
          onChange={(e) => update("imageUrl", e.target.value)}
          className={inputClass("imageUrl")}
          placeholder="https://images.unsplash.com/..."
        />
        {errors.imageUrl && <p className="mt-1 text-xs text-red-400">{errors.imageUrl}</p>}
        {values.imageUrl && !errors.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={values.imageUrl}
            alt="Preview"
            className="mt-2 h-24 w-full rounded-lg object-cover"
            onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
          />
        ) : null}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-muted">
          Registration link <span className="text-muted/70">(optional — add anytime)</span>
        </label>
        <input
          value={values.registrationLink}
          onChange={(e) => update("registrationLink", e.target.value)}
          className={inputClass("registrationLink")}
          placeholder="https://forms.gle/..."
        />
        {errors.registrationLink && (
          <p className="mt-1 text-xs text-red-400">{errors.registrationLink}</p>
        )}
      </div>

      <div className="mt-2 flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-border px-4 py-2.5 text-sm text-muted hover:text-foreground"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-gradient-to-r from-accent-violet to-accent-cyan px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {submitting ? "Saving..." : initialEvent ? "Save changes" : "Create event"}
        </button>
      </div>
    </form>
  );
}
