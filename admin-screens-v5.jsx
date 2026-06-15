// admin-screens-v5.jsx — real admin operational screens (mock data; backend later).
// AdminStudents, AdminClassrooms, AdminSubscriptions, AdminAIUsage, AdminCounseling, AdminNotifEvents

const ADMIN_STUDENTS = [
  { id: 'st1', name: '김지훈', school: '한빛고', classroom: '2-3', teacher: '이지원', plan: 'trial', ai: 12, report: 'ready', grade: 84.8, joined: '2026-05-02' },
  { id: 'st2', name: '이서연', school: '한빛고', classroom: '2-3', teacher: '이지원', plan: 'active', ai: 8, report: 'in-progress', grade: 92.1, joined: '2026-04-12' },
  { id: 'st3', name: '박민호', school: '한빛고', classroom: '2-3', teacher: '이지원', plan: 'past_due', ai: 3, report: 'not-started', grade: 76.4, joined: '2026-03-22' },
  { id: 'st4', name: '최유진', school: '대덕고', classroom: '1-7', teacher: '신현철', plan: 'active', ai: 15, report: 'ready', grade: 88.0, joined: '2026-02-15' },
  { id: 'st5', name: '윤다은', school: '한빛고', classroom: '2-3', teacher: '이지원', plan: 'trial', ai: 6, report: 'in-progress', grade: 90.5, joined: '2026-05-12' },
  { id: 'st6', name: '정현우', school: '한빛고', classroom: '2-3', teacher: '이지원', plan: 'canceled', ai: 4, report: 'in-progress', grade: 71.2, joined: '2026-01-08' },
  { id: 'st7', name: '강하늘', school: '대덕고', classroom: '1-7', teacher: '신현철', plan: 'active', ai: 9, report: 'ready', grade: 85.5, joined: '2026-02-20' },
  { id: 'st8', name: '오세진', school: '세종고', classroom: '3-2', teacher: '한미래', plan: 'expired', ai: 2, report: 'not-started', grade: 79.3, joined: '2025-12-04' },
];

const ADMIN_CLASSROOMS = [
  { id: 'c1', school: '한빛고', name: '2학년 3반', teacher: '이지원', count: 18, cap: 30, invite: 'H8K49P', sub: 'trial', active: true },
  { id: 'c2', school: '대덕고', name: '1학년 7반', teacher: '신현철', count: 24, cap: 30, invite: 'D4M2QX', sub: 'active', active: true },
  { id: 'c3', school: '세종고', name: '3학년 2반', teacher: '한미래', count: 12, cap: 30, invite: 'S9P1RT', sub: 'past_due', active: false },
  { id: 'c4', school: '한빛고', name: '1학년 5반', teacher: '조성민', count: 28, cap: 30, invite: 'H1B5KK', sub: 'active', active: true },
  { id: 'c5', school: '미래고', name: '2학년 1반', teacher: '윤지호', count: 7, cap: 30, invite: 'M2A1NN', sub: 'expired', active: false },
];

const aPlan = (p) => ({
  trial: <Chip tone="info" size="sm">체험중</Chip>,
  active: <Chip tone="success" size="sm">결제중</Chip>,
  past_due: <Chip tone="warning" size="sm">연체</Chip>,
  canceled: <Chip tone="neutral" size="sm">해지</Chip>,
  expired: <Chip tone="danger" size="sm">만료</Chip>,
}[p]);
const aReport = (r) => ({
  ready: <Chip tone="success" size="sm">완료</Chip>,
  'in-progress': <Chip tone="info" size="sm">진행</Chip>,
  'not-started': <Chip tone="neutral" size="sm">미시작</Chip>,
}[r]);

