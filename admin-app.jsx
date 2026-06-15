// admin-app.jsx — Super admin prototype (desktop browser)
// Sidebar layout with: dashboard, users, payments, audit logs, system health

const ADMIN_NAV = [
  { section: '운영', items: [
    { id: 'dashboard', label: '대시보드', icon: <IcHome/> },
    { id: 'users', label: '사용자', icon: <IcUsers/> },
    { id: 'teachers', label: '교사', icon: <IcGraduation/> },
    { id: 'students', label: '학생', icon: <IcUser/> },
    { id: 'classrooms', label: '학급', icon: <IcSchool/> },
  ]},
  { section: '결제 · AI', items: [
    { id: 'subscriptions', label: '구독', icon: <IcStar/> },
    { id: 'payments', label: '결제', icon: <IcCreditCard/> },
    { id: 'ai-usage', label: 'AI 사용량', icon: <IcSparkles/> },
    { id: 'counseling', label: '상담 세션', icon: <IcMessage/> },
  ]},
  { section: '시스템', items: [
    { id: 'notifications', label: '알림 이벤트', icon: <IcBell/> },
    { id: 'audit-logs', label: '감사 로그', icon: <IcDoc/> },
    { id: 'system', label: '시스템 상태', icon: <IcServer/> },
  ]},
];

const ADMIN_USERS = [
  { id: 'u1', name: '이지원', email: 'jiwon.lee@hanbit.hs.kr', role: 'teacher', plan: 'trial', status: 'active', joined: '2026-05-01', classroom: '한빛고 2-3', lastActivity: '방금' },
  { id: 'u2', name: '김지훈', email: 'jihoon.k@example.com', role: 'student', plan: 'trial', status: 'active', joined: '2026-05-02', classroom: '한빛고 2-3', lastActivity: '5분 전' },
  { id: 'u3', name: '이서연', email: 'seoyeon.l@example.com', role: 'student', plan: 'active', status: 'active', joined: '2026-04-12', classroom: '한빛고 2-3', lastActivity: '12분 전' },
  { id: 'u4', name: '박민호', email: 'mh.park@example.com', role: 'student', plan: 'past_due', status: 'active', joined: '2026-03-22', classroom: '한빛고 2-3', lastActivity: '어제' },
  { id: 'u5', name: '신현철', email: 'hc.shin@daedeok.hs.kr', role: 'teacher', plan: 'active', status: 'active', joined: '2026-02-15', classroom: '대덕고 1-7', lastActivity: '오늘' },
  { id: 'u6', name: '최유진', email: 'yj.choi@example.com', role: 'student', plan: 'expired', status: 'disabled', joined: '2025-12-04', classroom: '대덕고 1-7', lastActivity: '5일 전' },
  { id: 'u7', name: '윤다은', email: 'da.yoon@example.com', role: 'student', plan: 'trial', status: 'active', joined: '2026-05-12', classroom: '한빛고 2-3', lastActivity: '1시간 전' },
  { id: 'u8', name: '정현우', email: 'hw.jung@example.com', role: 'student', plan: 'canceled', status: 'active', joined: '2026-01-08', classroom: '한빛고 2-3', lastActivity: '2일 전' },
];

const planChip = (p) => ({
  trial: <Chip tone="info" size="sm">체험중</Chip>,
  active: <Chip tone="success" size="sm">결제중</Chip>,
  past_due: <Chip tone="warning" size="sm">연체</Chip>,
  canceled: <Chip tone="neutral" size="sm">해지</Chip>,
  expired: <Chip tone="danger" size="sm">만료</Chip>,
}[p]);

const statusChip = (s) => ({
  active: <Chip tone="success" size="sm" leading={<IcDot size={6}/>}>활성</Chip>,
  disabled: <Chip tone="danger" size="sm" leading={<IcDot size={6}/>}>비활성</Chip>,
}[s]);

const roleChip = (r) => ({
  student: <Chip tone="brand" size="sm">학생</Chip>,
  teacher: <Chip tone="purple" size="sm">교사</Chip>,
  admin: <Chip tone="warning" size="sm">관리자</Chip>,
}[r]);

