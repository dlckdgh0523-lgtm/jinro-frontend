// phase3-screens.jsx — Jinro differentiation API integrations.
// All components here render real data shapes from new backend endpoints.
// Rules enforced:
//  - NEVER show fake "%적합도" probability. Use StrategyStatus instead.
//  - Always render SourceCard with confidence chip.
//  - Render DataUnavailableState (not 0 or "—") when data is missing.
//  - RiskSignal = academic/counseling attention (no mental-health language).

// ────────────────────────────────────────────────────────
// Strategy status — replaces fake adoption %
// ────────────────────────────────────────────────────────
const STRATEGY_STATUSES = {
  exploring:    { label: '탐색 중',        tone: 'info',     desc: '아직 단서가 쌓이고 있어요',         icon: <IcSearch/> },
  forming:      { label: '가설 형성 중',   tone: 'purple',   desc: '대화에서 패턴이 보이기 시작했어요', icon: <IcSparkles/> },
  validating:   { label: '검증 중',        tone: 'warning',  desc: '경험·데이터로 확인이 필요해요',     icon: <IcTarget/> },
  preparing:    { label: '준비 중',        tone: 'brand',    desc: '구체적 준비 단계에 들어왔어요',     icon: <IcCheckCircle/> },
  on_track:     { label: '경로 진행 중',   tone: 'success',  desc: '계획대로 잘 나아가고 있어요',       icon: <IcZap/> },
  needs_review: { label: '재점검 필요',    tone: 'danger',   desc: '데이터가 흔들리고 있어요',          icon: <IcAlert/> },
};

function StrategyStatusBadge({ status }) {
  const s = STRATEGY_STATUSES[status] || STRATEGY_STATUSES.exploring;
  return <Chip tone={s.tone} leading={React.cloneElement(s.icon, { size: 11 })}>{s.label}</Chip>;
}

