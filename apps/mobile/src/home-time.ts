// Hermes on the installed Android client has DateTimeFormat but no
// RelativeTimeFormat. Keep this compact Home label independent of that API.
export function homeUpdatedLabel(
  timestamp: string,
  language: string,
  now = Date.now(),
): string {
  const updatedAt = Date.parse(timestamp);
  if (!Number.isFinite(updatedAt)) return "";
  const minutes = Math.max(0, Math.floor((now - updatedAt) / 60000));
  if (minutes === 0) return language === "vi" ? "Vừa xong" : "Just now";
  if (minutes < 60)
    return language === "vi" ? `${minutes} phút trước` : `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24)
    return language === "vi" ? `${hours} giờ trước` : `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return language === "vi" ? `${days} ngày trước` : `${days}d ago`;
}

export function homeScheduleLabel(
  timestamp: string,
  language: string,
  now = new Date(),
): string {
  const date = new Date(timestamp);
  if (!Number.isFinite(date.getTime())) return "";
  const locale = language === "vi" ? "vi-VN" : "en-US";
  const time = new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
  const day =
    date.toDateString() === now.toDateString()
      ? language === "vi"
        ? "Hôm nay"
        : "Today"
      : new Intl.DateTimeFormat(locale, {
          month: "short",
          day: "numeric",
        }).format(date);
  return `${day} · ${time}`;
}
