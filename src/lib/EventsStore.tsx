'use client'
import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { fixtureEvents } from '@/data/fixture'
import type { CalendarEvent } from '@/types/event'

interface EventsStore {
  events: CalendarEvent[]
  updateEvent: (id: string, patch: Partial<CalendarEvent>) => void
  deleteEvent: (id: string) => void
}

const Ctx = createContext<EventsStore | null>(null)

export function EventsStoreProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CalendarEvent[]>(fixtureEvents)

  const updateEvent = useCallback((id: string, patch: Partial<CalendarEvent>) => {
    setEvents(prev => prev.map(e => (e.id === id ? { ...e, ...patch } : e)))
  }, [])

  const deleteEvent = useCallback((id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id))
  }, [])

  return <Ctx.Provider value={{ events, updateEvent, deleteEvent }}>{children}</Ctx.Provider>
}

export function useEventsStore() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useEventsStore must be used inside EventsStoreProvider')
  return ctx
}
