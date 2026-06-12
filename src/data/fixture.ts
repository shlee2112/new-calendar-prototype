import type { CalendarEvent } from '@/types/event'

const today = new Date()
const baseISO = (offsetDays: number, hour = 10, minute = 0) => {
  const d = new Date(today)
  d.setDate(d.getDate() + offsetDays)
  d.setHours(hour, minute, 0, 0)
  return d.toISOString()
}

export const audienceGroups = [
  { id: 'g1', name: 'Cohort A', learnerCount: 42 },
  { id: 'g2', name: 'Cohort B', learnerCount: 38 },
  { id: 'g3', name: 'Mentors',  learnerCount: 6  },
]

export const fixtureEvents: CalendarEvent[] = [
  {
    id: 'e1',
    title: 'Welcome & Course Kickoff',
    description: 'Meet your instructors and walk through the syllabus.',
    type: 'instructor_led',
    startsAt: baseISO(2, 13, 0),
    endsAt:   baseISO(2, 14, 0),
    timezone: 'America/New_York',
    hostService: 'STREAM',
    joinUrl: 'https://example.com/join/welcome',
    isWebinar: false,
    recordingEnabled: true,
    audience: [],
    isPublished: true,
  },
  {
    id: 'e2',
    title: 'Week 1 — Async Discussion',
    description: 'Post your introduction and respond to two peers.',
    type: 'async',
    startsAt: baseISO(0, 12, 0),
    endsAt:   baseISO(0, 12, 0),
    timezone: 'UTC',
    weekNumber: 1,
    dayNumber: 1,
    hostService: 'EXTERNAL',
    isWebinar: false,
    recordingEnabled: false,
    audience: [],
    isPublished: true,
  },
  {
    id: 'e3',
    title: 'Office Hours — Cohort A',
    description: 'Bring questions about week 2 assignments.',
    type: 'instructor_led',
    startsAt: baseISO(4, 16, 0),
    endsAt:   baseISO(4, 17, 0),
    timezone: 'America/New_York',
    hostService: 'ZOOM',
    joinUrl: 'https://zoom.us/j/12345',
    hostStartUrl: 'https://zoom.us/s/12345',
    isWebinar: true,
    recordingEnabled: true,
    recordingUrl: 'https://example.com/rec/123',
    slidesUrl: 'https://example.com/slides/123',
    audience: [{ id: 'g1', name: 'Cohort A', learnerCount: 42 }],
    isPublished: true,
  },
  {
    id: 'e4',
    title: 'Capstone Showcase (In-Person)',
    description: 'Present your final project to the cohort.',
    type: 'in_person',
    startsAt: baseISO(10, 18, 0),
    endsAt:   baseISO(10, 21, 0),
    timezone: 'America/New_York',
    hostService: 'EXTERNAL',
    isWebinar: false,
    recordingEnabled: false,
    location: '500 Howard St, 4th Floor, San Francisco, CA',
    audience: [],
    isPublished: false,
  },
]
