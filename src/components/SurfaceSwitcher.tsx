'use client'
import { useSurface } from '@/lib/SurfaceContext'

export function SurfaceSwitcher() {
  const { surface, setSurface } = useSurface()
  return (
    <div className="inline-flex rounded-full bg-neutral-100 p-1" role="tablist" aria-label="Surface">
      {(['admin', 'learner'] as const).map(s => (
        <button
          key={s}
          role="tab"
          aria-selected={surface === s}
          onClick={() => setSurface(s)}
          className={`rounded-full px-4 py-1.5 text-sm capitalize transition-colors ${surface === s ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:text-neutral-900'}`}
        >
          {s}
        </button>
      ))}
    </div>
  )
}
