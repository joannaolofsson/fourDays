// File parsing, slug/date helpers

export function getCycleId(dateStr: string): string {
  const date = new Date(dateStr)
  const day = date.getDate() - (date.getDate() % 4)
  const base = new Date(date.getFullYear(), date.getMonth(), day)
  return `${base.toISOString().split('T')[0]}_cycle`
}
