// phase2-screens.jsx — 7 backend-aligned screens (Phase 2)
// 1. ConsentManagement  /v1/consents
// 2. StudyPlanFull      /v1/study-plans/current/tasks
// 3. GoalSetting        /v1/goals/current
// 4. TeacherAIView      /v1/career-counseling/teacher/*
// 5. CareerTargets      /v1/career/targets, /v1/career/analysis
// 6. CompletionStatus   /v1/completion-status
// 7. AIChatRAG          /v1/ai/chat, /v1/rag/query

// ────────────────────────────────────────────────────────
// 1. CONSENT MANAGEMENT (student/teacher profile sub-screen)
// ────────────────────────────────────────────────────────
const CONSENT_DEFS = {
  student: [
    { id: 'tos', label: '서비스 이용약관', desc: '서비스 사용 전반에 적용되는 기본 약관', required: true, version: 'v1.2', linkPath: '/terms' },
    { id: 'privacy', label: '개인정보 수집·이용', desc: '이메일, 이름, 학교 등 식별 정보 처리', required: true, version: 'v1.4', linkPath: '/privacy' },
    { id: 'academic', label: '학업·성적 데이터 처리', desc: '모의고사·내신·수행평가 점수 분석 목적', required: true, version: 'v1.0' },
    { id: 'ai', label: 'AI 진로상담 대화 데이터 처리', desc: '대화 내용을 LLM에 전달 (개인정보 마스킹)', required: true, version: 'v1.1' },
    { id: 'age', label: '만 14세 이상 · 법정대리인 동의', desc: '미성년자 보호 필수 사항', required: true, version: 'v1.0' },
    { id: 'mkt', label: '마케팅 정보 수신', desc: '신기능·이벤트·할인 안내 (이메일/푸시)', required: false, version: 'v1.0' },
    { id: 'analytics', label: '서비스 개선 분석', desc: '익명화된 사용 패턴 분석 (Google Analytics 등)', required: false, version: 'v1.0' },
  ],
  teacher: [
    { id: 'tos', label: '서비스 이용약관', desc: '교사 전용 약관 포함', required: true, version: 'v1.2', linkPath: '/terms' },
    { id: 'privacy', label: '개인정보 수집·이용', desc: '이메일, 이름, 소속학교', required: true, version: 'v1.4', linkPath: '/privacy' },
    { id: 'class', label: '학급·학생 정보 처리', desc: '학생의 성적·상담 데이터 열람 및 관리', required: true, version: 'v1.0' },
    { id: 'billing', label: '결제·구독 안내 수신', desc: '결제 영수증, 갱신/실패 통지', required: true, version: 'v1.0' },
    { id: 'mkt', label: '마케팅 정보 수신', desc: '교사 대상 신기능/세미나 안내', required: false, version: 'v1.0' },
  ],
};

const CONSENT_HISTORY = [
  { id: 'h1', when: '2026-05-02 14:08', who: '본인', what: '회원가입 시 일괄 동의', items: ['tos', 'privacy', 'academic', 'ai', 'age', 'mkt'] },
  { id: 'h2', when: '2026-05-10 09:22', who: '본인', what: '마케팅 정보 수신 동의 해제', items: ['mkt'], action: 'revoke' },
];

