export function postDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  if (typeof value !== 'string') return ''
  return value.match(/^\d{4}-\d{2}-\d{2}(?=$|[T ])/u)?.[0] ?? ''
}
