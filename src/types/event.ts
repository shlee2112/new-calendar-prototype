export type EventType = 'instructor_led' | 'async' | 'reminder' | 'in_person'

export type HostService = 'STREAM' | 'ZOOM' | 'EXTERNAL'

export interface AudienceGroup {
  id: string
  name: string        // "Cohort A", "Mentors only"
  learnerCount: number
}

export interface CalendarEvent {
  id: string
  title: string
  description: string
  type: EventType

  // Instructor-led + reminder: real start/end datetime
  // Async: startsAt is normalized to UTC noon of the day; endsAt unused
  startsAt: string    // ISO datetime
  endsAt: string      // ISO datetime
  timezone: string    // IANA, e.g. 'America/New_York' — ignored for async

  // Async only
  weekNumber?: number   // 1..N, computed from startsAt
  dayNumber?: number    // 1..N, computed from startsAt

  // Meeting (instructor-led only)
  hostService: HostService
  joinUrl?: string
  hostStartUrl?: string  // Zoom-only; admins use this to start the meeting
  isWebinar: boolean
  recordingEnabled: boolean

  // In-person only
  location?: string

  // Attachments
  recordingUrl?: string
  slidesUrl?: string

  // Audience
  audience: AudienceGroup[]   // empty = "All learners"
  isPublished: boolean
}
