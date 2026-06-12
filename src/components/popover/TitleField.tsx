'use client'
export function TitleField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder="Event name"
      className="w-full rounded-md border border-neutral-200 px-3 py-2 text-base font-medium outline-none focus:ring-2 focus:ring-blue-500"
    />
  )
}
