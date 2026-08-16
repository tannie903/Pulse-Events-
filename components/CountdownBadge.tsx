"use client";

import { useEffect, useState } from "react";

function getTimeParts(target: string) {
  const diff = new Date(target).getTime() - Date.now();
  if (diff <= 0) return null;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

export default function CountdownBadge({
  time,
  compact = false,
}: {
  time: string;
  compact?: boolean;
}) {
  const [parts, setParts] = useState(() => getTimeParts(time));

  useEffect(() => {
    const interval = setInterval(() => setParts(getTimeParts(time)), 1000);
    return () => clearInterval(interval);
  }, [time]);

  if (!parts) {
    return (
      <span className="font-mono text-sm text-muted">Happening now / past</span>
    );
  }

  if (compact) {
    return (
      <span className="font-mono text-sm text-accent-cyan">
        {parts.days > 0 ? `${parts.days}d ` : ""}
        {String(parts.hours).padStart(2, "0")}:
        {String(parts.minutes).padStart(2, "0")}:
        {String(parts.seconds).padStart(2, "0")}
      </span>
    );
  }

  return (
    <div className="flex items-center gap-3 font-mono">
      {[
        { label: "days", value: parts.days },
        { label: "hrs", value: parts.hours },
        { label: "min", value: parts.minutes },
        { label: "sec", value: parts.seconds },
      ].map((unit) => (
        <div key={unit.label} className="flex flex-col items-center">
          <span className="text-2xl sm:text-3xl font-semibold text-foreground tabular-nums">
            {String(unit.value).padStart(2, "0")}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-muted">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
