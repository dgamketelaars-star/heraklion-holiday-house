import { addDays, startOfDay } from "date-fns";

export const PROPERTY_NAME = "Holiday House & Roof Garden";
export const MAX_GUESTS = 2;

/**
 * Sample booked periods, generated relative to today so the demo
 * calendar always shows a realistic mix of open and booked dates.
 * Replace with a real feed (e.g. an iCal export) when going live.
 */
const today = startOfDay(new Date());
const block = (startOffset: number, nights: number) => ({
  from: addDays(today, startOffset),
  to: addDays(today, startOffset + nights - 1),
});

export const bookedRanges = [
  block(3, 4),
  block(12, 7),
  block(26, 5),
  block(38, 10),
  block(57, 4),
  block(70, 8),
  block(92, 6),
];

export const isBooked = (day: Date) =>
  bookedRanges.some((r) => day >= r.from && day <= r.to);

/** True when any night of the stay [from, to) falls on a booked day. */
export const overlapsBooked = (from: Date, to: Date) =>
  bookedRanges.some((r) => from <= r.to && to > r.from);
