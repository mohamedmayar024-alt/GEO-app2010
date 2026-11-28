# Project memory

## Product intent & audience

- Arabic-first (RTL) interactive app linking recycling to neurological health awareness.
- Internal app name shown to users: "GEO" (project title is "EcoLens").
- Audience: Arabic-speaking users interested in environmental impact and personal health risk from plastics/toxins.
- Core features: Material Scanner, Neurotoxins info, Risk Calculator, Marine Life (interactive sea map), Environmental Impact.

## Brand personality & voice

- Educational, health-conscious, environmentally driven tone.
- User communicates in Arabic; UI copy is Arabic with English section labels in parentheses.
- Simplified, accessible explanations of complex topics (nano-plastics, blood-brain barrier, food chain).

## Visual design & UX direction

- Stack: Vite + React, Tailwind CSS, Lucide React icons; `@/` path alias for imports.
- Bottom navigation bar with icon-based tabs (scanner, brain, wave, etc.).
- About page redesigned as interactive numbered user guide: tap-to-expand cards, each with steps + "open section" navigation button.
- Prefer numbered lists and icons for step-by-step readability.
- Marine Life uses an interactive map for selecting seas (Mediterranean, Red, etc.).

## Decisions, constraints & rationale

- Achievements feature was removed in an earlier turn; section 5 of the user guide covers Environmental Impact only, not achievements.
- Risk Calculator is reached from the Neurotoxins page (and home), not as a standalone nav tab.
- Wording corrected for scientific accuracy: "أنواع البلاستيك السبعة الأكثر أماناً" → "مستوى خطورة كل نوع" (the seven plastic types are not all safe).
- No extra UI packages beyond Lucide React unless explicitly requested.

## Open questions & assumptions

- App name inconsistency: user-facing "GEO" vs project title "EcoLens" — not yet reconciled.
- Achievements may return later; current state excludes it from guide and UI.
- Browser testing still pending after recent About page changes.