'use client'
import { audienceGroups } from '@/data/fixture'
import type { AudienceGroup } from '@/types/event'

export function AudienceField({ value, onChange }: { value: AudienceGroup[]; onChange: (v: AudienceGroup[]) => void }) {
  const selectedIds = new Set(value.map(g => g.id))
  const toggle = (g: AudienceGroup) => {
    if (selectedIds.has(g.id)) onChange(value.filter(x => x.id !== g.id))
    else onChange([...value, g])
  }
  return (
    <div>
      <div className="mb-1 text-xs font-medium text-neutral-500">Audience</div>
      <div className="flex flex-wrap gap-1.5">
        {audienceGroups.map(g => (
          <button
            key={g.id}
            onClick={() => toggle(g)}
            className={`rounded-full border px-2.5 py-1 text-xs ${selectedIds.has(g.id) ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-neutral-200 text-neutral-700'}`}
          >
            {g.name} <span className="text-neutral-400">· {g.learnerCount}</span>
          </button>
        ))}
      </div>
      {value.length === 0 && <div className="mt-1 text-xs text-neutral-500">All learners (no group selected)</div>}
    </div>
  )
}
