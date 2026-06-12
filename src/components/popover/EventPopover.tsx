'use client'
import * as Popover from '@radix-ui/react-popover'
import * as Dialog from '@radix-ui/react-dialog'
import { useEffect, useState } from 'react'
import type { CalendarEvent } from '@/types/event'
import { useSurface } from '@/lib/SurfaceContext'
import { EventPopoverView } from './EventPopoverView'
import { EventPopoverEdit } from './EventPopoverEdit'
import { guardOutsideEvent } from '@/lib/popoverGuards'

export function EventPopover({ event, onClose }: { event: CalendarEvent; onClose: () => void }) {
  const { surface } = useSurface()
  const [mode, setMode] = useState<'view' | 'edit'>('view')
  const isMobile = useIsMobile()

  const body = mode === 'view' ? (
    <EventPopoverView
      event={event}
      surface={surface}
      onEdit={() => setMode('edit')}
      onClose={onClose}
    />
  ) : (
    <EventPopoverEdit
      event={event}
      onCancel={() => setMode('view')}
      onSaved={() => { setMode('view'); onClose() }}
    />
  )

  // Mobile fallback: below 870px the popover renders full-screen via a Dialog.
  if (isMobile) {
    return (
      <Dialog.Root open onOpenChange={o => { if (!o) onClose() }}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-40 bg-black/30" />
          <Dialog.Content className="fixed inset-0 z-50 overflow-y-auto bg-white p-4 outline-none">
            <Dialog.Title className="sr-only">{event.title}</Dialog.Title>
            {body}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    )
  }

  return (
    <Popover.Portal>
      <Popover.Content
        align="start"
        sideOffset={6}
        className="z-50 w-[420px] rounded-xl bg-white p-4 shadow-lg ring-1 ring-neutral-200 outline-none"
        onPointerDownOutside={guardOutsideEvent}
        onInteractOutside={guardOutsideEvent}
        onFocusOutside={guardOutsideEvent}
      >
        <div onClick={e => e.stopPropagation()}>{body}</div>
      </Popover.Content>
    </Popover.Portal>
  )
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 869px)')
    const onChange = () => setIsMobile(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return isMobile
}