function ConsentManagement({ go, role = 'student' }) {
  const defs = CONSENT_DEFS[role];
  const [state, setState] = React.useState(() => {
    const s = {};
    defs.forEach(d => { s[d.id] = d.required || d.id !== 'mkt'; });
    return s;
  });
  const [history, setHistory] = React.useState(CONSENT_HISTORY);

  const toggle = (id, def) => {
    if (def.required) return; // cannot revoke required
    const next = !state[id];
    setState(s => ({ ...s, [id]: next }));
    setHistory(h => [{
      id: `h${Date.now()}`,
      when: new Date().toISOString().slice(0, 16).replace('T', ' '),
      who: '본인',
      what: `${def.label} ${next ? '동의' : '동의 해제'}`,
      items: [id],
      action: next ? 'grant' : 'revoke',
    }, ...h]);
  };

  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <ScreenHeader title="동의 항목 관리" subtitle="개인정보·서비스 동의 내역을 관리하세요" leading={<BackButton onClick={() => go('profile')}/>}/>
      <div style={{ padding: '0 16px 24px' }}>
        <div style={{ padding: 14, background: 'var(--info-bg)', borderRadius: 12, fontSize: 12, color: 'var(--brand-600)', lineHeight: 1.55, marginBottom: 14, display: 'flex', gap: 10 }}>
          <IcInfo size={14} style={{ marginTop: 1, flexShrink: 0 }}/>
          <span className="kr-heading">
            <strong>필수 항목</strong>은 서비스 이용을 위해 해제할 수 없어요. 해제하려면 회원 탈퇴를 진행해주세요.
          </span>
        </div>

        <SectionCard title="현재 동의 상태" style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {defs.map((d, i) => {
              const on = state[d.id];
              return (
                <div key={d.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '14px 4px', borderTop: i === 0 ? 'none' : '1px solid var(--line-subtle)' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                      <Chip tone={d.required ? 'danger' : 'neutral'} size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>{d.required ? '필수' : '선택'}</Chip>
                      <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{d.label}</span>
                      <span style={{ fontSize: 10, color: 'var(--fg-subtle)', fontFamily: 'monospace' }}>{d.version}</span>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--fg-muted)', lineHeight: 1.5 }} className="kr-heading">{d.desc}</div>
                    {d.linkPath && (
                      <a style={{ fontSize: 11, color: 'var(--brand-600)', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline', marginTop: 4, display: 'inline-block' }}>전문 보기</a>
                    )}
                  </div>
                  <ToggleSwitch checked={on} onChange={() => toggle(d.id, d)} disabled={d.required}/>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard title="변경 이력" subtitle="모든 동의 변경은 영구 기록돼요" style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {history.map((h, i, arr) => (
              <div key={h.id} style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: i < arr.length-1 ? '1px solid var(--line-subtle)' : 'none' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: h.action === 'revoke' ? 'var(--warning)' : 'var(--success)', marginTop: 6, flexShrink: 0 }}/>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }} className="kr-heading">{h.what}</div>
                  <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginTop: 2 }}>{h.who} · <span className="num">{h.when}</span></div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <Card padding={16} style={{ background: 'var(--bg-muted)' }}>
          <div style={{ fontSize: 12, color: 'var(--fg-muted)', lineHeight: 1.55 }} className="kr-heading">
            동의 내역은 백엔드 <span style={{ fontFamily: 'monospace', background: 'var(--bg-surface)', padding: '1px 6px', borderRadius: 4 }}>POST /v1/consents</span>로 기록되며, 회원 탈퇴 시까지 보관됩니다.
          </div>
        </Card>
      </div>
    </div>
  );
}

function ToggleSwitch({ checked, onChange, disabled }) {
  return (
    <button
      onClick={onChange}
      disabled={disabled}
      role="switch"
      aria-checked={checked}
      style={{
        width: 44, height: 26, borderRadius: 999, border: 'none',
        background: disabled ? 'var(--line-strong)' : (checked ? 'var(--brand-500)' : 'var(--line-strong)'),
        position: 'relative', cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'background 180ms var(--ease-toss)',
        flexShrink: 0,
      }}
    >
      <span style={{
        position: 'absolute', top: 3, left: checked ? 21 : 3,
        width: 20, height: 20, borderRadius: '50%', background: '#fff',
        boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        transition: 'left 180ms var(--ease-toss)',
      }}/>
    </button>
  );
}

// ────────────────────────────────────────────────────────
// 2. STUDY PLAN — full screen
// ────────────────────────────────────────────────────────
const STUDY_PLAN_TASKS = [
  { id: 't1', day: 'mon', subject: '수학', title: '미적분 II - 극한의 정의', dueAt: '2026-05-12', est: 90, done: true, weight: 'high', source: 'ai' },
  { id: 't2', day: 'mon', subject: '영어', title: '단어 100개 Day 14', dueAt: '2026-05-12', est: 30, done: true, weight: 'mid', source: 'manual' },
  { id: 't3', day: 'tue', subject: '국어', title: '비문학 3지문', dueAt: '2026-05-13', est: 60, done: true, weight: 'high', source: 'ai' },
  { id: 't4', day: 'wed', subject: '국어', title: '비문학 3지문 (속편)', dueAt: '2026-05-14', est: 60, done: true, weight: 'high', source: 'manual' },
  { id: 't5', day: 'thu', subject: '수학', title: '미적분 II - 연속과 미분', dueAt: '2026-05-15', est: 90, done: true, weight: 'high', source: 'ai' },
  { id: 't6', day: 'fri', subject: '국어', title: '국어 비문학 3지문', dueAt: '2026-05-16', est: 60, done: false, weight: 'high', source: 'ai' },
  { id: 't7', day: 'sat', subject: '사회', title: '7단원 단원평가', dueAt: '2026-05-17', est: 45, done: false, weight: 'mid', source: 'manual' },
  { id: 't8', day: 'sun', subject: '과학', title: '화학 4단원 문제풀이', dueAt: '2026-05-18', est: 60, done: false, weight: 'low', source: 'ai' },
];

const DAYS_KR = { mon: '월', tue: '화', wed: '수', thu: '목', fri: '금', sat: '토', sun: '일' };

function StudyPlanFull({ go }) {
  const [tasks, setTasks] = React.useState(STUDY_PLAN_TASKS);
  const [tab, setTab] = React.useState('this'); // this | next | history
  const [addOpen, setAddOpen] = React.useState(false);
  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  const pct = Math.round((done / total) * 100);

  const toggle = (id) => setTasks(ts => ts.map(t => t.id === id ? { ...t, done: !t.done } : t));

  const byDay = (day) => tasks.filter(t => t.day === day);
  const subjectColor = (s) => ({
    '국어': '#FFE2D6', '수학': '#D6E6FF', '영어': '#E6F5E0',
    '사회': '#EDD9FF', '과학': '#FFE9D6', '한국사': '#D9F2EC',
  }[s] || 'var(--bg-muted)');

  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <ScreenHeader title="학습 계획" subtitle="이번 주 진도를 한눈에 확인해요" trailing={<IconButton icon={<IcPlus size={20}/>} onClick={() => setAddOpen(true)} ariaLabel="과제 추가"/>}/>
      <div style={{ padding: '0 16px 24px' }}>
        <Card padding={20} style={{ marginBottom: 12, background: 'linear-gradient(135deg, #EBF4FF 0%, #FFFFFF 100%)' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>이번 주 학습 완료</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
                <span className="num" style={{ fontSize: 32, fontWeight: 800, color: 'var(--fg-strong)', letterSpacing: '-1px' }}>{done}</span>
                <span style={{ fontSize: 16, color: 'var(--fg-muted)' }} className="num">/ {total}</span>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="num" style={{ fontSize: 28, fontWeight: 800, color: 'var(--brand-600)' }}>{pct}%</div>
              <Chip tone={pct >= 70 ? 'success' : pct >= 40 ? 'info' : 'warning'} size="sm">
                {pct >= 70 ? '잘하고 있어요' : pct >= 40 ? '계속 가요' : '서두를 시간'}
              </Chip>
            </div>
          </div>
          <ProgressBar value={done} max={total} height={8}/>
        </Card>

        <Tabs items={[
          { id: 'this', label: '이번 주' },
          { id: 'next', label: '다음 주' },
          { id: 'history', label: '지난 주 기록' },
        ]} activeId={tab} onChange={setTab}/>

        <div style={{ marginTop: 16 }}>
          {tab === 'this' && Object.keys(DAYS_KR).map(day => {
            const list = byDay(day);
            if (list.length === 0) return null;
            return (
              <SectionCard key={day} title={`${DAYS_KR[day]}요일`} style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {list.map(t => (
                    <div key={t.id} style={{
                      display: 'flex', gap: 10, alignItems: 'center',
                      padding: '10px 12px', borderRadius: 10,
                      background: t.done ? 'var(--bg-muted)' : 'var(--bg-surface)',
                      border: '1px solid var(--line-subtle)',
                    }}>
                      <button onClick={() => toggle(t.id)} style={{
                        width: 22, height: 22, borderRadius: '50%',
                        border: t.done ? 'none' : '2px solid var(--line-strong)',
                        background: t.done ? 'var(--success)' : 'transparent',
                        color: '#fff', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                        {t.done && <IcCheck size={14}/>}
                      </button>
                      <div style={{
                        width: 26, height: 26, borderRadius: 7,
                        background: subjectColor(t.subject),
                        fontSize: 11, fontWeight: 700, color: 'var(--fg-strong)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      }}>{t.subject.slice(0, 1)}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{
                          fontSize: 13, fontWeight: 600,
                          color: t.done ? 'var(--fg-muted)' : 'var(--fg-strong)',
                          textDecoration: t.done ? 'line-through' : 'none',
                          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                        }} className="kr-heading">{t.title}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2, fontSize: 10, color: 'var(--fg-subtle)' }}>
                          <span className="num">{t.est}분</span>
                          {t.source === 'ai' && (
                            <span style={{ display: 'flex', alignItems: 'center', gap: 3, color: 'var(--accent-purple)' }}>
                              <IcSparkles size={10}/>AI 추천
                            </span>
                          )}
                          {t.weight === 'high' && <Chip tone="danger" size="sm" style={{ height: 16, padding: '0 5px', fontSize: 9 }}>중요</Chip>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            );
          })}

          {tab === 'next' && (
            <Card padding={20} style={{ background: 'linear-gradient(135deg, #F4ECFF 0%, #EBF4FF 100%)' }}>
              <Chip tone="purple" size="sm" leading={<IcSparkles size={11}/>} style={{ marginBottom: 10 }}>AI 자동 생성</Chip>
              <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--fg-strong)' }} className="kr-heading">다음 주 학습 계획을 AI가 준비하고 있어요</div>
              <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 6, lineHeight: 1.55 }} className="kr-heading">
                목표 학과(홍익대 DCD), 최근 성적, 이번 주 완료율을 종합해 다음 주 일요일 오후에 자동으로 만들어드려요.
              </div>
              <Button variant="brandSoft" size="md" full style={{ marginTop: 14 }} trailing={<IcArrowRight size={14}/>}>지금 미리 만들기</Button>
            </Card>
          )}

          {tab === 'history' && (
            <Card padding={0}>
              {[
                { week: '5/4 - 5/10', done: 8, total: 9, pct: 89 },
                { week: '4/27 - 5/3', done: 6, total: 9, pct: 67 },
                { week: '4/20 - 4/26', done: 7, total: 8, pct: 88 },
              ].map((w, i, arr) => (
                <div key={i} style={{ padding: '14px 16px', borderBottom: i < arr.length-1 ? '1px solid var(--line-subtle)' : 'none' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span className="num" style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }}>{w.week}</span>
                    <Chip tone={w.pct >= 70 ? 'success' : 'warning'} size="sm">{w.pct}%</Chip>
                  </div>
                  <ProgressBar value={w.done} max={w.total} height={4}/>
                  <div className="num" style={{ fontSize: 11, color: 'var(--fg-muted)', marginTop: 4 }}>{w.done} / {w.total} 완료</div>
                </div>
              ))}
            </Card>
          )}
        </div>
      </div>

      {addOpen && <AddTaskSheet onClose={() => setAddOpen(false)}/>}
    </div>
  );
}

function AddTaskSheet({ onClose }) {
  const [title, setTitle] = React.useState('');
  const [subject, setSubject] = React.useState('수학');
  const [day, setDay] = React.useState('mon');
  const [est, setEst] = React.useState('60');
  return (
    <BottomSheet open onClose={onClose} title="과제 추가" maxHeight="80%">
      <div style={{ padding: '0 20px' }}>
        <FormField label="과제 제목" required style={{ marginBottom: 14 }}>
          <TextInput value={title} onChange={setTitle} placeholder="예) 수학 II 5단원 문제풀이"/>
        </FormField>
        <FormField label="과목" style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', gap: 6, overflow: 'auto' }} className="toss-scroll">
            {['국어', '수학', '영어', '사회', '과학', '한국사'].map(s => (
              <button key={s} onClick={() => setSubject(s)} style={{
                padding: '8px 14px', border: '1px solid',
                borderColor: subject === s ? 'var(--brand-500)' : 'var(--line-strong)',
                background: subject === s ? 'var(--brand-50)' : 'var(--bg-surface)',
                color: subject === s ? 'var(--brand-600)' : 'var(--fg-default)',
                borderRadius: 999, fontSize: 13, fontWeight: subject === s ? 700 : 500, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0,
              }}>{s}</button>
            ))}
          </div>
        </FormField>
        <FormField label="요일" style={{ marginBottom: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
            {Object.entries(DAYS_KR).map(([d, label]) => (
              <button key={d} onClick={() => setDay(d)} style={{
                padding: '10px 4px', border: '1px solid',
                borderColor: day === d ? 'var(--brand-500)' : 'var(--line-strong)',
                background: day === d ? 'var(--brand-50)' : 'var(--bg-surface)',
                color: day === d ? 'var(--brand-600)' : 'var(--fg-default)',
                borderRadius: 8, fontSize: 13, fontWeight: day === d ? 700 : 500, cursor: 'pointer',
              }}>{label}</button>
            ))}
          </div>
        </FormField>
        <FormField label="예상 소요 시간 (분)" style={{ marginBottom: 20 }}>
          <TextInput value={est} onChange={setEst} placeholder="60" trailing={<span style={{ fontSize: 12, color: 'var(--fg-subtle)' }}>분</span>}/>
        </FormField>
        <Button variant="primary" size="lg" full disabled={!title.trim()} onClick={onClose}>추가하기</Button>
      </div>
    </BottomSheet>
  );
}

// ────────────────────────────────────────────────────────
// 3. GOAL SETTING
// ────────────────────────────────────────────────────────
const GOAL_PRESETS = [
  { career: '미디어 콘텐츠 디자이너', univ: '홍익대학교', dept: '디지털콘텐츠디자인학과', track: '예체능' },
  { career: '소프트웨어 개발자', univ: '서울대학교', dept: '컴퓨터공학부', track: '자연' },
  { career: '의사', univ: '연세대학교', dept: '의예과', track: '자연' },
  { career: '교사', univ: '서울교육대학교', dept: '초등교육과', track: '인문' },
];

function GoalSetting({ go }) {
  const [career, setCareer] = React.useState('미디어 콘텐츠 디자이너');
  const [univ, setUniv] = React.useState('홍익대학교');
  const [dept, setDept] = React.useState('디지털콘텐츠디자인학과');
  const [reason, setReason] = React.useState('');
  const [step, setStep] = React.useState(1);

  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <ScreenHeader title="목표 설정" subtitle={`${step}/3 단계`} leading={<BackButton onClick={() => step > 1 ? setStep(s => s-1) : go('profile')}/>}/>
      <div style={{ padding: '0 16px 16px' }}>
        <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
          {[1,2,3].map(i => (
            <div key={i} style={{ flex: 1, height: 4, borderRadius: 999, background: i <= step ? 'var(--brand-500)' : 'var(--line-strong)' }}/>
          ))}
        </div>
      </div>
      <div style={{ padding: '0 16px 24px' }}>
        {step === 1 && (
          <>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 4 }} className="kr-heading">희망 직업을 정해볼까요?</div>
            <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginBottom: 16 }} className="kr-heading">AI 진로 상담에서 발견한 단서를 바탕으로 추천드릴게요. 마음에 드는 게 없으면 직접 입력해도 돼요.</div>
            <SectionCard title="AI 추천 (대화 12회 기반)" style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {GOAL_PRESETS.map(p => {
                  const active = career === p.career;
                  return (
                    <button key={p.career} onClick={() => { setCareer(p.career); setUniv(p.univ); setDept(p.dept); }} style={{
                      textAlign: 'left', padding: '12px 14px', border: '1px solid',
                      borderColor: active ? 'var(--brand-500)' : 'var(--line-subtle)',
                      background: active ? 'var(--brand-50)' : 'var(--bg-surface)',
                      borderRadius: 12, cursor: 'pointer',
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: 14, fontWeight: 700, color: active ? 'var(--brand-600)' : 'var(--fg-strong)' }}>{p.career}</span>
                        <Chip tone="purple" size="sm">{p.track}</Chip>
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginTop: 2 }}>{p.univ} {p.dept}</div>
                    </button>
                  );
                })}
              </div>
            </SectionCard>
            <FormField label="또는 직접 입력" style={{ marginBottom: 20 }}>
              <TextInput value={career} onChange={setCareer} placeholder="원하는 직업을 입력하세요"/>
            </FormField>
            <Button variant="primary" size="lg" full disabled={!career.trim()} onClick={() => setStep(2)} trailing={<IcArrowRight size={16}/>}>다음</Button>
          </>
        )}
        {step === 2 && (
          <>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 4 }} className="kr-heading">목표 대학·학과는 어디인가요?</div>
            <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginBottom: 16 }} className="kr-heading">{career}와(과) 가까운 학과를 추천드려요.</div>
            <FormField label="대학" required style={{ marginBottom: 14 }}>
              <TextInput value={univ} onChange={setUniv} placeholder="예) 홍익대학교" leading={<IcSchool size={16}/>}/>
            </FormField>
            <FormField label="학과" required style={{ marginBottom: 20 }}>
              <TextInput value={dept} onChange={setDept} placeholder="예) 디지털콘텐츠디자인학과" leading={<IcGraduation size={16}/>}/>
            </FormField>
            <Button variant="brandSoft" size="md" full leading={<IcSearch size={14}/>} style={{ marginBottom: 16 }}>대학·학과 검색</Button>
            <Button variant="primary" size="lg" full disabled={!univ.trim() || !dept.trim()} onClick={() => setStep(3)} trailing={<IcArrowRight size={16}/>}>다음</Button>
          </>
        )}
        {step === 3 && (
          <>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 4 }} className="kr-heading">왜 이 목표를 정했나요?</div>
            <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginBottom: 16 }} className="kr-heading">선택. 본인만 볼 수 있어요. 나중에 흔들릴 때 다시 읽으면 도움이 돼요.</div>
            <SectionCard style={{ marginBottom: 16 }}>
              <Textarea value={reason} onChange={setReason} rows={5} placeholder="예) 영상 편집할 때 가장 몰입했고, 친구들이 본 반응이 재밌었다. 이 흐름을 더 키워가고 싶다."/>
            </SectionCard>
            <Card padding={16} style={{ marginBottom: 16, background: 'linear-gradient(135deg, #EBF4FF 0%, #F4ECFF 100%)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--brand-600)', marginBottom: 6 }}>저장 후 자동으로 진행돼요</div>
              <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: 'var(--fg-default)', lineHeight: 1.7 }} className="kr-heading">
                <li>해당 학과 입시 정보 추적</li>
                <li>AI가 격차 분석 리포트 생성</li>
                <li>다음 학습 계획에 우선순위 반영</li>
              </ul>
            </Card>
            <Button variant="primary" size="lg" full onClick={() => go('profile')}>목표 저장하기</Button>
          </>
        )}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// 4. TEACHER AI VIEW (read-only student transcript + report)
