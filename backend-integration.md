# 진로나침반 백엔드 연동 사양서

> 프론트엔드 디자인 프로토타입을 실제 코드로 옮길 때 필요한 백엔드 API · SSE · 인프라 컨트랙트 전체 목록입니다.
> 모든 엔드포인트는 `Authorization: Bearer <accessToken>` 기본 (공개 라우트 제외).
> 응답은 모두 `{ data, error?, meta? }` 래퍼 권장.

---

## 1. 인증 / 세션 (authApi.ts)

| Method | Path | Body / Query | 응답 |
|---|---|---|---|
| POST | `/v1/auth/signup/student` | `{ email, password, name, inviteCode?, consents: {tos,privacy,academic,ai,age,mkt?} }` | `{ accessToken, refreshToken, user }` |
| POST | `/v1/auth/signup/teacher` | `{ email, password, name, school, classroom, consents }` | `{ accessToken, refreshToken, user }` |
| POST | `/v1/auth/login` | `{ email, password, role? }` | `{ accessToken, refreshToken, user, nextPath }` |
| POST | `/v1/auth/google/callback` | `{ code, state, role }` | 동일 |
| POST | `/v1/auth/kakao/callback` | `{ code, state, role }` | 동일 |
| POST | `/v1/auth/refresh` | `{ refreshToken }` | `{ accessToken }` |
| POST | `/v1/auth/logout` | `-` | `{ ok: true }` |
| GET | `/v1/auth/me` | `-` | `User` (role, tourCompleted, subscription status, etc.) |
| POST | `/v1/auth/password/forgot` | `{ email }` | `{ ok: true }` (6자리 코드 메일 발송) |
| POST | `/v1/auth/password/verify` | `{ email, code }` | `{ resetToken }` |
| POST | `/v1/auth/password/reset` | `{ resetToken, newPassword }` | `{ ok: true }` |
| POST | `/v1/auth/find-id` | `{ name, school }` | `{ maskedEmail, joinedAt }` |

**보안:** 비밀번호 bcrypt. JWT 만료 15분 / refresh 14일. 만 14세 미만 가입 차단.
**Rate limit:** 로그인 시도 5/min/IP, 비번 재설정 코드 발송 3/15min/email.

---

## 2. 사용자 & 학급 (studentApi.ts / teacherApi.ts)

```
GET    /v1/users/me/dashboard           → 학생 대시보드 종합 (목표, 진행도, 최근 성적, 학습, 메시지 요약)
PATCH  /v1/users/me                     → 프로필 수정
POST   /v1/users/me/tour                → { completed: true, atStep?: N }  // 첫 가이드 완료 저장
GET    /v1/users/me/tour                → { tourCompleted: boolean }

GET    /v1/teacher/classroom            → 학급 정보 + 초대코드 + capacity
POST   /v1/teacher/classroom/invite/rotate
GET    /v1/teacher/classroom/students   → 학생 리스트 (검색·필터 지원)
GET    /v1/teacher/students/:id         → 학생 종합 (overview)
GET    /v1/teacher/students/:id/grades
GET    /v1/teacher/students/:id/report
GET    /v1/teacher/students/:id/study
GET    /v1/teacher/dashboard            → KPI + 우선순위 학생 + 학급 추이
POST   /v1/student/join                 → { inviteCode }
```

**규칙:** 학급 정원 30명 강제. 교사 구독 만료/연체 시 초대코드 비활성 + 신규 학생 거부.

---

## 3. AI 진로 상담 (aiCounselingApi.ts)

```
POST   /v1/ai-counseling/sessions                  → 새 세션 생성
GET    /v1/ai-counseling/sessions/active           → 진행 중 세션 (없으면 null)
POST   /v1/ai-counseling/sessions/:id/messages     → { text } → 스트리밍 또는 즉답
GET    /v1/ai-counseling/sessions/:id/transcript   → 전체 대화 + signals
GET    /v1/ai-counseling/sessions/:id/progress     → { evidenceCount, completeness, signals: Signal[] }
POST   /v1/ai-counseling/sessions/:id/report       → 1차 리포트 생성 트리거 (충분한 evidence 필요)
GET    /v1/ai-counseling/reports/:id               → 리포트 본문 (recommendations, evidence, disclaimer)
```

