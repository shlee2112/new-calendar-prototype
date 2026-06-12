import { DateTime } from 'luxon'
import type { CalendarEvent } from '@/types/event'

export function formatDateForType(e: CalendarEvent): string {
  if (e.type === 'async') return `Week ${e.weekNumber} / Day ${e.dayNumber}`
  return DateTime.fromISO(e.startsAt, { zone: e.timezone }).toFormat('EEEE, MMMM d, yyyy')
}

export function formatTimeRange(e: CalendarEvent): string {
  if (e.type === 'async') return 'Async'
  const start = DateTime.fromISO(e.startsAt, { zone: e.timezone }).toFormat('h:mm a')
  if (e.type === 'reminder') return start
  const end = DateTime.fromISO(e.endsAt, { zone: e.timezone }).toFormat('h:mm a')
  return `${start} to ${end}`
}

export function formatTimezone(tz: string): string {
  const now = DateTime.now().setZone(tz)
  return `${tz.replaceAll('_', ' ')} (UTC${now.toFormat('Z')})`
}
