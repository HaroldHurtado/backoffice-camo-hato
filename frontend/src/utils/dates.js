export function formatDate(value) {
  if (!value) return '—'

  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value

  return date.toLocaleDateString('es', { year: 'numeric', month: 'short', day: '2-digit' })
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10)
}
