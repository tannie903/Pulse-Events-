import { Schema, models, model } from "mongoose";
import { EVENT_CATEGORIES, IEvent as ISharedEvent } from "@/lib/types";

export { EVENT_CATEGORIES } from "@/lib/types";
export type { EventCategory } from "@/lib/types";

// Server-side representation (Date objects instead of ISO strings)
export interface IEvent extends Omit<ISharedEvent, "time" | "createdAt" | "updatedAt"> {
  time: Date;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: [true, "Event title is required"],
      trim: true,
      maxlength: [120, "Title cannot exceed 120 characters"],
    },
    description: {
      type: String,
      required: [true, "Event description is required"],
      trim: true,
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },
    time: {
      type: Date,
      required: [true, "Event date & time is required"],
    },
    venue: {
      type: String,
      required: [true, "Venue is required"],
      trim: true,
      maxlength: [150, "Venue cannot exceed 150 characters"],
    },
    category: {
      type: String,
      enum: EVENT_CATEGORIES,
      required: [true, "Category is required"],
      default: "Other",
    },
    imageUrl: {
      type: String,
      trim: true,
      default: "",
    },
    registrationLink: {
      type: String,
      trim: true,
      default: "",
      validate: {
        validator: (value: string) => !value || /^https?:\/\/.+/i.test(value),
        message: "Registration link must be a valid URL starting with http:// or https://",
      },
    },
  },
  { timestamps: true }
);

EventSchema.index({ time: 1 });
EventSchema.index({ category: 1 });

// Prevent model recompilation errors during Next.js hot reload in dev
export default models.Event || model<IEvent>("Event", EventSchema);
