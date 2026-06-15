# 진로나침반 Frontend Redesign — memory.md

> Living spec for the full frontend redesign. Update as decisions land.

---

## 0. Status

| Phase | State |
|---|---|
| 1. Inspect + plan + design system | ✅ this document |
| 2. Layout + shared components | ✅ shipped as design prototype |
| 3. Public / auth / payment-result / terms / privacy / pricing | ✅ shipped as design prototype |
| 4. Student pages (incl. admissions, calendar, messages, grades v2) | ✅ shipped as design prototype |
| 5. Teacher pages (incl. messages, calendar) | ✅ shipped as design prototype |
| 6. Super admin | ✅ shipped as design prototype |
| 7. API integration / SSE / storage | 📐 spec + **mock runtime** (`app-runtime.jsx`): `useApi`, `usePersistentScreen`, Auth/Subscription context — real fetch pending |
| 8. Build verification | ⛔ not run (design-environment limitation) |

**Important:** The artifacts in this project are HTML/React prototypes, not commits to the real repo. They are the *visual + structural spec* an engineer (or you in Cursor/Claude Code) implements against the real codebase. `npm run build` has **not** been run by this design pass — that step happens after the spec is translated into the actual repo.

### Two entry points
- **`index.html`** — design canvas (all screens side-by-side for review). Static frames.
- **`app.html`** — **live connected app** (`window.__LIVE_MODE = true`). Role switcher, URL-hash routing (`#teacher-web/students`) that survives refresh/back, 360–1440px responsive width tester, and an **API-state toggle** (정상/느림/로딩/에러/빈) that genuinely triggers loading/error/empty. Use this to find runtime bugs.

### Hardening done in prototype (post-review)
- **Accessibility:** `useFocusTrap` (ui.jsx) on `BottomSheet`, `ConfirmDialog`, `DeleteAccountDialog`, admin `UserDetailDrawer`, `MemoOverlay`, `QuickMessageDialog` — Tab trap, Esc-to-close, focus restore, `role="dialog"`/`aria-modal`.
- **Responsive:** desktop tables (teacher students, admin users/payments) get `minWidth` → horizontal-scroll instead of crushing at 360px.
- **Global state:** `window.__focusState` → module-scoped `focusSessionStore`.
- **Connected data:** teacher student list AND student dashboard wired through `useApi(() => dataApi.X())` — the reference pattern for migrating every screen. Loading → `Skeleton`, error → `ErrorState` w/ retry, empty → `EmptyState`.

### API layer (`app-runtime.jsx`) — ready for backend swap
- **`ENV`** mirrors `src/app/api/env.ts`: `API_BASE_URL`, `APP_ENV`, `USE_REAL_API` (true when `VITE_APP_ENV !== 'mock'`).
- **`makeApiClient`** = `src/app/api/client.ts`: Bearer header from `platformStorage`, **single-flight 401 silent refresh + replay**, `204` handling, normalized `ApiError {status, code, message, details}`, `NETWORK_ERROR` on fetch throw, `credentials: 'include'`.
- **`makeApi(client)`** = typed endpoint module (teacherStudents, studentDashboard, notifications, payments, adminDisableUser(id, **reason**)…).
- **`dataApi`** = Proxy facade screens import — swaps mock↔real by `ENV.USE_REAL_API` so a screen's `useApi(() => dataApi.studentDashboard())` line **never changes** when the backend lands. To go live: set `window.VITE_APP_ENV` + `window.VITE_API_BASE_URL`, point `makeApi` paths at real routes, done.
- **Dead-button policy:** every not-yet-built action calls `notReady('라벨')` (toast), copy actions call `copyToast(text)` — no silent no-op buttons. Wire real handlers as endpoints land.

### Still open before real deploy
- No real `fetch`/token-refresh/401 interceptor yet (mock layer only).
- React Router not adopted — `usePersistentScreen` is a hash shim, not real routes/deep links.
- Focus traps on remaining ad-hoc dialogs (QuickMessageDialog, MemoOverlay) TODO.
- Permission/scope contract (§10b) must be agreed with backend.

---

## 1. Current frontend architecture (as inferred from brief)

- **Build:** Vite + React + TypeScript
- **Routing:** React Router (v6 idioms assumed)
- **UI deps:** MUI, Radix, lucide, recharts, motion (Framer Motion), sonner, Tailwind-related
- **Structure:** `src/app/{components,context,pages,utils,routes.tsx,App.tsx}`
- **Notifications:** existing `NotificationContext` with `EventSource` (SSE)
- **Auth:** Google OAuth callback route present
- **Roles wired in code:** student, teacher (super-admin route group is **new** in this redesign)

