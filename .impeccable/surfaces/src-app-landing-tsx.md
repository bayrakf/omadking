---
version: 1
slug: "src-app-landing-tsx"
primary_target: "src/app/landing.tsx"
related_targets: ["src/app/paywall.tsx"]
---

# OMADCoach — Landing & Showcase Brief

- **Primary target:** `src/app/landing.tsx`
- **Related targets:** `src/app/paywall.tsx`, `src/constants/theme.ts`
- **Mode:** `persuade`
- **Platform:** `adaptive` (`390x844` mobile-first layout expanding cleanly to desktop without breaking column geometry)
- **Approved comp:** `.impeccable/mocks/landing-3.png`
- **Composition summary:** Warm station paper (`#F6F5F0`) under a compact midnight top strip (`#14191F`: `OMADCoach` left / `OMAD + Evening Training` right). Upper workspace splits at ~28% width by a continuous `1px` dark hairline rule: left monospace clock-gutter (`00:00`, `12:00`, solid Signal Red `#D92B1E` block `17:20 NOW`, `18:30 TRAIN`, `20:00 MEAL`); right main column displays `"It measures what you burn."` headline, `"Eat once. Time it right."` subtitle, and a crisp 4-row hairline table (`Fast: 22h`, `Train: 18:30`, `Window: 18:00–20:00`, `Macros: Session-scaled`), anchored by a full-width Signal Red CTA `"Get started — free"` and concise local-first privacy note `"No account needed · On-device"`, followed below the fold by concise timetable explanation rows and contraindication/copyright footer.

## Direction contract

THESIS:
OMADCoach exposes measured metabolism and evening training timing as a high-contrast Swiss split-column station timetable (`SBB Fahrplan-Taktik`), refusing soft concentric dials and generic feature-card rows.

OWN-WORLD:
Station-paper cream (`#F6F5F0`) ground topped by midnight slate strip (`#14191F`), continuous 1px ink dividing rules (`#141619` / `#D8D4C9`), bold `Archivo-Bold` condensed headline beside `JetBrainsMono-Medium` clock-gutter timestamps, and SBB Signal Red (`#D92B1E`) reserved strictly for the `17:20 NOW` block and primary action plate.

STORY:
Within two seconds a visitor understands the app measures real burn instead of guessing static formulas, sees their fast/train/meal clock anchored around evening exercise, and clicks `"Get started — free"` directly into onboarding without signup friction.

FIRST VIEWPORT:
Compact midnight top rail, 28% vertical monospace clock gutter with active `17:20 NOW` Signal Red marker, right-column `"It measures what you burn."` hero headline + `"Eat once. Time it right."` + 4-row tabular spec matrix, and full-width Signal Red `"Get started — free"` button above the fold.

FORM:
SBB Fahrplan-Taktik — Position 1 of 7 grounded candidates (`comp-3` approved), seed:2957843a53624a03.

FINISH:
unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
