export function scheduleFromParts(parts: {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
}): string | undefined {
  const { year, month, day, hour, minute } = parts;
  if (
    ![year, month, day, hour, minute].every(Number.isInteger) ||
    year < 2000 ||
    year > 9999 ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31 ||
    hour < 0 ||
    hour > 23 ||
    minute < 0 ||
    minute > 59
  )
    return undefined;
  const date = new Date(year, month - 1, day, hour, minute, 0, 0);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day ||
    date.getHours() !== hour ||
    date.getMinutes() !== minute
  )
    return undefined;
  return date.toISOString();
}
