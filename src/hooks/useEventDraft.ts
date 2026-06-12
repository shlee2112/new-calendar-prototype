'use client'
import { useState, useCallback, useRef } from 'react'
import type { CalendarEvent } from '@/types/event'

export type EventDraft = Omit<CalendarEvent, 'id' | 'isPublished'> & { isPublished: boolean }

export function useEventDraft(initial: CalendarEvent) {
  const initialRef = useRef(initial)
  const [draft, setDraft] = useState<EventDraft>(() => toDraft(initial))

  const update = useCallback(
    <K extends keyof EventDraft>(field: K, value: EventDraft[K]) => {
      setDraft(d => ({ ...d, [field]: value }))
    },
    []
  )

  // Bulk update for the date row, which changes startsAt + endsAt + (for async) week/day in one shot
  const updateMany = useCallback((patch: Partial<EventDraft>) => {
    setDraft(d => ({ ...d, ...patch }))
  }, [])

  const reset = useCallback(() => setDraft(toDraft(initialRef.current)), [])

  const isDirty = !shallowEqualDraft(draft, toDraft(initialRef.current))

  return { draft, update, updateMany, reset, isDirty }
}

function toDraft(e: CalendarEvent): EventDraft {
  const { id: _id, ...rest } = e
  return rest
}

function shallowEqualDraft(a: EventDraft, b: EventDraft): boolean {
  const keys = Object.keys(a) as (keyof EventDraft)[]
  for (const k of keys) if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) return false
  return true
}
