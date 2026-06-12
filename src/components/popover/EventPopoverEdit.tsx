'use client'
import { useEffect } from 'react'
import { DateTime } from 'luxon'
import type { CalendarEvent } from '@/types/event'
import { useEventDraft } from '@/hooks/useEventDraft'
import { useEventsStore } from '@/lib/EventsStore'
import { useLiveDraft } from '@/lib/LiveDraftContext'
import { DateRow } from './DateRow'
import { TitleField } from './TitleField'
import { DescriptionField } from './DescriptionField'
import { AudienceField } from './AudienceField'
import { AttachmentsRow } from './AttachmentsRow'
import { Footer } from './Footer'

interface Props {
  event: CalendarEvent
  onCancel: () => void
  onSaved: () => void
}

export function EventPopoverEdit({ event, onCancel, onSaved }: Props) {
  const { draft, update, updateMany, isDirty } = useEventDraft(event)
  const { updateEvent } = useEventsStore()
  const { setLiveDraft } = useLiveDraft()

  // Live sync: as soon as draft.startsAt changes, the calendar grid behind reflects it.
  useEffect(() => {
    setLiveDraft({ eventId: event.id, draftStartsAt: draft.startsAt })
  }, [draft.startsAt, event.id, setLiveDraft])

  const save = () => {
    updateEvent(event.id, draft)
    setLiveDraft(null)
    onSaved()
  }

  const cancel = () => { setLiveDraft(null); onCancel() }

  return (
    <div className="space-y-3">
      <TitleField value={draft.title} onChange={v => update('title', v)} />
      <DateRow
        eventType={draft.type}
        startsAt={draft.startsAt}
        endsAt={draft.endsAt}
        timezone={draft.timezone}
        onChangeDate={(d) => updateMany(deriveStartEnd(draft, d))}
        onChangeStartTime={(hhmm) => updateMany(applyTime(draft, hhmm, 'start'))}
        onChangeEndTime={(hhmm) => updateMany(applyTime(draft, hhmm, 'end'))}
        onChangeTimezone={(tz) => update('timezone', tz)}
      />
      <DescriptionField value={draft.description} onChange={v => update('description', v)} />
      <AudienceField value={draft.audience} onChange={v => update('audience', v)} />
      <AttachmentsRow event={{ ...event, ...draft, id: event.id }} isAdmin />
      <Footer isDirty={isDirty} onCancel={cancel} onSave={save} />
    </div>
  )
}

function deriveStartEnd(draft: Pick<CalendarEvent, 'startsAt' | 'endsAt' | 'type'>, newDay: Date) {
  if (draft.type === 'async') {
    const startsAt = new Date(newDay)
    startsAt.setUTCHours(12, 0, 0, 0)  // normalize to UTC noon — production pattern
    const epoch = DateTime.fromJSDate(startsAt).toUTC()
    // Async week/day numbering is anchored to some course-start day; for the prototype, count days from Jan 1.
    const dayNumber = Math.floor(epoch.diff(DateTime.fromObject({ year: epoch.year, month: 1, day: 1 }, { zone: 'utc' }), 'days').days) + 1
    return {
      startsAt: startsAt.toISOString(),
      endsAt: startsAt.toISOString(),
      weekNumber: Math.ceil(dayNumber / 7),
      dayNumber,
    }
  }
  const oldStart = DateTime.fromISO(draft.startsAt)
  const oldEnd = DateTime.fromISO(draft.endsAt)
  const lengthMin = oldEnd.diff(oldStart, 'minutes').minutes
  const newStart = DateTime.fromJSDate(newDay).set({ hour: oldStart.hour, minute: oldStart.minute, second: 0, millisecond: 0 })
  const newEnd = newStart.plus({ minutes: lengthMin })
  return { startsAt: newStart.toISO()!, endsAt: newEnd.toISO()! }
}

function applyTime(draft: Pick<CalendarEvent, 'startsAt' | 'endsAt'>, hhmm: string, which: 'start' | 'end') {
  const [h, m] = hhmm.split(':').map(Number)
  if (which === 'start') {
    const newStart = DateTime.fromISO(draft.startsAt).set({ hour: h, minute: m })
    const oldStart = DateTime.fromISO(draft.startsAt)
    const oldEnd = DateTime.fromISO(draft.endsAt)
    const lengthMin = oldEnd.diff(oldStart, 'minutes').minutes
    return { startsAt: newStart.toISO()!, endsAt: newStart.plus({ minutes: lengthMin }).toISO()! }
  }
  return { endsAt: DateTime.fromISO(draft.endsAt).set({ hour: h, minute: m }).toISO()! }
}
