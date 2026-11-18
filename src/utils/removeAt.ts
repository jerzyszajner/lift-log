export function removeAt<T>(list: T[], index: number): T[] {
  return list.filter((_, i) => i !== index);
}
