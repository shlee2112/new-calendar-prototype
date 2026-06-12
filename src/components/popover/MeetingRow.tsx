'use client'
import { VideoCamera, Copy } from '@phosphor-icons/react'
import type { CalendarEvent } from '@/types/event'

export function MeetingRow({ event, isAdmin }: { event: CalendarEvent; isAdmin: boolean }) {
  const url = event.joinUrl
  if (!url) return null
  return (
    <div className="flex items-center gap-3 rounded-md p-2">
      <VideoCamera size={20} className="shrink-0" />
      <div className="flex flex-1 items-center justify-between">
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          {isAdmin && event.hostStartUrl ? 'Join as Host' : 'Join'}
        </a>
        {isAdmin && (
          <button
            aria-label="Copy meeting URL"
            onClick={() => navigator.clipboard.writeText(event.hostStartUrl ?? url)}
            className="rounded p-1.5 hover:bg-neutral-100"
          >
            <Copy size={16} />
          </button>
        )}
      </div>
    </div>
  )
}