// Reusable: filter bar + responsive table → card list under lg
function AdminListShell({ title, subtitle, action, filters, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AdminTopbar title={title} subtitle={subtitle} action={action}/>
      {filters && (
        <div style={{ padding: '16px 24px 8px', display: 'flex', gap: 12, alignItems: 'center', background: 'var(--bg-canvas)', flexWrap: 'wrap' }}>{filters}</div>
      )}
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: '8px 24px 24px', background: 'var(--bg-canvas)' }}>{children}</div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// Students
// ────────────────────────────────────────────────────────
function AdminStudents() {
  const [q, setQ] = React.useState('');
  const [plan, setPlan] = React.useState('all');
  const rows = ADMIN_STUDENTS.filter(s => (s.name.includes(q) || s.school.includes(q)) && (plan === 'all' || s.plan === plan));
  return (
    <AdminListShell
      title="학생 관리"
      subtitle={`전체 982명 · ${rows.length}건 표시`}
      action={<><Button variant="outline" size="sm" leading={<IcDownload size={14}/>} onClick={() => exportReportPDF('학생 목록', ['이름','학교/학급','담당 교사','플랜','AI 사용','리포트','최근 평균'], rows.map(s => [s.name, `${s.school} ${s.classroom}`, s.teacher, s.plan, `${s.ai}회`, s.report, s.grade]), { '필터': plan === 'all' ? '전체' : plan })}>PDF 내보내기</Button></>}
      filters={<>
        <TextInput value={q} onChange={setQ} placeholder="학생·학교 검색" leading={<IcSearch size={16}/>} style={{ flex: 1, maxWidth: 320, height: 40 }}/>
        <Tabs items={[{id:'all',label:'전체'},{id:'trial',label:'체험'},{id:'active',label:'결제중'},{id:'past_due',label:'연체'},{id:'expired',label:'만료'}]} activeId={plan} onChange={setPlan}/>
      </>}
    >
      <Card padding={0}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1.4fr 1fr 0.8fr 1fr 1fr 1fr', padding: '12px 20px', fontSize: 11, fontWeight: 700, color: 'var(--fg-muted)', textTransform: 'uppercase', letterSpacing: 0.3, borderBottom: '1px solid var(--line-subtle)', minWidth: 760 }}>
          <span>학생</span><span>학교/학급</span><span>담당 교사</span><span>플랜</span><span>AI 사용</span><span>리포트</span><span>최근 평균</span>
        </div>
        {rows.map((s, i) => (
          <div key={s.id} style={{ display: 'grid', gridTemplateColumns: '1.6fr 1.4fr 1fr 0.8fr 1fr 1fr 1fr', padding: '14px 20px', alignItems: 'center', fontSize: 13, borderBottom: i < rows.length-1 ? '1px solid var(--line-subtle)' : 'none', minWidth: 760 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Avatar name={s.name[0]} size={32}/>
              <div><div style={{ fontWeight: 700, color: 'var(--fg-strong)' }}>{s.name}</div><div style={{ fontSize: 11, color: 'var(--fg-muted)', fontFamily: 'monospace' }}>id_{s.id}</div></div>
            </div>
            <div style={{ color: 'var(--fg-default)' }}>{s.school} {s.classroom}</div>
            <div style={{ color: 'var(--fg-default)' }}>{s.teacher}</div>
            <div>{aPlan(s.plan)}</div>
            <div className="num" style={{ color: 'var(--fg-default)' }}>{s.ai}회</div>
            <div>{aReport(s.report)}</div>
            <div className="num" style={{ fontWeight: 700, color: 'var(--fg-strong)' }}>{s.grade}</div>
          </div>
        ))}
      </Card>
    </AdminListShell>
  );
}

// ────────────────────────────────────────────────────────
// Classrooms
// ────────────────────────────────────────────────────────
function AdminClassrooms() {
  const [q, setQ] = React.useState('');
  const [school, setSchool] = React.useState(null);
  const rows = ADMIN_CLASSROOMS.filter(c => c.school.includes(q) || c.name.includes(q) || c.teacher.includes(q));
  if (school) return <AdminSchoolDetail school={school} onBack={() => setSchool(null)}/>;
  return (
    <AdminListShell
      title="학급 관리"
      subtitle={`전체 62개 학급 · ${rows.length}건 표시 · 학교명을 누르면 소속 교사·학생을 볼 수 있어요`}
      filters={<TextInput value={q} onChange={setQ} placeholder="학교·학급·교사 검색" leading={<IcSearch size={16}/>} style={{ flex: 1, maxWidth: 320, height: 40 }}/>}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 12 }}>
        {rows.map(c => (
          <Card key={c.id} padding={18}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <button onClick={() => setSchool(c.school)} style={{ border: 'none', background: 'transparent', padding: 0, cursor: 'pointer', fontSize: 15, fontWeight: 700, color: 'var(--brand-600)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>{c.school}<IcChevronRight size={14}/></button>
                <div style={{ fontSize: 13, color: 'var(--fg-muted)' }}>{c.name} · {c.teacher} 선생님</div>
              </div>
              {aPlan(c.sub)}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>정원</span>
                  <span className="num" style={{ fontSize: 11, fontWeight: 700, color: 'var(--fg-strong)' }}>{c.count}/{c.cap}명</span>
                </div>
                <ProgressBar value={c.count} max={c.cap} height={5}/>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px', background: 'var(--bg-muted)', borderRadius: 8 }}>
              <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>초대코드</span>
              <span className="num" style={{ fontFamily: 'monospace', fontWeight: 700, color: c.active ? 'var(--brand-600)' : 'var(--fg-disabled)', letterSpacing: 1 }}>
                {c.active ? c.invite : '비활성'}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </AdminListShell>
  );
}

// ────────────────────────────────────────────────────────
// Subscriptions
// ────────────────────────────────────────────────────────
function AdminSubscriptions() {
  const subs = [
    { id: 'sub_31a82', user: '이서연', role: '학생', plan: '₩3,000/월', status: 'active', started: '2026-04-12', trialEnds: '—', periodEnds: '2026-06-12' },
    { id: 'sub_31a83', user: '신현철', role: '교사', plan: '₩30,000/월', status: 'active', started: '2026-02-15', trialEnds: '—', periodEnds: '2026-06-15' },
    { id: 'sub_31a84', user: '김지훈', role: '학생', plan: '₩3,000/월', status: 'trialing', started: '2026-05-02', trialEnds: '2026-06-02', periodEnds: '2026-06-02' },
    { id: 'sub_31a85', user: '박민호', role: '학생', plan: '₩3,000/월', status: 'past_due', started: '2026-03-22', trialEnds: '—', periodEnds: '2026-05-22' },
    { id: 'sub_31a86', user: '정현우', role: '학생', plan: '₩3,000/월', status: 'canceled', started: '2026-01-08', trialEnds: '—', periodEnds: '2026-05-08' },
  ];
  const sChip = (s) => ({
    active: <Chip tone="success" size="sm">결제중</Chip>, trialing: <Chip tone="info" size="sm">체험중</Chip>,
    past_due: <Chip tone="warning" size="sm">연체</Chip>, canceled: <Chip tone="neutral" size="sm">해지</Chip>,
  }[s]);
  const [adjust, setAdjust] = React.useState(null);
  const [sf, setSf] = React.useState('all');
  const sfMap = { a: 'active', t: 'trialing', p: 'past_due' };
  const shownSubs = sf === 'all' ? subs : subs.filter(x => x.status === sfMap[sf]);
  return (
    <AdminListShell title="구독" subtitle="전체 312개 활성 · 체험·결제중·연체·해지·만료"
      action={<Button variant="outline" size="sm" leading={<IcDownload size={14}/>} onClick={() => exportReportPDF('구독 목록', ['구독 ID','사용자','역할','플랜','상태','시작일','주기 종료'], shownSubs.map(s => [s.id, s.user, s.role, s.plan, s.status, s.started, s.periodEnds]), { '필터': sf === 'all' ? '전체' : sf })}>PDF 내보내기</Button>}
      filters={<Tabs items={[{id:'all',label:'전체 312'},{id:'a',label:'결제중 287'},{id:'t',label:'체험 18'},{id:'p',label:'연체 7'}]} activeId={sf} onChange={setSf}/>}
    >
      <Card padding={0}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 0.8fr 1fr 1.2fr 1.2fr 1.2fr 0.8fr', padding: '12px 20px', fontSize: 11, fontWeight: 700, color: 'var(--fg-muted)', textTransform: 'uppercase', borderBottom: '1px solid var(--line-subtle)', minWidth: 860 }}>
          <span>구독 ID</span><span>사용자</span><span>역할</span><span>플랜</span><span>상태</span><span>시작일</span><span>현재 주기 종료</span><span/>
        </div>
        {shownSubs.length === 0 ? <div style={{ padding: 32 }}><EmptyState icon={<IcStar size={22}/>} title="해당 상태의 구독이 없어요"/></div> : shownSubs.map((s, i) => (
          <div key={s.id} style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 0.8fr 1fr 1.2fr 1.2fr 1.2fr 0.8fr', padding: '14px 20px', alignItems: 'center', fontSize: 13, borderBottom: i < shownSubs.length-1 ? '1px solid var(--line-subtle)' : 'none', minWidth: 860 }}>
            <span style={{ fontFamily: 'monospace', color: 'var(--brand-600)', fontWeight: 600 }}>{s.id}</span>
            <span style={{ fontWeight: 700, color: 'var(--fg-strong)' }}>{s.user}</span>
            <span style={{ color: 'var(--fg-muted)' }}>{s.role}</span>
            <span className="num" style={{ color: 'var(--fg-default)' }}>{s.plan}</span>
            <span>{sChip(s.status)}</span>
            <span className="num" style={{ fontSize: 12, color: 'var(--fg-muted)' }}>{s.started}</span>
            <span className="num" style={{ fontSize: 12, color: 'var(--fg-muted)' }}>{s.periodEnds}</span>
            <Button variant="ghost" size="sm" onClick={() => setAdjust(s)}>조정</Button>
          </div>
        ))}
      </Card>
      <ConfirmDialog open={!!adjust} title={adjust ? `${adjust.user}님 구독 수동 조정` : ''}
        body="구독 상태를 수동으로 변경합니다. 모든 변경은 사유와 함께 감사 로그에 기록돼요."
        confirmLabel="변경 적용" reasonRequired danger={false}
        onConfirm={() => { setAdjust(null); showToast('구독을 조정했어요 (감사 로그 기록)', 'success'); }}
        onCancel={() => setAdjust(null)}/>
    </AdminListShell>
  );
}

// ────────────────────────────────────────────────────────
// AI usage
// ────────────────────────────────────────────────────────
function AdminAIUsage() {
  const rows = [
    { user: '최유진', school: '대덕고 1-7', sessions: 15, reports: 2, tokens: '128K', blocked: false },
    { user: '김지훈', school: '한빛고 2-3', sessions: 12, reports: 1, tokens: '96K', blocked: false },
    { user: '강하늘', school: '대덕고 1-7', sessions: 9, reports: 1, tokens: '74K', blocked: false },
    { user: '이서연', school: '한빛고 2-3', sessions: 8, reports: 0, tokens: '61K', blocked: false },
    { user: '윤다은', school: '한빛고 2-3', sessions: 6, reports: 0, tokens: '44K', blocked: false },
    { user: '박민호', school: '한빛고 2-3', sessions: 3, reports: 0, tokens: '18K', blocked: true },
  ];
  return (
    <AdminListShell title="AI 사용량" subtitle="최근 30일 · 세션·토큰(추정)·리포트 생성·차단"
      action={<Button variant="outline" size="sm" leading={<IcDownload size={14}/>} onClick={() => exportReportPDF('AI 사용량', ['사용자','학교/학급','세션','리포트','토큰','상태'], rows.map(r => [r.user, r.school, r.sessions, r.reports, r.tokens, r.blocked ? '구독 차단' : '정상']))}>PDF 내보내기</Button>}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
        <MetricCard label="총 AI 세션" value="4,128" delta="+312 / 30일" deltaTone="success" icon={<IcSparkles size={16}/>}/>
        <MetricCard label="리포트 생성" value="386" delta="+28" deltaTone="success" icon={<IcDoc size={16}/>}/>
        <MetricCard label="토큰(추정)" value="42.1M" hint="비용 추정 ₩1.2M" icon={<IcZap size={16}/>}/>
        <MetricCard label="구독 차단" value="14건" delta="결제 필요" deltaTone="warning" icon={<IcLock size={16}/>}/>
      </div>
      <Card padding={0}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1.4fr 1fr 1fr 1fr 1fr', padding: '12px 20px', fontSize: 11, fontWeight: 700, color: 'var(--fg-muted)', textTransform: 'uppercase', borderBottom: '1px solid var(--line-subtle)', minWidth: 680 }}>
          <span>사용자</span><span>학교/학급</span><span>세션</span><span>리포트</span><span>토큰</span><span>상태</span>
        </div>
        {rows.map((r, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.4fr 1.4fr 1fr 1fr 1fr 1fr', padding: '14px 20px', alignItems: 'center', fontSize: 13, borderBottom: i < rows.length-1 ? '1px solid var(--line-subtle)' : 'none', minWidth: 680 }}>
            <span style={{ fontWeight: 700, color: 'var(--fg-strong)' }}>{r.user}</span>
            <span style={{ color: 'var(--fg-muted)' }}>{r.school}</span>
            <span className="num" style={{ color: 'var(--fg-default)' }}>{r.sessions}</span>
            <span className="num" style={{ color: 'var(--fg-default)' }}>{r.reports}</span>
            <span className="num" style={{ color: 'var(--fg-default)' }}>{r.tokens}</span>
            <span>{r.blocked ? <Chip tone="danger" size="sm">구독 차단</Chip> : <Chip tone="success" size="sm">정상</Chip>}</span>
          </div>
        ))}
      </Card>
    </AdminListShell>
  );
}

// ────────────────────────────────────────────────────────
// Counseling sessions
// ────────────────────────────────────────────────────────
function AdminCounseling() {
  const rows = [
    { id: 'cs_9921', student: '김지훈', teacher: '이지원', type: 'AI 상담', turns: 12, status: 'report-ready', when: '2026-06-05 14:08' },
    { id: 'cs_9920', student: '이서연', teacher: '이지원', type: '교사 상담', turns: '—', status: 'requested', when: '2026-06-05 10:20' },
    { id: 'cs_9919', student: '강하늘', teacher: '신현철', type: 'AI 상담', turns: 9, status: 'in-progress', when: '2026-06-04 16:40' },
    { id: 'cs_9918', student: '박민호', teacher: '이지원', type: '교사 상담', turns: '—', status: 'confirmed', when: '2026-06-04 09:12' },
    { id: 'cs_9917', student: '최유진', teacher: '신현철', type: 'AI 상담', turns: 15, status: 'report-ready', when: '2026-06-03 13:55' },
  ];
  const cChip = (s) => ({
    'report-ready': <Chip tone="success" size="sm">리포트 완료</Chip>, 'in-progress': <Chip tone="info" size="sm">진행</Chip>,
    requested: <Chip tone="warning" size="sm">요청됨</Chip>, confirmed: <Chip tone="brand" size="sm">확정</Chip>,
  }[s]);
  const [cf, setCf] = React.useState('all');
  const shownRows = cf === 'all' ? rows : rows.filter(r => cf === 'ai' ? r.type === 'AI 상담' : r.type === '교사 상담');
  return (
    <AdminListShell title="상담 세션" subtitle="AI 상담·교사 상담 흐름 (내용은 비공개, 메타데이터만)"
      filters={<Tabs items={[{id:'all',label:'전체'},{id:'ai',label:'AI 상담'},{id:'teacher',label:'교사 상담'}]} activeId={cf} onChange={setCf}/>}
    >
      <Card padding={0}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr 1fr 0.8fr 1.2fr 1.4fr', padding: '12px 20px', fontSize: 11, fontWeight: 700, color: 'var(--fg-muted)', textTransform: 'uppercase', borderBottom: '1px solid var(--line-subtle)', minWidth: 780 }}>
          <span>세션 ID</span><span>학생</span><span>교사</span><span>유형</span><span>턴</span><span>상태</span><span>시각</span>
        </div>
        {shownRows.map((r, i) => (
          <div key={r.id} style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr 1fr 0.8fr 1.2fr 1.4fr', padding: '14px 20px', alignItems: 'center', fontSize: 13, borderBottom: i < shownRows.length-1 ? '1px solid var(--line-subtle)' : 'none', minWidth: 780 }}>
            <span style={{ fontFamily: 'monospace', color: 'var(--brand-600)', fontWeight: 600 }}>{r.id}</span>
            <span style={{ fontWeight: 700, color: 'var(--fg-strong)' }}>{r.student}</span>
            <span style={{ color: 'var(--fg-default)' }}>{r.teacher}</span>
            <span style={{ color: 'var(--fg-default)' }}>{r.type}</span>
            <span className="num" style={{ color: 'var(--fg-muted)' }}>{r.turns}</span>
            <span>{cChip(r.status)}</span>
            <span className="num" style={{ fontSize: 12, color: 'var(--fg-muted)' }}>{r.when}</span>
          </div>
        ))}
      </Card>
    </AdminListShell>
  );
}

// ────────────────────────────────────────────────────────
// Notification events (dedupeKey pipeline)
// ────────────────────────────────────────────────────────
function AdminNotifEvents() {
  const rows = [
    { id: 'evt_5521', type: 'counseling.request.created', dedupe: 'cr_9920_v1', target: '이지원', channel: 'SSE+push', status: 'delivered', when: '14:08:03' },
    { id: 'evt_5520', type: 'ai.report.ready', dedupe: 'rr_9921_v1', target: '김지훈', channel: 'SSE+push', status: 'delivered', when: '14:07:55' },
    { id: 'evt_5519', type: 'payment.subscription.updated', dedupe: 'ps_31a85_v2', target: '박민호', channel: 'email', status: 'delivered', when: '09:31:10' },
    { id: 'evt_5518', type: 'counseling.memo.created', dedupe: 'cm_4410_v1', target: '김지훈', channel: 'SSE', status: 'deduped', when: '08:55:01' },
    { id: 'evt_5517', type: 'teacher.invite.used', dedupe: 'iu_h8k_v1', target: '이지원', channel: 'SSE', status: 'delivered', when: '어제 18:01' },
    { id: 'evt_5516', type: 'payment.failed', dedupe: 'pf_98121_v1', target: '박민호', channel: 'email', status: 'retry', when: '어제 08:31' },
  ];
  const sChip = (s) => ({
    delivered: <Chip tone="success" size="sm">전송됨</Chip>, deduped: <Chip tone="neutral" size="sm">중복 제거</Chip>,
    retry: <Chip tone="warning" size="sm">재시도 대기</Chip>, failed: <Chip tone="danger" size="sm">실패</Chip>,
  }[s]);
  const [nf, setNf] = React.useState('all');
  const shownEvt = nf === 'all' ? rows : rows.filter(r => r.status === nf);
  return (
    <AdminListShell title="알림 이벤트" subtitle="dedupeKey 기반 송수신 로그 · Redis Streams + BullMQ (도입 예정)"
      action={<Button variant="outline" size="sm" leading={<IcRefresh size={14}/>} onClick={() => showToast('재시도 큐에 1건을 넣었어요 · 지수 백오프로 최대 3회 재시도해요', 'success')}>재시도 큐</Button>}
      filters={<Tabs items={[{id:'all',label:'전체'},{id:'retry',label:'재시도 1'},{id:'deduped',label:'중복제거'}]} activeId={nf} onChange={setNf}/>}
    >
      <div style={{ padding: 12, background: 'var(--info-bg)', borderRadius: 10, fontSize: 12, color: 'var(--brand-600)', marginBottom: 12, display: 'flex', gap: 8, lineHeight: 1.5 }}>
        <IcInfo size={14} style={{ flexShrink: 0, marginTop: 1 }}/>
        <span className="kr-heading">같은 dedupeKey 이벤트는 24시간 내 중복 전송되지 않아요. 재시도는 지수 백오프로 최대 3회 수행됩니다.</span>
      </div>
      <Card padding={0}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.8fr 1.4fr 1fr 1fr 1fr 1fr', padding: '12px 20px', fontSize: 11, fontWeight: 700, color: 'var(--fg-muted)', textTransform: 'uppercase', borderBottom: '1px solid var(--line-subtle)', minWidth: 820 }}>
          <span>이벤트</span><span>type</span><span>dedupeKey</span><span>대상</span><span>채널</span><span>상태</span><span>시각</span>
        </div>
        {shownEvt.map((r, i) => (
          <div key={r.id} style={{ display: 'grid', gridTemplateColumns: '1fr 1.8fr 1.4fr 1fr 1fr 1fr 1fr', padding: '14px 20px', alignItems: 'center', fontSize: 12, borderBottom: i < shownEvt.length-1 ? '1px solid var(--line-subtle)' : 'none', minWidth: 820 }}>
            <span style={{ fontFamily: 'monospace', color: 'var(--brand-600)', fontWeight: 600 }}>{r.id}</span>
            <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--fg-default)' }}>{r.type}</span>
            <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--fg-muted)' }}>{r.dedupe}</span>
            <span style={{ color: 'var(--fg-strong)', fontWeight: 600 }}>{r.target}</span>
            <span style={{ color: 'var(--fg-muted)' }}>{r.channel}</span>
            <span>{sChip(r.status)}</span>
            <span className="num" style={{ color: 'var(--fg-muted)' }}>{r.when}</span>
          </div>
        ))}
      </Card>
    </AdminListShell>
  );
}

// ────────────────────────────────────────────────────────
// Teachers (real)
// ────────────────────────────────────────────────────────
function AdminTeachers() {
  const rows = [
    { id: 't1', name: '이지원', school: '한빛고', classroom: '2-3', count: 18, sub: 'trial', invite: 'H8K49P', active: true },
    { id: 't2', name: '신현철', school: '대덕고', classroom: '1-7', count: 24, sub: 'active', invite: 'D4M2QX', active: true },
    { id: 't3', name: '한미래', school: '세종고', classroom: '3-2', count: 12, sub: 'past_due', invite: '비활성', active: false },
    { id: 't4', name: '조성민', school: '한빛고', classroom: '1-5', count: 28, sub: 'active', invite: 'H1B5KK', active: true },
    { id: 't5', name: '윤지호', school: '미래고', classroom: '2-1', count: 7, sub: 'expired', invite: '비활성', active: false },
  ];
  const [q, setQ] = React.useState('');
  const f = rows.filter(r => r.name.includes(q) || r.school.includes(q));
  return (
    <AdminListShell title="교사 관리" subtitle={`전체 74명 · ${f.length}건 표시`}
      filters={<TextInput value={q} onChange={setQ} placeholder="교사·학교 검색" leading={<IcSearch size={16}/>} style={{ flex: 1, maxWidth: 320, height: 40 }}/>}
    >
      <Card padding={0}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1.4fr 1fr 1fr 1.2fr', padding: '12px 20px', fontSize: 11, fontWeight: 700, color: 'var(--fg-muted)', textTransform: 'uppercase', borderBottom: '1px solid var(--line-subtle)', minWidth: 640 }}>
          <span>교사</span><span>학교/학급</span><span>학생 수</span><span>구독</span><span>초대코드</span>
        </div>
        {f.map((r, i) => (
          <div key={r.id} style={{ display: 'grid', gridTemplateColumns: '1.4fr 1.4fr 1fr 1fr 1.2fr', padding: '14px 20px', alignItems: 'center', fontSize: 13, borderBottom: i < f.length-1 ? '1px solid var(--line-subtle)' : 'none', minWidth: 640 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Avatar name={r.name[0]} size={32}/><span style={{ fontWeight: 700, color: 'var(--fg-strong)' }}>{r.name}</span></div>
            <span style={{ color: 'var(--fg-default)' }}>{r.school} {r.classroom}</span>
            <span className="num" style={{ color: 'var(--fg-default)' }}>{r.count}/30명</span>
            <span>{aPlan(r.sub)}</span>
            <span className="num" style={{ fontFamily: 'monospace', fontWeight: 700, color: r.active ? 'var(--brand-600)' : 'var(--fg-disabled)' }}>{r.invite}</span>
          </div>
        ))}
      </Card>
    </AdminListShell>
  );
}

// ────────────────────────────────────────────────────────
// School detail — teachers + students belonging to a school
// ────────────────────────────────────────────────────────
function AdminSchoolDetail({ school, onBack }) {
  const teachers = [
    { name: '이지원', classroom: '2-3', count: 18, sub: 'trial' },
    { name: '조성민', classroom: '1-5', count: 28, sub: 'active' },
    { name: '신현철', classroom: '1-7', count: 24, sub: 'active' },
    { name: '한미래', classroom: '3-2', count: 12, sub: 'past_due' },
    { name: '윤지호', classroom: '2-1', count: 7, sub: 'expired' },
  ].filter((_, i) => school === '한빛고' ? i < 2 : school === '대덕고' ? (i === 2) : school === '세종고' ? (i === 3) : (i === 4));
  const students = ADMIN_STUDENTS.filter(s => s.school === school);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AdminTopbar title={`${school} 상세`} subtitle={`소속 교사 ${teachers.length}명 · 학생 ${students.length}명`}
        action={<>
          <Button variant="outline" size="sm" leading={<IcArrowLeft size={14}/>} onClick={onBack}>학급 목록</Button>
          <Button variant="primary" size="sm" leading={<IcDownload size={14}/>} onClick={() => exportReportPDF(`${school} 명단`, ['구분','이름','학급','상태'], [...teachers.map(t => ['교사', t.name, t.classroom, t.sub]), ...students.map(s => ['학생', s.name, s.classroom, s.plan])], { '학교': school })}>PDF 내보내기</Button>
        </>}
      />
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: 24, background: 'var(--bg-canvas)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
          <MetricCard label="소속 교사" value={`${teachers.length}명`} icon={<IcGraduation size={16}/>}/>
          <MetricCard label="소속 학생" value={`${students.length}명`} icon={<IcUser size={16}/>}/>
          <MetricCard label="학급 수" value={`${teachers.length}개`} icon={<IcSchool size={16}/>}/>
        </div>
        <SectionCard title="소속 교사" style={{ marginBottom: 16 }}>
          <Card padding={0}>
            {teachers.map((t, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr', padding: '12px 16px', alignItems: 'center', fontSize: 13, borderBottom: i < teachers.length-1 ? '1px solid var(--line-subtle)' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Avatar name={t.name[0]} size={30}/><span style={{ fontWeight: 700, color: 'var(--fg-strong)' }}>{t.name} 선생님</span></div>
                <span style={{ color: 'var(--fg-muted)' }}>{t.classroom}반</span>
                <span className="num" style={{ color: 'var(--fg-default)' }}>{t.count}/30명</span>
                <span>{aPlan(t.sub)}</span>
              </div>
            ))}
          </Card>
        </SectionCard>
        <SectionCard title="소속 학생">
          {students.length === 0 ? <EmptyState icon={<IcUser size={22}/>} title="표시할 학생이 없어요"/> : (
            <Card padding={0}>
              {students.map((s, i) => (
                <div key={s.id} style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr', padding: '12px 16px', alignItems: 'center', fontSize: 13, borderBottom: i < students.length-1 ? '1px solid var(--line-subtle)' : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Avatar name={s.name[0]} size={30}/><span style={{ fontWeight: 700, color: 'var(--fg-strong)' }}>{s.name}</span></div>
                  <span style={{ color: 'var(--fg-muted)' }}>{s.classroom} · {s.teacher}</span>
                  <span className="num" style={{ color: 'var(--fg-default)' }}>{s.grade}점</span>
                  <span>{aPlan(s.plan)}</span>
                </div>
              ))}
            </Card>
          )}
        </SectionCard>
      </div>
    </div>
  );
}

Object.assign(window, {
  AdminStudents, AdminClassrooms, AdminSubscriptions, AdminAIUsage, AdminCounseling, AdminNotifEvents, AdminTeachers, AdminSchoolDetail,
});
