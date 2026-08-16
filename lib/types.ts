export const EVENT_CATEGORIES = [
  "Tech",
  "Cultural",
  "Sports",
  "Workshop",
  "Other",
] as const;

export type EventCategory = (typeof EVENT_CATEGORIES)[number];

export interface IEvent {
  _id: string;
  title: string;
  description: string;
  time: string;
  venue: string;
  category: EventCategory;
  imageUrl: string;
  registrationLink: string;
  createdAt: string;
  updatedAt: string;
}