// ────────────────────────────────────────────────────────
// Sidebar
// ────────────────────────────────────────────────────────
function AdminSidebar({ activeId, onChange }) {
  return (
    <aside style={{
      width: 240, flexShrink: 0,
      background: '#101727',
      color: '#fff',
      display: 'flex', flexDirection: 'column',
      padding: '20px 12px 16px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 8px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: 16 }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--brand-500)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <IcShield size={16} color="#fff"/>
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700 }}>진로나침반</div>
          <div style={{ fontSize: 10, color: '#94A3B8' }}>Super Admin</div>
        </div>
      </div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 16, overflow: 'auto' }} className="toss-scroll">
        {ADMIN_NAV.map(group => (
          <div key={group.section}>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: 1, padding: '0 12px 6px' }}>{group.section}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {group.items.map(it => {
                const active = activeId === it.id;
                return (
                  <button key={it.id} onClick={() => onChange(it.id)} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '8px 12px', border: 'none', borderRadius: 8,
                    background: active ? 'rgba(49,130,246,0.18)' : 'transparent',
                    color: active ? '#7AB4FF' : '#CBD5E1',
                    fontSize: 13, fontWeight: active ? 600 : 500,
                    cursor: 'pointer', textAlign: 'left', width: '100%',
                  }}>
                    {React.cloneElement(it.icon, { size: 16 })}
                    <span>{it.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
      <div style={{ flex: 1 }}/>
      <div style={{
        padding: 10, background: 'rgba(34,197,94,0.12)', borderRadius: 8,
        fontSize: 11, color: '#86EFAC', display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22C55E' }}/>
        모든 시스템 정상
      </div>
    </aside>
  );
}

function AdminTopbar({ title, subtitle, action }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 24px',
      borderBottom: '1px solid var(--line-subtle)',
      background: 'var(--bg-surface)',
    }}>
      <div>
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--fg-strong)' }} className="kr-heading">{title}</div>
        {subtitle && <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>{subtitle}</div>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {action}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '6px 12px', background: 'var(--bg-muted)', borderRadius: 10,
          fontSize: 12, color: 'var(--fg-muted)',
        }}>
          <Avatar name="관" size={22}/>
          <span style={{ fontWeight: 600, color: 'var(--fg-strong)' }}>관리자 (root)</span>
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// SCREEN: Admin dashboard
// ────────────────────────────────────────────────────────
const AUDIT_ITEMS = [
  { actor: 'root', action: '구독 상태 수동 변경', target: 'sub_31a82', reason: '결제 실패 후 고객 요청으로 7일 유예', time: '12분 전', tone: 'warning' },
  { actor: 'root', action: '사용자 비활성화', target: 'u_a1b22c', reason: '신고 접수 · 콘텐츠 정책 위반 검토 중', time: '1시간 전', tone: 'danger' },
  { actor: 'system', action: 'Webhook 재시도 성공', target: 'pay_98230', reason: '자동 재시도 3회 차 성공', time: '2시간 전', tone: 'success' },
  { actor: 'root', action: '환불 처리', target: 'pay_77140', reason: '결제 중복 발생 확인', time: '어제', tone: 'info' },
  { actor: 'admin2', action: '교사 가입 승인', target: 't_31b42', reason: '학교 인증 서류 확인', time: '2일 전', tone: 'success' },
  { actor: 'root', action: '데이터 내보내기', target: 'export_1', reason: '연간 리포트 작성용', time: '3일 전', tone: 'neutral' },
];
function AdminDashboard({ go }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AdminTopbar title="운영 대시보드" subtitle="2026년 5월 17일 09:21 KST 기준"/>
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: 24, background: 'var(--bg-canvas)' }}>
        {/* KPI grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12, marginBottom: 16 }}>
          <MetricCard label="총 사용자" value="1,284" delta="+42 / 7일" deltaTone="success" icon={<IcUsers size={16}/>}/>
          <MetricCard label="활성 학생" value="982" delta="+38" deltaTone="success" icon={<IcUser size={16}/>}/>
          <MetricCard label="활성 교사" value="74" delta="+4" deltaTone="success" icon={<IcGraduation size={16}/>}/>
          <MetricCard label="결제 중인 구독" value="312" delta="+9" deltaTone="success" icon={<IcStar size={16}/>}/>
          <MetricCard label="예상 MRR" value="₩3.4M" delta="+₩240K" deltaTone="success" icon={<IcCreditCard size={16}/>}/>
          <MetricCard label="결제 실패" value="6건" delta="처리 필요" deltaTone="warning" icon={<IcAlert size={16}/>}/>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <SectionCard title="AI 상담 사용량" subtitle="최근 14일 · 세션 수"
              action={<Tabs items={[{id:'14d',label:'14일'},{id:'30d',label:'30일'},{id:'90d',label:'90일'}]} activeId="14d" onChange={() => {}}/>}
            >
              <AIUsageChart/>
            </SectionCard>
            <SectionCard title="최근 감사 로그" action={<Button variant="ghost" size="sm" trailing={<IcChevronRight size={14}/>} onClick={() => go && go('audit-logs')}>전체</Button>}>
              <AuditLogTimeline mini/>
            </SectionCard>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <SectionCard title="시스템 상태" padding={18}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { label: 'API', value: 'OK', detail: 'p95 124ms', tone: 'success', icon: <IcServer size={14}/> },
                  { label: 'DB (Postgres)', value: 'OK', detail: 'conn 18/100', tone: 'success', icon: <IcDb size={14}/> },
                  { label: 'Redis', value: '계획됨', detail: '도입 예정', tone: 'neutral', icon: <IcZap size={14}/> },
                  { label: 'SSE', value: '연결 24명', detail: '평균 7s lag', tone: 'success', icon: <IcWifi size={14}/> },
                  { label: 'BullMQ Queue', value: '계획됨', detail: '도입 예정', tone: 'neutral', icon: <IcRefresh size={14}/> },
                ].map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: i < 4 ? '1px solid var(--line-subtle)' : 'none' }}>
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--bg-muted)', color: 'var(--fg-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-strong)' }}>{s.label}</div>
                      <div style={{ fontSize: 11, color: 'var(--fg-subtle)' }}>{s.detail}</div>
                    </div>
                    <Chip tone={s.tone} size="sm" leading={<IcDot size={6}/>}>{s.value}</Chip>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="처리 필요" padding={18}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { t: '결제 실패 6건 · 자동 재시도 1건 실패', tone: 'warning' },
                  { t: '교사 가입 승인 대기 2건', tone: 'info' },
                  { t: '의심 활동 (다중 디바이스 로그인) 1건', tone: 'danger' },
                ].map((it, i) => (
                  <div key={i} style={{
                    padding: '10px 12px',
                    background: `var(--${it.tone}-bg)`,
                    borderRadius: 10, fontSize: 12,
                    color: `var(--${it.tone})`,
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8,
                  }}>
                    <span style={{ fontWeight: 600 }}>{it.t}</span>
                    <IcChevronRight size={14}/>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        </div>
      </div>
    </div>
  );
}

function AIUsageChart() {
  const days = 14;
  const data = [42, 51, 38, 47, 62, 55, 49, 71, 88, 76, 92, 104, 98, 122];
  const w = 600, h = 180, pad = 24;
  const max = Math.max(...data) * 1.2;
  const xs = data.map((_, i) => pad + (i * (w - pad * 2)) / (data.length - 1));
  const ys = data.map(p => h - pad - (p / max) * (h - pad * 2));
  const barW = (w - pad * 2) / data.length * 0.6;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 180 }}>
      <defs>
        <linearGradient id="aig" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#7B61FF" stopOpacity="0.9"/>
          <stop offset="100%" stopColor="#3182F6" stopOpacity="0.6"/>
        </linearGradient>
      </defs>
      {[0,1,2,3].map(i => <line key={i} x1={pad} x2={w-pad} y1={pad + ((h-pad*2)/3)*i} y2={pad + ((h-pad*2)/3)*i} stroke="#E5E8EB" strokeDasharray="2 4"/>)}
      {xs.map((x, i) => (
        <rect key={i} x={x - barW/2} y={ys[i]} width={barW} height={h - pad - ys[i]} fill="url(#aig)" rx="4"/>
      ))}
      <text x={pad} y={h - 6} fontSize="10" fill="#8B95A1">5/4</text>
      <text x={w - pad - 20} y={h - 6} fontSize="10" fill="#8B95A1">5/17</text>
    </svg>
  );
}

function AuditLogTimeline({ mini, filterActor = 'all' }) {
  const items = (mini ? AUDIT_ITEMS.slice(0, 4) : AUDIT_ITEMS).filter(it => filterActor === 'all' || it.actor === filterActor);
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {items.map((it, i) => (
        <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: i < items.length-1 ? '1px solid var(--line-subtle)' : 'none' }}>
          <div style={{ position: 'relative', width: 12, flexShrink: 0 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: `var(--${it.tone === 'neutral' ? 'fg-subtle' : it.tone})`, marginTop: 6, marginLeft: 2 }}/>
            {i < items.length-1 && <div style={{ position: 'absolute', top: 14, left: 5.5, width: 1, bottom: -12, background: 'var(--line)' }}/>}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }}>{it.action}</span>
              <span style={{ fontSize: 11, color: 'var(--fg-subtle)' }}>{it.time}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>
              <span style={{ fontFamily: 'var(--font-mono, monospace)' }}>{it.actor}</span> · <span style={{ fontFamily: 'monospace', background: 'var(--bg-muted)', padding: '1px 6px', borderRadius: 4 }}>{it.target}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--fg-default)', marginTop: 4, padding: '6px 10px', background: 'var(--bg-muted)', borderRadius: 8 }} className="kr-heading">
              <span style={{ color: 'var(--fg-subtle)', fontSize: 10, fontWeight: 700, marginRight: 6 }}>사유</span>{it.reason}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ────────────────────────────────────────────────────────
// SCREEN: Users
// ────────────────────────────────────────────────────────
function AdminUsers() {
  const [q, setQ] = React.useState('');
  const [role, setRole] = React.useState('all');
  const [selectedUser, setSelectedUser] = React.useState(null);
  const [statusFilter, setStatusFilter] = React.useState('all');
  const [filterOpen, setFilterOpen] = React.useState(false);
  const [addOpen, setAddOpen] = React.useState(false);
  const filtered = ADMIN_USERS.filter(u =>
    (u.name.includes(q) || u.email.includes(q)) && (role === 'all' || u.role === role) && (statusFilter === 'all' || u.status === statusFilter)
  );
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AdminTopbar
        title="사용자"
        subtitle={`전체 1,284명 · 현재 ${filtered.length}건 표시`}
        action={<>
          <Button variant="outline" size="sm" leading={<IcDownload size={14}/>} onClick={() => exportReportPDF('사용자 목록', ['이름','이메일','역할','플랜','학급','가입일','상태'], filtered.map(u => [u.name, u.email, u.role, u.plan, u.classroom, u.joined, u.status]), { '역할': role === 'all' ? '전체' : role, '상태': statusFilter === 'all' ? '전체' : statusFilter })}>PDF 내보내기</Button>
          <Button variant="primary" size="sm" leading={<IcPlus size={14}/>} onClick={() => setAddOpen(true)}>사용자 추가</Button>
        </>}
      />
      <div style={{ padding: '16px 24px 12px', display: 'flex', gap: 12, alignItems: 'center', background: 'var(--bg-canvas)' }}>
        <TextInput value={q} onChange={setQ} placeholder="이름, 이메일 검색" leading={<IcSearch size={16}/>} style={{ flex: 1, maxWidth: 320, height: 40 }}/>
        <Tabs items={[
          { id: 'all', label: '전체' },
          { id: 'student', label: '학생' },
          { id: 'teacher', label: '교사' },
          { id: 'admin', label: '관리자' },
        ]} activeId={role} onChange={setRole}/>
        <div style={{ flex: 1 }}/>
        <div style={{ position: 'relative' }}>
          <Button variant={statusFilter === 'all' ? 'ghost' : 'brandSoft'} size="sm" leading={<IcFilter size={14}/>} onClick={() => setFilterOpen(o => !o)}>{statusFilter === 'all' ? '필터' : (statusFilter === 'active' ? '활성만' : '비활성만')}</Button>
          {filterOpen && (
            <>
              <div onClick={() => setFilterOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 40 }}/>
              <div style={{ position: 'absolute', top: 'calc(100% + 6px)', right: 0, zIndex: 41, width: 200, background: 'var(--bg-elevated)', borderRadius: 12, boxShadow: 'var(--shadow-pop)', padding: 8, animation: 'sheetIn 160ms var(--ease-toss)' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--fg-subtle)', padding: '4px 8px 6px' }}>상태로 필터</div>
                {[['all','전체'],['active','활성'],['disabled','비활성']].map(([v,l]) => (
                  <button key={v} onClick={() => { setStatusFilter(v); setFilterOpen(false); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '9px 10px', border: 'none', background: statusFilter === v ? 'var(--brand-50)' : 'transparent', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 600, color: statusFilter === v ? 'var(--brand-600)' : 'var(--fg-default)', textAlign: 'left' }}>{l}{statusFilter === v && <IcCheck size={14}/>}</button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: '0 24px 24px', background: 'var(--bg-canvas)' }}>
        <Card padding={0} style={{ minWidth: 880 }}>
          <div style={{
            display: 'grid', gridTemplateColumns: '2.2fr 1fr 1fr 1.4fr 1.2fr 1fr 36px',
            padding: '12px 20px', fontSize: 11, fontWeight: 700, color: 'var(--fg-muted)',
            textTransform: 'uppercase', letterSpacing: 0.3,
            borderBottom: '1px solid var(--line-subtle)',
          }}>
            <span>사용자</span>
            <span>역할</span>
            <span>플랜</span>
            <span>학급</span>
            <span>가입일</span>
            <span>상태</span>
            <span/>
          </div>
          {filtered.map((u, i) => (
            <div key={u.id} onClick={() => setSelectedUser(u)} style={{
              display: 'grid', gridTemplateColumns: '2.2fr 1fr 1fr 1.4fr 1.2fr 1fr 36px',
              padding: '14px 20px', alignItems: 'center', fontSize: 13,
              borderBottom: i < filtered.length-1 ? '1px solid var(--line-subtle)' : 'none',
              cursor: 'pointer', transition: 'background 120ms',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-muted)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Avatar name={u.name.slice(0,1)} size={32}/>
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--fg-strong)' }}>{u.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{u.email}</div>
                </div>
              </div>
              <div>{roleChip(u.role)}</div>
              <div>{planChip(u.plan)}</div>
              <div style={{ color: 'var(--fg-default)' }}>{u.classroom}</div>
              <div className="num" style={{ color: 'var(--fg-muted)', fontSize: 12 }}>{u.joined}</div>
              <div>{statusChip(u.status)}</div>
              <IcChevronRight size={16} color="var(--fg-subtle)"/>
            </div>
          ))}
        </Card>
      </div>
      {selectedUser && <UserDetailDrawer user={selectedUser} onClose={() => setSelectedUser(null)}/>}
      {addOpen && <AddUserDialog onClose={() => setAddOpen(false)}/>}
    </div>
  );
}

function AddUserDialog({ onClose }) {
  const [f, setF] = React.useState({ name: '', email: '', role: 'student' });
  const trapRef = useFocusTrap(true, onClose);
  const can = f.name.trim() && f.email.includes('@');
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(17,24,39,0.5)' }}/>
      <div ref={trapRef} role="dialog" aria-modal="true" aria-label="사용자 추가" style={{ position: 'relative', width: 420, maxWidth: '94%', background: 'var(--bg-elevated)', borderRadius: 20, padding: 24, boxShadow: 'var(--shadow-pop)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: 18, fontWeight: 700 }}>사용자 추가</div>
          <IconButton icon={<IcX size={20}/>} onClick={onClose} ariaLabel="닫기"/>
        </div>
        <FormField label="이름" required style={{ marginBottom: 14 }}><TextInput value={f.name} onChange={(v) => setF(s => ({ ...s, name: v }))} placeholder="예) 김민지"/></FormField>
        <FormField label="이메일" required style={{ marginBottom: 14 }}><TextInput value={f.email} onChange={(v) => setF(s => ({ ...s, email: v }))} placeholder="email@example.com" type="email"/></FormField>
        <FormField label="역할" style={{ marginBottom: 20 }}>
          <Tabs items={[{id:'student',label:'학생'},{id:'teacher',label:'교사'},{id:'admin',label:'관리자'}]} activeId={f.role} onChange={(v) => setF(s => ({ ...s, role: v }))}/>
        </FormField>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" full onClick={onClose}>취소</Button>
          <Button variant="primary" full disabled={!can} onClick={() => { showToast(`${f.name}님을 ${({student:'학생',teacher:'교사',admin:'관리자'})[f.role]}으로 추가했어요 · 초대 메일을 보냈어요`, 'success'); onClose(); }}>추가하고 초대</Button>
        </div>
      </div>
    </div>
  );
}

function UserDetailDrawer({ user, onClose }) {
  const [confirmDisable, setConfirmDisable] = React.useState(false);
  const [adjustOpen, setAdjustOpen] = React.useState(false);
  const trapRef = useFocusTrap(true, onClose);
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 50,
      display: 'flex', justifyContent: 'flex-end',
    }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(17,24,39,0.4)', animation: 'fadeIn 200ms' }}/>
      <div ref={trapRef} role="dialog" aria-modal="true" aria-label={`${user.name} 상세`} style={{
        position: 'relative', width: 480,
        background: 'var(--bg-elevated)', height: '100%',
        boxShadow: 'var(--shadow-pop)', overflow: 'auto',
        animation: 'slideRight 280ms var(--ease-toss)',
      }} className="toss-scroll">
        <style>{`@keyframes slideRight { from { transform: translateX(100%); } to { transform: translateX(0); } }`}</style>
        {/* Header */}
        <div style={{ padding: 24, borderBottom: '1px solid var(--line-subtle)', display: 'flex', alignItems: 'center', gap: 14 }}>
          <Avatar name={user.name.slice(0,1)} size={56}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--fg-strong)' }}>{user.name}</div>
            <div style={{ fontSize: 12, color: 'var(--fg-muted)', fontFamily: 'monospace' }}>id_{user.id}</div>
            <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
              {roleChip(user.role)}{planChip(user.plan)}{statusChip(user.status)}
            </div>
          </div>
          <IconButton icon={<IcX size={20}/>} onClick={onClose}/>
        </div>
        <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <SectionCard title="기본 정보" padding={18}>
            <KVRow k="이메일" v={user.email}/>
            <KVRow k="가입일" v={user.joined}/>
            <KVRow k="마지막 활동" v={user.lastActivity}/>
            <KVRow k="학급" v={user.classroom}/>
          </SectionCard>
          <SectionCard title="구독" padding={18}>
            <KVRow k="플랜" v={user.role === 'teacher' ? '교사 · ₩30,000/월' : '학생 · ₩3,000/월'}/>
            <KVRow k="상태" v={user.plan}/>
            <KVRow k="다음 결제일" v="2026-05-31"/>
            <Button variant="outline" size="sm" full style={{ marginTop: 12 }} onClick={() => setAdjustOpen(true)}>구독 상태 수동 조정</Button>
          </SectionCard>
          <SectionCard title="위험 작업" padding={18}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Button variant="outline" size="md" full onClick={() => showToast('비밀번호 재설정 메일을 보냈어요', 'success')}>비밀번호 재설정 메일 보내기</Button>
              <Button variant="danger" size="md" full onClick={() => setConfirmDisable(true)} leading={<IcLock size={14}/>}>계정 비활성화</Button>
            </div>
            <div style={{
              padding: 10, background: 'var(--warning-bg)', color: 'var(--warning)',
              borderRadius: 8, fontSize: 12, marginTop: 10, lineHeight: 1.5,
            }} className="kr-heading">
              ⚠ 모든 수동 조치는 사유와 함께 감사 로그에 영구 기록돼요.
            </div>
          </SectionCard>
        </div>
      </div>
      <ConfirmDialog
        open={confirmDisable}
        title={`${user.name}님을 비활성화할까요?`}
        body="비활성화된 계정은 로그인할 수 없어요. 학생 데이터는 유지되며, 언제든 다시 활성화할 수 있어요."
        confirmLabel="비활성화"
        cancelLabel="취소"
        danger
        reasonRequired
        onConfirm={() => { setConfirmDisable(false); showToast(`${user.name}님을 비활성화했어요 (감사 로그 기록)`, 'success'); }}
        onCancel={() => setConfirmDisable(false)}
      />
      <ConfirmDialog
        open={adjustOpen}
        title={`${user.name}님 구독 상태 수동 조정`}
        body="구독 상태를 수동으로 변경합니다. 모든 변경은 사유와 함께 감사 로그에 영구 기록돼요."
        confirmLabel="변경 적용"
        cancelLabel="취소"
        reasonRequired
        onConfirm={() => { setAdjustOpen(false); showToast('구독 상태를 조정했어요 (감사 로그 기록)', 'success'); }}
        onCancel={() => setAdjustOpen(false)}
      />
    </div>
  );
}

