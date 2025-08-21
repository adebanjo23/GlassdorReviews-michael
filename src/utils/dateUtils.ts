import { format, formatDistanceToNow, isValid, parseISO } from "date-fns";

/**
 * Format a date string to a human-readable format
 */
export function formatDate(
  dateString: string,
  formatStr = "MMM dd, yyyy"
): string {
  try {
    const date = parseISO(dateString);
    if (!isValid(date)) {
      return "Invalid date";
    }
    return format(date, formatStr);
  } catch {
    return "Invalid date";
  }
}

/**
 * Format a date to relative time (e.g., "2 days ago")
 */
export function formatRelativeTime(dateString: string): string {
  try {
    const date = parseISO(dateString);
    if (!isValid(date)) {
      return "Invalid date";
    }
    return formatDistanceToNow(date, { addSuffix: true });
  } catch {
    return "Invalid date";
  }
}

/**
 * Check if a date is within a specific range
 */
export function isDateInRange(
  dateString: string,
  startDate: Date,
  endDate: Date
): boolean {
  try {
    const date = parseISO(dateString);
    if (!isValid(date)) {
      return false;
    }
    return date >= startDate && date <= endDate;
  } catch {
    return false;
  }
}