**핵심 컨트랙트:**
- `progress.completeness`는 **고정 step이 아니라 evidence 기반**이어야 함 (프론트가 그렇게 그려짐)
- `signals[]`: `{ tag: '흥미'|'강점'|'가치'|'맥락', text, sourceMessageId, confidence }`
- 리포트는 항상 disclaimer 포함, "확정"이 아닌 "잠정 가설"로 표시
- AI Provider 듀얼: Anthropic primary, OpenAI fallback. 토큰/비용 로깅 필수.

---

## 4. 성적 (gradeApi.ts)

```
POST   /v1/grades        → { type: 'mock'|'midterm'|'final'|'performance', ...payload }
GET    /v1/grades        → 본인 성적 전체 (페이지네이션)
PATCH  /v1/grades/:id
DELETE /v1/grades/:id
GET    /v1/grades/trend  → 모의고사 추이 series + 과목별 breakdown
```

**타입별 payload:**
- `mock`: examName, examDate, year(고1/2/3), 국·수(원점수/백분위/등급), 영·한국사 등급, 탐구 1·2 (과목/표준점수/등급)
- `midterm` | `final`: semester(1-1~3-2), subjects[]: {subject, score, max, weight}
- `performance`: subject, task, due, score, max, weight, feedback

---

## 5. 진로 / 입시 / 대학 (admissionsApi.ts) ⚠️

**중요:** 프론트는 절대 공공 API를 직접 호출하지 않음. 백엔드가 fetch → normalize → cache → serve.

```
GET /v1/admissions/universities?region=&type=&q=&cursor=
GET /v1/admissions/universities/:id                       → 대학 + 학과 요약
GET /v1/admissions/universities/:id/departments/:deptId   → 학과 입시 상세
GET /v1/admissions/search?q=&track=                       → 통합 검색
GET /v1/admissions/analysis?targetId=&userId=me           → AI 입시 격차 분석

POST /v1/career/target          → 학생 관심 학과 등록
POST /v1/career/recommendation  → AI 추천 트리거
```

**데이터 컨트랙트 필수 필드:**
```ts
type Confidence = 'confirmed' | 'estimated' | 'unavailable';
interface AdmissionData {
  recruit, ratio, cut70, avg, requirements;
  confidence: Confidence;
  source: string;        // "대학알리미 2025 공시" 등
  updatedAt: ISODate;
  dataAgeDays?: number;  // 30일 초과 시 자동 estimated로 강등
}
```

**프론트 규칙:** `confidence === 'unavailable'`이면 숫자 절대 안 보여줌 (empty state). `estimated`면 경고 strip 표시.

**데이터 소스:** 대입정보포털(어디가) · 대학알리미 · 커리어넷 · 공공데이터포털. 캐싱 권장 24h.

---

## 6. 메시지 / 메모 / 상담 (messageApi.ts)

```
GET    /v1/messages/threads                              → 스레드 목록
GET    /v1/messages/threads/:id?cursor=                  → 메시지 페이지
POST   /v1/messages/threads/:id/messages                 → { body, category, visibleToStudent? }
PATCH  /v1/messages/:id/read
POST   /v1/messages/broadcast                            → 교사 → 학급 전체
POST   /v1/counseling/requests                           → 학생 → { teacherId, when, reason }
PATCH  /v1/counseling/requests/:id                       → 교사 { status: 'accept'|'reject'|'propose', alt? }
GET    /v1/counseling/requests?role=teacher&status=pending
```

**카테고리:** `normal | memo | appointment | feedback | admissions`.
**메모 가시성:** `visibleToStudent: boolean` (교사 본인만 보는 비공개 메모 지원). 학생 응답에서는 비공개 메모 필터링.
**경쟁 조건:** 같은 시간대 중복 예약 시 백엔드가 409로 거부, 프론트는 retry 없음.

