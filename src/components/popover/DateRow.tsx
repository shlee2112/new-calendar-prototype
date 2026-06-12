'use client'
import * as Popover from '@radix-ui/react-popover'
import { useState } from 'react'
import { DateTime } from 'luxon'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'
import { CalendarBlank, Clock, CaretDown } from '@phosphor-icons/react'
import type { EventType } from '@/types/event'

interface Props {
  eventType: EventType
  startsAt: string
  endsAt: string
  timezone: string
  onChangeDate: (d: Date) => void
  onChangeStartTime: (hhmm: string) => void
  onChangeEndTime: (hhmm: string) => void
  onChangeTimezone: (tz: string) => void
}

const TIMEZONES = ['America/Los_Angeles', 'America/Denver', 'America/Chicago', 'America/New_York', 'Europe/London', 'Europe/Paris', 'Asia/Tokyo']
const TIME_OPTIONS = generateQuarterHourOptions()

export function DateRow({ eventType, startsAt, endsAt, timezone, onChangeDate, onChangeStartTime, onChangeEndTime, onChangeTimezone }: Props) {
  const [dateOpen, setDateOpen] = useState(false)
  const [tzOpen, setTzOpen] = useState(false)

  const start = DateTime.fromISO(startsAt, { zone: timezone })
  const end = DateTime.fromISO(endsAt, { zone: timezone })

  return (
    <div className="flex items-start gap-3 py-2">
      <Clock size={20} className="mt-2 shrink-0 text-neutral-700" />
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Popover.Root open={dateOpen} onOpenChange={setDateOpen}>
            <Popover.Trigger className="inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-sm hover:bg-neutral-50">
              <span>{formatDateButton(start.toJSDate(), eventType)}</span>
              <CalendarBlank size={14} />
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Content
                data-popover-child
                align="start"
                sideOffset={4}
                className="z-50 rounded-lg bg-white p-2 shadow-lg ring-1 ring-neutral-200"
              >
                <DayPicker
                  mode="single"
                  selected={start.toJSDate()}
                  onSelect={(d) => { if (d) { onChangeDate(d); setDateOpen(false) } }}
                  weekStartsOn={0}
                />
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>

          {eventType !== 'async' && (
            <>
              <TimeSelect value={start.toFormat('HH:mm')} onChange={onChangeStartTime} />
              <span className="text-sm text-neutral-500">–</span>
              <TimeSelect value={end.toFormat('HH:mm')} onChange={onChangeEndTime} />
            </>
          )}
        </div>

        {eventType !== 'async' && (
          <Popover.Root open={tzOpen} onOpenChange={setTzOpen}>
            <Popover.Trigger className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-neutral-600 hover:bg-neutral-100">
              {timezone.replaceAll('_', ' ')} <CaretDown size={10} />
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Content data-popover-child align="start" sideOffset={4} className="z-50 w-64 rounded-lg bg-white p-1 shadow-lg ring-1 ring-neutral-200">
                {TIMEZONES.map(tz => (
                  <button
                    key={tz}
                    onClick={() => { onChangeTimezone(tz); setTzOpen(false) }}
                    className={`block w-full rounded px-2 py-1.5 text-left text-sm hover:bg-neutral-100 ${tz === timezone ? 'bg-neutral-100' : ''}`}
                  >
                    {tz.replaceAll('_', ' ')}
                  </button>
                ))}
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>
        )}
      </div>
    </div>
  )
}

function formatDateButton(d: Date, eventType: EventType): string {
  if (eventType === 'async') {
    // Recompute week/day from the day-of-year for the demo
    const dt = DateTime.fromJSDate(d)
    const dayNumber = Math.floor(dt.diff(DateTime.fromObject({ year: dt.year, month: 1, day: 1 }), 'days').days) + 1
    return `Week ${Math.ceil(dayNumber / 7)} · Day ${dayNumber}`
  }
  return DateTime.fromJSDate(d).toFormat('EEE, MMM d')
}

function TimeSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className="rounded-md border border-neutral-200 bg-white px-2 py-1.5 text-sm focus:ring-2 focus:ring-blue-500"
    >
      {TIME_OPTIONS.map(t => <option key={t} value={t}>{formatTime(t)}</option>)}
    </select>
  )
}

function generateQuarterHourOptions(): string[] {
  const out: string[] = []
  for (let h = 0; h < 24; h++) for (let m = 0; m < 60; m += 15) {
    out.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`)
  }
  return out
}

function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:${String(m).padStart(2, '0')} ${period}`
}
