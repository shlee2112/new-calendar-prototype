'use client'
import { PencilSimple, Trash, X, Clock, MapPin } from '@phosphor-icons/react'
import type { CalendarEvent } from '@/types/event'
import type { Surface } from '@/lib/SurfaceContext'
import { useEventsStore } from '@/lib/EventsStore'
import { AttachmentsRow } from './AttachmentsRow'
import { MeetingRow } from './MeetingRow'
import { formatDateForType, formatTimeRange, formatTimezone } from './format'

interface Props {
  event: CalendarEvent
  surface: Surface
  onEdit: () => void
  onClose: () => void
}

export function EventPopoverView({ event, surface, onEdit, onClose }: Props) {
  const { deleteEvent } = useEventsStore()
  const isAdmin = surface === 'admin'

  return (
    <div className="space-y-3">
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          {!event.isPublished && (
            <span className="mb-1 inline-block rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-amber-900">
              Not published
            </span>
          )}
          <h3 className="break-words text-base font-semibold leading-tight">{event.title}</h3>
          {event.description && (
            <p className="mt-1 break-words text-sm text-neutral-600">{event.description}</p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {isAdmin && (
            <>
              <IconBtn label="Edit event" onClick={onEdit}><PencilSimple size={16} /></IconBtn>
              <IconBtn label="Delete event" onClick={() => { deleteEvent(event.id); onClose() }}><Trash size={16} /></IconBtn>
            </>
          )}
          <IconBtn label="Close" onClick={onClose}><X size={16} /></IconBtn>
        </div>
      </header>

      <hr className="border-neutral-200" />

      <Row icon={<Clock size={18} />}>
        <div className="text-sm">
          <div>{formatDateForType(event)} · {formatTimeRange(event)}</div>
          {event.type !== 'async' && (
            <div className="text-xs text-neutral-500">{formatTimezone(event.timezone)}</div>
          )}
        </div>
      </Row>

      {event.type === 'in_person' && event.location && (
        <Row icon={<MapPin size={18} />}><span className="text-sm">{event.location}</span></Row>
      )}

      {(event.type === 'instructor_led' || event.type === 'in_person') && event.joinUrl && (
        <MeetingRow event={event} isAdmin={isAdmin} />
      )}

      <AttachmentsRow event={event} isAdmin={isAdmin} />
    </div>
  )
}

function Row({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-md p-2">
      <span className="shrink-0 text-neutral-700">{icon}</span>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}

function IconBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button aria-label={label} onClick={onClick} className="rounded p-1.5 hover:bg-neutral-100">
      {children}
    </button>
  )
}