---

## 7. 캘린더 / 일정 (calendarApi.ts)

```
GET /v1/calendar?from=&to=&userId=me
  → 모든 이벤트 통합: counseling-* | mock-exam | admissions-update | study-due | performance-due | memo
```

이벤트는 단일 스트림. 출처별로 다른 테이블이라도 통합 응답으로 제공해야 프론트가 한 캘린더에 렌더링 가능.

**시간대:** 백엔드 UTC 저장, 프론트가 Asia/Seoul로 변환.

---

## 8. 알림 / SSE (notificationApi.ts + sseClient.ts) ⭐ 핵심

```
GET    /v1/notifications?cursor=&unreadOnly=
PATCH  /v1/notifications/:id/read
POST   /v1/notifications/read-all
GET    /v1/notifications/sse                  → text/event-stream
```

**SSE 이벤트 타입 (백엔드 → 프론트):**
```
message.received
counseling.memo.created
counseling.request.created
counseling.request.updated      (accept | reject | propose)
appointment.confirmed
appointment.reminder            (1h before)
ai.report.ready
admissions.updated
mock-exam.reminder
study.due-soon  /  performance.due-soon
payment.subscription.updated
payment.failed
invite.used
student.joined
```

**필수 필드:** `{ id, type, dedupeKey, title, body, createdAt, targetUrl, payload }`.
**dedupeKey 규칙:** 같은 알림은 같은 키 → 프론트는 24h Set으로 중복 토스트 차단. **이게 안 되면 사용자가 토스트 폭격 당함.**

**연결 안정:**
- heartbeat 30s. 끊기면 클라가 지수 백오프 재연결 (1s → 2s → 4s → max 30s).
- 재연결 시 `Last-Event-ID` 헤더로 누락분 받기 → 백엔드는 마지막 N분 이벤트 보관 필요.

**Redis 도입 후:** BullMQ + Redis Streams로 fan-out 권장. 지금은 단일 노드 메모리 OK.

---

## 9. 결제 / 구독 (billingApi.ts + paymentApi.ts) 💳

```
GET  /v1/billing/plans                  → 학생/교사 × 월간/연간 4종
GET  /v1/billing/subscription           → 본인 구독 상태
POST /v1/billing/subscribe              → { planId, paymentMethodId? }
POST /v1/billing/cancel                 → 즉시 또는 만료 시 해지
GET  /v1/billing/invoices

POST /v1/payments/checkout              → 토스페이먼츠/포트원 결제창 URL 또는 client key
POST /v1/payments/webhook               → PG 콜백 (signature 검증 필수)
GET  /v1/payments/:orderId              → 결제 결과 폴링
POST /v1/payments/:orderId/retry        → 실패 결제 재시도
```

**구독 상태 enum:** `trialing | active | past_due | canceled | expired | payment_failed`.

**플랜:**
- 학생 월간 ₩3,000 / 학생 연간 ₩30,000 (월 ₩2,500)
- 교사 월간 ₩30,000 / 교사 연간 ₩300,000 (월 ₩25,000)
- 모두 첫 달 무료

**프론트 규칙:** PG 미연동 시 모든 결제 CTA는 "결제 연동 준비 중" 상태 강제. **fake success 절대 금지.**

**Webhook idempotency:** PG가 같은 webhook을 여러 번 보내도 1번만 처리. `idempotencyKey` 필드로 dedup.

**환불 / 일할 계산:** 연간 결제 중도 해지 시 잔여 개월 일할 환불.

---

## 10. 슈퍼 어드민 (adminApi.ts)

