export type CalculationMode = 'start' | 'remaining'

export function timeAfterHours(time: string, hours: number, minutes = 0, anchor = new Date()): Date {
  const [hourPart, minutePart] = time.split(':').map(Number)
  const durationMinutes = hours * 60 + minutes
  const result = new Date(anchor)
  result.setHours(hourPart, minutePart + durationMinutes, 0, 0)
  return result
}

export function formatLeaveTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date)
}

export function formatCountdown(milliseconds: number): string {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000))
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return [hours, minutes, seconds].map((part) => String(part).padStart(2, '0')).join(':')
}

export function localTimeValue(date = new Date()): string {
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}