// ────────────────────────────────────────────────────────
function TeacherAIView() {
  const [tab, setTab] = React.useState('summary');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TeacherTopbar
        title="김지훈 학생 · AI 진로 상담"
        subtitle="학생 동의 하에 열람 중 · 모든 조회는 감사 로그에 기록됩니다"
        action={<><Button variant="outline" size="sm" leading={<IcDownload size={14}/>}>PDF 저장</Button><Button variant="primary" size="sm" leading={<IcMessage size={14}/>}>학생과 상담 잡기</Button></>}
      />
      <div style={{ padding: '12px 28px 0', background: 'var(--bg-canvas)' }}>
        <Tabs variant="underline" items={[
          { id: 'summary', label: '요약' },
          { id: 'signals', label: '추출된 단서' },
          { id: 'hypothesis', label: '잠정 가설' },
          { id: 'transcript', label: '대화 기록' },
          { id: 'recommendations', label: '추천' },
        ]} activeId={tab} onChange={setTab}/>
      </div>
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: 28, background: 'var(--bg-canvas)' }}>
        <div style={{
          padding: 14, background: 'var(--warning-bg)', borderRadius: 12,
          fontSize: 12, color: 'var(--warning)', display: 'flex', gap: 10, marginBottom: 16, lineHeight: 1.5,
        }}>
          <IcShield size={16} style={{ marginTop: 1, flexShrink: 0 }}/>
          <span className="kr-heading">
            이 데이터는 김지훈 학생의 사전 동의(`/v1/consents` 항목: ai-counseling-share)에 따라 담임 교사에게만 공개됩니다. 외부 공유·다운로드 시 학생에게 자동 알림이 발송돼요.
          </span>
        </div>
        {tab === 'summary' && <TAVSummary/>}
        {tab === 'signals' && <TAVSignals/>}
        {tab === 'hypothesis' && <TAVHypothesis/>}
        {tab === 'transcript' && <TAVTranscript/>}
        {tab === 'recommendations' && <TAVRecommendations/>}
      </div>
    </div>
  );
}

