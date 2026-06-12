# Calendar Event Popover Prototype

A prototype of the new calendar's event popover surface — both the **admin event setup popover** (view/edit) and the **learner event view popover** (read-only) — focused on the interaction behaviors that make the new calendar feel right.

Visual design follows the [Copilot Rethink calendar reference](https://www.figma.com/design/EmqQOReSL34ppGTYJWk5m5/Copilot-Rethink--Production-?node-id=1595-31308) in Figma.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Use the **Admin / Learner** toggle (top right) to flip between the two surfaces.

## The four behaviors

1. **Draft preservation across date changes** — open an event → edit → type a new title → pick a different date. Title, description, audience, and attachments all persist. The draft (`src/hooks/useEventDraft.ts`) initializes once and is only mutated by user action — never reset by prop changes.

2. **Outside-click rules** — clicks inside the popover, or inside any overlay it opens (date picker, timezone list), never close it — even though those overlays are portaled out of the popover's DOM tree. Nested overlays carry `data-popover-child`, and the root popover cancels Radix outside-detection for them (`src/lib/popoverGuards.ts`). Clicking the calendar background still closes it.

3. **Click-to-edit date row with live draft sync** — picking a new date in the edit form moves the event card on the calendar grid **immediately, before save**, while the popover stays open (`src/lib/LiveDraftContext.tsx`). Cancel snaps it back; save keeps it. The popover is a single `Popover.Root` at the grid level with a traveling `Popover.Anchor`, so the moving card doesn't remount (and close) the popover.

4. **Attachments as chips** — recording/slides render as chips: linked for everyone, removable (×) for admins, with "+ Add recording / slides" affordances for empty slots (admin only; learners see nothing for empty slots).

## Notes

- Persistence is in-memory only — reloading resets the fixture. That's intentional.
- Two event-type families: **instructor-led / in-person** (real start/end + timezone) and **async** (Week / Day index, UTC-noon normalized).
- Below 870px the popover renders full-screen via a Radix Dialog.
- Stack: Next.js (App Router), TypeScript, Tailwind, Radix Popover/Dialog, react-day-picker, Luxon, Phosphor icons.
