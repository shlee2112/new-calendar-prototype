'use client'
import * as Popover from '@radix-ui/react-popover'
import { DateTime } from 'luxon'
import clsx from 'clsx'
import type { CalendarEvent } from '@/types/event'

// Visual language from the Figma reference: dot + colored time + dark title,
// tinted row for async items, dashed outline for unpublished.
const TYPE_STYLES: Record<CalendarEvent['type'], { dot: string; time: string; row?: string }> = {
  instructor_led: { dot: 'bg-blue-600', time: 'text-blue-600' },
  reminder:       { dot: 'bg-yellow-400', time: 'text-yellow-600' },
  async:          { dot: 'bg-fuchsia-600', time: 'text-fuchsia-700', row: 'bg-fuchsia-50' },
  in_person:      { dot: 'bg-violet-600', time: 'text-violet-700', row: 'bg-violet-50' },
}

interface Props {
  event: CalendarEvent
  isOpen: boolean
  onOpen: () => void
}

// The popover itself lives at the CalendarMonth level (a single Popover.Root
// around the grid). The open card renders as Popover.Anchor so the popover
// follows it when a live draft moves it to another day cell — if the popover
// lived inside the card, the move would remount the card and close it.
export function EventCard({ event, isOpen, onOpen }: Props) {
  const time = event.type === 'async'
    ? `Wk ${event.weekNumber}`
    : DateTime.fromISO(event.startsAt).toFormat('h:mma').toLowerCase()

  const styles = TYPE_STYLES[event.type]

  const button = (
    <button
      onClick={onOpen}
      aria-expanded={isOpen}
      className={clsx(
        'flex w-full items-center gap-1.5 rounded px-1.5 py-0.5 text-left text-xs hover:bg-neutral-100',
        styles.row,
        !event.isPublished && 'border border-dashed border-neutral-400',
        isOpen && 'ring-2 ring-neutral-900/20'
      )}
    >
      <span className={clsx('h-1.5 w-1.5 shrink-0 rounded-full', styles.dot)} />
      <span className={clsx('shrink-0 font-medium', styles.time)}>{time}</span>
      <span className="truncate text-neutral-800">{event.title}</span>
    </button>
  )

  if (!isOpen) return button
  return <Popover.Anchor asChild>{button}</Popover.Anchor>
}
