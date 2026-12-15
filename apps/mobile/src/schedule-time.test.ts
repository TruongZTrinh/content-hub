import { expect, it } from "vitest";
import { scheduleFromParts } from "./schedule-time";

it("preserves local date and 24-hour time when converting a schedule to ISO", () => {
  const value = scheduleFromParts({
    year: 2027,
    month: 1,
    day: 12,
    hour: 19,
    minute: 45,
  });
  expect(value).toBeDefined();
  const result = new Date(value!);
  expect([
    result.getFullYear(),
    result.getMonth() + 1,
    result.getDate(),
    result.getHours(),
    result.getMinutes(),
  ]).toEqual([2027, 1, 12, 19, 45]);
});
it("rejects invalid dates instead of rolling them into another month", () => {
  expect(
    scheduleFromParts({ year: 2027, month: 2, day: 29, hour: 9, minute: 0 }),
  ).toBeUndefined();
  expect(
    scheduleFromParts({ year: 2028, month: 2, day: 29, hour: 9, minute: 0 }),
  ).toBeDefined();
  expect(
    scheduleFromParts({ year: 2027, month: 13, day: 1, hour: 9, minute: 0 }),
  ).toBeUndefined();
});
it("rejects invalid clock values and fractional input", () => {
  for (const patch of [
    { hour: 24 },
    { minute: 60 },
    { minute: -1 },
    { day: 1.5 },
    { year: NaN },
  ])
    expect(
      scheduleFromParts({
        year: 2027,
        month: 1,
        day: 1,
        hour: 9,
        minute: 0,
        ...patch,
      }),
    ).toBeUndefined();
});
