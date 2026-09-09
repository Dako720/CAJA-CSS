import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

export function getUserTimezone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
}

export function toUserTime(date: string | Date) {
  return dayjs.utc(date).tz(getUserTimezone());
}

export function toUtcTime(date: string | Date) {
  return dayjs.tz(date, getUserTimezone()).utc();
}

export function formatUserDateTime(date: string | Date) {
  return toUserTime(date).format("DD MMM YYYY, HH:mm");
}

export function formatUserTime(date: string | Date) {
  return toUserTime(date).format("HH:mm");
}

export function formatUtcTime(date: string | Date) {
  return dayjs.utc(date).format("HH:mm [UTC]");
}

export function formatDateLabel(date: string | Date) {
  return toUserTime(date).format("dddd, DD MMM YYYY");
}

export function formatUtcDateTime(date: string | Date) {
  return dayjs.utc(date).format("DD MMM YYYY, HH:mm [UTC]");
}
