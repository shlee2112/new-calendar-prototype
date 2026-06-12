'use client'
import { SurfaceSwitcher } from '@/components/SurfaceSwitcher'
import { CalendarMonth } from '@/components/CalendarMonth'

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-8">
      <CalendarMonth surfaceSwitcher={<SurfaceSwitcher />} />
    </main>
  )
}
