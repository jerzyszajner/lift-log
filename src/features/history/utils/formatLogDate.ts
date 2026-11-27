import { formatShortDate } from "../../../utils/formatShortDate";

export function formatLogDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return formatShortDate(new Date(year, month - 1, day));
}