**Decision: keep Vite + React + React Router.** Do not migrate to Next. Do not migrate to React Native yet.

**Decision: prune the UI library blast radius.** Pick *one* — Radix primitives + Tailwind (or vanilla CSS modules). Remove MUI from new code; leave existing MUI usages until a screen is redesigned, then delete on the way out. Rationale: MUI's default visual language fights the Toss-inspired direction and ships ~300 KB of CSS-in-JS we don't need on mobile.

---

## 2. Routes (new structure)

### Public
- `/`
- `/pricing`
- `/login/student`, `/login/teacher`
- `/signup/student`, `/signup/teacher`
- `/auth/google/callback`
- `/terms`, `/privacy`

### Payment result
- `/payment/success`
- `/payment/fail`
- `/payment/cancel`

### Student (mobile-first, `StudentLayout`, requires `role=student`)
- `/student/dashboard`
- `/student/onboarding`
- `/student/grades/input` — **NEW: tabbed by 모의고사 / 중간고사 / 기말고사 / 수행평가**
- `/student/grades/trend`
- `/student/grades/report`
- `/student/career/goal`
- `/student/career/ai`
- `/student/career/report`
- `/student/career/recommendation`
- `/student/career/admissions` — **redesigned (data confidence chips)**
- `/student/career/universities` — **NEW**
- `/student/career/universities/:universityId` — **NEW**
- `/student/career/universities/:universityId/departments/:departmentId` — **NEW**
- `/student/career/admissions-analysis` — **NEW: AI gap analysis (grade ↔ admissions)**
- `/student/study/plan`
- `/student/study/check`
- `/student/counseling`
- `/student/counseling/request` — **NEW: appointment request flow**
- `/student/messages` — **NEW**
- `/student/messages/:threadId` — **NEW**
- `/student/calendar` — **NEW: month grid + day detail**
- `/student/notifications`
- `/student/billing`
- `/student/profile`

### Teacher (tablet/desktop-first, `TeacherLayout`, requires `role=teacher`)
- `/teacher/dashboard`
- `/teacher/classroom`
- `/teacher/students`
- `/teacher/students/:studentId` (overview)
- `/teacher/students/:studentId/grades`
- `/teacher/students/:studentId/report`
- `/teacher/students/:studentId/messages` — **NEW**
- `/teacher/students/completion`
- `/teacher/counseling/requests`
- `/teacher/counseling/memo`
- `/teacher/counseling/schedule` — **NEW: propose times**
- `/teacher/messages` — **NEW: all threads, categorized**
- `/teacher/calendar` — **NEW: month grid, requests sidebar, request triage**
- `/teacher/notifications`
- `/teacher/billing`
- `/teacher/profile`

### Super admin (desktop-first, `AdminLayout`, requires `role=admin`)
- `/admin/dashboard`
- `/admin/users` / `/admin/users/:userId`
- `/admin/teachers`
- `/admin/students`
- `/admin/classrooms`
- `/admin/subscriptions`
- `/admin/payments`
- `/admin/ai-usage`
- `/admin/counseling`
- `/admin/notifications`
- `/admin/audit-logs`
- `/admin/system`

### Guards
- `<RequireAuth>` — redirects to `/login/<lastKnownRole>` or `/`
- `<RequireRole role="student|teacher|admin">` — redirects to user's correct dashboard on mismatch
- `<RedirectIfAuthed>` — on public auth pages, sends users to their dashboard
- All admin routes wrapped in `<RequireRole role="admin">` *and* the `AdminLayout`'s `<RequireAdminCSP>` (admin pages should also fetch a fresh session-elevated token if the backend grows step-up auth).

---

## 3. Design system decision

**Direction: Toss-inspired** — clean white, calm blue, soft shadows, education-trust.

(The attached "Smart Home" design system was explicitly NOT used per user direction. If it returns, the dark-mode tokens get rebound; do not mix the two.)

### Tokens (see `toss-theme.css` in the prototype)