```
GET   /v1/admin/dashboard              → 모든 KPI + 처리 필요 알림
GET   /v1/admin/users?search=&role=&status=&cursor=
GET   /v1/admin/users/:id
PATCH /v1/admin/users/:id              → { status, reason* } * 필수
POST  /v1/admin/users/:id/reset-password
GET   /v1/admin/payments?status=&cursor=
POST  /v1/admin/payments/:id/refund    → { reason* }
POST  /v1/admin/payments/:id/retry-webhook
GET   /v1/admin/subscriptions
PATCH /v1/admin/subscriptions/:id      → { trialEndsAt?, currentPeriodEndsAt?, reason* }
GET   /v1/admin/ai-usage?from=&to=
GET   /v1/admin/audit-logs?actor=&action=&cursor=
GET   /v1/admin/system/health          → ⬇ 아래 §11
```

**철칙:** 모든 PATCH/POST 변경 액션은 `reason` 필수 (4자 이상). audit log에 `{actor, action, target, reason, ts}` 영구 기록.

---

## 11. 시스템 상태 / 헬스 (관리자) 🩺

```
GET /v1/admin/system/health
```

응답:
```ts
{
  build: { version, gitSha, env, region, nodeVersion, uptimeSec },
  services: {
    api:        { status, p95ms, errorRate },
    db:         { status, connections, replicationLagMs },
    redis:      { status: 'ok'|'planned'|'down', ... },
    queue:      { status, pendingJobs, failedJobs },
    sse:        { status, connectedClients, avgLagMs },
    notification: { status, sentLastHour, failedLastHour },
    aiProvider:  { primary: {name, status, callsLastHour}, fallback: {...} },
    paymentProvider: { name, status, mode: 'live'|'sandbox'|'preparing' },
    oauth:       { google: {status}, kakao: {status} },
  },
  resources: {
    cpu: { percent, cores },
    memory: { usedMB, totalMB },
    dbPool: { used, max },
    disk: { usedGB, totalGB },
  },
  recentErrors: ErrorEntry[],   // 최근 24h, severity 정렬
  recentDeploys: DeployEntry[], // version, sha, when, who, what
}
```

---

## 12. 건의 / 버그 제보 (feedbackApi.ts)

```
POST /v1/feedback   → { type, severity?, title, body, where?, diagnostics? }
GET  /v1/feedback?status=                          // 어드민 전용
PATCH /v1/feedback/:id { status, reply }           // 어드민 전용
```

응답: `{ ticketId: 'FB-2026-0517-3814' }`. 이메일로 답변 발송.

---

## 13. 공통 인프라

- **CORS:** 화이트리스트만 (`jinronavi.kr`, `admin.jinronavi.kr`, dev origin).
- **TLS 1.3** 강제, HSTS.
- **Rate limit:** API 100 req/min/user 기본, AI 상담 30/min, 인증 별도.
- **로그:** 모든 admin mutation + 결제 + 인증 실패는 영구. PII는 마스킹.
- **모니터링:** Sentry (오류), Datadog/Grafana (메트릭), Webhook 실패 알림 채널.
- **CI/CD:** main 머지 → 자동 빌드 → 스테이징 → 수동 승인 → 프로덕션.

---

## 14. 환경 변수 (프론트)

```
VITE_API_BASE_URL=https://api.jinronavi.kr
VITE_SSE_ENDPOINT=/v1/notifications/sse
VITE_GOOGLE_CLIENT_ID=...
VITE_KAKAO_APP_KEY=...
VITE_TOSS_CLIENT_KEY=...
VITE_APP_ENV=production
VITE_PUBLIC_APP_URL=https://jinronavi.kr
VITE_SENTRY_DSN=...
```

---

## 15. 마이그레이션 우선순위

1. 인증 (§1) + 사용자 (§2) + 가드 ← 모든 화면 전제
2. 알림 / SSE (§8) ← 한 번 깔리면 모든 화면이 살아남
3. 메시지 / 상담 (§6) + 캘린더 (§7) ← 학생 ↔ 교사 흐름 핵심
4. AI 상담 (§3) ← 메인 가치
5. 성적 (§4) + 입시 (§5) ← AI 분석 의존
6. 결제 (§9) ← PG 계약 완료 후
7. 어드민 (§10) + 시스템 헬스 (§11) ← 운영 시작 직전
8. 건의/피드백 (§12) ← 항상 항상 켜두기