function KVRow({ k, v }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: 13, borderBottom: '1px solid var(--line-subtle)' }}>
      <span style={{ color: 'var(--fg-muted)' }}>{k}</span>
      <span style={{ color: 'var(--fg-strong)', fontWeight: 600 }}>{v}</span>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// SCREEN: Payments
// ────────────────────────────────────────────────────────
function AdminPayments() {
  const payments = [
    { id: 'pay_98123', user: '이서연', amount: '3,000', status: 'paid', provider: 'toss', idem: 'idm_31a82e09', when: '2026-05-17 09:12', webhookAt: '09:12:04' },
    { id: 'pay_98122', user: '신현철', amount: '30,000', status: 'paid', provider: 'toss', idem: 'idm_31a8200a', when: '2026-05-17 08:54', webhookAt: '08:54:11' },
    { id: 'pay_98121', user: '박민호', amount: '3,000', status: 'failed', provider: 'toss', idem: 'idm_31a82eba', when: '2026-05-17 08:31', webhookAt: '08:31:06', err: '카드 한도 초과' },
    { id: 'pay_98120', user: '정현우', amount: '3,000', status: 'refunded', provider: 'toss', idem: 'idm_31a82e08', when: '2026-05-16 22:18', webhookAt: '—' },
    { id: 'pay_98119', user: '윤다은', amount: '3,000', status: 'paid', provider: 'toss', idem: 'idm_31a82edd', when: '2026-05-16 18:01', webhookAt: '18:01:09' },
    { id: 'pay_98118', user: '김지훈', amount: '3,000', status: 'pending', provider: 'toss', idem: 'idm_31a82eee', when: '2026-05-16 17:22', webhookAt: '—' },
    { id: 'pay_98117', user: '최유진', amount: '3,000', status: 'failed', provider: 'toss', idem: 'idm_31a82e44', when: '2026-05-16 14:09', webhookAt: '14:09:03', err: '카드 만료' },
  ];
  const sChip = (s) => ({
    paid: <Chip tone="success" size="sm">결제완료</Chip>,
    failed: <Chip tone="danger" size="sm">실패</Chip>,
    pending: <Chip tone="warning" size="sm">대기</Chip>,
    refunded: <Chip tone="neutral" size="sm">환불됨</Chip>,
  }[s]);
  const [pf, setPf] = React.useState('all');
  const shownPayments = pf === 'all' ? payments : payments.filter(p => p.status === pf);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AdminTopbar
        title="결제 이벤트"
        subtitle="최근 7일 · 312건 처리, 6건 실패, 1건 처리 필요"
        action={<>
          <Button variant="outline" size="sm" leading={<IcRefresh size={14}/>} onClick={() => showToast('실패·대기 결제 2건을 Webhook 재시도 큐에 넣었어요', 'success')}>Webhook 재시도</Button>
          <Button variant="primary" size="sm" leading={<IcDownload size={14}/>} onClick={() => exportReportPDF('결제 이벤트', ['결제 ID','사용자','금액','상태','Idempotency','Webhook','시각'], shownPayments.map(p => [p.id, p.user, '₩'+p.amount, p.status, p.idem, p.webhookAt, p.when]), { '필터': pf === 'all' ? '전체' : pf })}>PDF 내보내기</Button>
        </>}
      />
      <div style={{ padding: '16px 24px 0', background: 'var(--bg-canvas)', display: 'flex', gap: 12 }}>
        <Tabs items={[
          { id: 'all', label: '전체 312' },
          { id: 'failed', label: '실패 6' },
          { id: 'pending', label: '대기 1' },
          { id: 'refunded', label: '환불 3' },
        ]} activeId={pf} onChange={setPf}/>
      </div>
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: 24, background: 'var(--bg-canvas)' }}>
        <Card padding={0} style={{ minWidth: 920 }}>
          <div style={{
            display: 'grid', gridTemplateColumns: '1.5fr 1.2fr 1fr 1fr 2fr 1.4fr 1.4fr',
            padding: '12px 20px', fontSize: 11, fontWeight: 700, color: 'var(--fg-muted)',
            textTransform: 'uppercase', letterSpacing: 0.3,
            borderBottom: '1px solid var(--line-subtle)',
          }}>
            <span>결제 ID</span>
            <span>사용자</span>
            <span>금액</span>
            <span>상태</span>
            <span>Idempotency Key</span>
            <span>Webhook</span>
            <span>시각</span>
          </div>
          {shownPayments.map((p, i) => (
            <div key={p.id} style={{
              display: 'grid', gridTemplateColumns: '1.5fr 1.2fr 1fr 1fr 2fr 1.4fr 1.4fr',
              padding: '14px 20px', alignItems: 'center', fontSize: 13,
              borderBottom: i < shownPayments.length-1 ? '1px solid var(--line-subtle)' : 'none',
            }}>
              <span style={{ fontFamily: 'monospace', color: 'var(--brand-600)', fontWeight: 600 }}>{p.id}</span>
              <span style={{ color: 'var(--fg-strong)', fontWeight: 600 }}>{p.user}</span>
              <span className="num" style={{ fontWeight: 700, color: 'var(--fg-strong)' }}>₩{p.amount}</span>
              <div>
                {sChip(p.status)}
                {p.err && <div style={{ fontSize: 10, color: 'var(--danger)', marginTop: 2 }}>{p.err}</div>}
              </div>
              <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--fg-muted)' }}>{p.idem}</span>
              <span className="num" style={{ fontSize: 11, color: p.webhookAt === '—' ? 'var(--fg-subtle)' : 'var(--fg-default)' }}>{p.webhookAt}</span>
              <span className="num" style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{p.when}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// SCREEN: Audit logs
// ────────────────────────────────────────────────────────
function AdminAuditLogs() {
  const [actor, setActor] = React.useState('all');
  const [auditFilterOpen, setAuditFilterOpen] = React.useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AdminTopbar
        title="감사 로그"
        subtitle="모든 관리자 조치는 사유와 함께 영구 보관돼요"
        action={<>
          <div style={{ position: 'relative' }}>
          <Button variant={actor === 'all' ? 'outline' : 'brandSoft'} size="sm" leading={<IcFilter size={14}/>} onClick={() => setAuditFilterOpen(o => !o)}>{actor === 'all' ? '필터' : `행위자: ${actor}`}</Button>
          {auditFilterOpen && (
            <>
              <div onClick={() => setAuditFilterOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 40 }}/>
              <div style={{ position: 'absolute', top: 'calc(100% + 6px)', right: 0, zIndex: 41, width: 180, background: 'var(--bg-elevated)', borderRadius: 12, boxShadow: 'var(--shadow-pop)', padding: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--fg-subtle)', padding: '4px 8px 6px' }}>행위자로 필터</div>
                {['all','root','admin2','system'].map(a => (
                  <button key={a} onClick={() => { setActor(a); setAuditFilterOpen(false); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '9px 10px', border: 'none', background: actor === a ? 'var(--brand-50)' : 'transparent', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 600, color: actor === a ? 'var(--brand-600)' : 'var(--fg-default)', textAlign: 'left' }}>{a === 'all' ? '전체' : a}{actor === a && <IcCheck size={14}/>}</button>
                ))}
              </div>
            </>
          )}
          </div>
          <Button variant="primary" size="sm" leading={<IcDownload size={14}/>} onClick={() => exportReportPDF('감사 로그', ['행위자','액션','대상','사유','시각'], AUDIT_ITEMS.filter(a => actor === 'all' || a.actor === actor).map(a => [a.actor, a.action, a.target, a.reason, a.time]))}>PDF 내보내기</Button>
        </>}
      />
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: 24, background: 'var(--bg-canvas)' }}>
        <Card padding={24}>
          <AuditLogTimeline filterActor={actor}/>
        </Card>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// SCREEN: System health (expanded)
// ────────────────────────────────────────────────────────
function AdminSystem() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AdminTopbar title="시스템 상태" subtitle="배포 환경 · 큐 · 외부 의존성 · 인프라"
        action={<><Button variant="outline" size="sm" leading={<IcRefresh size={14}/>} onClick={() => showToast('최신 상태로 새로고침했어요', 'success')}>새로고침</Button><Chip tone="success" size="md" leading={<IcDot size={6}/>}>모든 시스템 정상</Chip></>}
      />
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: 24, background: 'var(--bg-canvas)' }}>
        {/* Top: build / runtime info */}
        <SectionCard title="배포 / 런타임" subtitle="현재 라이브 환경" style={{ marginBottom: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 10 }}>
            <InfoTile label="배포 버전" value="v0.42.2" sub="2026-05-17 09:08 KST" tone="success"/>
            <InfoTile label="Git SHA" value="a3f9c12" mono sub="main · CI build #1284"/>
            <InfoTile label="Uptime" value="11d 4h" sub="last restart 5/06"/>
            <InfoTile label="환경" value="production" sub="ap-northeast-2"/>
            <InfoTile label="Node 버전" value="20.11.1" mono sub="LTS"/>
            <InfoTile label="Region" value="Seoul" sub="EC2 t3.medium ×6"/>
          </div>
        </SectionCard>

        <SectionCard title="서비스 상태" subtitle="API · DB · Cache · Queue · Stream" style={{ marginBottom: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {[
              { name: 'API 서버', status: 'OK', detail: '6/6 인스턴스 정상 · p95 124ms · 5xx 0.02%', icon: <IcServer/>, tone: 'success' },
              { name: 'DB 연결 상태', status: 'OK', detail: 'PostgreSQL · conn 18/100 · replication lag 0ms', icon: <IcDb/>, tone: 'success' },
              { name: 'Redis 상태', status: '계획됨', detail: 'BullMQ + Streams 도입을 위해 준비 중', icon: <IcZap/>, tone: 'neutral' },
              { name: 'Queue 상태', status: '계획됨', detail: 'BullMQ 알림 파이프라인 · Redis 도입 후 활성화', icon: <IcRefresh/>, tone: 'neutral' },
              { name: 'SSE 연결 상태', status: '연결 24명', detail: '평균 hop latency 7s · 재연결 안정', icon: <IcWifi/>, tone: 'success' },
              { name: 'Notification 상태', status: 'OK', detail: 'dedupeKey 보장 · 최근 1시간 전송 412건 · 실패 0', icon: <IcBell/>, tone: 'success' },
            ].map((s, i) => (
              <ServiceCard key={i} {...s}/>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="외부 Provider" subtitle="AI · 결제 · OAuth" style={{ marginBottom: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {[
              { name: 'AI Provider 설정', status: '정상', detail: 'Anthropic claude-sonnet-4-5 (primary) · OpenAI gpt-4o (fallback) · 최근 1h 호출 1,284', icon: <IcSparkles/>, tone: 'success' },
              { name: 'Payment Provider 설정', status: '준비 중', detail: '토스페이먼츠 (계약 진행) · 포트원 (백업 후보) · 현재 무료 체험 모드', icon: <IcCreditCard/>, tone: 'warning' },
              { name: 'OAuth Provider', status: '정상', detail: 'Google · 카카오 · 최근 1h 로그인 87 · 실패율 0.4%', icon: <IcGoogle/>, tone: 'success' },
            ].map((s, i) => <ServiceCard key={i} {...s}/>)}
          </div>
        </SectionCard>

        {/* Resource usage */}
        <SectionCard title="리소스 사용량" subtitle="실시간" style={{ marginBottom: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
            <ResourceGauge label="CPU" value={32} unit="%" detail="6 코어 평균"/>
            <ResourceGauge label="Memory 사용량" value={58} unit="%" detail="9.3 / 16 GB"/>
            <ResourceGauge label="DB 풀" value={18} max={100} unit="" detail="18 / 100 connections"/>
            <ResourceGauge label="디스크" value={47} unit="%" detail="EBS gp3 · 47 / 100 GB"/>
          </div>
        </SectionCard>

        {/* Recent errors */}
        <SectionCard
          title="최근 오류"
          subtitle="최근 24시간 · 심각도 순"
          action={<Button variant="outline" size="sm" leading={<IcRefresh size={14}/>} onClick={() => showToast('Sentry 오류 대시보드를 새 탭에서 여는 중...', 'info')}>Sentry에서 보기</Button>}
          style={{ marginBottom: 16 }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {[
              { level: 'error', code: 'PG_TIMEOUT', count: 12, msg: 'database query timeout (20s)', where: 'careerApi.fetchTrend', time: '8분 전', last: '2026-05-17 09:13' },
              { level: 'error', code: 'PAY_WEBHOOK_FAIL', count: 3, msg: 'webhook signature mismatch', where: 'paymentApi.handleWebhook', time: '32분 전', last: '2026-05-17 08:49' },
              { level: 'warn', code: 'AI_RATE_LIMIT', count: 24, msg: 'anthropic 429 rate limited', where: 'aiCounseling.send', time: '1시간 전', last: '2026-05-17 08:21' },
              { level: 'warn', code: 'SSE_RECONNECT', count: 38, msg: 'client reconnected (timeout)', where: 'sseClient', time: '2시간 전', last: '2026-05-17 07:14' },
              { level: 'error', code: 'JWT_DECODE', count: 2, msg: 'invalid jwt signature on /v1/me', where: 'authMiddleware', time: '4시간 전', last: '2026-05-17 05:08' },
            ].map((e, i, arr) => (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '60px 130px 1fr 1fr 100px 110px 80px',
                padding: '12px 0', alignItems: 'center', fontSize: 12,
                borderBottom: i < arr.length-1 ? '1px solid var(--line-subtle)' : 'none',
                gap: 12,
              }}>
                <Chip tone={e.level === 'error' ? 'danger' : 'warning'} size="sm">{e.level}</Chip>
                <span style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--fg-strong)' }}>{e.code}</span>
                <span style={{ color: 'var(--fg-default)' }} className="kr-heading">{e.msg}</span>
                <span style={{ fontFamily: 'monospace', color: 'var(--fg-muted)', fontSize: 11 }}>{e.where}</span>
                <span className="num" style={{ fontWeight: 700, color: 'var(--fg-strong)' }}>{e.count}회</span>
                <span style={{ color: 'var(--fg-subtle)', fontSize: 11 }}>{e.time}</span>
                <Button variant="ghost" size="sm" onClick={() => showToast(e.title + ' · 스택 트레이스를 콘솔 로그에서 확인하세요', 'info')}>상세</Button>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="최근 배포 기록" style={{ marginBottom: 16 }}>
          {[
            { v: 'v0.42.2', sha: 'a3f9c12', when: '2026-05-17 09:08', who: 'CI · main', what: '시스템 헬스 대시보드 확장 + 알림 토스트', tone: 'success' },
            { v: 'v0.42.1', sha: 'b8e2741', when: '2026-05-16 14:08', who: 'CI · main', what: 'AI 상담 진행도 UI 개선', tone: 'success' },
            { v: 'v0.42.0', sha: 'c1d9305', when: '2026-05-15 11:24', who: 'CI · main', what: '구독 상태 동기화 개선', tone: 'success' },
            { v: 'v0.41.4', sha: 'e7f2811', when: '2026-05-13 18:55', who: 'CI · main', what: 'SSE 재연결 안정화', tone: 'success' },
          ].map((d, i, arr) => (
            <div key={i} style={{ padding: '12px 0', display: 'flex', alignItems: 'center', gap: 16, borderBottom: i < arr.length-1 ? '1px solid var(--line-subtle)' : 'none' }}>
              <span className="num" style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--brand-600)', fontSize: 13, minWidth: 70 }}>{d.v}</span>
              <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--fg-muted)', background: 'var(--bg-muted)', padding: '2px 6px', borderRadius: 4, minWidth: 70 }}>{d.sha}</span>
              <span style={{ fontSize: 13, color: 'var(--fg-strong)', flex: 1 }} className="kr-heading">{d.what}</span>
              <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{d.who}</span>
              <span className="num" style={{ fontSize: 11, color: 'var(--fg-subtle)' }}>{d.when}</span>
            </div>
          ))}
        </SectionCard>
      </div>
    </div>
  );
}

function InfoTile({ label, value, sub, mono, tone }) {
  return (
    <div style={{ padding: 14, background: 'var(--bg-muted)', borderRadius: 10 }}>
      <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--fg-subtle)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 }}>{label}</div>
      <div className="num" style={{
        fontSize: 17, fontWeight: 800, color: tone === 'success' ? 'var(--success)' : 'var(--fg-strong)',
        fontFamily: mono ? 'monospace' : 'inherit',
      }}>{value}</div>
      <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginTop: 4 }}>{sub}</div>
    </div>
  );
}

function ServiceCard({ name, status, detail, icon, tone }) {
  return (
    <Card padding={16}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: 10, background: `var(--${tone}-bg)`, color: `var(--${tone === 'neutral' ? 'fg-muted' : tone})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {React.cloneElement(icon, { size: 16 })}
        </div>
        <Chip tone={tone} size="sm" leading={<IcDot size={6}/>}>{status}</Chip>
      </div>
      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{name}</div>
      <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginTop: 4, lineHeight: 1.5 }} className="kr-heading">{detail}</div>
    </Card>
  );
}

function ResourceGauge({ label, value, max = 100, unit, detail }) {
  const pct = Math.min(100, (value / max) * 100);
  const tone = pct > 80 ? 'danger' : pct > 60 ? 'warning' : 'success';
  return (
    <div style={{ padding: 14, background: 'var(--bg-muted)', borderRadius: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--fg-default)' }}>{label}</span>
        <Chip tone={tone} size="sm">{tone === 'danger' ? '높음' : tone === 'warning' ? '주의' : '정상'}</Chip>
      </div>
      <div className="num" style={{ fontSize: 24, fontWeight: 800, color: 'var(--fg-strong)' }}>{value}<span style={{ fontSize: 12, color: 'var(--fg-muted)', fontWeight: 500 }}>{unit || ''}</span></div>
      <div style={{ height: 6, background: 'rgba(0,0,0,0.06)', borderRadius: 999, overflow: 'hidden', marginTop: 8 }}>
        <div style={{ width: `${pct}%`, height: '100%', background: `var(--${tone})`, borderRadius: 999 }}/>
      </div>
      <div style={{ fontSize: 10, color: 'var(--fg-muted)', marginTop: 6 }}>{detail}</div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// SCREEN: Generic placeholder for less-priority admin routes
// ────────────────────────────────────────────────────────
function AdminPlaceholder({ title, subtitle }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AdminTopbar title={title} subtitle={subtitle}/>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-canvas)' }}>
        <Card padding={32} style={{ width: 480, textAlign: 'center' }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--brand-50)', color: 'var(--brand-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
            <IcSparkles size={26}/>
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 6 }} className="kr-heading">{title}</div>
          <div style={{ fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.55 }} className="kr-heading">
            이 화면의 본격적 디자인은 백엔드 컨트랙트 확정 후 우선순위에 맞춰 진행됩니다.<br/>
            구조와 권한 가드는 이미 라우트에 반영돼 있어요.
          </div>
        </Card>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// Main AdminApp
// ────────────────────────────────────────────────────────
function AdminApp({ initialScreen = 'dashboard' }) {
  const [screen, setScreen] = usePersistentScreen('admin', initialScreen);
  return (
    <div style={{ display: 'flex', height: '100%' }}>
      <AdminSidebar activeId={screen} onChange={setScreen}/>
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, position: 'relative' }}>
        {screen === 'dashboard' && <AdminDashboard go={setScreen}/>}
        {screen === 'users' && <AdminUsers/>}
        {screen === 'payments' && <AdminPayments/>}
        {screen === 'audit-logs' && <AdminAuditLogs/>}
        {screen === 'system' && <AdminSystem/>}
        {screen === 'teachers' && <AdminTeachers/>}
        {screen === 'students' && <AdminStudents/>}
        {screen === 'classrooms' && <AdminClassrooms/>}
        {screen === 'subscriptions' && <AdminSubscriptions/>}
        {screen === 'ai-usage' && <AdminAIUsage/>}
        {screen === 'counseling' && <AdminCounseling/>}
        {screen === 'notifications' && <AdminNotifEvents/>}
      </main>
    </div>
  );
}

Object.assign(window, { AdminApp });
