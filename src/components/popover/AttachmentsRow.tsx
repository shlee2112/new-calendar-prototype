'use client'
import { Paperclip, X, Plus } from '@phosphor-icons/react'
import type { CalendarEvent } from '@/types/event'
import { useEventsStore } from '@/lib/EventsStore'

type Slot = 'recording' | 'slides'

const SLOT_LABEL: Record<Slot, string> = { recording: 'Recording', slides: 'Slides' }

export function AttachmentsRow({ event, isAdmin }: { event: CalendarEvent; isAdmin: boolean }) {
  const { updateEvent } = useEventsStore()

  const slotUrl = (slot: Slot) =>
    slot === 'recording' ? event.recordingUrl : event.slidesUrl

  const setSlot = (slot: Slot, value: string | undefined) =>
    updateEvent(event.id, slot === 'recording' ? { recordingUrl: value } : { slidesUrl: value })

  const filled = (['recording', 'slides'] as Slot[]).filter(s => Boolean(slotUrl(s)))
  const missing = (['recording', 'slides'] as Slot[]).filter(s => !slotUrl(s))

  if (filled.length === 0 && !isAdmin) return null

  return (
    <div className="flex items-start gap-3 rounded-md p-2">
      <Paperclip size={18} className="mt-1 shrink-0" />
      <div className="flex flex-wrap items-center gap-1.5">
        {filled.map(slot => (
          <Chip key={slot} label={SLOT_LABEL[slot]} url={slotUrl(slot)!} canRemove={isAdmin} onRemove={() => setSlot(slot, undefined)} />
        ))}
        {isAdmin && missing.map(slot => (
          <button
            key={slot}
            onClick={() => {
              const url = window.prompt(`URL for ${SLOT_LABEL[slot]}`)
              if (url) setSlot(slot, url)
            }}
            className="inline-flex items-center gap-1 rounded-full border border-dashed border-neutral-300 px-2.5 py-1 text-xs text-neutral-600 hover:bg-neutral-50"
          >
            <Plus size={12} /> Add {SLOT_LABEL[slot].toLowerCase()}
          </button>
        ))}
      </div>
    </div>
  )
}

function Chip({ label, url, canRemove, onRemove }: { label: string; url: string; canRemove: boolean; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 py-0.5 pl-2.5 pr-1 text-xs">
      <a href={url} target="_blank" rel="noreferrer" className="text-neutral-800 underline-offset-2 hover:underline">
        {label}
      </a>
      {canRemove && (
        <button aria-label={`Remove ${label}`} onClick={onRemove} className="rounded-full p-0.5 hover:bg-neutral-200">
          <X size={10} />
        </button>
      )}
    </span>
  )
}
