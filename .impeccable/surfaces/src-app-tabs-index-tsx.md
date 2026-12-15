---
version: 1
slug: "src-app-tabs-index-tsx"
primary_target: "src/app/(tabs)/index.tsx"
related_targets: ["src/app/(tabs)/planner.tsx","src/app/(tabs)/progress.tsx","src/app/(tabs)/grocery.tsx","src/app/(tabs)/profile.tsx","src/app/workout.tsx","src/app/timer.tsx","src/app/landing.tsx","src/app/paywall.tsx","src/constants/theme.ts"]
---

# OMADCoach — Complete Redesign Surface Brief

- **Primary target:** `src/app/(tabs)/index.tsx`
- **Related targets:** `src/app/(tabs)/_layout.tsx`, `src/app/(tabs)/planner.tsx`, `src/app/(tabs)/progress.tsx`, `src/app/(tabs)/grocery.tsx`, `src/app/(tabs)/profile.tsx`, `src/app/workout.tsx`, `src/app/timer.tsx`, `src/app/landing.tsx`, `src/app/paywall.tsx`, `src/constants/theme.ts`
- **Mode:** `operate` primary across working tabs (`Today`, `Plan`, `Progress`, `Shop`, `You`) and focused sub-routes; `persuade` on secondary `landing.tsx` and `paywall.tsx` (`comp-first` showcase surfaces when implemented).
- **Platform:** `adaptive` (`ios` HIG / `android` Material 3 / mobile-first `web` via Expo + RNW with no `gap`/`rowGap`/`columnGap` and preserved E2E/a11y contracts).
- **Signature interaction:** Vertical daily departure timetable (`Fahrtplan`) spanning completed fasted stops, evening workout block, and tonight's single feeding stop, sliced horizontally by a razor-sharp signal-red live clock line; every time, macro gram, kcal budget, and rep tally set in strict `tabular-nums` alignment.
- **Unresolved decisions:** Visual implementation waits on user confirmation (`go`); exact secondary `landing.tsx` hero raster comp will be generated `comp-first` once build phase starts.

## Direction contract

THESIS:
OMADCoach treats fasting, evening training, and the single daily meal as an interlocking Swiss railway departure timetable (`Fahrtplan`) timed to the minute — refusing Apple-Health pastel circles, floating pill-card grids, and dark neon gym clutter.

OWN-WORLD:
Dual-polarity Swiss station typography and committed chromatic shells: station-paper cream (`#F6F5F0`) daylight ground and night-express slate (`#0E1115`) evening ground paired with an anchored midnight railway header band (`#14191F`), razor `1px` timetable rules (`#D2CFC4` / `#2A313C`), platform-adaptive SF/Roboto/Helvetica typography with mandatory `tabular-nums`, Track Cobalt (`#1B5E99` / `#4D9BE6`) selection, Clearance Green (`#1F7A4D` / `#36B37E`) target met, Amber (`#C97A16` / `#E5A024`) metabolic delay/adjustment, and rationed SBB Signal Red (`#D92B1E` / `#F04438`) exclusively for live active clock cuts and active sets.

STORY:
In two seconds, an evening-training athlete sees whether they run on time, understands how today's session adjusts tonight's calories and meal slot, trusts measured metabolic math over guesswork, and logs training reps, intake, or meal prep with one tap.

FIRST VIEWPORT:
OS-native 5-tab bar below (`Today`, `Plan`, `Progress`, `Shop`, `You`). Top committed dark departure header displays `40px` tabular next-mandatory stop countdown (`20:00 WINDOW` or `18:30 TRAINING`), live phase status, and calibrated kcal/protein budget. Immediately below sits the signature vertical daily timetable with a solid 2px red live-clock cut-line separating finished fasting hours from tonight's workout and scaled deterministic dinner, plus the single primary Check-In/Workout trigger.

FORM:
SBB Fahrplan-Taktik — Position 1 of 7 grounded candidates (locked via IMPECCABLE'S PICK), seed:2957843a53624a03.

FINISH:
unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
