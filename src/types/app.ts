export interface SlideshowItem {
  id: string;
  text: string;
  createdAt: number;
}

export type RecurrenceType =
  | "none"
  | "daily"
  | "weekly"
  | "biweekly"
  | "monthly"
  | "bimonthly"
  | "yearly"
  | "custom"; // custom uses recurrenceInterval (in days)

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD — the START date
  time: string; // HH:MM
  recurrence?: RecurrenceType; // defaults to "none" / one-time if missing
  recurrenceInterval?: number; // only used when recurrence === "custom" (days between occurrences)
  recurrenceEndDate?: string; // YYYY-MM-DD — optional end date for recurring events
  createdAt: number;
}

export interface InspirationQuote {
  id: string;
  text: string;
  author?: string;
  createdAt: number;
}

export interface Goal {
  id: string;
  text: string;
  deadline?: string; // YYYY-MM-DD
  createdAt: number;
}

export interface StudyPair {
  id: string;
  topic: string;
  question: string;
  answer: string;
  createdAt: number;
}

export interface PositiveWord {
  id: string;
  text: string;
  createdAt: number;
}

export interface QuizPair {
  id: string;
  question: string;
  answer: string;
  delay: number; // seconds before answer is revealed (default 5)
  createdAt: number;
}

export interface PhotoItem {
  id: string;
  url: string;
  caption?: string;
  createdAt: number;
}

export interface RssFeed {
  id: string;
  url: string;
  title: string; // user-defined label or auto-detected feed title
  createdAt: number;
}

export interface RssFeedItem {
  title: string;
  link: string;
  pubDate?: string;
  description?: string;
  feedTitle: string;
  feedId: string;
}

// A cached news headline to show in the slideshow panel
export interface NewsHeadline {
  id: string;
  title: string;
  link: string;
  feedTitle: string;
  feedId: string;
  fetchedAt: number;
}