| Token | Value | Use |
|---|---|---|
| `--bg-canvas` | `#F2F4F6` | page background |
| `--bg-surface` | `#FFFFFF` | cards |
| `--bg-elevated` | `#FFFFFF` | dialogs, sheets |
| `--bg-muted` | `#F9FAFB` | inset rows, code blocks |
| `--fg-strong` | `#191F28` | headings |
| `--fg-default` | `#333D4B` | body |
| `--fg-muted` | `#6B7684` | secondary text |
| `--fg-subtle` | `#8B95A1` | captions |
| `--fg-disabled` | `#B0B8C1` | placeholders |
| `--line` | `#E5E8EB` | dividers, borders |
| `--line-strong` | `#D1D6DB` | input borders |
| `--brand-50` | `#EBF4FF` | brand tint backgrounds |
| `--brand-100` | `#D6E6FF` | brand chip bg |
| `--brand-500` | `#3182F6` | **primary blue (CTA)** |
| `--brand-600` | `#1B64DA` | hover |
| `--brand-700` | `#1957C2` | pressed |
| `--success` | `#15803D` | positive |
| `--success-bg` | `#E6F4EA` | positive chip bg |
| `--warning` | `#A16207` | caution |
| `--warning-bg` | `#FEF3C7` | caution chip bg |
| `--danger` | `#DC2626` | destructive |
| `--danger-bg` | `#FEE2E2` | destructive chip bg |
| `--info-bg` | `#EBF4FF` | info chip bg |

### Radii / shadow / motion

