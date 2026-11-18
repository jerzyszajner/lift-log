export function updateAt<T>(
  list: T[],
  index: number,
  changes: Partial<T>,
): T[] {
  return list.map((item, i) => (i === index ? { ...item, ...changes } : item));
}
