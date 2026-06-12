export function isInsidePopoverChild(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false
  return target.closest('[data-popover-child]') != null
}

interface OutsideEvent {
  detail: { originalEvent: { target: EventTarget | null } }
  preventDefault: () => void
}

export function guardOutsideEvent(e: OutsideEvent) {
  if (isInsidePopoverChild(e.detail.originalEvent.target)) {
    e.preventDefault()
  }
}