function TAVSummary() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card padding={28} style={{ background: 'linear-gradient(135deg, #EFF4FF 0%, #F4ECFF 100%)' }}>
          <Chip tone="purple" size="sm" leading={<IcSparkles size={11}/>} style={{ marginBottom: 12 }}>1차 리포트 · 대화 12회 기반</Chip>
          <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--fg-strong)', lineHeight: 1.3, marginBottom: 12, letterSpacing: '-0.5px' }} className="kr-heading">
            시각적 감각으로 이야기를 만드는, 표현형 크리에이터
          </div>
          <div style={{ fontSize: 14, color: 'var(--fg-default)', lineHeight: 1.6 }} className="kr-heading">
            영상 편집·콘텐츠 기획에서 몰입을 보이며, 타인의 반응으로부터 동기를 얻는 모습이 반복적으로 관찰됩니다. 단, 정량적 사고나 분석을 요하는 영역에 대한 자기효능감은 낮게 표현됩니다.
          </div>
        </Card>
        <SectionCard title="진로 적합도 (학생 자기보고 + AI 분석)">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { name: '미디어 콘텐츠 디자이너', score: 87, evidence: 6 },
              { name: '영상 연출가', score: 81, evidence: 4 },
              { name: 'UX 모션 디자이너', score: 74, evidence: 3 },
              { name: '광고 기획자', score: 62, evidence: 2 },
            ].map((c, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }} className="kr-heading">{c.name}</span>
                  <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>단서 {c.evidence}개</span>
                    <span className="num" style={{ fontSize: 13, fontWeight: 700, color: 'var(--brand-600)' }}>{c.score}%</span>
                  </span>
                </div>
                <ProgressBar value={c.score} height={5}/>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card padding={18} style={{ background: 'var(--bg-muted)' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--fg-subtle)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>세션 메타데이터</div>
          <KVRow k="총 대화" v="12회"/>
          <KVRow k="첫 세션" v="2026-05-02"/>
          <KVRow k="최근 세션" v="2026-05-16"/>
          <KVRow k="평균 응답 길이" v="48 단어"/>
          <KVRow k="LLM Provider" v="Anthropic / Claude"/>
          <KVRow k="신뢰도" v="중간 (충분한 단서 확보 단계 진입)"/>
        </Card>
        <Card padding={18}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 10 }}>상담 시 추천 질문</div>
          <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: 'var(--fg-default)', lineHeight: 1.7 }} className="kr-heading">
            <li>"영상 작업이 끝나고 어떤 기분이 들었어?"</li>
            <li>"수학 단원 중 의외로 재밌었던 게 있었어?"</li>
            <li>"3년 뒤 가장 큰 두려움은 뭐야?"</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