- `--r-sm: 8px`, `--r-md: 12px`, `--r-lg: 16px`, `--r-xl: 20px`, `--r-2xl: 28px`, `--r-pill: 9999px`
- `--shadow-card: 0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(17,24,39,0.04)`
- `--shadow-elevated: 0 4px 12px rgba(0,0,0,0.06), 0 24px 48px rgba(17,24,39,0.10)`
- Motion: `--ease-toss: cubic-bezier(0.32, 0.72, 0, 1)` (Toss's signature easing — use for sheet open, page transitions)
- Durations: `120ms` micro, `220ms` macro, `360ms` page-level

### Type

- Font: **Pretendard** (Korean-optimized, free, Google-served via `cdn.jsdelivr.net/gh/orioncactus/pretendard`). Fallback: `-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", system-ui, sans-serif`.
- Sizes:
  - `--t-display: 32px / 40px / 700`
  - `--t-h1: 24px / 32px / 700`
  - `--t-h2: 20px / 28px / 700`
  - `--t-h3: 17px / 24px / 600`
  - `--t-body: 15px / 22px / 400`
  - `--t-body-strong: 15px / 22px / 600`
  - `--t-caption: 13px / 18px / 400`
  - `--t-mono-num: tabular-nums, feature-settings 'tnum'`

### Component vocabulary (Toss-inspired)

- Cards: 16–20 px radius, white surface, soft shadow, **no border** (or 1px `--line` only when overlapping)
- Buttons: pill (`--r-pill`) for primary on mobile, 12 px radius for secondary/inline
- Inputs: 12 px radius, 1 px `--line-strong` border, focus → 2 px `--brand-500` ring
- Chips: 8 px radius, tinted bg, dark fg in same hue family
- Bottom sheets: 28 px top radius, drag handle, spring easing
- Empty / loading / error: every list state must use the shared `EmptyState` / `LoadingSkeleton` / `ErrorState` components, never bare text

---

## 4. Responsive strategy

Breakpoints (mobile-first):

| Name | Min width | Used by |
|---|---|---|
| `sm` | 0 | student mobile, all default layouts |
| `md` | 768 px | tablet — teacher comfortable layout starts here |
| `lg` | 1024 px | desktop — sidebars, admin tables |
| `xl` | 1440 px | large desktop — admin dense layouts |

QA viewports: **360 / 768 / 1024 / 1440 px**.

### Per-role posture

- **Student:** mobile-first. Bottom nav (5 tabs: 홈 / 성적 / 진로 / 학습 / 내정보). Cards stack. Bottom sheets for filters. Chat layout fills viewport on mobile; on desktop chat takes `max(560px, 60%)` with signal panel on the right.
- **Teacher:** tablet/desktop-first. Collapsible left sidebar (240 px → 64 px on `md`, hidden on mobile and replaced with bottom nav). Student detail uses tabs.
- **Admin:** desktop-first. Persistent 240 px sidebar at `lg+`, drawer at `md`, fully hidden at `sm` (admin on phone is supported but secondary). Tables collapse to a `ResponsiveDataList` (card rows) below `lg`.

### Rules

- No horizontal scroll except on intentional `overflow-x: auto` tables (admin only) with a clear scroll affordance.
- All tap targets `>= 44px` on mobile.
- No hover-only critical actions. Hover refinements only.
- Avoid `100vh` (mobile URL bar). Use `100dvh`.

---

## 5. PWA / app-readiness strategy

### Now (web-first PWA)

- Add `public/manifest.webmanifest`:
  ```json
  {
    "name": "진로나침반",
    "short_name": "진로",
    "start_url": "/",
    "display": "standalone",
    "theme_color": "#3182F6",
    "background_color": "#FFFFFF",
    "icons": [
      { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
      { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" },
      { "src": "/icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
    ]
  }
  ```
- Add iOS PWA meta in `index.html` (`apple-mobile-web-app-capable`, `apple-touch-icon` 180×180, `apple-mobile-web-app-status-bar-style: black-translucent`).
- **Required icon sizes** (placeholders until design ready): 192, 512, maskable-512, apple-touch 180, favicon 32/16.
- **Service worker: deferred.** A naive SW will break auth/payment freshness. If added, scope it to static assets only (`/assets/**`) and exclude `/api/**`, `/v1/**`, and SSE endpoints. Strategy: `stale-while-revalidate` for static, `network-only` for API.

### Later (Capacitor / RN paths)

The frontend is structured to make both paths viable without rewrite:

1. **API & storage isolation.** All token / session reads go through `platformStorage.ts`. Switching to native secure storage = swap one file.
2. **No `window.location.*` in business logic.** Navigation happens via React Router; deep-link handling sits in one `useDeepLink` hook.
3. **OAuth callback isolated.** `pages/auth/GoogleCallback.tsx` is the only consumer of the OAuth code; adding a `jinro://auth/google/callback` deep-link handler later is a one-file change.
4. **Payment result isolated.** Same pattern — `pages/payment/{Success,Fail,Cancel}.tsx` are the only consumers.

---

## 6. Existing logic to refactor (not rewrite)

### `NotificationContext` + SSE

Current state (inferred): one context, EventSource opened in a `useEffect`, list kept in context state, used for the bell icon.

Refactor target:

```
src/app/notification/
  sseClient.ts          // raw EventSource wrapper, reconnect w/ backoff, heartbeat tracking
  notificationApi.ts    // list / mark-read / mark-all-read REST calls
  notificationTypes.ts  // typed payload union (notification.created | counseling.* | payment.* | ai.report.ready | teacher.invite.used)
  NotificationContext.tsx  // exposes { items, unreadCount, markRead, markAllRead, sseStatus }
  useNotificationToasts.ts // subscribes to SSE for new items, fires sonner toasts, dedupes by `notification.id`
```

**Dedup contract:** the backend's `dedupeKey` is the source of truth. The frontend maintains a `Set<string>` of seen dedup keys (TTL 24 h, persisted) and drops repeated SSE events silently.

**SSE endpoint:** **uncertain** until backend is read. Currently coded as `/v1/sse/stream` (probably). Document the actual value in this file once known. Until then, the client reads `VITE_SSE_ENDPOINT` with fallback `/v1/notifications/sse`.

### `localStorage` calls

Inferred: scattered. Target — replace every direct `localStorage` call with `platformStorage`:

```ts
// src/app/platform/platformStorage.ts
export const platformStorage = {
  get(key: 'accessToken' | 'refreshToken' | 'streamToken' | 'role' | 'sessionMeta'): string | null;
  set(key, value): void;
  remove(key): void;
  clear(): void;
};
```

Web impl: `localStorage`. Native impl (later): Capacitor Secure Storage / Keychain. **No component should know which is which.**

---

## 7. API module plan

```
src/app/api/
  client.ts             // fetch wrapper, auth header, 401-refresh interceptor, JSON error shape
  env.ts                // VITE_API_BASE_URL, VITE_APP_ENV, VITE_PUBLIC_APP_URL
  authApi.ts            // login, signup, googleCallback, refresh, logout, me
  studentApi.ts         // dashboard, grades CRUD, goal, study plan
  teacherApi.ts         // classroom, students list, invite-code rotate
  careerApi.ts          // recommendation, admissions, report fetch
  aiCounselingApi.ts    // session start, post message, fetch transcript, request report
  notificationApi.ts    // list / mark read / mark all read
  billingApi.ts         // subscription state, subscribe, cancel
  paymentApi.ts         // start checkout, fetch payment result by orderId
  adminApi.ts           // users, teachers, students, classrooms, subscriptions, payments, ai-usage, audit logs, system health
```

**Rule:** every API function returns `Promise<Result>` with typed payload, never `any`. All non-2xx responses throw `ApiError` (status, code, message). Components handle `loading | data | error | empty` explicitly.

**Endpoints flagged as uncertain — verify against backend before wiring:**

- SSE endpoint path
- Payment provider start endpoint
- Admin audit-log endpoint shape (cursor vs offset pagination)
- AI counseling `progress` semantics (evidence-based vs step-based) — UI assumes evidence-based; backend must agree

---

## 8. Hooks

```
src/app/hooks/
  useAuth.ts                  // current user + login/logout actions
  useCurrentUser.ts           // alias for the user slice
  useNotifications.ts         // proxies NotificationContext
  useSubscription.ts          // status + trial-days-remaining
  useStudentDashboard.ts      // composed dashboard fetch
  useTeacherDashboard.ts      // teacher overview fetch
  useAdminOverview.ts         // admin dashboard fetch
  useAiCounselingSession.ts   // session id, messages, post, progress
  usePaymentResult.ts         // reads orderId from URL, polls status
```

Use **TanStack Query** for the data layer. (Adding it removes a lot of manual loading/error scaffolding and gives free retry + cache invalidation — it slots into Vite cleanly and replaces hand-rolled `useEffect+fetch`.) If the team rejects that, fall back to a tiny `useQuery` of our own — document the choice here.

---

## 9. Component inventory (Toss-inspired)

Implemented in this design pass (see `components.jsx`):

- `PageHeader`, `ScreenHeader`, `AppBackButton`
- `SectionCard`, `MetricCard`, `InfoCard`
- `StatusChip` (variants: info / success / warning / danger / neutral)
- `PrimaryButton`, `SecondaryButton`, `GhostButton`, `DangerButton`, `IconButton`
- `EmptyState`, `LoadingSkeleton`, `ErrorState`
- `ConfirmDialog`, `BottomSheet`
- `NotificationBell`, `NotificationDrawer`, `NotificationItem`
- `SubscriptionBadge`, `PlanCard`, `InviteCodeCard`
- `AIChatBubble`, `AIChatInput`, `CareerSignalCard`, `CareerHypothesisCard`, `CareerReportCard`
- `StudentSummaryCard`, `StudentListRow`
- `AdminTable`, `ResponsiveDataList`, `AuditLogTimeline`, `PaymentStatusCard`
- `MobileBottomNav`, `Sidebar`, `Topbar`
- `FormField`, `TextInput`, `Select`, `Textarea`, `ReasonField` (the admin-required `reason` input)

---

## 10. Known risks

1. **Backend contract drift.** AI-counseling progress, SSE endpoint, payment provider all flagged uncertain. Schedule a 30-min backend sync before wiring.
2. **MUI removal cost.** Touching every MUI screen is the only path to a consistent Toss look. If timeline is tight, ghetto-fix the worst offenders (buttons, inputs, dialogs) first and live with mixed visuals for one sprint.
3. **Service worker hazard.** A cached `/api/me` will silently log users in as someone else after token expiry. Don't add a SW until the SW story is reviewed.
4. **Korean line-wrap.** Pretendard handles it well, but headings still need `word-break: keep-all` and `text-wrap: pretty` to avoid bad orphans. Document on `PageHeader`.
5. **Trial countdown clock skew.** The "18일 남음" chip must read from backend `trialEndsAt`, not client `Date.now()`. Don't let a wrong system clock surface a "체험 만료됨" state.
6. **No real PG integration yet.** Billing UI ships in "결제 연동 준비 중" placeholder state on the production path until Toss Payments / PortOne is wired. Do **not** fake success.
7. **Admin abuse surface.** Every admin mutation requires a `ReasonField` and a confirm dialog. Backend must log the reason. UI cannot enforce honesty — admin training and audit-log review are the real controls.

---

## 10b. Permission / scope contract (frontend ↔ backend)

The frontend's role guards and "동의 기반 열람" banners are **UX affordances, not security**. Real enforcement is backend. Lock this contract before wiring:

### Token & scope model (to confirm with backend)
- **Access token** carries `sub`, `role` (`student|teacher|admin`), `scopes[]`, `exp`. Frontend reads role from the token via `authApi.me()`, never trusts a client-set role.
- **Scopes** gate cross-user reads. Proposed:
  - `student:self` — student reads/writes own data only
  - `teacher:classroom` — teacher reads students **in their own classroom** (server checks classroom membership, not just role=teacher)
  - `teacher:ai_report:read` — gated by the student's **consent flag**. Server must verify a stored consent record before returning a student's AI transcript/report; a teacher token alone is insufficient.
  - `admin:read`, `admin:mutate` — admin mutations require `admin:mutate` **and** a non-empty `reason` persisted to the audit log. Consider step-up auth (re-auth within 5 min) for destructive admin actions.
- **Self-study live status** (`focusSessionStore` in prototype): the teacher's view of "자습 중" must come from a backend session record scoped to `teacher:classroom`, not a client broadcast. Define `GET /v1/classroom/self-study/live`.

### Consent enforcement (critical)
- Teacher viewing student AI report: server checks `consent.ai_report_share == true` for that student **at request time**. If revoked, return 403 and the frontend shows a "학생이 열람 동의를 철회했어요" state (not a generic error).
- Every teacher read of a student's AI report should emit an access log row the student can see (transparency).

### Frontend obligations
- Strip role-conditional UI is **defense in depth only**. Assume a malicious client renders every screen; the API must still 403.
- On 403/401, route to a typed `AccessDeniedState` / refresh flow — never silently blank.
- Never store the consent decision client-side as the source of truth; re-fetch on the report screen.

---

## 11. Verification commands (run from the real repo)

```bash
npm install
npm run build       # must pass before saying anything is complete
npm run typecheck   # add to package.json if missing — see note below
npm run lint        # add if missing
npm run dev         # for local visual QA at 360 / 768 / 1024 / 1440
```

Add to `package.json` `scripts` if missing:
```json
"typecheck": "tsc --noEmit",
"lint": "eslint . --ext .ts,.tsx"
```

---

## 12. Migration plan (apply this spec to the real repo)

1. **Bootstrap tokens.** Add `src/app/styles/tokens.css` containing the variables in §3. Import once in `main.tsx`. Apply Pretendard webfont.
2. **Strip MUI from `App.tsx` shell + layouts.** Replace top-level theme provider with a plain CSS reset + token import.
3. **New layouts.** `PublicLayout`, `StudentLayout`, `TeacherLayout`, `AdminLayout` per the prototypes. Wire route guards (`RequireAuth`, `RequireRole`).
4. **Drop in shared components.** Copy the component vocabulary from §9 into `src/app/components/ui/`.
5. **Refactor `NotificationContext` per §6.** Add `dedupeKey` set. Keep the existing public API of the context so consumer pages don't break.
6. **Add `platformStorage` and rewrite every `localStorage` call.** Codemod with `grep -r 'localStorage\.'`.
7. **Per route, redesign page.** Order: landing → auth → student dashboard → AI counseling → student report → teacher dashboard → teacher classroom → teacher student detail → student billing → teacher billing → admin section last.
8. **Run `npm run build` after every phase.** Fix immediately. Never accumulate red.
9. **Add `manifest.webmanifest` + PWA meta tags in `index.html`.** Generate placeholder icons (192/512/maskable).
10. **Backend contract sync.** Lock SSE path, payment endpoints, AI progress semantics.

---

## 13. What "done" means before app-store release

- All routes in §2 implemented and behind correct guards
- `npm run build` green, `tsc --noEmit` green, `eslint` green
- All 4 viewports verified for every page in §screen_priority
- Real PG integration (Toss Payments or PortOne) wired, success/fail/cancel pages handle real `orderId`
- SSE dedup verified with a backend replay test (same `dedupeKey` ≥ 2× → only one toast)
- PWA installable on iOS + Android, splash screen renders, icon set finalized
- Lighthouse PWA score ≥ 90, Accessibility ≥ 95
- Capacitor wrap tested on iOS simulator + Android emulator (separate task — not in this design pass)

---

## 14. Round 2 — product-flow completion additions

This round added the missing flows the v1 redesign skipped. Below are the contracts and screens added, plus backend dependencies that need to be confirmed before wiring.

### 14.1 Removed dummy data + consent UI

- **All forms ship empty.** No prefilled names/emails/passwords/schools. Placeholders only (e.g. `이메일을 입력하세요`).
- **Signup gates on consent.** Submit button is disabled until all required consents are checked.
- **Required consents (student):** ToS, 개인정보 수집·이용, 학업/성적 데이터 처리, AI 상담 데이터 처리, 만 14세 + 법정대리인.
- **Required consents (teacher):** ToS, 개인정보 수집·이용, 학급/학생 정보 처리, 결제·구독 안내 수신.
- **Optional:** 마케팅 정보 수신.
- **전체 동의** master checkbox toggles all (including optional).
- **Legal pages:** `/terms` and `/privacy` are real pages with draft copy. Until lawyer review, every page shows a `법무 검토 전 초안` badge — *do not remove that badge before legal sign-off.*

### 14.2 Pricing — public `/pricing`

- Side-by-side plan cards (학생 ₩3,000 / 교사 ₩30,000), first-month-free banner.
- "결제 연동 준비 중" warning is **always** rendered in this UI until PG is live. Backend `GET /billing/plans` returns plans; UI just renders.
- FAQ accordion using `<FAQRow>` (no fake testimonials, no inflated numbers).

### 14.3 Admissions / universities (new core flow)

Three screens + analysis:

- `AdmissionsHub` — search + region/type filters + university card list. "나의 목표 학과" featured strip pulls from `careerApi.getTarget()`.
- `UniversityDetail` — overview, dept search inside the university.
- `DepartmentDetail` — admissions cards per 전형, 모집인원/경쟁률/전년도 컷/출처/갱신일/신뢰도 badge.
- `AdmissionsAnalysis` — the AI gap-analysis screen: 현재 목표 / 현재 성적 / 부족한 영역 / 입시 기준 / 필요 점수 추정 / 현실 지원권(안정·적정·도전) / 4주 학습 우선순위 / 상담 질문.

**Backend contract (new — `admissionsApi.ts`):**

```ts
// All endpoints proxy through Jinro backend — do NOT call public APIs directly from FE.
GET /v1/admissions/universities?region=&type=&q=&cursor=
  → { items: University[], nextCursor }
GET /v1/admissions/universities/:id
  → University + Department[] summary
GET /v1/admissions/universities/:id/departments/:deptId
  → DepartmentDetail (with applications[], source, updatedAt, confidence)
GET /v1/admissions/search?q=&track=&region=
  → mixed univ + dept hits
GET /v1/admissions/analysis?targetId=&userId=me
  → AnalysisResult { gap, requiredScores, realisticOptions, weeklyPlan, counselingQuestions }

type Confidence = 'confirmed' | 'estimated' | 'unavailable';
// Every datum field also carries source + updatedAt.
```

**Rule the UI enforces:** if `confidence === 'unavailable'`, render the **empty state** (`아직 해당 학과의 입시 데이터가 준비되지 않았습니다.`) — never fabricate numbers. Estimated data shows the orange `추정 데이터` chip + a yellow warning strip on the affected applications.

**Backend data sources to verify:** 대입정보포털 (어디가), 대학알리미, 커리어넷, 공공데이터포털, manually curated fallback. Backend is responsible for fetch + normalize + cache + serve; frontend never reaches an external admissions API.

### 14.4 Grade input v2 — four types

Single screen, segmented control switches between four forms:

| Type | Required fields |
|---|---|
| 모의고사 | 시험명, 학년, 시험일, 국·수 (원점수/백분위/등급), 영·한국사 등급, 탐구 1·2 (과목/표준점수/등급), 메모 |
| 중간고사 | 학기, 과목 N개 (점수/만점/비중), 메모 |
| 기말고사 | 학기, 과목 N개 (점수/만점/비중), 메모 |
| 수행평가 | 과목, 과제명, 제출일, 획득점수/만점/반영비중, 피드백 |

**Backend contract (new — `gradeApi.ts`):**

```ts
POST /v1/grades { type: 'mock' | 'midterm' | 'final' | 'performance', ... }
GET  /v1/grades?userId=me&type=&semester=&cursor=
PATCH/DELETE /v1/grades/:id
GET  /v1/grades/trend?userId=me
  → { series: TrendPoint[], subjectBreakdown: SubjectTrend[] }
```

The trend chart must visually distinguish the four types (line for mock exams, bar for school exams, dot for 수행평가 milestones).

### 14.5 Messages & memos

- **Student:** thread list (with teacher), thread view, composer.
- **Teacher:** master-detail layout (thread list left, conversation right, composer with category chips). Compose modal supports 학급 전체 or 학생 1명 + 5 categories.
- **Categories:** `normal` / `memo` / `appointment` / `feedback` / `admissions`.
- **Memo visibility flag:** teacher controls per-memo `visibleToStudent: boolean`. Hidden memos do NOT appear in student thread.

**Backend contract (new — `messageApi.ts`):**

```ts
GET    /v1/messages/threads
GET    /v1/messages/threads/:id?cursor=
POST   /v1/messages/threads/:id/messages { body, category, visibleToStudent? }
PATCH  /v1/messages/:id/read
POST   /v1/messages/broadcast        // teacher → 학급 전체
POST   /v1/messages/appointment      // creates an appointment-type message + calendar event
```

**Open question for backend:** does the existing schema model messages, memos, and appointment proposals as one stream with a `category` discriminator, or three tables? Frontend assumes the former. If the backend splits them, add an adapter in `messageApi.ts`.

### 14.6 Calendar & appointments

- **Student:** mobile month grid + day detail. Tap day → events list. CTA "상담 요청 보내기" → fills CounselingRequest form (date, time slot, reason).
- **Teacher:** desktop month grid + selected-day sidebar + pending-requests sidebar with one-tap 수락/거절/다른시간제안.
- **Event types (drives color):** counseling-request, counseling-confirmed, teacher-proposal, mock-exam, admissions-update, study-due, performance-due, memo.

**Backend contract (new — `calendarApi.ts`):**

```ts
GET  /v1/calendar?from=&to=&userId=me
POST /v1/counseling/requests { teacherId, when, reason }
PATCH /v1/counseling/requests/:id { status: 'accept'|'reject'|'propose', alt? }
GET  /v1/counseling/requests?role=teacher&status=pending
```

System-event sources (read-only on the calendar): `mock-exam` from 학사일정 dataset, `admissions-update` from `admissionsApi` change feed, `study-due`/`performance-due` from `gradeApi`/`studentApi`.

### 14.7 Notification taxonomy (expanded)

Notification drawer + SSE event types now include:

| Backend event | UI category | Where it opens |
|---|---|---|
| `message.received` | 메시지 | `/student/messages/:threadId` |
| `counseling.memo.created` | 메모 | thread view |
| `counseling.request.created` | 상담 요청 | teacher calendar / pending list |
| `counseling.request.updated` (accept/reject/propose) | 상담 상태 변경 | calendar |
| `appointment.confirmed` | 상담 확정 | calendar event |
| `appointment.reminder` (1h before) | 알림 | calendar event |
| `ai.report.ready` | AI 리포트 | career report |
| `admissions.updated` | 입시 업데이트 | dept detail |
| `mock-exam.reminder` | 모의고사 D-? | calendar |
| `study.due-soon` / `performance.due-soon` | 학습/수행 마감 | study screen |
| `payment.subscription.updated` | 구독 | billing |
| `payment.failed` | 결제 실패 | billing |
| `invite.used` | 학급 가입 | teacher classroom |
| `student.joined` | 학생 합류 | teacher students |

Drawer shows icon + colored chip per category. All driven by `dedupeKey` from the backend (frontend stores seen keys, drops repeats).

### 14.8 Architectural rules (enforced in this round)

1. **Frontend never calls public admissions APIs directly.** All external data is fetched/normalized/cached by backend. FE only knows `jinronavi` endpoints.
2. **All `localStorage` access goes through `platformStorage.ts`.** Codemod and lint rule required.
3. **No silent failures.** Every API hook returns `{ data, error, loading, refetch }`. Pages render explicit loading/empty/error states.
4. **No fake success.** Payment pages, signup, message-send all show pending/done state from the backend response — never optimistic-success that ignores errors.
5. **Every admin mutation requires `ReasonField` + ConfirmDialog (already implemented).**

### 14.9 New artboards added this round

Public section: `/pricing`, `/terms`, `/privacy`.
Student section: `messages`, `calendar`, `counseling-request`, `admissions-hub`, `admissions-univ`, `admissions-dept`, `admissions-analysis`.
Teacher section: `messages`, `calendar`.

Total artboards in canvas: ~40 across the 4 sections.

### 14.10 Known risks for round 2

1. **Admissions data freshness.** "마지막 업데이트" date must come from the backend pipeline. If the pipeline lags > 30 days, admissions cards should auto-degrade to `추정 데이터` chip with a warning. Backend should expose `dataAgeDays` on the response.
2. **Confidence scoring is editorial.** "추정" vs "확정" needs a clear rubric documented somewhere (admin docs) — otherwise teams will disagree.
3. **Calendar timezone.** All events should be backend-stored UTC, displayed `Asia/Seoul`. Don't rely on client tz alone.
4. **Message visibility.** A teacher's hidden memo accidentally sent as a normal message exposes content to the student. UI must visually distinguish 학생 공개 / 비공개 at compose time AND in the sent-thread display.
5. **Appointment race condition.** If two students request the same slot, backend must reject the 2nd; UI must show the rejection without re-trying optimistically.
6. **Admissions analysis caching.** Analysis depends on (1) latest grades + (2) target dept + (3) admissions data version. If any changes, the cached analysis is stale. Show a "재분석 필요" chip and a one-tap refresh button.
