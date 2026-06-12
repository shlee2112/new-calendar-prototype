'use client'
export function Footer({ isDirty, onCancel, onSave }: { isDirty: boolean; onCancel: () => void; onSave: () => void }) {
  return (
    <div className="flex items-center justify-end gap-2 border-t border-neutral-200 pt-3">
      <button onClick={onCancel} className="rounded-md px-3 py-1.5 text-sm hover:bg-neutral-100">Cancel</button>
      <button
        onClick={onSave}
        disabled={!isDirty}
        className="rounded-md bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white disabled:opacity-40"
      >
        Save
      </button>
    </div>
  )
}