function TAVSignals() {
  const groups = [
    { tag: '흥미', tone: 'brand', items: [
      { text: '영상 편집, 컷 구성', evidence: '"편집할 때요. 컷 순서 바꾸면서 분위기 바뀌는 게 신기했어요"', source: '5/13 대화 #4', confidence: 'high' },
      { text: '시각적 표현', evidence: '"예고편이 뜬다고 SNS에 올려준 친구가 있었어요"', source: '5/13 대화 #6', confidence: 'high' },
    ]},
    { tag: '강점', tone: 'mint', items: [
      { text: '시각적 흐름 감각', evidence: '"컷 순서 바꾸면서 분위기 바뀌는 게 신기했어요"', source: '5/13 대화 #4', confidence: 'mid' },
    ]},
    { tag: '가치', tone: 'purple', items: [
      { text: '타인의 반응, 표현', evidence: '"그때 진짜 신났어요" (SNS 반응에 대해)', source: '5/13 대화 #6', confidence: 'high' },
    ]},
    { tag: '맥락', tone: 'info', items: [
      { text: '동아리 활동 몰입', evidence: '"축제 영상 만드는 게 재밌었어요"', source: '5/13 대화 #2', confidence: 'high' },
    ]},
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {groups.map((g, i) => (
        <Card key={i} padding={20}>
          <Chip tone={g.tone} size="md" style={{ marginBottom: 12 }}>{g.tag}</Chip>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {g.items.map((it, j) => (
              <div key={j} style={{ padding: 14, background: 'var(--bg-muted)', borderRadius: 10 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 6 }} className="kr-heading">{it.text}</div>
                <div style={{ fontSize: 12, color: 'var(--fg-default)', fontStyle: 'italic', paddingLeft: 10, borderLeft: '2px solid var(--brand-500)', marginBottom: 6 }} className="kr-heading">{it.evidence}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--fg-subtle)' }}>
                  <span>{it.source}</span>
                  <Chip tone={it.confidence === 'high' ? 'success' : 'warning'} size="sm" style={{ height: 16, padding: '0 5px', fontSize: 9 }}>신뢰도 {it.confidence === 'high' ? '높음' : '중간'}</Chip>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}

function TAVHypothesis() {
  return (
    <Card padding={28}>
      <Chip tone="purple" size="sm" style={{ marginBottom: 12 }}>잠정 가설 · 확정 아님</Chip>
      <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--fg-strong)', marginBottom: 12, letterSpacing: '-0.5px' }} className="kr-heading">
        콘텐츠 디자인 또는 영상 연출 방향
      </div>
      <div style={{ fontSize: 14, color: 'var(--fg-default)', lineHeight: 1.7, marginBottom: 20 }} className="kr-heading">
        대화에서 다음 패턴이 반복적으로 관찰됩니다:
        <ul style={{ paddingLeft: 20, marginTop: 10 }}>
          <li>시각적 흐름·전환에 민감하게 반응</li>
          <li>타인의 즉각적 반응에서 강한 동기 획득</li>
          <li>정량적·논리적 영역에 대한 자기효능감 상대적으로 낮음</li>
          <li>혼자 작업보다 협업·관객이 있는 환경 선호</li>
        </ul>
        이를 종합하면 <strong>시각적 표현물을 만들고 즉시 반응을 받는</strong> 직무가 적합 가능성이 높습니다. 다만 대화량(12회)은 가설 형성 초기 단계로, 추가 확인이 필요합니다.
      </div>
      <div style={{ padding: 14, background: 'var(--warning-bg)', borderRadius: 10, fontSize: 12, color: 'var(--warning)', lineHeight: 1.55 }} className="kr-heading">
        <strong>주의:</strong> 이 가설은 학생의 자기 보고 데이터에 기반합니다. 실제 능력 평가, 적성검사 결과, 학업 성취도와 교차 검증을 권장합니다.
      </div>
    </Card>
  );
}

function TAVTranscript() {
  const transcript = [
    { role: 'ai', text: '안녕 지훈아, 진로나침반이에요. 오늘은 가볍게 시작해볼게요. 요즘 학교에서 가장 몰입해서 한 일이 있다면 뭐였어요?', at: '14:02' },
    { role: 'user', text: '동아리에서 영상 편집을 했어요. 축제 영상 만드는 게 재밌었어요.', at: '14:03' },
    { role: 'ai', text: '영상 만들 때 어떤 부분이 제일 재밌었어요? 촬영, 편집, 기획 중에서요.', at: '14:03' },
    { role: 'user', text: '편집할 때요. 컷 순서 바꾸면서 분위기 바뀌는 게 신기했어요.', at: '14:04' },
    { role: 'ai', text: '그렇구나. 그럼 친구들이 그 영상을 보고 어떤 반응이었을 때 가장 기뻤어요?', at: '14:05' },
    { role: 'user', text: '예고편이 뜬다고 SNS에 올려준 친구가 있었어요. 그때 진짜 신났어요.', at: '14:06' },
  ];
  return (
    <Card padding={0}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--line-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }}>2026-05-13 (월) 14:02 - 14:18</div>
        <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>16분 · 메시지 8개</span>
      </div>
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {transcript.map((m, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start', gap: 8 }}>
            {m.role === 'ai' && <div style={{ width: 26, height: 26, borderRadius: 8, background: 'linear-gradient(135deg, #7B61FF 0%, #3182F6 100%)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, flexShrink: 0 }}>AI</div>}
            <div style={{ maxWidth: '70%' }}>
              <div style={{
                padding: '10px 14px',
                background: m.role === 'user' ? 'var(--brand-500)' : 'var(--bg-muted)',
                color: m.role === 'user' ? '#fff' : 'var(--fg-strong)',
                borderRadius: m.role === 'user' ? '16px 16px 4px 16px' : '4px 16px 16px 16px',
                fontSize: 13, lineHeight: 1.5,
              }} className="kr-heading">{m.text}</div>
              <div style={{ fontSize: 10, color: 'var(--fg-subtle)', textAlign: m.role === 'user' ? 'right' : 'left', marginTop: 2 }}>{m.at}</div>
            </div>
            {m.role === 'user' && <Avatar name="지" size={26}/>}
          </div>
        ))}
      </div>
    </Card>
  );
}

function TAVRecommendations() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <SectionCard title="추천 학과">
        {['영상이론과 · 한국예술종합학교', '디지털콘텐츠디자인학과 · 홍익대학교', '커뮤니케이션디자인학과 · 서울여자대학교'].map((m, i) => (
          <div key={i} style={{ padding: '12px 0', borderTop: i === 0 ? 'none' : '1px solid var(--line-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 14, color: 'var(--fg-strong)' }} className="kr-heading">{m}</span>
            <Button variant="ghost" size="sm" trailing={<IcChevronRight size={14}/>}>입시 정보</Button>
          </div>
        ))}
      </SectionCard>
      <SectionCard title="다음 4주 추천 활동">
        <ol style={{ margin: 0, paddingLeft: 20, fontSize: 14, color: 'var(--fg-default)', lineHeight: 1.8 }} className="kr-heading">
          <li>영상 작업 회고록 작성 (잘된 컷 / 아쉬운 컷)</li>
          <li>홍익대 입학처 학과 안내 자료 검토</li>
          <li>관련 진로 멘토와 인터뷰 1회</li>
          <li>다음 AI 상담 세션 (4-6회 추가 진행)</li>
        </ol>
      </SectionCard>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// 5. CAREER TARGETS (manage targets + summary of analysis)
// Strategy status REPLACES fake "% 적합도" probability.
// ────────────────────────────────────────────────────────
function CareerTargets({ go }) {
  const [primary, setPrimary] = React.useState(0);
  const targets = [
    { id: 't1', career: '미디어 콘텐츠 디자이너', univ: '홍익대학교', dept: '디지털콘텐츠디자인학과', track: '예체능', strategy: 'preparing', evidence: 9, gap: '내신 0.5등급 ↑ 필요' },
    { id: 't2', career: '영상 연출가', univ: '한국예술종합학교', dept: '영상이론과', track: '예체능', strategy: 'validating', evidence: 5, gap: '포트폴리오 보강 필요' },
    { id: 't3', career: 'UX 모션 디자이너', univ: '서울여자대학교', dept: '커뮤니케이션디자인학과', track: '예체능', strategy: 'on_track', evidence: 3, gap: '안정권' },
  ];
  const current = targets[primary];
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <ScreenHeader title="진로 목표 관리" subtitle="최대 3개의 목표를 비교하며 준비할 수 있어요" leading={<BackButton onClick={() => go('profile')}/>} trailing={<IconButton icon={<IcPlus size={20}/>} onClick={() => go('goal-setting')} ariaLabel="목표 추가"/>}/>
      <div style={{ padding: '0 16px 24px' }}>
        <Card padding={20} style={{ marginBottom: 12, background: 'linear-gradient(135deg, #3182F6 0%, #1957C2 100%)', color: '#fff' }}>
          <Chip tone="info" size="sm" style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', marginBottom: 10 }}>주 목표</Chip>
          <div style={{ fontSize: 20, fontWeight: 800 }} className="kr-heading">{current.career}</div>
          <div style={{ fontSize: 13, opacity: 0.85, marginTop: 4 }}>{current.univ} {current.dept}</div>
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 11, opacity: 0.85, marginBottom: 4 }}>전략 상태</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }}/>
                <span style={{ fontSize: 16, fontWeight: 800 }} className="kr-heading">{STRATEGY_STATUSES[current.strategy].label}</span>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 11, opacity: 0.85 }}>누적 단서</div>
              <span className="num" style={{ fontSize: 22, fontWeight: 800 }}>{current.evidence}<span style={{ fontSize: 11, fontWeight: 500, opacity: 0.85 }}>개</span></span>
            </div>
          </div>
        </Card>

        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 10 }}>모든 목표 ({targets.length}/3)</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
          {targets.map((t, i) => (
            <Card key={t.id} padding={16} style={{ border: i === primary ? '2px solid var(--brand-500)' : '1px solid var(--line-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10, gap: 8 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4, flexWrap: 'wrap' }}>
                    {i === primary && <Chip tone="brand" size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>주 목표</Chip>}
                    <Chip tone="purple" size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>{t.track}</Chip>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--fg-strong)' }} className="kr-heading">{t.career}</div>
                  <div style={{ fontSize: 12, color: 'var(--fg-muted)' }} className="kr-heading">{t.univ} {t.dept}</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <StrategyStatusBadge status={t.strategy}/>
                  <div style={{ fontSize: 10, color: 'var(--fg-subtle)', marginTop: 4 }}>단서 <span className="num">{t.evidence}</span>개</div>
                </div>
              </div>
              <div style={{ padding: 10, background: 'var(--bg-muted)', borderRadius: 8, fontSize: 12, color: 'var(--fg-default)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <IcSparkles size={12} color="var(--accent-purple)"/>
                <span className="kr-heading">{t.gap}</span>
              </div>
              <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                <Button variant="brandSoft" size="sm" full onClick={() => go('admissions-analysis')}>분석 보기</Button>
                {i !== primary && <Button variant="outline" size="sm" onClick={() => setPrimary(i)}>주 목표로</Button>}
              </div>
            </Card>
          ))}
        </div>

        <Card padding={14} style={{ background: 'var(--info-bg)', boxShadow: 'none' }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: 12, color: 'var(--brand-600)', lineHeight: 1.55 }} className="kr-heading">
            <IcInfo size={14} style={{ marginTop: 1, flexShrink: 0 }}/>
            <span>
              "합격 확률 %"는 보여드리지 않아요. 진학은 변수가 너무 많고, 잘못된 숫자는 잘못된 선택으로 이어져요. 대신 <strong>전략 상태</strong>와 <strong>채워야 할 격차</strong>를 정직하게 안내드려요.
            </span>
          </div>
        </Card>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// 6. COMPLETION STATUS (teacher view)
// ────────────────────────────────────────────────────────
function CompletionStatus({ go }) {
  const students = [
    { id: 's1', name: '강하늘', avatar: '강', done: 8, total: 8, streak: 5, lastActive: '오늘' },
    { id: 's2', name: '윤다은', avatar: '윤', done: 7, total: 8, streak: 4, lastActive: '오늘' },
    { id: 's3', name: '이서연', avatar: '이', done: 7, total: 8, streak: 4, lastActive: '오늘' },
    { id: 's4', name: '최유진', avatar: '최', done: 6, total: 8, streak: 3, lastActive: '어제' },
    { id: 's5', name: '김지훈', avatar: '김', done: 5, total: 8, streak: 2, lastActive: '오늘' },
    { id: 's6', name: '정현우', avatar: '정', done: 4, total: 8, streak: 1, lastActive: '오늘' },
    { id: 's7', name: '오세진', avatar: '오', done: 3, total: 8, streak: 0, lastActive: '2일 전' },
    { id: 's8', name: '박민호', avatar: '박', done: 2, total: 8, streak: 0, lastActive: '3일 전' },
  ];
  const classAvg = Math.round(students.reduce((a, s) => a + s.done / s.total, 0) / students.length * 100);
  const completed = students.filter(s => s.done === s.total).length;
  const risk = students.filter(s => s.done / s.total < 0.4).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TeacherTopbar title="학생 학습 완료 현황" subtitle="이번 주 학습 계획 진행률 · 실시간 업데이트"
        action={<><Button variant="outline" size="sm" leading={<IcDownload size={14}/>} onClick={() => downloadCSV('학습완료현황', ['이름','완료','전체','완료율','연속주','마지막활동'], students.map(s => [s.name, s.done, s.total, `${Math.round(s.done/s.total*100)}%`, `${s.streak}주`, s.lastActive]))}>CSV 내보내기</Button><Button variant="outline" size="sm" leading={<IcDoc size={14}/>} onClick={() => exportReportPDF('학습 완료 현황', ['이름','완료','완료율','연속','마지막 활동'], students.map(s => [s.name, `${s.done}/${s.total}`, `${Math.round(s.done/s.total*100)}%`, `${s.streak}주`, s.lastActive]), { '학급': '한빛고 2-3' })}>PDF 내보내기</Button><Button variant="primary" size="sm" leading={<IcMessage size={14}/>} onClick={() => showToast('지연 학생 2명에게 메시지를 보냈어요', 'success')}>지연 학생에게 메시지</Button></>}
      />
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: 28, background: 'var(--bg-canvas)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
          <MetricCard label="학급 평균 완료율" value={`${classAvg}%`} delta="+8 지난주" deltaTone="success" icon={<IcCheck size={16}/>}/>
          <MetricCard label="100% 완료" value={`${completed}명`} delta="잘하는 학생" deltaTone="success" icon={<IcStar size={16}/>}/>
          <MetricCard label="진행 중" value={`${students.length - completed - risk}명`} delta="정상 페이스" deltaTone="info" icon={<IcZap size={16}/>}/>
          <MetricCard label="주의 필요" value={`${risk}명`} delta="40% 미만" deltaTone="danger" icon={<IcAlert size={16}/>}/>
        </div>

        <SectionCard title="학생별 진행률" subtitle="완료율 높은 순">
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {students.map((s, i, arr) => {
              const pct = Math.round((s.done / s.total) * 100);
              const tone = pct >= 80 ? 'success' : pct >= 40 ? 'info' : 'danger';
              return (
                <div key={s.id} onClick={() => go && go('student-detail')} style={{
                  display: 'grid', gridTemplateColumns: '180px 1fr 100px 100px 32px',
                  alignItems: 'center', gap: 16,
                  padding: '14px 4px',
                  borderBottom: i < arr.length-1 ? '1px solid var(--line-subtle)' : 'none',
                  cursor: 'pointer', transition: 'background 120ms',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-muted)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Avatar name={s.avatar} size={32}/>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{s.name}</div>
                      <div style={{ fontSize: 10, color: 'var(--fg-muted)' }}>마지막 활동 {s.lastActive}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ flex: 1 }}><ProgressBar value={s.done} max={s.total} height={6} color={`var(--${tone === 'info' ? 'brand-500' : tone})`}/></div>
                    <span className="num" style={{ fontSize: 12, fontWeight: 700, color: 'var(--fg-strong)', minWidth: 36, textAlign: 'right' }}>{s.done}/{s.total}</span>
                  </div>
                  <Chip tone={tone} size="sm">{pct}%</Chip>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--fg-muted)' }}>
                    <IcZap size={12} color={s.streak >= 3 ? 'var(--accent-mint)' : 'var(--fg-subtle)'}/>
                    <span className="num">{s.streak}주</span>
                  </div>
                  <IcChevronRight size={16} color="var(--fg-subtle)"/>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 16 }}>
          <SectionCard title="요일별 완료 패턴" subtitle="이번 주 학급 전체 기준">
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 150, padding: '0 4px' }}>
              {[
                { d: '월', pct: 88 }, { d: '화', pct: 82 }, { d: '수', pct: 76 }, { d: '목', pct: 71 },
                { d: '금', pct: 62 }, { d: '토', pct: 41 }, { d: '일', pct: 24 },
              ].map((d, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--fg-muted)', marginBottom: 4 }} className="num">{d.pct}%</div>
                  <div style={{ flex: 1, width: '100%', display: 'flex', alignItems: 'flex-end' }}>
                    <div style={{ width: '100%', height: `${Math.max(4, (d.pct / 100) * 100)}%`, background: d.pct >= 70 ? 'var(--brand-500)' : d.pct >= 40 ? 'var(--brand-200)' : 'var(--warning-bg)', borderRadius: '6px 6px 0 0', minHeight: 4, transition: 'height 360ms var(--ease-toss)' }}/>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginTop: 6 }}>{d.d}</div>
                </div>
              ))}
            </div>
          </SectionCard>
          <SectionCard title="과목별 완료율">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { s: '영어', pct: 92 }, { s: '국어', pct: 78 }, { s: '수학', pct: 64 },
                { s: '사회', pct: 71 }, { s: '과학', pct: 58 },
              ].map((it, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--fg-default)' }}>{it.s}</span>
                    <span className="num" style={{ fontSize: 12, fontWeight: 700, color: 'var(--fg-strong)' }}>{it.pct}%</span>
                  </div>
                  <ProgressBar value={it.pct} height={6}/>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// 7. AI CHAT / RAG (general purpose chat with sources)
// ────────────────────────────────────────────────────────
const AI_CHAT_RAG_INITIAL = [
  { role: 'ai', text: '안녕하세요! 진로나침반 AI예요. 진로, 학습, 입시, 학과 정보 등 무엇이든 물어봐주세요. 정확한 답을 위해 공식 자료를 함께 보여드릴게요.' },
];

const RAG_SUGGEST = [
  '홍익대 디자인학과 수시 모집 일정 알려줘',
  '국어 비문학 점수 올리는 방법은?',
  '예체능 학과 면접 준비는 어떻게 해?',
  '문과에서 컴공으로 갈 수 있을까?',
];

function AIChatRAG({ go }) {
  const [msgs, setMsgs] = React.useState(AI_CHAT_RAG_INITIAL);
  const [input, setInput] = React.useState('');
  const [thinking, setThinking] = React.useState(false);
  const scrollRef = React.useRef(null);

  React.useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [msgs, thinking]);

  const send = (text) => {
    if (!text.trim()) return;
    setMsgs(m => [...m, { role: 'user', text }]);
    setInput('');
    setThinking(true);
    setTimeout(() => {
      setMsgs(m => [...m, {
        role: 'ai',
        text: '홍익대학교 디지털콘텐츠디자인학과의 2026학년도 수시 모집은 다음과 같이 진행됩니다:\n\n• 학생부종합전형: 9월 9일~13일 원서 접수\n• 실기우수자전형: 9월 16일~20일 원서 접수\n• 정시: 12월 30일~1월 3일 원서 접수\n\n실기 전형은 포트폴리오 평가 비중이 70%로 매우 높으니, 미리 준비하시는 게 좋아요. 더 자세한 사항은 출처 링크에서 확인해주세요.',
        sources: [
          { title: '홍익대학교 입학처 2026 수시 모집요강', url: 'admission.hongik.ac.kr', updated: '2026-04-22', confidence: 'confirmed' },
          { title: '대학알리미 학과 정보 (DCD)', url: 'academyinfo.go.kr', updated: '2026-04-15', confidence: 'confirmed' },
          { title: '진로나침반 캐시 데이터', url: '내부 DB', updated: '2026-05-16', confidence: 'estimated' },
        ],
      }]);
      setThinking(false);
    }, 1300);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--bg-canvas)' }}>
      <div style={{ padding: '8px 12px 12px', background: 'var(--bg-surface)', borderBottom: '1px solid var(--line-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <BackButton onClick={() => go && go('dashboard')}/>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--fg-strong)' }}>AI 도움말</div>
            <div style={{ fontSize: 10, color: 'var(--fg-subtle)' }}>RAG · 공식 자료 기반</div>
          </div>
          <IconButton icon={<IcDownload size={20}/>} ariaLabel="대화 PDF 저장" onClick={() => exportReportPDF('AI 도움말 대화', ['구분','내용'], msgs.map(m => [m.role === 'user' ? '학생' : 'AI', m.text + (m.sources ? '\n[출처] ' + m.sources.map(s => s.title).join(', ') : '')]), { '유형': 'RAG 도움말' })}/>
        </div>
      </div>

      <div ref={scrollRef} className="toss-scroll" style={{ flex: 1, padding: '12px 14px 8px', overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {msgs.map((m, i) => <RagBubble key={i} msg={m}/>)}
        {thinking && (
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <div style={{ width: 26, height: 26, borderRadius: 8, background: 'linear-gradient(135deg, #7B61FF 0%, #3182F6 100%)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700 }}>AI</div>
            <div style={{ padding: '12px 14px', background: 'var(--bg-surface)', borderRadius: '4px 14px 14px 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
              <IcSearch size={14} color="var(--accent-purple)"/>
              <span style={{ fontSize: 12, color: 'var(--fg-muted)' }} className="kr-heading">관련 자료를 찾고 있어요...</span>
            </div>
          </div>
        )}

        {msgs.length === 1 && (
          <div style={{ padding: '16px 4px' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--fg-subtle)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 10 }}>이런 걸 물어보세요</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {RAG_SUGGEST.map(s => (
                <button key={s} onClick={() => send(s)} style={{
                  textAlign: 'left', padding: '12px 14px',
                  background: 'var(--bg-surface)', border: '1px solid var(--line)',
                  borderRadius: 12, fontSize: 13, color: 'var(--fg-default)',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
                }} className="kr-heading">
                  <IcSparkles size={14} color="var(--accent-purple)"/>
                  <span style={{ flex: 1 }}>{s}</span>
                  <IcArrowRight size={14} color="var(--fg-subtle)"/>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div style={{ padding: '8px 12px 12px', background: 'var(--bg-surface)', borderTop: '1px solid var(--line-subtle)' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', background: 'var(--bg-muted)', borderRadius: 24, padding: '6px 6px 6px 16px' }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') send(input); }} placeholder="무엇이든 물어보세요" style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: 15, minWidth: 0 }}/>
          <button onClick={() => send(input)} disabled={!input.trim()} style={{
            width: 36, height: 36, borderRadius: '50%', border: 'none',
            background: input.trim() ? 'var(--brand-500)' : 'var(--line-strong)',
            color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: input.trim() ? 'pointer' : 'not-allowed',
          }}><IcSend size={16}/></button>
        </div>
        <div style={{ fontSize: 10, color: 'var(--fg-subtle)', textAlign: 'center', marginTop: 6 }} className="kr-heading">
          AI 응답은 참고용이에요. 입시 결정은 학교·입학처 공식 자료를 확인해주세요.
        </div>
      </div>
    </div>
  );
}

function RagBubble({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <div style={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start', alignItems: 'flex-start', gap: 6 }}>
      {!isUser && (
        <div style={{ width: 26, height: 26, borderRadius: 8, background: 'linear-gradient(135deg, #7B61FF 0%, #3182F6 100%)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, flexShrink: 0 }}>AI</div>
      )}
      <div style={{ maxWidth: '88%' }}>
        <div style={{
          padding: '12px 14px',
          background: isUser ? 'var(--brand-500)' : 'var(--bg-surface)',
          color: isUser ? '#fff' : 'var(--fg-strong)',
          borderRadius: isUser ? '16px 16px 4px 16px' : '4px 16px 16px 16px',
          fontSize: 14, lineHeight: 1.55,
          boxShadow: isUser ? 'none' : '0 1px 2px rgba(0,0,0,0.04)',
          whiteSpace: 'pre-line',
        }} className="kr-heading">{msg.text}</div>
        {msg.sources && (
          <div style={{ marginTop: 8 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--fg-subtle)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
              <IcDoc size={10}/> 출처 {msg.sources.length}건
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {msg.sources.map((s, i) => (
                <div key={i} style={{ padding: '10px 12px', background: 'var(--bg-muted)', borderRadius: 10, border: '1px solid var(--line-subtle)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--fg-strong)', flex: 1 }} className="kr-heading">{s.title}</span>
                    <Chip tone={s.confidence === 'confirmed' ? 'success' : 'warning'} size="sm" style={{ height: 16, padding: '0 5px', fontSize: 9 }}>
                      {s.confidence === 'confirmed' ? '확정' : '추정'}
                    </Chip>
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--fg-muted)', display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: 'monospace' }}>{s.url}</span>
                    <span className="num">갱신 {s.updated}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, {
  ConsentManagement, StudyPlanFull, GoalSetting, TeacherAIView,
  CareerTargets, CompletionStatus, AIChatRAG,
});
