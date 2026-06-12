'use client'
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { CalendarEvent } from '@/types/event'

interface LiveDraft {
  eventId: string
  draftStartsAt: string  // ISO
}

interface LiveDraftStore {
  liveDraft: LiveDraft | null
  setLiveDraft: (d: LiveDraft | null) => void
  applyLiveDraftTo: (event: CalendarEvent) => CalendarEvent
}

const Ctx = createContext<LiveDraftStore | null>(null)

export function LiveDraftProvider({ children }: { children: ReactNode }) {
  const [liveDraft, setLiveDraft] = useState<LiveDraft | null>(null)

  const applyLiveDraftTo = useCallback(
    (e: CalendarEvent): CalendarEvent => {
      if (!liveDraft || liveDraft.eventId !== e.id) return e
      return { ...e, startsAt: liveDraft.draftStartsAt }
    },
    [liveDraft]
  )

  const value = useMemo(
    () => ({ liveDraft, setLiveDraft, applyLiveDraftTo }),
    [liveDraft, applyLiveDraftTo]
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useLiveDraft() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useLiveDraft must be used inside LiveDraftProvider')
  return ctx
}
