import { connectDB } from "@/lib/db";
import Event from "@/models/Event";
import { IEvent } from "@/lib/types";
import AdminDashboardClient from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

async function getAllEvents(): Promise<IEvent[]> {
  await connectDB();
  const events = await Event.find().sort({ time: -1 });
  return JSON.parse(JSON.stringify(events));
}

export default async function DashboardPage() {
  const events = await getAllEvents();
  return <AdminDashboardClient initialEvents={events} />;
}