function StrategyStatusCard({ status, evidenceCount, lastUpdated, onWhy }) {
  const s = STRATEGY_STATUSES[status] || STRATEGY_STATUSES.exploring;
  return (
    <Card padding={18}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12,
          background: `var(--${s.tone === 'neutral' ? 'bg-muted' : s.tone + '-bg'})`,
          color: `var(--${s.tone === 'neutral' ? 'fg-muted' : s.tone})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          {React.cloneElement(s.icon, { size: 20 })}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--fg-subtle)', textTransform: 'uppercase', letterSpacing: 0.4 }}>전략 상태</div>
          <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--fg-strong)' }}>{s.label}</div>
        </div>
      </div>
      <div style={{ fontSize: 13, color: 'var(--fg-default)', lineHeight: 1.6, marginBottom: 10 }} className="kr-heading">{s.desc}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', background: 'var(--bg-muted)', borderRadius: 10 }}>
        <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>근거 단서</div>
        <span className="num" style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }}>{evidenceCount}개</span>
      </div>
      <div style={{ fontSize: 10, color: 'var(--fg-subtle)', marginTop: 8, textAlign: 'right' }}>
        마지막 업데이트 <span className="num">{lastUpdated}</span>
        {onWhy && <> · <button onClick={onWhy} style={{ background: 'transparent', border: 'none', color: 'var(--brand-600)', fontSize: 10, fontWeight: 600, cursor: 'pointer' }}>왜 이 상태인가요?</button></>}
      </div>
    </Card>
  );
}

// ────────────────────────────────────────────────────────
// SourceCard + DataUnavailableState
// ────────────────────────────────────────────────────────
function SourceCard({ sources = [] }) {
  return (
    <Card padding={16}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
        <IcDoc size={14} color="var(--fg-muted)"/>
        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--fg-strong)' }}>데이터 출처</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {sources.map((s, i) => (
          <div key={i} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8,
            padding: 10, background: 'var(--bg-muted)', borderRadius: 8,
          }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--fg-strong)' }} className="kr-heading">{s.title}</div>
              <div style={{ fontSize: 10, color: 'var(--fg-muted)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontFamily: 'monospace' }}>{s.url || s.org}</span>
                {s.updatedAt && <><span>·</span><span className="num">갱신 {s.updatedAt}</span></>}
              </div>
              {s.notes && (
                <div style={{ fontSize: 10, color: 'var(--fg-muted)', marginTop: 4, lineHeight: 1.4 }} className="kr-heading">{s.notes}</div>
              )}
            </div>
            <Chip tone={s.confidence === 'confirmed' ? 'success' : s.confidence === 'estimated' ? 'warning' : 'neutral'} size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10, flexShrink: 0 }}>
              {s.confidence === 'confirmed' ? '확정' : s.confidence === 'estimated' ? '추정' : '준비 중'}
            </Chip>
          </div>
        ))}
      </div>
    </Card>
  );
}

function DataUnavailableState({ what = '이 항목의 데이터', why = '백엔드에서 아직 데이터를 가져오지 못했어요', retryLabel, onRetry }) {
  return (
    <div style={{
      padding: '28px 20px', textAlign: 'center', background: 'var(--bg-muted)',
      borderRadius: 12, border: '1px dashed var(--line-strong)',
    }}>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--bg-surface)', color: 'var(--fg-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>
        <IcAlert size={20}/>
      </div>
      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 4 }} className="kr-heading">DATA_UNAVAILABLE</div>
      <div style={{ fontSize: 12, color: 'var(--fg-muted)', lineHeight: 1.55, maxWidth: 280, margin: '0 auto' }} className="kr-heading">
        {what}을 표시할 수 없어요. {why}.<br/>잘못된 추정치 대신 비워두는 게 더 안전해요.
      </div>
      {onRetry && (
        <Button variant="outline" size="sm" leading={<IcRefresh size={12}/>} onClick={onRetry} style={{ marginTop: 12 }}>
          {retryLabel || '다시 시도'}
        </Button>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────
// CareerTimeline — career page
// ────────────────────────────────────────────────────────
const TIMELINE_EVENTS = [
  { id: 'e1', type: 'signal', when: '2026-05-13', title: '시각적 표현 단서 +2', body: '대화 #4, #6에서 영상 편집·SNS 반응 언급 반복', tone: 'purple' },
  { id: 'e2', type: 'goal_change', when: '2026-05-10', title: '주 목표 변경', body: '게임 디자이너 → 미디어 콘텐츠 디자이너', tone: 'brand' },
  { id: 'e3', type: 'grade', when: '2026-05-08', title: '5월 모의고사 입력', body: '평균 84.8점 · 국어 +3, 수학 +6, 영어 변화 없음', tone: 'success' },
  { id: 'e4', type: 'counseling', when: '2026-05-06', title: '이지원 선생님 상담 메모', body: '수학 단원 격차 보강 합의', tone: 'info' },
  { id: 'e5', type: 'hypothesis', when: '2026-05-04', title: '잠정 가설 형성', body: '"표현형 크리에이터" 가설 ─ AI 대화 8회 기반', tone: 'purple' },
  { id: 'e6', type: 'signup', when: '2026-05-02', title: '진로나침반 시작', body: '온보딩 완료 · 첫 AI 상담 진행', tone: 'neutral' },
];

const EVENT_ICON = {
  signal: <IcSparkles/>, goal_change: <IcTarget/>, grade: <IcChart/>,
  counseling: <IcMessage/>, hypothesis: <IcCompass/>, signup: <IcStar/>,
};

function CareerTimeline({ events = TIMELINE_EVENTS }) {
  return (
    <SectionCard title="진로 타임라인" subtitle="목표 변경 · 단서 발견 · 성적 변화가 시간 순으로 기록돼요">
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {events.map((e, i, arr) => {
          const isLast = i === arr.length - 1;
          return (
            <div key={e.id} style={{ display: 'flex', gap: 14, position: 'relative' }}>
              <div style={{ position: 'relative', width: 32, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: `var(--${e.tone === 'neutral' ? 'bg-muted' : e.tone + '-bg'})`,
                  color: `var(--${e.tone === 'neutral' ? 'fg-muted' : e.tone === 'brand' ? 'brand-600' : e.tone})`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  zIndex: 1, flexShrink: 0,
                }}>
                  {React.cloneElement(EVENT_ICON[e.type] || <IcDot/>, { size: 14 })}
                </div>
                {!isLast && <div style={{ flex: 1, width: 2, background: 'var(--line)', minHeight: 28 }}/>}
              </div>
              <div style={{ flex: 1, paddingBottom: isLast ? 0 : 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }} className="kr-heading">{e.title}</span>
                  <span className="num" style={{ fontSize: 11, color: 'var(--fg-subtle)', flexShrink: 0 }}>{e.when.slice(5)}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2, lineHeight: 1.5 }} className="kr-heading">{e.body}</div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}

// ────────────────────────────────────────────────────────
// GoalHistory — career page (목표 변경 사유/기록)
// ────────────────────────────────────────────────────────
const GOAL_HISTORY = [
  {
    id: 'g3', current: true, since: '2026-05-10',
    career: '미디어 콘텐츠 디자이너', univ: '홍익대학교', dept: '디지털콘텐츠디자인학과',
    reason: '영상 편집할 때 가장 몰입했고, 친구들이 SNS에 올려준 반응에 큰 동기를 얻었음.',
  },
  {
    id: 'g2', current: false, since: '2026-04-12', changedTo: '미디어 콘텐츠 디자이너',
    career: '게임 디자이너', univ: '한국게임과학고', dept: '게임기획과',
    reason: '게임 기획에 흥미는 있지만, 정량적·논리적 사고가 부담스럽게 느껴진다는 자기 진단.',
  },
  {
    id: 'g1', current: false, since: '2026-03-01', changedTo: '게임 디자이너',
    career: '미정', univ: '미정', dept: '미정',
    reason: '진로 탐색 초기 단계 ─ 명시적 목표 없음.',
  },
];

function GoalHistory({ items = GOAL_HISTORY }) {
  return (
    <SectionCard title="목표 변경 기록" subtitle="흔들리는 건 자연스러워요. 어떻게·왜 바뀌었는지 보여드려요" style={{ marginTop: 12 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map(it => (
          <div key={it.id} style={{
            padding: 14, borderRadius: 12,
            background: it.current ? 'var(--brand-50)' : 'var(--bg-muted)',
            border: it.current ? '1px solid var(--brand-200)' : '1px solid var(--line-subtle)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 6 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                  {it.current && <Chip tone="brand" size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>현재 목표</Chip>}
                  <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }} className="kr-heading">{it.career}</span>
                </div>
                {it.univ !== '미정' && <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{it.univ} {it.dept}</div>}
              </div>
              <span className="num" style={{ fontSize: 11, color: 'var(--fg-subtle)' }}>{it.since}~</span>
            </div>
            <div style={{
              fontSize: 12, color: 'var(--fg-default)', lineHeight: 1.55,
              padding: '8px 10px', background: it.current ? 'rgba(255,255,255,0.7)' : 'var(--bg-surface)',
              borderRadius: 8, borderLeft: `2px solid var(--${it.current ? 'brand-500' : 'fg-subtle'})`,
            }} className="kr-heading">{it.reason}</div>
            {it.changedTo && (
              <div style={{ fontSize: 10, color: 'var(--fg-subtle)', marginTop: 6 }}>
                → 이후 <strong style={{ color: 'var(--fg-muted)' }}>{it.changedTo}</strong>(으)로 전환
              </div>
            )}
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

// ────────────────────────────────────────────────────────
// QuestionCard / QuestionCardsList — 진로 질문 카드
// ────────────────────────────────────────────────────────
const QUESTION_CARDS = [
  { id: 'q1', text: '내가 누군가에게 자랑하고 싶은 일은 어떤 종류인가요?', category: '동기', dueDays: 0, source: 'AI 상담 단서 기반' },
  { id: 'q2', text: '영상 편집할 때, 어떤 순간이 가장 힘들었어요?', category: '강점·약점', dueDays: 1, source: '약점 단서 부족' },
  { id: 'q3', text: '주위에서 본 직업 중, "저거 멋있다" 싶었던 게 있나요?', category: '롤모델', dueDays: 2, source: '관찰 단서 부족' },
];

function QuestionCard({ q, compact, onAnswer, forTeacher }) {
  return (
    <Card padding={compact ? 14 : 18} style={{ background: 'linear-gradient(135deg, #F4ECFF 0%, #EBF4FF 100%)', border: '1px solid rgba(123,97,255,0.15)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10, justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Chip tone="purple" size="sm" leading={<IcSparkles size={11}/>}>오늘의 진로 질문</Chip>
          <Chip tone="neutral" size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>{q.category}</Chip>
        </div>
        <span style={{ fontSize: 10, color: 'var(--fg-subtle)' }}>
          {q.dueDays === 0 ? '오늘' : `${q.dueDays}일째`}
        </span>
      </div>
      <div style={{ fontSize: compact ? 14 : 16, fontWeight: 700, color: 'var(--fg-strong)', lineHeight: 1.45, marginBottom: 8 }} className="kr-heading">"{q.text}"</div>
      <div style={{ fontSize: 10, color: 'var(--fg-muted)', marginBottom: 12 }}>
        <IcInfo size={10} style={{ display: 'inline', verticalAlign: -1, marginRight: 4 }}/>
        선정 이유: {q.source}
      </div>
      {forTeacher
        ? <div style={{ fontSize: 11, color: 'var(--accent-purple)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}><IcSparkles size={12}/> AI가 학생에게 물어볼 예정인 질문</div>
        : <Button variant="primary" size="sm" full leading={<IcMessage size={14}/>} onClick={onAnswer}>AI 상담으로 답하기</Button>}
    </Card>
  );
}

// ────────────────────────────────────────────────────────
// Teacher-facing AI counseling viewer (read-only transcript +
// counseling guidance) — so teacher knows student's thoughts before counseling
// ────────────────────────────────────────────────────────
const AI_TRANSCRIPT_DEMO = [
  { role: 'ai', text: '요즘 학교에서 가장 몰입해서 한 일이 있다면 뭐였어요?' },
  { role: 'user', text: '동아리에서 영상 편집을 했어요. 축제 영상 만드는 게 재밌었어요.' },
  { role: 'ai', text: '편집할 때 어떤 부분이 제일 재밌었어요?' },
  { role: 'user', text: '컷 순서 바꾸면서 분위기가 바뀌는 게 신기했어요.' },
  { role: 'ai', text: '친구들 반응 중 어떤 게 가장 기뻤어요?' },
  { role: 'user', text: '예고편 올렸을 때 친구가 SNS에 공유해준 거요. 진짜 신났어요.' },
];

const COUNSELING_GUIDE = {
  approach: [
    '결과·정답을 주기보다 “왜 그게 좋았는지”를 더 물어봐 주세요. 학생이 표현·반응에서 동기를 얻는 편이에요.',
    '영상/콘텐츠 경험을 진로(미디어·디자인)와 연결해 구체적 다음 단계(포트폴리오·학과 탐색)를 같이 정해보세요.',
    '수학·과학 성적 불안이 진로 자신감을 흔들 수 있어요. 강점부터 짚고 약점은 “보완 가능한 것”으로 프레이밍해 주세요.',
  ],
  avoid: ['“그건 돈 안 된다” 류의 단정', '성적만으로 진로 가능성 평가'],
};

function StudentAICounselingView({ studentName = '김지훈', embedded = false }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ padding: 12, background: 'var(--warning-bg)', borderRadius: 10, fontSize: 12, color: 'var(--warning)', display: 'flex', gap: 8, lineHeight: 1.5 }}>
        <IcShield size={14} style={{ marginTop: 1, flexShrink: 0 }}/>
        <span className="kr-heading">학생 동의 범위 내 열람 · 상담 준비용이에요. 모든 열람은 기록됩니다.</span>
      </div>

      {/* AI's note to the teacher */}
      <Card padding={16} style={{ background: 'linear-gradient(135deg, #EFF4FF 0%, #F4ECFF 100%)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <div style={{ width: 24, height: 24, borderRadius: 7, background: 'linear-gradient(135deg, #7B61FF, #3182F6)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700 }}>AI</div>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent-purple)' }}>AI가 선생님께 드리는 메모</span>
        </div>
        <div style={{ fontSize: 13, color: 'var(--fg-default)', lineHeight: 1.6 }} className="kr-heading">
          {studentName} 학생은 <strong>시각적 표현과 타인의 반응</strong>에서 동기를 얻어요. 진로 가설은 콘텐츠 디자인·영상 연출 쪽이며, 아직 형성 초기 단계예요. 상담에서는 강점을 먼저 인정하고, 영상 경험을 진로로 잇는 구체적 행동을 함께 정해주시면 좋아요.
        </div>
      </Card>

      {/* Counseling approach guide (전략 상태 기반) */}
      <SectionCard title="이 학생, 이렇게 상담해보세요" subtitle="전략 상태: 가설 형성 중 · 근거 9개">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {COUNSELING_GUIDE.approach.map((t, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 12px', background: 'var(--success-bg)', borderRadius: 10 }}>
              <IcCheckCircle size={16} color="var(--success)" style={{ flexShrink: 0, marginTop: 1 }}/>
              <span style={{ fontSize: 13, color: 'var(--fg-default)', lineHeight: 1.5 }} className="kr-heading">{t}</span>
            </div>
          ))}
          {COUNSELING_GUIDE.avoid.map((t, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 12px', background: 'var(--danger-bg)', borderRadius: 10 }}>
              <IcXCircle size={16} color="var(--danger)" style={{ flexShrink: 0, marginTop: 1 }}/>
              <span style={{ fontSize: 13, color: 'var(--fg-default)', lineHeight: 1.5 }} className="kr-heading">피하기: {t}</span>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Read-only transcript */}
      <SectionCard title="AI 상담 대화 (열람 전용)" subtitle="대화 12회 중 핵심 발췌">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {AI_TRANSCRIPT_DEMO.map((m, i) => {
            const isUser = m.role === 'user';
            return (
              <div key={i} style={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start', gap: 6, alignItems: 'flex-end' }}>
                {!isUser && <div style={{ width: 24, height: 24, borderRadius: 7, background: 'linear-gradient(135deg, #7B61FF, #3182F6)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, flexShrink: 0 }}>AI</div>}
                <div style={{
                  maxWidth: '78%', padding: '9px 13px', fontSize: 13, lineHeight: 1.5,
                  background: isUser ? 'var(--brand-500)' : 'var(--bg-muted)',
                  color: isUser ? '#fff' : 'var(--fg-strong)',
                  borderRadius: isUser ? '14px 14px 4px 14px' : '4px 14px 14px 14px',
                }} className="kr-heading">{m.text}</div>
                {isUser && <Avatar name={studentName[0]} size={24}/>}
              </div>
            );
          })}
        </div>
      </SectionCard>
    </div>
  );
}

function QuestionCardsList({ items = QUESTION_CARDS, onAnswer }) {
  return (
    <SectionCard title="진로 질문 카드" subtitle="대화 단서를 채우기 위한 다음 질문들이에요">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map(q => <QuestionCard key={q.id} q={q} compact onAnswer={onAnswer}/>)}
      </div>
    </SectionCard>
  );
}

// ────────────────────────────────────────────────────────
// WeeklyActionsCard — dashboard
// ────────────────────────────────────────────────────────
const WEEKLY_ACTIONS = [
  { id: 'wa1', title: 'AI 상담 1회 이상', done: true, weight: 'high', source: '전략 상태 유지', target: 'ai-counseling', cta: 'AI 상담' },
  { id: 'wa2', title: '국어 비문학 3지문', done: true, weight: 'high', source: '학습 계획', target: 'focus-timer', focus: true, subject: '국어', cta: '자습' },
  { id: 'wa3', title: '관심 학과 모집요강 훑어보기', done: false, weight: 'mid', source: 'AI 입시 분석', target: 'admissions-hub', cta: '입시' },
  { id: 'wa4', title: '수학 II 미적분 5단원 복습', done: false, weight: 'high', source: '학습 계획', target: 'focus-timer', focus: true, subject: '수학', cta: '자습' },
  { id: 'wa5', title: '영상 작품 회고 1개 기록', done: false, weight: 'mid', source: '진로 단서 확장', target: 'career-report', cta: '리포트' },
];

// Calendar-derived upcoming key dates (면접/수시접수 등).
const UPCOMING_KEY_DATES = [
  { date: '2026-06-12', title: '수시 모의지원 마감', tone: 'warning', sub: '대학·입시' },
  { date: '2026-06-19', title: '담임 진로 상담', tone: 'brand', sub: '15:00 · 2-3 교실' },
  { date: '2026-07-03', title: '학과 체험 면접', tone: 'purple', sub: '한국예술종합학교' },
  { date: '2026-07-10', title: '정보처리기능사 필기', tone: 'mint', sub: '자격증 시험' },
];

// Standalone 1-column upcoming-dates card (placed right under the goal hero).
function UpcomingDatesCard({ go }) {
  const dates = [...UPCOMING_KEY_DATES];
  // merge teacher broadcasts that have a date, for the current student
  try {
    if (typeof broadcastsForStudent === 'function') {
      broadcastsForStudent('s1').filter(b => b.date).forEach(b => {
        dates.push({ date: b.date, title: b.title, tone: bcCat(b.category).tone, sub: bcCat(b.category).label + (b.time ? ' · ' + b.time : ''), fromTeacher: true });
      });
    }
  } catch (e) {}
  dates.sort((a, b) => a.date.localeCompare(b.date));
  const toneVar = (t, kind) => `var(--${t === 'warning' ? (kind==='bg'?'warning-bg':'warning') : t === 'purple' ? (kind==='bg'?'accent-purple-bg':'accent-purple') : t === 'mint' ? (kind==='bg'?'accent-mint-bg':'accent-mint') : t === 'danger' ? (kind==='bg'?'danger-bg':'danger') : (kind==='bg'?'brand-50':'brand-600')})`;
  return (
    <SectionCard
      title="다가오는 진로 일정"
      subtitle="시험·상담·입시 일정을 한눈에"
      action={go && <button onClick={() => go('calendar')} style={{ border: 'none', background: 'transparent', color: 'var(--brand-600)', fontSize: 12, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 2 }}>캘린더<IcChevronRight size={13}/></button>}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {dates.map((d, i) => (
          <div key={i} onClick={() => go && go('calendar')} style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
            borderRadius: 12, background: toneVar(d.tone, 'bg'), cursor: go ? 'pointer' : 'default',
          }}>
            <div style={{ textAlign: 'center', minWidth: 44, flexShrink: 0 }}>
              <div className="num" style={{ fontSize: 18, fontWeight: 800, color: toneVar(d.tone, 'fg'), lineHeight: 1 }}>{d.date.slice(8, 10)}</div>
              <div style={{ fontSize: 10, color: 'var(--fg-muted)', marginTop: 2 }}>{d.date.slice(5, 7)}월</div>
            </div>
            <div style={{ width: 1, alignSelf: 'stretch', background: 'rgba(0,0,0,0.06)' }}/>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)', display: 'flex', alignItems: 'center', gap: 6 }} className="kr-heading">
                {d.title}
                {d.fromTeacher && <Chip tone="info" size="sm" style={{ height: 16, padding: '0 5px', fontSize: 9 }}>선생님</Chip>}
              </div>
              <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 1 }} className="kr-heading">{d.sub}</div>
            </div>
            <IcChevronRight size={16} color="var(--fg-subtle)"/>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function WeeklyActionsCard({ onToggle, go }) {
  const items = useStudyTasks();
  const done = items.filter(it => it.done).length;
  return (
    <SectionCard
      title="이번 주 진로·학습 액션"
      subtitle="AI가 추천한 이번 주 핵심 행동"
      action={<Chip tone={done >= items.length * 0.7 ? 'success' : 'info'} size="sm">{done}/{items.length}</Chip>}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map(it => (
          <div key={it.id} onClick={() => !it.done && go && it.target && go(it.target)} style={{
            display: 'flex', gap: 10, alignItems: 'center',
            padding: '10px 12px', borderRadius: 10,
            background: it.done ? 'var(--bg-muted)' : 'var(--bg-surface)',
            border: '1px solid var(--line-subtle)',
            cursor: !it.done && go && it.target ? 'pointer' : 'default',
          }}>
            <button onClick={(e) => { e.stopPropagation(); setTaskDone(it.id, !it.done); onToggle && onToggle(it.id); }} aria-label="완료 토글" style={{
              width: 20, height: 20, borderRadius: '50%',
              border: it.done ? 'none' : '2px solid var(--line-strong)',
              background: it.done ? 'var(--success)' : 'transparent',
              color: '#fff', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              {it.done && <IcCheck size={12}/>}
            </button>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontSize: 13, fontWeight: 600,
                color: it.done ? 'var(--fg-muted)' : 'var(--fg-strong)',
                textDecoration: it.done ? 'line-through' : 'none',
              }} className="kr-heading">{it.title}</div>
              <div style={{ fontSize: 10, color: 'var(--fg-subtle)', marginTop: 1 }}>
                {it.source}
              </div>
            </div>
            {!it.done && go && it.target && (
              <button onClick={(e) => { e.stopPropagation(); go(it.target); }} aria-label={it.cta} style={{
                display: 'flex', alignItems: 'center', gap: 3, flexShrink: 0,
                padding: '5px 9px', borderRadius: 8, border: 'none', cursor: 'pointer',
                background: it.focus ? 'var(--brand-50)' : 'var(--neutral-bg)',
                color: it.focus ? 'var(--brand-600)' : 'var(--fg-default)', fontSize: 11, fontWeight: 700,
              }}>
                {it.focus && <IcZap size={12}/>}{it.cta}<IcChevronRight size={11}/>
              </button>
            )}
            {it.done && <Chip tone="success" size="sm" style={{ height: 16, padding: '0 5px', fontSize: 9, flexShrink: 0 }}>완료</Chip>}
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

// ────────────────────────────────────────────────────────
// CounselingRequestDraft — AI-generated draft
// ────────────────────────────────────────────────────────
function CounselingRequestDraft({ onUse }) {
  const [generating, setGenerating] = React.useState(false);
  const [draft, setDraft] = React.useState(null);

  const generate = () => {
    setGenerating(true);
    setTimeout(() => {
      setDraft({
        title: '진로 방향 점검 + 5월 모의고사 결과 함께 보고 싶어요',
        body: '안녕하세요 선생님,\n\n최근 AI 상담을 진행하면서 미디어 콘텐츠 디자이너로 목표를 정했는데, 5월 모의고사 결과(평균 84.8점)와 비교했을 때 홍익대 DCD 진학에 내신 0.5등급 부족이 보였어요.\n\n선생님과 함께 점검하고 싶은 것:\n1. 현재 내신 흐름이 3-1까지 0.5등급 끌어올리기 현실적인지\n2. 수학 II 미적분 보강이 우선인지, 다른 과목인지\n3. 실기 포트폴리오 준비를 언제부터 시작하는 게 좋을지\n\n시간 되실 때 짧게 상담 부탁드립니다.',
        evidence: [
          'AI 상담 12회 누적, 시각적 표현 단서 6개',
          '5월 모의고사 평균 84.8 (+2.4)',
          '홍익대 DCD 입학자 평균 내신 1.9 (현재 2.4)',
        ],
        confidence: 'estimated',
      });
      setGenerating(false);
    }, 1200);
  };

  if (!draft && !generating) {
    return (
      <Card padding={18} style={{ background: 'linear-gradient(135deg, #F4ECFF 0%, #EBF4FF 100%)', border: '1px solid rgba(123,97,255,0.15)', marginBottom: 12 }}>
        <Chip tone="purple" size="sm" leading={<IcSparkles size={11}/>} style={{ marginBottom: 10 }}>AI 초안 도움</Chip>
        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 6 }} className="kr-heading">
          무슨 말부터 시작할지 막막하다면?
        </div>
        <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginBottom: 12, lineHeight: 1.55 }} className="kr-heading">
          최근 상담·성적·관심 학과 데이터를 종합해 상담 요청 초안을 만들어드려요. 그대로 보내도 좋고, 수정해서 보내도 좋아요.
        </div>
        <Button variant="primary" size="md" full leading={<IcSparkles size={14}/>} onClick={generate}>초안 만들기</Button>
      </Card>
    );
  }
  if (generating) {
    return (
      <Card padding={20} style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', border: '2.5px solid var(--brand-500)', borderTopColor: 'transparent', animation: 'spin 0.7s linear infinite', flexShrink: 0 }}/>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }}>초안을 만들고 있어요</div>
          <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>대화·성적·목표 학과 데이터 종합 중...</div>
        </div>
      </Card>
    );
  }
  return (
    <Card padding={18} style={{ marginBottom: 12, border: '1px solid var(--brand-200)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <Chip tone="purple" size="sm" leading={<IcSparkles size={11}/>}>AI 초안</Chip>
        <button onClick={generate} style={{ background: 'transparent', border: 'none', color: 'var(--fg-muted)', fontSize: 11, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
          <IcRefresh size={11}/>다시 생성
        </button>
      </div>
      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 8 }} className="kr-heading">{draft.title}</div>
      <div style={{ fontSize: 12, color: 'var(--fg-default)', lineHeight: 1.65, whiteSpace: 'pre-line', padding: 12, background: 'var(--bg-muted)', borderRadius: 10, marginBottom: 10 }} className="kr-heading">
        {draft.body}
      </div>
      <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--fg-subtle)', textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 6 }}>참고 근거</div>
      <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11, color: 'var(--fg-muted)', lineHeight: 1.6 }} className="kr-heading">
        {draft.evidence.map((e, i) => <li key={i}>{e}</li>)}
      </ul>
      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <Button variant="secondary" full onClick={generate}>다시</Button>
        <Button variant="primary" full onClick={() => onUse && onUse(draft)}>이대로 사용</Button>
      </div>
    </Card>
  );
}

// ────────────────────────────────────────────────────────
// RiskSignalsCard — teacher dashboard (academic only, no medical)
// ────────────────────────────────────────────────────────
const RISK_SIGNALS = [
  {
    id: 'r1', studentName: '박민호', studentAvatar: '박',
    severity: 'high',
    signal: 'academic_drop',
    title: '학업 흐름이 흔들리고 있어요',
    detail: '수학 -8점 (3회 연속 하락) · 학습 진도 25%',
    evidence: ['5월 모의고사 수학 75 → 67', '주간 학습 완료 8/8 → 6/8 → 2/8', 'AI 상담 14일째 미진행'],
    suggested: '학업 부담·우선순위 점검 상담',
  },
  {
    id: 'r2', studentName: '이서연', studentAvatar: '이',
    severity: 'mid',
    signal: 'goal_uncertainty',
    title: '목표 흔들림 신호',
    detail: '5일 사이 목표 변경 2회 · AI 대화 빈도 급증',
    evidence: ['진로 목표: 의사 → 약사 → 미정', 'AI 상담 6회 (1주 평균 1.5회 → 6회)', '5월 모의고사 결과 받고 변동 시작'],
    suggested: '진로 방향 재정렬 상담',
  },
  {
    id: 'r3', studentName: '정현우', studentAvatar: '정',
    severity: 'low',
    signal: 'engagement_drop',
    title: '참여도 감소',
    detail: '주간 학습 완료율 80% → 50% · 메시지 응답 지연',
    evidence: ['이번 주 학습 4/8 (지난주 7/8)', '담임 메시지 평균 응답 시간 2시간 → 24시간'],
    suggested: '간단한 안부 메시지부터',
  },
];

function RiskSignalsCard({ items = RISK_SIGNALS, onOpenStudent }) {
  return (
    <SectionCard
      title="주의 신호"
      subtitle="학업·상담 관점에서 살펴볼 학생들 (정신건강 진단 아님)"
      action={<Chip tone="warning" size="sm">{items.length}건</Chip>}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map(r => (
          <RiskSignalRow key={r.id} signal={r} onOpen={() => onOpenStudent && onOpenStudent(r.studentName)}/>
        ))}
        <div style={{ padding: 10, background: 'var(--info-bg)', borderRadius: 8, fontSize: 11, color: 'var(--brand-600)', lineHeight: 1.5, marginTop: 4 }} className="kr-heading">
          <IcShield size={12} style={{ display: 'inline', verticalAlign: -2, marginRight: 4 }}/>
          주의 신호는 <strong>학업·상담 관점</strong>의 참고 정보예요. 정신건강 관련 우려는 전문 상담사·보건교사에게 연결해주세요.
        </div>
      </div>
    </SectionCard>
  );
}

function RiskSignalRow({ signal: r, onOpen }) {
  const sev = { high: 'danger', mid: 'warning', low: 'neutral' }[r.severity];
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{ border: '1px solid var(--line-subtle)', borderRadius: 12, overflow: 'hidden' }}>
      <button onClick={() => setOpen(o => !o)} style={{
        width: '100%', padding: '14px 16px', display: 'flex', alignItems: 'flex-start', gap: 12,
        background: 'var(--bg-surface)', border: 'none', cursor: 'pointer', textAlign: 'left',
      }}>
        <div style={{ position: 'relative' }}>
          <Avatar name={r.studentAvatar} size={36}/>
          <div style={{ position: 'absolute', bottom: -2, right: -2, width: 14, height: 14, borderRadius: '50%', background: `var(--${sev === 'neutral' ? 'fg-subtle' : sev})`, border: '2px solid var(--bg-surface)' }}/>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{r.studentName}</span>
            <Chip tone={sev} size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>
              {r.severity === 'high' ? '주의 높음' : r.severity === 'mid' ? '주의 보통' : '관찰 권장'}
            </Chip>
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-default)' }} className="kr-heading">{r.title}</div>
          <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginTop: 2 }} className="kr-heading">{r.detail}</div>
        </div>
        <IcChevronDown size={16} color="var(--fg-subtle)" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 220ms', flexShrink: 0 }}/>
      </button>
      {open && (
        <div style={{ padding: '12px 16px 16px', background: 'var(--bg-muted)', borderTop: '1px solid var(--line-subtle)' }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--fg-subtle)', textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 6 }}>관찰된 근거</div>
          <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: 'var(--fg-default)', lineHeight: 1.6, marginBottom: 12 }} className="kr-heading">
            {r.evidence.map((e, i) => <li key={i}>{e}</li>)}
          </ul>
          <div style={{ padding: 10, background: 'var(--bg-surface)', borderRadius: 8, fontSize: 12, color: 'var(--fg-default)', marginBottom: 10 }} className="kr-heading">
            <strong style={{ color: 'var(--brand-600)' }}>제안:</strong> {r.suggested}
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <Button variant="primary" size="sm" full leading={<IcMessage size={12}/>} onClick={onOpen}>학생 페이지로</Button>
            <Button variant="outline" size="sm" full leading={<IcCalendar size={12}/>}>상담 잡기</Button>
          </div>
        </div>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────
// CounselingBrief30s — 30-second brief for teacher
// ────────────────────────────────────────────────────────
function CounselingBrief30s({ studentName = '김지훈' }) {
  return (
    <Card padding={20} style={{ marginBottom: 16, background: 'linear-gradient(135deg, #FFFBE6 0%, #FFFFFF 100%)', border: '1px solid #FBE0A2' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
        <Chip tone="warning" size="sm" leading={<IcZap size={11}/>}>30초 브리프</Chip>
        <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>상담 직전에 빠르게 확인</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 14 }}>
        <BriefStat label="전략 상태" value={<StrategyStatusBadge status="forming"/>}/>
        <BriefStat label="최근 성적" value={<span><span className="num" style={{ fontSize: 16, fontWeight: 800 }}>84.8</span> <Chip tone="success" size="sm" style={{ height: 16, padding: '0 5px', fontSize: 9 }}>+2.4</Chip></span>}/>
        <BriefStat label="이번 주 학습" value={<span className="num" style={{ fontSize: 16, fontWeight: 800 }}>5<span style={{ fontSize: 12, color: 'var(--fg-muted)', fontWeight: 500 }}>/8</span></span>}/>
      </div>

      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 6 }}>요약</div>
      <div style={{ fontSize: 13, color: 'var(--fg-default)', lineHeight: 1.6, padding: 12, background: 'var(--bg-surface)', borderRadius: 10 }} className="kr-heading">
        AI 상담 12회 기반, 영상 편집·시각적 표현 단서가 반복 관찰돼요. 미디어 콘텐츠 디자이너로 목표를 명확히 했지만 <strong>내신 0.5등급 격차</strong>가 발생했어요. 수학 II 미적분 학습 진도가 흔들리는 게 확인됩니다.
      </div>

      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--fg-strong)', margin: '14px 0 6px' }}>이번 상담에서 다루면 좋을 것</div>
      <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: 'var(--fg-default)', lineHeight: 1.7 }} className="kr-heading">
        <li>3-1까지 내신 0.5등급 회복 시뮬레이션</li>
        <li>수학 학습법 점검 (개념 vs 문제풀이 비중)</li>
        <li>실기 포트폴리오 시작 시점</li>
      </ul>
    </Card>
  );
}

function BriefStat({ label, value }) {
  return (
    <div style={{ padding: 10, background: 'var(--bg-surface)', borderRadius: 10 }}>
      <div style={{ fontSize: 10, color: 'var(--fg-muted)', marginBottom: 4 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>{value}</div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// SuggestedTeacherQuestions — for teacher counseling page
// ────────────────────────────────────────────────────────
const SUGGESTED_QUESTIONS = [
  { id: 'sq1', text: '영상 작업이 끝나고 어떤 기분이 들었어?', goal: '동기 구조 확인', tone: 'purple' },
  { id: 'sq2', text: '수학 단원 중 의외로 재밌었던 게 있었어?', goal: '약점 영역의 긍정 단서 발굴', tone: 'brand' },
  { id: 'sq3', text: '3년 뒤 가장 큰 두려움은 뭐야?', goal: '내적 동기 점검', tone: 'warning' },
  { id: 'sq4', text: '주변에서 너랑 비슷한 길 간 사람 있어?', goal: '롤모델 유무', tone: 'info' },
  { id: 'sq5', text: '실기 포트폴리오 만들어본 적 있어? 어떻게 시작했어?', goal: '실행 단계 점검', tone: 'success' },
];

function SuggestedTeacherQuestions({ studentName = '김지훈', items = SUGGESTED_QUESTIONS }) {
  return (
    <SectionCard
      title={`${studentName}님 상담에서 던지면 좋을 질문`}
      subtitle="학생의 AI 상담 단서·진로 흐름 기반"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map(q => (
          <div key={q.id} style={{
            padding: 14, borderRadius: 10,
            background: 'var(--bg-muted)',
            borderLeft: `3px solid var(--${q.tone === 'neutral' ? 'fg-subtle' : q.tone})`,
          }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-strong)', marginBottom: 4 }} className="kr-heading">"{q.text}"</div>
            <div style={{ fontSize: 10, color: 'var(--fg-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
              <IcTarget size={10}/>이 질문의 목적: <span style={{ color: 'var(--fg-default)', fontWeight: 600 }}>{q.goal}</span>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

Object.assign(window, {
  STRATEGY_STATUSES, StrategyStatusBadge, StrategyStatusCard,
  SourceCard, DataUnavailableState,
  TIMELINE_EVENTS, CareerTimeline,
  GOAL_HISTORY, GoalHistory,
  QUESTION_CARDS, QuestionCard, QuestionCardsList,
  WEEKLY_ACTIONS, WeeklyActionsCard, UpcomingDatesCard, UPCOMING_KEY_DATES,
  CounselingRequestDraft,
  RISK_SIGNALS, RiskSignalsCard, RiskSignalRow,
  CounselingBrief30s, BriefStat,
  StudentAICounselingView, AI_TRANSCRIPT_DEMO, COUNSELING_GUIDE,
  SUGGESTED_QUESTIONS, SuggestedTeacherQuestions,
});
