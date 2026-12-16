# Discover Belarus MVP (Routes + Projects) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an Expo Router MVP where a user selects a Belarus route (city A -> city B), reviews stops, picks dates/duration (1-30 days), and saves the trip as a project in the app.

**Architecture:** Migrate from single `App.tsx` + `PagerView` to Expo Router tabs/stack. Keep content local in typed JSON/TS data. Store saved projects in AsyncStorage via a small storage service. Reuse the existing theme tokens.

**Tech Stack:** Expo SDK 54, React Native 0.81, Expo Router, TypeScript, AsyncStorage, React Native Safe Area Context.

**Spec:** Chat-confirmed design (2026-12-16): route from city A to city B with stops; form fills route params; save trip as project in separate tab. Confirmed additions: days selectable 1-30; start and end date selection.

## Global Constraints

- Keep MVP offline-first (local route data, local project storage).
- Do not add backend/maps in this pass.
- Keep existing palette/theme direction (`src/theme`).
- Preserve Russian UI copy.
- Prefer simple, reliable form controls (no fragile native date picker dependency).

## Review Focus

- Route form must allow duration 1-30 and start/end dates; invalid date range should be blocked.
- Saved projects must persist across app restart (AsyncStorage) and reopen with saved stop checkmarks.
- Route selection must handle "no matching route" gracefully.
- Expo Router migration must not leave dead `App.tsx`/PagerView navigation paths.

---

### Task 1: Scaffold expo-router and navigation

**Files:**
- Modify: `package.json`
- Modify: `app.json`
- Create: `src/app/_layout.tsx`
- Create: `src/app/(tabs)/_layout.tsx`
- Create: `src/app/(tabs)/index.tsx`
- Create: `src/app/(tabs)/projects.tsx`
- Create: `src/app/route/[id].tsx`
- Remove/stop using: `App.tsx` (keep only if needed; prefer unused)

- [ ] **Step 1: Update dependencies/scripts**
Add `expo-router`, `@react-native-async-storage/async-storage`, `react-native-safe-area-context`, `react-native-screens`, `expo-linking`, `expo-constants` as needed; set `main` to `expo-router/entry`; add `typecheck` script.

- [ ] **Step 2: Configure app.json for expo-router**
Add scheme/plugins minimally required.

- [ ] **Step 3: Create root/tab/route layouts**
Tabs: `Маршрут` and `Проекты`. Stack screen for route details.

- [ ] **Step 4: Run typecheck**
Run: `npm run typecheck`

### Task 2: Domain model and local Belarus route data

**Files:**
- Create: `src/types/travel.ts`
- Create: `src/data/routes.ts`
- Create: `src/lib/routeMatching.ts`

- [ ] **Step 1: Define types**
`City`, `RoutePlace`, `TravelRoute`, `TripProject`, `TripDraft`.

- [ ] **Step 2: Add demo routes**
Include several real-feeling Belarus routes (e.g. Minsk->Brest, Minsk->Grodno, Grodno->Brest) with stops.

- [ ] **Step 3: Add matching/helper functions**
Match by from/to/theme; date helpers for day count and ISO date strings.

- [ ] **Step 4: Run typecheck**

### Task 3: Route builder UI (main tab)

**Files:**
- Create: `src/components/SelectField.tsx`
- Create: `src/components/DateField.tsx`
- Modify/Create: `src/app/(tabs)/index.tsx`
- Reuse: `src/theme/*`

- [ ] **Step 1: Build form**
Fields: from, to, theme, days (1-30), start date, end date. Use simple modal selectors/date picker controls.

- [ ] **Step 2: Validate form**
Require from/to; days 1-30; end date >= start date; show inline errors.

- [ ] **Step 3: Show matching route result CTA**
On submit navigate to `/route/[id]` with draft params.

- [ ] **Step 4: Run typecheck**

### Task 4: Route details + save as project

**Files:**
- Create: `src/lib/projectsStorage.ts`
- Create: `src/components/RouteStopCard.tsx`
- Modify: `src/app/route/[id].tsx`

- [ ] **Step 1: Render route details**
Show A->B, dates, days, transport/theme, ordered stops with checkboxes.

- [ ] **Step 2: Implement project save**
Input project name default; save project (id, routeId, draft, checkedStops, createdAt/updatedAt).

- [ ] **Step 3: Load existing project when opened from Projects**
Hydrate form/checked stops.

- [ ] **Step 4: Run typecheck**

### Task 5: Projects tab

**Files:**
- Modify: `src/app/(tabs)/projects.tsx`
- Create: `src/components/ProjectCard.tsx`

- [ ] **Step 1: List saved projects**
Show name, route, dates, progress.

- [ ] **Step 2: Open/delete project**
Open route screen by project id; delete with confirmation.

- [ ] **Step 3: Empty state**

- [ ] **Step 4: Run typecheck**

### Task 6: Cleanup and verification

**Files:**
- Modify: `README.md`
- Remove or leave unused legacy files: `App.tsx`, old screens/components/data if replaced

- [ ] **Step 1: Update README**
Run instructions, MVP flow, data/storage notes.

- [ ] **Step 2: Run typecheck**
Run: `npm run typecheck`

- [ ] **Step 3: Run lint if available / smoke sanity**
If no lint script, run `npx expo lint` only if configured; otherwise static sanity.

- [ ] **Step 4: Report**
List what works, assumptions, next steps.
