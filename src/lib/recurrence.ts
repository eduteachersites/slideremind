import {
  isSameDay,
  addDays,
  addWeeks,
  addMonths,
  addYears,
  isAfter,
  startOfDay,
} from "date-fns";
import { CalendarEvent } from "@/types/app";

/**
 * Parse a YYYY-MM-DD string as a local-timezone date (not UTC).
 * `parseISO("2024-01-15")` returns UTC midnight which can roll back a day
 * in UTC- timezones. This function avoids that.
 */
function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day); // local midnight
}

/**
 * Given a list of stored CalendarEvent records (which may be recurring),
 * return only the instances that fall on `targetDate`.
 */
export function getEventsForDate(
  events: CalendarEvent[],
  targetDate: Date
): CalendarEvent[] {
  const results: CalendarEvent[] = [];

  for (const event of events) {
    if (occursOnDate(event, targetDate)) {
      results.push(event);
    }
  }

  return results.sort((a, b) => a.time.localeCompare(b.time));
}

/**
 * Returns true if the event (possibly recurring) has an instance on targetDate.
 */
export function occursOnDate(event: CalendarEvent, targetDate: Date): boolean {
  let startDate: Date;
  try {
    startDate = startOfDay(parseLocalDate(event.date));
  } catch {
    return false;
  }

  const target = startOfDay(targetDate);

  // Event hasn't started yet
  if (isAfter(startDate, target)) return false;

  // Non-recurring: exact match
  if (!event.recurrence || event.recurrence === "none") {
    return isSameDay(startDate, target);
  }

  // Check end date
  if (event.recurrenceEndDate) {
    let endDate: Date;
    try {
      endDate = startOfDay(parseLocalDate(event.recurrenceEndDate));
    } catch {
      endDate = new Date(8640000000000000); // max date
    }
    if (isAfter(target, endDate)) return false;
  }

  // Walk through occurrences up to targetDate
  let current = startDate;
  while (!isAfter(current, target)) {
    if (isSameDay(current, target)) return true;
    current = nextOccurrence(current, event);
    // Safety guard against infinite loops (shouldn't happen but just in case)
    if (isAfter(current, addYears(target, 10))) break;
  }

  return false;
}

/**
 * Given the current occurrence date and the event recurrence config,
 * return the next occurrence date.
 */
function nextOccurrence(current: Date, event: CalendarEvent): Date {
  switch (event.recurrence) {
    case "daily":
      return addDays(current, 1);
    case "weekly":
      return addWeeks(current, 1);
    case "biweekly":
      return addWeeks(current, 2);
    case "monthly":
      return addMonths(current, 1);
    case "bimonthly":
      return addMonths(current, 2);
    case "yearly":
      return addYears(current, 1);
    case "custom": {
      const interval = event.recurrenceInterval ?? 1;
      return addDays(current, Math.max(1, interval));
    }
    default:
      // Prevent infinite loop for "none"
      return addYears(current, 100);
  }
}

/**
 * Returns a human-readable recurrence label for display.
 */
export function recurrenceLabel(event: CalendarEvent): string | null {
  switch (event.recurrence) {
    case "none":
    case undefined:
      return null;
    case "daily":
      return "Daily";
    case "weekly":
      return "Weekly";
    case "biweekly":
      return "Every 2 weeks";
    case "monthly":
      return "Monthly";
    case "bimonthly":
      return "Every 2 months";
    case "yearly":
      return "Yearly";
    case "custom":
      return `Every ${event.recurrenceInterval ?? 1} day${(event.recurrenceInterval ?? 1) !== 1 ? "s" : ""}`;
    default:
      return null;
  }
}
