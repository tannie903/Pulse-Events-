import { connectDB } from "@/lib/db";
import Event from "@/models/Event";
import { IEvent } from "@/lib/types";
import Navbar from "@/components/Navbar";
import EventsPageClient from "@/components/EventsPageClient";

// Always render per-request: event data changes whenever an admin
// adds/edits/deletes something, and this page should reflect that
// immediately rather than serving a stale build-time snapshot.
export const dynamic = "force-dynamic";

async function getUpcomingEvents(): Promise<IEvent[]> {
  await connectDB();
  const events = await Event.find({ time: { $gte: new Date() } }).sort({ time: 1 });
  return JSON.parse(JSON.stringify(events));
}

export default async function EventsPage() {
  const events = await getUpcomingEvents();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <EventsPageClient events={events} />
      </main>
      <footer className="border-t border-border py-8 text-center text-xs text-muted">
        Built with Pulse — the MSc Society events platform.
      </footer>
    </>
  );
}
