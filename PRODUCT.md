# Product

<!-- impeccable:product-schema 1 -->

## Platform

adaptive

## Users

People practicing One Meal A Day (OMAD) alongside regular evening strength or calisthenics training — targeting fat loss, body recomposition, or controlled maintenance without sacrificing session performance. Primary daily use happens on the user's phone across four recurring rituals: monitoring the daytime fast, logging evening training sets/reps, preparing the single daily meal and shopping list, and reviewing weekly intake, weigh-ins, and metabolic adaptation.

## Product Purpose

Deliver cohesive daily meal timing, session-scaled macro and calorie targets, deterministic tailored recipes, and staged calisthenics/strength progressions around an evening training window, while calculating actual metabolic maintenance from the user's own logs rather than static guesses.

## Positioning

Generic fasting timers track an empty clock and ignore evening training nutrition; generic meal apps rely on slow, inconsistent LLM generation. OMADCoach pairs deterministic on-device nutrition math and Standard/Premium recipe catalogs with set/rep workout progression and a closed-loop measured energy engine (`energy.ts`), placing the OMAD meal before, after, or split around today's workout with real clock times and zero AI dependency.

## Operating Context

- Cross-platform Expo app targeting native `iOS`, `Android`, and mobile-first `web` (`omadking.vercel.app`), bilingual `de` and `en`.
- Five primary tab destinations (`Today`, `Planner`, `Grocery`, `Progress`, `Profile`) plus focused workflow routes (`timer`, `workout`, `recovery`, `health`, `achievements`, `onboarding`, `paywall`, `landing`, `about`, `legal`, `you/*`).
- Offline-first local storage (`AsyncStorage` via `src/lib/store.ts`) with optional anonymous Supabase sync (`account.ts`, `sync.ts`) encrypted on device with `XChaCha20-Poly1305` and restored via a user-held recovery phrase.

## Capabilities and Constraints

- **Single source of truth for numbers:** `src/lib/nutrition.ts` is the sole calculation authority; screens never do independent arithmetic on profile stats.
- **Pure deterministic logic boundary:** Core calculations, timing, recipe filtering/scaling (`src/lib/recipes.ts`), workout progression (`src/lib/workouts.ts`), grocery merging (`src/lib/grocery.ts`), energy adaptation (`src/lib/energy.ts`), and weekly review (`src/lib/review.ts`) live in React-free `src/lib/*` modules self-checked via `npm run check`.
- **Zero LLM dependency:** No AI chat or model-generated meal plans (`recipes.ts` serves deterministic Standard vs. Premium recipes with allergen filtering and batch scaling).
- **Monetization gate integrity:** Free vs. Premium features are inventory-backed and strictly enforced in code via `src/lib/offer.ts` (`ALL_GATES`); no paywall copy may claim free capabilities or features absent from gates. RevenueCat keys are omitted on web (`isBillingAvailable()` returns false on web).
- **React Native Web & bundle constraints:** Styles never use `gap`, `rowGap`, or `columnGap` (spacing uses explicit margins). Native-only packages (`expo-notifications`, `expo-file-system`, `expo-sharing`, `expo-document-picker`, `react-native-purchases`) require `.web.ts` twins and must remain absent from the web bundle.
- **Health & legal copy rules:** No fabricated stats, cure/detox/proven wording, or disease claims; contraindications appear near the top of `about`. Operator imprint placeholders in `src/lib/legal.ts` must be populated before commercial release and never render raw `TODO`.
- **Automated quality gates:** Changes must keep `npm run typecheck`, `npm run check`, and `npm run e2e` (`playwright-core` smoke + interaction checks) green.

## Brand Commitments

- **Name:** `OMADCoach` (keep `omadking.vercel.app` as the deployed web host).
- **Voice:** Matter-of-fact, deterministic, privacy-respecting, concise, bilingual (`de` / `en`).
- **Visual Direction:** Complete visual redesign requested by user; incumbent Apple-Health/Grouped UI is excluded as a design constraint, while all functional flows, routes, accessibility contracts, and engineering constraints remain intact.

## Evidence on Hand

- Verified runnable Expo TypeScript codebase (`package.json`, `app.json`, `src/app/*`, `src/lib/*`), verified logic checks (`scripts/check-logic.mjs`), gate inventory (`src/lib/offer.ts`), and multi-route browser E2E suite (`e2e/`).
- App icon & splash assets (`assets/images/*`, `assets/expo.icon`).
- **Explicit absences (do not fabricate):** No customer testimonials, study percentages, active-user metrics, third-party awards, or completed operator legal details (`src/lib/legal.ts` still uses draft placeholders).

## Product Principles

1. **Measured truth over static guesses:** Adapt targets from logged intake and weigh-in trends rather than frozen formulas or optimistic estimates.
2. **Deterministic readiness on device:** Fasting state, session macro scaling, tailored recipes, and set/rep progressions work offline, predictably, and without AI latency.
3. **Training-aware OMAD:** Evening strength and calisthenics demands dictate meal placement and recovery rather than being bolted onto a generic fasting clock.
4. **Strict honesty and privacy:** Anonymous-first accounts, client-sealed sync, upfront medical contraindications, and paywall claims strictly bounded by real code gates.
5. **Genuine OS fluency:** Respect iOS HIG, Android Material Design 3, and responsive web ergonomics across an `adaptive` codebase without uncanny cross-OS ports.

## Accessibility & Inclusion

- Screen-reader contracts (`accessibilityRole="checkbox"`, `accessibilityState`, stable element labels) are actively enforced across E2E tests and must survive visual refactoring intact.
- Native `adaptive` baselines: iOS Dynamic Type (`11 pt` floor, `44×44 pt` touch targets, safe areas, edge-swipe back, Reduce Motion); Android `sp` font scaling (`48×48 dp` targets, window insets, predictive Back, Remove Animations); Web minimum `16 px` form inputs to avoid mobile zoom.
