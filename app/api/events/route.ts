import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Event, { EVENT_CATEGORIES } from "@/models/Event";
import { getAdminSession } from "@/lib/auth";

// GET /api/events
// GET /api/events?scope=all   -> every event, admin-only (dashboard view)
// (default / public)          -> only events whose time is in the future,
//                                 sorted soonest-first (public Events page)
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const scope = request.nextUrl.searchParams.get("scope");

    if (scope === "all") {
      const session = await getAdminSession(request);
      if (!session) {
        return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
      }
      const events = await Event.find().sort({ time: -1 });
      return NextResponse.json({ events });
    }

    const events = await Event.find({ time: { $gte: new Date() } }).sort({
      time: 1,
    });
    return NextResponse.json({ events });
  } catch (error) {
    console.error("GET /api/events error:", error);
    return NextResponse.json(
      { error: "Failed to fetch events." },
      { status: 500 }
    );
  }
}

// POST /api/events  (admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await getAdminSession(request);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const body = await request.json();
    const { title, description, time, venue, category, imageUrl, registrationLink } = body;

    if (!title || !description || !time || !venue || !category) {
      return NextResponse.json(
        { error: "Title, description, date/time, venue, and category are required." },
        { status: 400 }
      );
    }

    if (!EVENT_CATEGORIES.includes(category)) {
      return NextResponse.json({ error: "Invalid category." }, { status: 400 });
    }

    await connectDB();
    const event = await Event.create({
      title,
      description,
      time: new Date(time),
      venue,
      category,
      imageUrl,
      registrationLink,
    });

    return NextResponse.json({ event }, { status: 201 });
  } catch (error: unknown) {
    console.error("POST /api/events error:", error);
    if (error instanceof Error && error.name === "ValidationError") {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json(
      { error: "Failed to create event." },
      { status: 500 }
    );
  }
}
