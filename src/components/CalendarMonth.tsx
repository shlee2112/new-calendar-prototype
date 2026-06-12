'use client'
import { useEffect, useState, type ReactNode } from 'react'
import * as Popover from '@radix-ui/react-popover'
import { DateTime } from 'luxon'
import { CaretUp, CaretDown } from '@phosphor-icons/react'
import type { CalendarEvent } from '@/types/event'
import { useEventsStore } from '@/lib/EventsStore'
import { useLiveDraft } from '@/lib/LiveDraftContext'
import { EventCard } from './EventCard'
import { EventPopover } from './popover/EventPopover'

const LEGEND: { label: string; swatch: ReactNode }[] = [
  { label: 'Live Session', swatch: <span className="h-2 w-2 rounded-full bg-blue-600" /> },
  { label: 'Async', swatch: <span className="h-2 w-2 rounded-full bg-fuchsia-600" /> },
  { label: 'In-Person', swatch: <span className="h-2 w-2 rounded-full bg-violet-600" /> },
  { label: 'Unpublished', swatch: <span className="h-2 w-2 rounded-full border border-dashed border-neutral-400" /> },
]

export function CalendarMonth({ surfaceSwitcher }: { surfaceSwitcher?: ReactNode }) {
  const { events } = useEventsStore()
  const { applyLiveDraftTo, setLiveDraft } = useLiveDraft()
  const [cursor, setCursor] = useState(DateTime.now().startOf('month'))
  const [openId, setOpenId] = useState<string | null>(null)

  const openEvent = events.find(e => e.id === openId) ?? null

  // Any close path (outside click, Escape, delete) must drop the live draft.
  useEffect(() => { if (!openEvent) setLiveDraft(null) }, [openEvent, setLiveDraft])

  // Sunday-first grid (luxon weeks start Monday; weekday % 7 shifts back to Sunday)
  const startOfMonth = cursor.startOf('month')
  const start = startOfMonth.minus({ days: startOfMonth.weekday % 7 })
  const endOfMonth = cursor.endOf('month')
  const end = endOfMonth.plus({ days: 6 - (endOfMonth.weekday % 7) })
  const days: DateTime[] = []
  let d = start
  while (d <= end) { days.push(d); d = d.plus({ days: 1 }) }

  const eventsByDay = new Map<string, CalendarEvent[]>()
  for (const e of events) {
    const live = applyLiveDraftTo(e)
    const key = DateTime.fromISO(live.startsAt).toISODate()!
    if (!eventsByDay.has(key)) eventsByDay.set(key, [])
    eventsByDay.get(key)!.push(live)
  }

  const today = DateTime.now().toISODate()

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold tracking-tight">{cursor.toFormat('LLLL yyyy')}</h2>
        <div className="flex flex-wrap items-center gap-4">
          <div className="hidden items-center gap-3 lg:flex">
            {LEGEND.map(({ label, swatch }) => (
              <span key={label} className="inline-flex items-center gap-1.5 text-xs text-neutral-600">
                {swatch}
                {label}
              </span>
            ))}
          </div>
          <div className="inline-flex items-center rounded-lg border border-neutral-200">
            <button
              className="rounded-l-lg px-3 py-1.5 text-sm font-medium hover:bg-neutral-100"
              onClick={() => setCursor(DateTime.now().startOf('month'))}
            >
              Today
            </button>
            <button
              aria-label="Previous month"
              className="border-l border-neutral-200 px-2 py-2 hover:bg-neutral-100"
              onClick={() => setCursor(cursor.minus({ months: 1 }))}
            >
              <CaretUp size={14} />
            </button>
            <button
              aria-label="Next month"
              className="rounded-r-lg border-l border-neutral-200 px-2 py-2 hover:bg-neutral-100"
              onClick={() => setCursor(cursor.plus({ months: 1 }))}
            >
              <CaretDown size={14} />
            </button>
          </div>
          {surfaceSwitcher}
        </div>
      </div>

      <Popover.Root open={openEvent != null} onOpenChange={o => { if (!o) setOpenId(null) }}>
        <div className="overflow-hidden rounded-lg border border-neutral-200">
          <div className="grid grid-cols-7">
            {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(label => (
              <div key={label} className="border-b border-neutral-200 px-2 py-2 text-center text-[11px] font-medium tracking-wide text-neutral-500">
                {label}
              </div>
            ))}
            {days.map((day, i) => {
              const inMonth = day.month === cursor.month
              const isoDay = day.toISODate()!
              const dayEvents = eventsByDay.get(isoDay) ?? []
              const isToday = isoDay === today
              return (
                <div
                  key={isoDay}
                  className={`min-h-28 border-neutral-200 p-1.5 ${i % 7 !== 0 ? 'border-l' : ''} ${i >= 7 ? 'border-t' : ''} ${inMonth ? 'bg-white' : 'bg-neutral-50/60'}`}
                >
                  <div className={`mb-1 text-center text-sm ${inMonth ? 'text-neutral-900' : 'text-neutral-400'}`}>
                    <span className={isToday ? 'inline-flex h-6 w-6 items-center justify-center rounded-full bg-neutral-900 font-medium text-white' : ''}>
                      {day.day}
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    {dayEvents.map(e => (
                      <EventCard key={e.id} event={e} isOpen={e.id === openId} onOpen={() => setOpenId(e.id)} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        {openEvent && (
          <EventPopover key={openEvent.id} event={openEvent} onClose={() => setOpenId(null)} />
        )}
      </Popover.Root>
    </section>
  )
}
