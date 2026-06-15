// teacher-app.jsx — Teacher prototype (tablet/desktop)
// Sidebar layout. Screens: dashboard, classroom, students, student-detail, counseling-memo, billing, notifications.

const TEACHER_NAV = [
  { id: 'dashboard', label: '대시보드', icon: <IcHome/> },
  { id: 'classroom', label: '학급', icon: <IcSchool/> },
  { id: 'students', label: '학생 관리', icon: <IcUsers/> },
  { id: 'completion', label: '학습 완료', icon: <IcCheck/> },
  { id: 'counseling', label: '상담 · 기록', icon: <IcClipboard/> },
  { id: 'messages', label: '메시지', icon: <IcMessage/> },
  { id: 'calendar', label: '캘린더', icon: <IcCalendar/> },
  { id: 'notifications', label: '알림', icon: <IcBell/> },
  { id: 'consents', label: '동의 관리', icon: <IcShield/> },
  { id: 'announcements', label: '공지사항', icon: <IcFlag/> },
  { id: 'billing', label: '구독 및 결제', icon: <IcCreditCard/> },
  { id: 'profile', label: '내정보', icon: <IcUser/> },
];

const TEACHER_STUDENTS = [
  { id: 's1', name: '김지훈', grade: '2-3', score: 84.8, delta: '+2.4', aiStatus: 'ready', studyDone: 5, studyTotal: 8, lastActivity: '오늘', request: false, signal: 'up', selfStudy: { active: true, subject: '수학', minutes: 32, total: 50 }, goalChanged: false, needsCounseling: false },
  { id: 's2', name: '이서연', grade: '2-3', score: 92.1, delta: '+0.6', aiStatus: 'in-progress', studyDone: 7, studyTotal: 8, lastActivity: '오늘', request: true, signal: 'up', selfStudy: { active: true, subject: '영어', minutes: 18, total: 25 }, goalChanged: true, needsCounseling: true, goalChange: '의사 → 미정 → 약사 (5일 사이 2회)' },
  { id: 's3', name: '박민호', grade: '2-3', score: 76.4, delta: '-1.8', aiStatus: 'not-started', studyDone: 2, studyTotal: 8, lastActivity: '3일 전', request: false, signal: 'down', selfStudy: { active: false }, goalChanged: false, needsCounseling: true },
  { id: 's4', name: '최유진', grade: '2-3', score: 88.0, delta: '+1.1', aiStatus: 'ready', studyDone: 6, studyTotal: 8, lastActivity: '어제', request: false, signal: 'flat', selfStudy: { active: false, lastEndedAt: '어제 21:30' }, goalChanged: false, needsCounseling: false },
  { id: 's5', name: '정현우', grade: '2-3', score: 71.2, delta: '+3.0', aiStatus: 'in-progress', studyDone: 4, studyTotal: 8, lastActivity: '오늘', request: true, signal: 'up', selfStudy: { active: true, subject: '국어', minutes: 12, total: 90 }, goalChanged: false, needsCounseling: false },
  { id: 's6', name: '강하늘', grade: '2-3', score: 85.5, delta: '+0.2', aiStatus: 'ready', studyDone: 8, studyTotal: 8, lastActivity: '오늘', request: false, signal: 'flat', selfStudy: { active: false, lastEndedAt: '오늘 15:08' }, goalChanged: false, needsCounseling: false },
  { id: 's7', name: '오세진', grade: '2-3', score: 79.3, delta: '-0.5', aiStatus: 'not-started', studyDone: 3, studyTotal: 8, lastActivity: '2일 전', request: false, signal: 'flat', selfStudy: { active: false }, goalChanged: true, needsCounseling: true, goalChange: '엔지니어 → 디자이너' },
  { id: 's8', name: '윤다은', grade: '2-3', score: 90.5, delta: '+1.9', aiStatus: 'in-progress', studyDone: 7, studyTotal: 8, lastActivity: '오늘', request: false, signal: 'up', selfStudy: { active: false, lastEndedAt: '오늘 18:42' }, goalChanged: false, needsCounseling: false },
];

const aiBadge = (s) => ({
  ready: <Chip tone="success" size="sm">리포트 완료</Chip>,
  'in-progress': <Chip tone="info" size="sm">대화 진행 중</Chip>,
  'not-started': <Chip tone="neutral" size="sm">미시작</Chip>,
}[s]);

// ────────────────────────────────────────────────────────
// Sidebar
// ────────────────────────────────────────────────────────
function TeacherSidebar({ activeId, onChange, capacity }) {
  return (
    <aside style={{
      width: 240, flexShrink: 0,
      background: 'var(--bg-surface)',
      borderRight: '1px solid var(--line-subtle)',
      display: 'flex', flexDirection: 'column',
      padding: '20px 12px 16px',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 8px 20px' }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--brand-500)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <IcCompass size={18}/>
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)', letterSpacing: '-0.3px' }}>진로나침반</div>
          <div style={{ fontSize: 10, color: 'var(--fg-subtle)' }}>교사용</div>
        </div>
      </div>

      {/* Capacity card */}
      <div style={{
        margin: '0 0 16px',
        padding: 14, borderRadius: 12,
        background: 'linear-gradient(135deg, #EBF4FF 0%, #F4ECFF 100%)',
        border: '1px solid rgba(49,130,246,0.08)',
      }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--brand-600)', marginBottom: 4 }}>학급 정원</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 6 }}>
          <span className="num" style={{ fontSize: 20, fontWeight: 700, color: 'var(--fg-strong)' }}>{capacity}</span>
          <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>/30명</span>
        </div>
        <div style={{ height: 4, background: 'rgba(255,255,255,0.6)', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{ width: `${(capacity / 30) * 100}%`, height: '100%', background: 'var(--brand-500)' }}/>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {TEACHER_NAV.map(it => {
          const active = activeId === it.id;
          const tourAttr = {
            'classroom': 'teacher-nav-classroom',
            'students': 'teacher-nav-students',
            'completion': 'teacher-nav-completion',
            'counseling': 'teacher-nav-counseling',
            'messages': 'teacher-nav-messages',
            'calendar': 'teacher-nav-calendar',
          }[it.id];
          return (
            <button key={it.id} data-tour={tourAttr} onClick={() => onChange(it.id)} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px', border: 'none', borderRadius: 10,
              background: active ? 'var(--brand-50)' : 'transparent',
              color: active ? 'var(--brand-600)' : 'var(--fg-default)',
              fontSize: 14, fontWeight: active ? 700 : 500,
              cursor: 'pointer', textAlign: 'left', width: '100%',
              transition: 'all var(--t-fast) var(--ease-std)',
            }}>
              {React.cloneElement(it.icon, { size: 18 })}
              <span>{it.label}</span>
            </button>
          );
        })}
      </nav>

      <div style={{ flex: 1 }}/>
      {/* Trial chip + profile */}
      <div style={{ padding: '12px 8px 0', borderTop: '1px solid var(--line-subtle)' }}>
        <SidebarUserMenu name="이지원 선생님" sub="한빛고 · 2-3" avatar="이" onProfile={() => onChange && onChange('profile')}/>
      </div>
    </aside>
  );
}

function TeacherTopbar({ title, subtitle, openNotif, action, help }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '16px 28px',
      borderBottom: '1px solid var(--line-subtle)',
      background: 'var(--bg-surface)',
    }}>
      <div>
        <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--fg-strong)', letterSpacing: '-0.4px' }} className="kr-heading">{title}</div>
        {subtitle && <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 2 }} className="kr-heading">{subtitle}</div>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {action}
        {help && typeof HelpButton !== 'undefined' && <HelpButton pageId={help}/>}
        <Chip tone="info" size="md" leading={<IcSparkles size={11}/>}>무료 체험 18일 남음</Chip>
        <IconButton data-tour="teacher-bell" icon={<IcBell size={20}/>} onClick={openNotif} badge={3} ariaLabel="알림"/>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// SCREEN: Teacher Dashboard
// ────────────────────────────────────────────────────────
function TeacherDashboard({ go, openNotif }) {
  const [trendMode, setTrendMode] = React.useState('avg');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TeacherTopbar help="teacher-dashboard" title="좋은 아침이에요, 이지원 선생님" subtitle="오늘 학급에서 주목할 일 3가지를 정리했어요." openNotif={openNotif}/>
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: 28, background: 'var(--bg-canvas)' }}>
        {/* KPI row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
          <MetricCard label="총 학생" value="18" hint="2-3반" icon={<IcUsers size={16}/>}/>
          <MetricCard label="이번 주 활동" value="12명" delta="활성" deltaTone="success" icon={<IcZap size={16}/>}/>
          <MetricCard label="상담 요청" value="3건" delta="신규 2" deltaTone="warning" icon={<IcMessage size={16}/>}/>
          <MetricCard label="평균 성적 변화" value="+1.2점" delta="↗︎ 학급 추세" deltaTone="success" icon={<IcChart size={16}/>}/>
        </div>

        {/* Two-column main */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
          {/* Left: focus students */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <SectionCard
              title="오늘 주목할 학생"
              subtitle="성적 변화, 상담 요청, 학습 정체를 종합한 우선순위"
              action={<Button variant="ghost" size="sm" trailing={<IcChevronRight size={14}/>} onClick={() => go('students')}>전체 보기</Button>}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { name: '박민호', why: '수학 점수 -8점, 학습 진도 25%', tone: 'danger', signal: 'down' },
                  { name: '이서연', why: '상담 요청 · AI 리포트 대기', tone: 'warning', signal: 'up' },
                  { name: '정현우', why: '꾸준한 상승, 학습 변화 시도 중', tone: 'success', signal: 'up' },
                ].map((s, i) => (
                  <div key={i} onClick={() => go('student-detail')} style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: 14, borderRadius: 12, cursor: 'pointer',
                    border: '1px solid var(--line-subtle)',
                    background: 'var(--bg-surface)',
                  }}>
                    <Avatar name={s.name.slice(0,1)} size={40}/>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{s.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--fg-muted)' }} className="kr-heading">{s.why}</div>
                    </div>
                    <Chip tone={s.tone} size="sm">우선</Chip>
                    <IcChevronRight size={16} color="var(--fg-subtle)"/>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard
              title="학급 성적 추이"
              action={<Tabs items={[{id:'avg',label:'평균'},{id:'sub',label:'과목별'}]} activeId={trendMode} onChange={setTrendMode}/>}
            >
              <ClassTrendChart mode={trendMode}/>
            </SectionCard>
          </div>

          {/* Right: classroom + recent activity */}
      {/* Recent activity + Risk signals */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Card padding={18} style={{ background: 'linear-gradient(135deg, #3182F6 0%, #1957C2 100%)', color: '#fff' }}>
              <div style={{ fontSize: 12, opacity: 0.85, marginBottom: 6 }}>학급 초대코드</div>
              <div className="num" style={{ fontSize: 28, fontWeight: 800, letterSpacing: '4px' }}>H8 K4 9P</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <button style={{ flex: 1, padding: '8px 0', border: 'none', borderRadius: 10, background: 'rgba(255,255,255,0.18)', color: '#fff', fontSize: 12, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                  <IcCopy size={13}/> 복사
                </button>
                <button onClick={() => go('classroom')} style={{ flex: 1, padding: '8px 0', border: 'none', borderRadius: 10, background: '#fff', color: 'var(--brand-600)', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>학급 보기</button>
              </div>
            </Card>

            <RiskSignalsCard onOpenStudent={() => go('student-detail')}/>

            <SectionCard title="최근 활동" padding={18}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { t: '김지훈 AI 상담 5회 진행', d: '10분 전', tone: 'brand' },
                  { t: '박민호 5월 성적 입력', d: '1시간 전', tone: 'success' },
                  { t: '이서연 상담 요청', d: '2시간 전', tone: 'warning' },
                  { t: '최유진 학습 7/8 완료', d: '오늘 오전', tone: 'mint' },
                ].map((a, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: `var(--${a.tone === 'brand' ? 'brand-500' : a.tone === 'success' ? 'success' : a.tone === 'warning' ? 'warning' : 'accent-mint'})`, marginTop: 6 }}/>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, color: 'var(--fg-strong)', fontWeight: 500 }} className="kr-heading">{a.t}</div>
                      <div style={{ fontSize: 11, color: 'var(--fg-subtle)', marginTop: 2 }}>{a.d}</div>
                    </div>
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

function ClassTrendChart({ mode = 'avg' }) {
  const exams = ['3월 모의', '1학기 중간', '5월 모의', '1학기 기말', '9월 모의'];
  const SUBJECTS = [
    { label: '국어', color: '#3182F6', data: [82, 84, 85, 86, 88] },
    { label: '수학', color: '#7B61FF', data: [76, 79, 78, 80, 83] },
    { label: '영어', color: '#00B894', data: [84, 85, 87, 86, 88] },
    { label: '사회', color: '#F5A623', data: [88, 87, 90, 89, 91] },
    { label: '과학', color: '#E5484D', data: [72, 74, 71, 75, 77] },
  ];
  const AVG = [{ label: '학급 평균', color: '#3182F6', data: [80.1, 81.4, 82.0, 81.6, 82.8] }];
  const [picked, setPicked] = React.useState('전체'); // 전체 | subject label (sub mode)
  const lines = mode === 'avg' ? AVG : (picked === '전체' ? SUBJECTS : SUBJECTS.filter(s => s.label === picked));
  const w = 720, h = 300, pad = 26, max = 95, min = 65;
  const xFor = (i) => pad + (i * (w - pad * 2)) / (exams.length - 1);
  const yFor = (v) => h - pad - ((v - min) / (max - min)) * (h - pad * 2 - 18);
  return (
    <div>
      {mode === 'sub' && (
        <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
          {['전체', ...SUBJECTS.map(s => s.label)].map(lbl => {
            const on = picked === lbl;
            const col = lbl === '전체' ? 'var(--brand-500)' : SUBJECTS.find(s => s.label === lbl).color;
            return (
              <button key={lbl} onClick={() => setPicked(lbl)} style={{
                display: 'flex', alignItems: 'center', gap: 5, padding: '6px 12px', borderRadius: 999, cursor: 'pointer',
                border: `1.5px solid ${on ? col : 'var(--line-strong)'}`,
                background: on ? col : 'var(--bg-surface)', color: on ? '#fff' : 'var(--fg-default)',
                fontSize: 12.5, fontWeight: 700,
              }}>
                {lbl !== '전체' && <span style={{ width: 8, height: 8, borderRadius: '50%', background: on ? '#fff' : SUBJECTS.find(s => s.label === lbl).color }}/>}
                {lbl}
              </button>
            );
          })}
        </div>
      )}
      <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 300 }}>
        <defs>
          <linearGradient id="cls" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#3182F6" stopOpacity="0.2"/>
            <stop offset="100%" stopColor="#3182F6" stopOpacity="0"/>
          </linearGradient>
        </defs>
        {[0,1,2,3,4].map(i => {
          const y = pad + ((h-pad*2-22)/4)*i;
          return <line key={i} x1={pad} x2={w-pad} y1={y} y2={y} stroke="#E5E8EB" strokeDasharray="2 4"/>;
        })}
        {mode === 'avg' && (() => {
          const ys = AVG[0].data.map(yFor); const xs = exams.map((_, i) => xFor(i));
          const line = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${x},${ys[i]}`).join(' ');
          return <><path d={`${line} L${xs[xs.length-1]},${h-pad} L${xs[0]},${h-pad} Z`} fill="url(#cls)"/><path d={line} fill="none" stroke="#3182F6" strokeWidth="3" strokeLinecap="round"/>{xs.map((x, i) => <g key={i}><circle cx={x} cy={ys[i]} r="5.5" fill="#fff" stroke="#3182F6" strokeWidth="3"/><text x={x} y={ys[i]-16} textAnchor="middle" fontSize="15" fontWeight="700" fill="#3182F6">{AVG[0].data[i]}</text></g>)}</>;
        })()}
        {mode === 'sub' && lines.map((ln, li) => {
          const xs = exams.map((_, i) => xFor(i)); const ys = ln.data.map(yFor);
          const line = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${x},${ys[i]}`).join(' ');
          const solo = picked !== '전체';
          return <g key={li}><path d={line} fill="none" stroke={ln.color} strokeWidth={solo ? 3 : 2.5} strokeLinecap="round"/>{xs.map((x, i) => <g key={i}><circle cx={x} cy={ys[i]} r={solo ? 5.5 : 4.5} fill="#fff" stroke={ln.color} strokeWidth={solo ? 3 : 2}/>{solo && <text x={x} y={ys[i]-16} textAnchor="middle" fontSize="15" fontWeight="700" fill={ln.color}>{ln.data[i]}</text>}</g>)}</g>;
        })}
        {exams.map((m, i) => <text key={m} x={xFor(i)} y={h-5} textAnchor="middle" fontSize="13.5" fill="#6B7684">{m}</text>)}
      </svg>
      {mode === 'sub' && picked === '전체' && (
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', padding: '6px 0 2px', flexWrap: 'wrap' }}>
          {SUBJECTS.map(ln => <span key={ln.label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--fg-muted)' }}><span style={{ width: 10, height: 3, borderRadius: 2, background: ln.color }}/>{ln.label}</span>)}
        </div>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────
// SCREEN: Classroom + Invite Code
// ────────────────────────────────────────────────────────
function TeacherClassroom({ go, openNotif }) {
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TeacherTopbar help="teacher-classroom" title="우리 학급" subtitle="한빛고등학교 2학년 3반 · 18/30명" openNotif={openNotif}/>
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: 28, background: 'var(--bg-canvas)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16, marginBottom: 16 }}>
          {/* Invite code panel */}
          <Card padding={28} style={{
            background: 'linear-gradient(135deg, #3182F6 0%, #1957C2 100%)', color: '#fff',
          }}>
            <Chip tone="brand" size="sm" style={{ background: 'rgba(255,255,255,0.18)', color: '#fff' }}>학급 초대코드</Chip>
            <div className="num" style={{ fontSize: 56, fontWeight: 800, letterSpacing: '8px', marginTop: 16, fontFamily: 'var(--font-num)' }}>
              H8K4 9P
            </div>
            <div style={{ fontSize: 13, opacity: 0.85, marginTop: 8 }} className="kr-heading">
              학생이 회원가입 시 이 코드를 입력하면 자동으로 학급에 참여돼요.
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              <Button variant="primary" size="md" leading={<IcCopy size={14}/>} style={{ background: '#fff', color: 'var(--brand-600)' }} onClick={() => copyToast('H8K49P', '초대코드를 복사했어요')}>
                코드 복사
              </Button>
              <Button variant="ghost" size="md" leading={<IcRefresh size={14}/>} style={{ background: 'rgba(255,255,255,0.18)', color: '#fff' }} onClick={() => setConfirmOpen(true)}>
                코드 재발급
              </Button>
            </div>
            <div style={{ marginTop: 20, padding: 14, background: 'rgba(255,255,255,0.12)', borderRadius: 12, fontSize: 12, lineHeight: 1.55 }} className="kr-heading">
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4, fontWeight: 700 }}><IcInfo size={13}/> 무료 체험 중에는 초대코드를 사용할 수 있어요.</span>
              체험이 끝나면 교사 플랜 결제가 필요해요. 결제 후 코드는 자동으로 다시 활성화돼요.
            </div>
          </Card>

          {/* Capacity card */}
          <Card padding={24}>
            <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginBottom: 12 }}>학급 정원</div>
            <div style={{ position: 'relative', width: 160, height: 160, margin: '0 auto' }}>
              <svg width="160" height="160" viewBox="0 0 160 160">
                <circle cx="80" cy="80" r="68" fill="none" stroke="#E5E8EB" strokeWidth="12"/>
                <circle cx="80" cy="80" r="68" fill="none" stroke="#3182F6" strokeWidth="12"
                  strokeDasharray={`${(18/30) * 2 * Math.PI * 68} ${2 * Math.PI * 68}`}
                  strokeLinecap="round"
                  transform="rotate(-90 80 80)"/>
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div className="num" style={{ fontSize: 38, fontWeight: 800, color: 'var(--fg-strong)', letterSpacing: '-1px' }}>18</div>
                <div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>/30명</div>
              </div>
            </div>
            <div style={{
              padding: 12, background: 'var(--brand-50)', borderRadius: 10,
              fontSize: 12, color: 'var(--brand-600)', marginTop: 16, textAlign: 'center',
            }} className="kr-heading">
              최대 30명까지 초대할 수 있어요. 현재 12자리 남았어요.
            </div>
          </Card>
        </div>

        {/* Recent joins */}
        <SectionCard title="최근 참여" action={<Button variant="ghost" size="sm" onClick={() => go('students')} trailing={<IcChevronRight size={14}/>}>전체 학생 보기</Button>}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {TEACHER_STUDENTS.slice(0, 6).map(s => (
              <div key={s.id} style={{
                padding: 14, border: '1px solid var(--line-subtle)', borderRadius: 12,
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <Avatar name={s.name.slice(0,1)} size={36}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{s.lastActivity} 활동</div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
      <ConfirmDialog
        open={confirmOpen}
        title="초대코드를 재발급할까요?"
        body="기존 코드는 즉시 비활성화돼요. 이미 가입한 학생은 영향이 없어요."
        confirmLabel="재발급"
        onConfirm={() => setConfirmOpen(false)}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}

// ────────────────────────────────────────────────────────
// SCREEN: Students list
// ────────────────────────────────────────────────────────
function TeacherStudents({ go, openNotif }) {
  const [q, setQ] = React.useState('');
  const [filter, setFilter] = React.useState('all');
  const [registerOpen, setRegisterOpen] = React.useState(false);
  const [extraStudents, setExtraStudents] = React.useState([]);
  // Wired to the (mock) API layer so loading/error/empty states actually trigger.
  const studentsQuery = useApi(() => mockApi.teacherStudents(), []);
  const allStudents = [...extraStudents, ...(studentsQuery.data || [])];
  const registerStudent = (st) => {
    setExtraStudents(prev => [{
      id: 's' + Date.now(), name: st.name, grade: st.grade,
      score: null, delta: '신규', aiStatus: 'not-started',
      studyDone: 0, studyTotal: 8, lastActivity: '방금 등록', request: false,
      selfStudy: null, needsCounseling: false, isNew: true,
    }, ...prev]);
    setRegisterOpen(false);
    showToast(`${st.name} 학생을 등록했어요`, 'success');
  };
  const filtered = allStudents.filter(s => {
    if (!s.name.includes(q)) return false;
    if (filter === 'all') return true;
    if (filter === 'request') return s.request;
    if (filter === 'ai') return s.aiStatus === 'ready';
    if (filter === 'risk') return (s.delta || '').startsWith('-');
    if (filter === 'studying') return s.selfStudy && s.selfStudy.active;
    if (filter === 'needs-counseling') return s.needsCounseling;
    return true;
  });
  const studyingCount = allStudents.filter(s => s.selfStudy && s.selfStudy.active).length;
  const needsCounselingCount = allStudents.filter(s => s.needsCounseling).length;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TeacherTopbar
        help="teacher-students" title="학생 관리"
        subtitle={`2학년 3반 ${allStudents.length}명 · 검색과 필터로 빠르게 찾으세요`}
        openNotif={openNotif}
        action={<>
          <Button variant="outline" size="sm" leading={<IcDownload size={14}/>} onClick={() => exportReportPDF('2학년 3반 학생 리포트', ['이름','최근 평균','변화','AI 리포트','학습 진도','마지막 활동'], filtered.map(s => [s.name, s.score, s.delta, ({ ready: '완료', 'in-progress': '진행 중', 'not-started': '미시작' })[s.aiStatus] || '-', `${s.studyDone}/${s.studyTotal}`, s.lastActivity]), { '학급': '한빛고 2-3' })}>리포트 내보내기</Button>
          <Button variant="primary" size="sm" leading={<IcPlus size={14}/>} onClick={() => setRegisterOpen(true)}>학생 등록</Button>
        </>}
      />
      <div style={{ padding: '20px 28px 12px', display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-canvas)', flexWrap: 'wrap' }}>
        <TextInput value={q} onChange={setQ} placeholder="학생 이름으로 검색" leading={<IcSearch size={16}/>} style={{ flex: 1, minWidth: 240, height: 44 }}/>
        <Tabs items={[
          { id: 'all', label: '전체 18' },
          { id: 'studying', label: `자습 중 ${studyingCount}` },
          { id: 'needs-counseling', label: `상담 필요 ${needsCounselingCount}` },
          { id: 'request', label: '상담요청 2' },
          { id: 'ai', label: 'AI 완료 3' },
          { id: 'risk', label: '주의 2' },
        ]} activeId={filter} onChange={setFilter}/>
      </div>
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: '0 28px 28px', background: 'var(--bg-canvas)' }}>
        {studentsQuery.loading ? (
          <Card padding={16}><div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>{[0,1,2,3,4].map(i => <Skeleton key={i} height={56} radius={12}/>)}</div></Card>
        ) : studentsQuery.error ? (
          <Card padding={8}><ErrorState title="학생 목록을 불러오지 못했어요" body={studentsQuery.error.message} onRetry={studentsQuery.refetch}/></Card>
        ) : allStudents.length === 0 ? (
          <Card padding={8}><EmptyState icon={<IcUsers size={24}/>} title="아직 학생이 없어요" body="학급 초대코드를 공유해 첫 학생을 초대해보세요." action={<Button variant="primary" size="sm" leading={<IcCopy size={14}/>}>초대코드 복사</Button>}/></Card>
        ) : filtered.length === 0 ? (
          <Card padding={8}><EmptyState icon={<IcSearch size={24}/>} title="검색 결과가 없어요" body="다른 이름이나 필터를 시도해보세요."/></Card>
        ) : (
        <Card padding={0} style={{ minWidth: 720 }}>
          {/* Header */}
          <div style={{
            display: 'grid', gridTemplateColumns: '2fr 1.2fr 1.4fr 1.2fr 1.4fr 36px',
            padding: '12px 20px', fontSize: 12, fontWeight: 700, color: 'var(--fg-muted)',
            borderBottom: '1px solid var(--line-subtle)',
          }}>
            <span>학생</span>
            <span>최근 성적</span>
            <span>AI 리포트</span>
            <span>학습 진도</span>
            <span>자습 / 상태</span>
            <span/>
          </div>
          {filtered.map((s, i) => (
            <div key={s.id} onClick={() => go('student-detail')} style={{
              display: 'grid', gridTemplateColumns: '2fr 1.2fr 1.4fr 1.2fr 1.4fr 36px',
              padding: '14px 20px', alignItems: 'center',
              borderBottom: i < filtered.length - 1 ? '1px solid var(--line-subtle)' : 'none',
              cursor: 'pointer', transition: 'background 120ms',
              gap: 8,
            }} onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-muted)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ position: 'relative' }}>
                  <Avatar name={s.name.slice(0,1)} size={36}/>
                  {s.selfStudy && s.selfStudy.active && (
                    <span style={{
                      position: 'absolute', bottom: -2, right: -2, width: 12, height: 12, borderRadius: '50%',
                      background: 'var(--success)', border: '2px solid var(--bg-surface)',
                      animation: 'pulse 1.6s ease-in-out infinite',
                    }}/>
                  )}
                  <style>{`@keyframes pulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(21,128,61,0.5); } 50% { box-shadow: 0 0 0 4px rgba(21,128,61,0); } }`}</style>
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)', display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    {s.name}
                    {s.request && <Chip tone="warning" size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>상담요청</Chip>}
                    {s.needsCounseling && !s.request && <Chip tone="danger" size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>상담 필요</Chip>}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>
                    {s.grade}
                    {s.goalChanged && <> · <span style={{ color: 'var(--warning)', fontWeight: 600 }}>목표 변경</span></>}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {s.score == null ? (
                  <span style={{ fontSize: 12, color: 'var(--fg-subtle)' }}>미입력</span>
                ) : (
                  <>
                    <span className="num" style={{ fontSize: 15, fontWeight: 700, color: 'var(--fg-strong)' }}>{s.score}</span>
                    <Chip tone={(s.delta||'').startsWith('+') ? 'success' : (s.delta||'').startsWith('-') ? 'danger' : 'neutral'} size="sm">{s.delta}</Chip>
                  </>
                )}
              </div>
              <div>{aiBadge(s.aiStatus)}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <ProgressBar value={s.studyDone} max={s.studyTotal} height={5}/>
                <span className="num" style={{ fontSize: 11, color: 'var(--fg-muted)', minWidth: 28, textAlign: 'right' }}>{s.studyDone}/{s.studyTotal}</span>
              </div>
              <div>
                {s.selfStudy && s.selfStudy.active ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Chip tone="success" size="sm" leading={<span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }}/>}>자습 중 · {s.selfStudy.subject}</Chip>
                    <span className="num" style={{ fontSize: 10, color: 'var(--fg-muted)' }}>{s.selfStudy.minutes}/{s.selfStudy.total}분</span>
                  </div>
                ) : (
                  <span style={{ fontSize: 11, color: 'var(--fg-subtle)' }}>{s.selfStudy?.lastEndedAt ? `자습 종료 ${s.selfStudy.lastEndedAt}` : s.lastActivity}</span>
                )}
              </div>
              <IcChevronRight size={16} color="var(--fg-subtle)"/>
            </div>
          ))}
        </Card>
        )}
      </div>
      {registerOpen && <StudentRegisterDialog onSave={registerStudent} onClose={() => setRegisterOpen(false)}/>}
    </div>
  );
}

// Teacher manually registers a student into the classroom.
function StudentRegisterDialog({ onSave, onClose }) {
  const trapRef = useFocusTrap(true, onClose);
  const [name, setName] = React.useState('');
  const [grade, setGrade] = React.useState('2-3');
  const [method, setMethod] = React.useState('invite'); // invite | direct
  const [err, setErr] = React.useState('');
  const save = () => {
    if (!name.trim()) { setErr('학생 이름을 입력해주세요'); return; }
    onSave({ name: name.trim(), grade });
  };
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(17,24,39,0.55)' }}/>
      <div ref={trapRef} role="dialog" aria-modal="true" aria-label="학생 등록" style={{
        position: 'relative', width: 'min(440px, 100%)', background: 'var(--bg-elevated)',
        borderRadius: 20, padding: 24, boxShadow: 'var(--shadow-pop)', animation: 'sheetIn 320ms var(--ease-toss)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--fg-strong)' }}>학생 등록</div>
            <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>한빛고 2학년 3반 · 18/30명</div>
          </div>
          <IconButton icon={<IcX size={20}/>} onClick={onClose} ariaLabel="닫기"/>
        </div>

        {/* method toggle */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {[
            { id: 'invite', label: '초대코드 공유', sub: '학생이 직접 가입' },
            { id: 'direct', label: '직접 등록', sub: '교사가 임의 추가' },
          ].map(m => (
            <button key={m.id} onClick={() => setMethod(m.id)} style={{
              flex: 1, padding: '12px 14px', borderRadius: 12, cursor: 'pointer', textAlign: 'left',
              border: '1px solid', borderColor: method === m.id ? 'var(--brand-500)' : 'var(--line-strong)',
              background: method === m.id ? 'var(--brand-50)' : 'var(--bg-surface)',
            }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: method === m.id ? 'var(--brand-600)' : 'var(--fg-strong)' }}>{m.label}</div>
              <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginTop: 2 }}>{m.sub}</div>
            </button>
          ))}
        </div>

        {method === 'invite' ? (
          <div style={{ padding: 18, background: 'linear-gradient(135deg, #3182F6 0%, #1957C2 100%)', borderRadius: 14, color: '#fff', textAlign: 'center', marginBottom: 16 }}>
            <div style={{ fontSize: 12, opacity: 0.85, marginBottom: 6 }}>이 코드를 학생에게 공유하세요</div>
            <div className="num" style={{ fontSize: 32, fontWeight: 800, letterSpacing: '6px' }}>H8K4 9P</div>
            <Button variant="primary" size="sm" leading={<IcCopy size={13}/>} style={{ background: '#fff', color: 'var(--brand-600)', marginTop: 12 }} onClick={() => copyToast('H8K49P', '초대코드를 복사했어요')}>코드 복사</Button>
          </div>
        ) : (
          <>
            <FormField label="학생 이름" required style={{ marginBottom: 12 }}>
              <TextInput value={name} onChange={setName} placeholder="예) 김하늘" autoFocus/>
            </FormField>
            <FormField label="학년 / 반" style={{ marginBottom: 12 }}>
              <TextInput value={grade} onChange={setGrade} placeholder="예) 2-3"/>
            </FormField>
            {err && <div style={{ fontSize: 12, color: 'var(--danger)', marginBottom: 8 }}>{err}</div>}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '10px 12px', background: 'var(--bg-muted)', borderRadius: 10, fontSize: 12, color: 'var(--fg-muted)', marginBottom: 16, lineHeight: 1.5 }}>
              <IcInfo size={14} style={{ flexShrink: 0, marginTop: 1 }}/>
              <span className="kr-heading">직접 등록한 학생은 추후 본인 계정과 연결할 수 있어요. 등록 후 성적은 학생 상세 → 성적 탭에서 입력하세요.</span>
            </div>
          </>
        )}
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" full onClick={onClose}>닫기</Button>
          {method === 'direct' && <Button variant="primary" full onClick={save}>등록하기</Button>}
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// SCREEN: Student detail
// ────────────────────────────────────────────────────────
function TeacherStudentDetail({ go, openNotif }) {
  const [tab, setTab] = React.useState('overview');
  const [memoOpen, setMemoOpen] = React.useState(false);
  const [reportOpen, setReportOpen] = React.useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TeacherTopbar
        help="teacher-detail"
        title="김지훈"
        subtitle="한빛고 2-3 · 마지막 활동 오늘 오전"
        openNotif={openNotif}
        action={<>
          <Button variant="outline" size="sm" leading={<IcMessage size={14}/>} onClick={() => setMemoOpen(true)}>메모 남기기</Button>
          <Button variant="primary" size="sm" leading={<IcDoc size={14}/>} onClick={() => setReportOpen(true)}>리포트 보기</Button>
        </>}
      />
      <div style={{ padding: '0 28px', background: 'var(--bg-canvas)', borderBottom: '1px solid var(--line-subtle)' }}>
        <Tabs variant="underline" items={[
          { id: 'overview', label: '종합' },
          { id: 'career', label: '진로 흐름' },
          { id: 'ai-talk', label: 'AI 상담 내용' },
          { id: 'grades', label: '성적' },
          { id: 'report', label: 'AI 리포트' },
          { id: 'study', label: '학습' },
          { id: 'memo', label: '상담 메모' },
        ]} activeId={tab} onChange={setTab}/>
      </div>
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: 28, background: 'var(--bg-canvas)' }}>
        {tab === 'overview' && <StudentDetailOverview onOpenReport={() => setReportOpen(true)}/>}
        {tab === 'career' && <StudentDetailCareer/>}
        {tab === 'ai-talk' && <StudentAICounselingView studentName="김지훈"/>}
        {tab === 'grades' && <StudentDetailGrades studentName="김지훈"/>}
        {tab === 'report' && <StudentDetailReport onOpenReport={() => setReportOpen(true)}/>}
        {tab === 'study' && <StudentDetailStudy/>}
        {tab === 'memo' && <StudentDetailMemo/>}
      </div>

      {/* Memo bottom sheet */}
      {memoOpen && <MemoOverlay onClose={() => setMemoOpen(false)}/>}
      <ReportViewer open={reportOpen} onClose={() => setReportOpen(false)} forTeacher/>
    </div>
  );
}

function StudentDetailOverview() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* NEW: 30-second brief on top */}
        <CounselingBrief30s/>

        <Card padding={20}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>최근 평균</div>
              <div className="num" style={{ fontSize: 24, fontWeight: 700, color: 'var(--fg-strong)' }}>84.8</div>
              <Chip tone="success" size="sm" leading={<IcArrowUp size={10}/>}>+2.4</Chip>
            </div>
            <div>
              <div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>AI 상담</div>
              <div className="num" style={{ fontSize: 24, fontWeight: 700, color: 'var(--fg-strong)' }}>12<span style={{ fontSize: 13, color: 'var(--fg-muted)', fontWeight: 500 }}>회</span></div>
              <Chip tone="info" size="sm">1차 리포트 완료</Chip>
            </div>
            <div>
              <div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>이번 주 학습</div>
              <div className="num" style={{ fontSize: 24, fontWeight: 700, color: 'var(--fg-strong)' }}>5<span style={{ fontSize: 13, color: 'var(--fg-muted)', fontWeight: 500 }}>/8</span></div>
              <Chip tone="success" size="sm">진행 중</Chip>
            </div>
          </div>
        </Card>
        <SectionCard title="성적 추이" subtitle="최근 5회 모의고사">
          <ClassTrendChart/>
        </SectionCard>
        <SectionCard title="AI 진로 단서" subtitle="대화에서 반복적으로 보인 패턴">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {SIGNALS.map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <Chip tone={s.tone} size="sm">{s.tag}</Chip>
                <span style={{ fontSize: 13, color: 'var(--fg-default)', flex: 1 }} className="kr-heading">{s.text}</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <StrategyStatusCard status="forming" evidenceCount={9} lastUpdated="2026-05-16"/>
        <SectionCard title="목표">
          <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--fg-strong)' }} className="kr-heading">미디어 콘텐츠 디자이너</div>
          <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 4 }}>한국예술종합학교 영상이론과</div>
        </SectionCard>
        <SectionCard title="최근 메모" action={<Button variant="ghost" size="sm" trailing={<IcChevronRight size={14}/>}>전체</Button>}>
          <div style={{ padding: 14, background: 'var(--bg-muted)', borderRadius: 10 }}>
            <div style={{ fontSize: 11, color: 'var(--fg-subtle)', marginBottom: 4 }}>5월 13일</div>
            <div style={{ fontSize: 13, color: 'var(--fg-default)', lineHeight: 1.5 }} className="kr-heading">
              이번 주 영어 단어 진도가 좋아요. 모의고사 어법 부분도 다음 주에 같이 정리해봅시다.
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

function StudentDetailCareer() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <CareerTimeline/>
        <QuestionCardsList/>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <StrategyStatusCard status="forming" evidenceCount={9} lastUpdated="2026-05-16"/>
        <GoalHistory/>
      </div>
    </div>
  );
}

function StudentDetailGrades({ studentName = '김지훈' }) {
  const [year, setYear] = React.useState('all');
  const [inputOpen, setInputOpen] = React.useState(false);
  const addRecord = (rec) => {
    setInputOpen(false);
    showToast(`${rec.exam} 성적을 저장했어요`, 'success');
  };
  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <GradeYearTabs value={year} onChange={setYear}/>
      </div>
      <GradeHistoryView year={year} onYearChange={setYear} editable onAddGrade={() => setInputOpen(true)}/>
      {inputOpen && <GradeInputDialog studentName={studentName} onSave={addRecord} onClose={() => setInputOpen(false)}/>}
    </div>
  );
}

function GradeInputDialog({ studentName, onSave, onClose }) {
  const trapRef = useFocusTrap(true, onClose);
  const baseSubjects = ['국어', '수학', '영어', '사회', '과학'];
  const [exam, setExam] = React.useState('6월 모의고사');
  const [date, setDate] = React.useState('2026-06-05');
  const [scores, setScores] = React.useState({ 국어: '', 수학: '', 영어: '', 사회: '', 과학: '' });
  const [extras, setExtras] = React.useState([]); // { name, score }
  const [err, setErr] = React.useState('');

  const setScore = (s, v) => {
    if (v !== '' && (isNaN(+v) || +v < 0 || +v > 100)) return;
    setScores(p => ({ ...p, [s]: v }));
  };
  const addExtra = () => setExtras(e => [...e, { name: '', score: '' }]);
  const setExtra = (i, k, v) => { if (k === 'score' && v !== '' && (isNaN(+v) || +v < 0 || +v > 100)) return; setExtras(e => e.map((x, j) => j === i ? { ...x, [k]: v } : x)); };
  const removeExtra = (i) => setExtras(e => e.filter((_, j) => j !== i));
  const filled = baseSubjects.filter(s => scores[s] !== '').length + extras.filter(e => e.name.trim() && e.score !== '').length;
  const save = () => {
    if (!exam.trim()) { setErr('시험 이름을 입력해주세요'); return; }
    if (filled === 0) { setErr('한 과목 이상 점수를 입력해주세요'); return; }
    const rec = { exam: exam.trim(), date };
    baseSubjects.forEach(s => { if (scores[s] !== '') rec[s] = +scores[s]; });
    extras.forEach(e => { if (e.name.trim() && e.score !== '') rec[e.name.trim()] = +e.score; });
    onSave(rec);
  };

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(17,24,39,0.55)' }}/>
      <div ref={trapRef} role="dialog" aria-modal="true" aria-label="성적 입력" style={{
        position: 'relative', width: 'min(460px, 100%)', maxHeight: '90%', overflow: 'auto',
        background: 'var(--bg-elevated)', borderRadius: 20, padding: 24, boxShadow: 'var(--shadow-pop)',
        animation: 'sheetIn 320ms var(--ease-toss)',
      }} className="toss-scroll">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--fg-strong)' }}>성적 입력</div>
            <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>{studentName} 학생 · 교사 직접 입력</div>
          </div>
          <IconButton icon={<IcX size={20}/>} onClick={onClose} ariaLabel="닫기"/>
        </div>
        <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
          <FormField label="시험" required style={{ flex: 1.4 }}>
            <TextInput value={exam} onChange={setExam} placeholder="예) 6월 모의고사"/>
          </FormField>
          <FormField label="응시일" style={{ flex: 1 }}>
            <TextInput value={date} onChange={setDate} placeholder="2026-06-05"/>
          </FormField>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 8 }}>
          {baseSubjects.map(s => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-strong)', width: 48 }}>{s}</span>
              <div style={{ flex: 1 }}>
                <TextInput value={scores[s]} onChange={v => setScore(s, v)} placeholder="0 ~ 100" trailing={<span style={{ fontSize: 13, color: 'var(--fg-subtle)' }}>점</span>}/>
              </div>
            </div>
          ))}
          {extras.map((e, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 96 }}><TextInput value={e.name} onChange={v => setExtra(i, 'name', v)} placeholder="과목명" style={{ height: 52 }}/></div>
              <div style={{ flex: 1 }}><TextInput value={e.score} onChange={v => setExtra(i, 'score', v)} placeholder="0 ~ 100" trailing={<span style={{ fontSize: 13, color: 'var(--fg-subtle)' }}>점</span>}/></div>
              <button onClick={() => removeExtra(i)} style={{ background: 'transparent', border: 'none', color: 'var(--fg-subtle)', cursor: 'pointer', padding: 6 }}><IcX size={16}/></button>
            </div>
          ))}
        </div>
        <Button variant="brandSoft" size="sm" leading={<IcPlus size={13}/>} onClick={addExtra} style={{ marginBottom: 8 }}>기타 과목 추가</Button>
        {err && <div style={{ fontSize: 12, color: 'var(--danger)', marginBottom: 8 }}>{err}</div>}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: 'var(--brand-50)', borderRadius: 10, fontSize: 12, color: 'var(--brand-600)', margin: '8px 0 16px' }}>
          <IcInfo size={14}/><span className="kr-heading">입력한 성적은 학생에게도 공유돼요. 언제든 다시 수정할 수 있어요.</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" full onClick={onClose}>취소</Button>
          <Button variant="primary" full onClick={save}>저장 ({filled}/5)</Button>
        </div>
      </div>
    </div>
  );
}
function StudentDetailReport({ onOpenReport }) {
  return <SectionCard title="AI 진로 리포트" subtitle="학생이 공유한 1차 리포트"
    action={<Button variant="primary" size="sm" leading={<IcDoc size={14}/>} onClick={onOpenReport}>전체 리포트 보기</Button>}>
    <div style={{ fontSize: 14, color: 'var(--fg-default)', lineHeight: 1.6 }} className="kr-heading">
      영상 편집·시각적 흐름·타인의 반응에서 동기를 얻는 모습이 보여요. 콘텐츠 디자인, 영상 연출 쪽이 잠정 가설이에요.
    </div>
  </SectionCard>;
}
function StudentDetailStudy() {
  const items = [
    { t: '수학 II 미적분 5단원', sub: '수학', done: true },
    { t: '영어 단어 Day 14 (100개)', sub: '영어', done: true },
    { t: '국어 비문학 3지문', sub: '국어', done: true },
    { t: '사회 단원평가 7단원', sub: '사회', done: true },
    { t: '과학 화학 4단원 문제', sub: '과학', done: true },
    { t: '수학 모의고사 오답 정리', sub: '수학', done: false },
    { t: '영어 듣기 2회', sub: '영어', done: false },
    { t: '국어 문학 작품 정리', sub: '국어', done: false },
  ];
  const done = items.filter(i => i.done).length;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Card padding={20}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--fg-strong)' }}>이번 주 학습 진도</span>
          <Chip tone="info" size="sm">{done}/{items.length}</Chip>
        </div>
        <ProgressBar value={done} max={items.length} height={8}/>
        <div style={{ display: 'flex', gap: 16, marginTop: 14 }}>
          <div><div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>완료</div><div className="num" style={{ fontSize: 22, fontWeight: 800, color: 'var(--success)' }}>{done}</div></div>
          <div><div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>남음</div><div className="num" style={{ fontSize: 22, fontWeight: 800, color: 'var(--fg-strong)' }}>{items.length - done}</div></div>
          <div><div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>자습 누적</div><div className="num" style={{ fontSize: 22, fontWeight: 800, color: 'var(--brand-600)' }}>8.4h</div></div>
        </div>
      </Card>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <SectionCard title="완료한 학습" subtitle={`${done}개`}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {items.filter(i => i.done).map((it, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: 'var(--success-bg)', borderRadius: 10 }}>
                <IcCheckCircle size={16} color="var(--success)"/>
                <span style={{ fontSize: 13, color: 'var(--fg-default)', flex: 1, textDecoration: 'line-through' }} className="kr-heading">{it.t}</span>
                <Chip tone="neutral" size="sm">{it.sub}</Chip>
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="남은 학습" subtitle={`${items.length - done}개`}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {items.filter(i => !i.done).map((it, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: 'var(--bg-muted)', borderRadius: 10 }}>
                <span style={{ width: 16, height: 16, borderRadius: 999, border: '1.5px dashed var(--fg-subtle)', flexShrink: 0 }}/>
                <span style={{ fontSize: 13, color: 'var(--fg-strong)', flex: 1 }} className="kr-heading">{it.t}</span>
                <Chip tone="warning" size="sm">{it.sub}</Chip>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
function StudentDetailMemo() {
  return (
    <Card padding={0}>
      {[
        { d: '5월 13일', t: '이번 주 영어 단어 진도가 좋아요. 모의고사 어법 부분도 다음 주에 같이 정리해봅시다.', visible: true },
        { d: '5월 6일', t: '수학 내신 점수가 흔들렸어요. 부족한 단원 같이 보면 좋겠습니다.', visible: true },
        { d: '4월 28일', t: '학부모 상담 메모: 가정 학습 시간 부족함. 6월 모의고사 전까지 모니터링.', visible: false },
      ].map((m, i, arr) => (
        <div key={i} style={{ padding: 20, borderBottom: i < arr.length-1 ? '1px solid var(--line-subtle)' : 'none' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: 12, color: 'var(--fg-muted)' }}>{m.d}</span>
            <Chip tone={m.visible ? 'success' : 'neutral'} size="sm">{m.visible ? '학생 공개' : '비공개'}</Chip>
          </div>
          <div style={{ fontSize: 14, color: 'var(--fg-default)', lineHeight: 1.5 }} className="kr-heading">{m.t}</div>
        </div>
      ))}
    </Card>
  );
}

function MemoOverlay({ onClose, pickStudent }) {
  const [text, setText] = React.useState('');
  const [visible, setVisible] = React.useState(true);
  const [student, setStudent] = React.useState(pickStudent ? '' : '김지훈');
  const [q, setQ] = React.useState('');
  const trapRef = useFocusTrap(true, onClose);
  const roster = (typeof TEACHER_STUDENTS !== 'undefined' ? TEACHER_STUDENTS : []).filter(s => s.name.includes(q));
  const canSave = student && text.trim();
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(17,24,39,0.45)' }}/>
      <div ref={trapRef} role="dialog" aria-modal="true" aria-label="상담 메모" style={{
        position: 'relative', width: 480, maxWidth: '94%', maxHeight: '90%', overflow: 'auto', background: 'var(--bg-elevated)',
        borderRadius: 20, padding: 24, boxShadow: 'var(--shadow-pop)',
      }} className="toss-scroll">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--fg-strong)' }}>{pickStudent ? '상담 기록 추가' : `${student} 상담 메모`}</div>
            <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>2학년 3반 · {new Date().toLocaleDateString('ko-KR')}</div>
          </div>
          <IconButton icon={<IcX size={20}/>} onClick={onClose} ariaLabel="닫기"/>
        </div>
        {pickStudent && (
          <FormField label="학생 선택" required style={{ marginBottom: 14 }}>
            <TextInput value={q} onChange={setQ} placeholder="학생 이름 검색" leading={<IcSearch size={16}/>} style={{ marginBottom: 8 }}/>
            <div style={{ maxHeight: 168, overflow: 'auto', border: '1px solid var(--line-subtle)', borderRadius: 12 }} className="toss-scroll">
              {roster.length === 0 ? <div style={{ padding: 18, textAlign: 'center', fontSize: 13, color: 'var(--fg-muted)' }}>학생을 찾을 수 없어요</div>
              : roster.map((s, i) => (
                <button key={s.id} onClick={() => setStudent(s.name)} style={{
                  display: 'flex', alignItems: 'center', gap: 10, width: '100%', textAlign: 'left',
                  padding: '10px 14px', border: 'none', cursor: 'pointer',
                  borderBottom: i < roster.length-1 ? '1px solid var(--line-subtle)' : 'none',
                  background: student === s.name ? 'var(--brand-50)' : 'transparent',
                }}>
                  <Avatar name={s.name[0]} size={30}/>
                  <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{s.name}</div><div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{s.grade}</div></div>
                  {student === s.name && <IcCheckCircle size={18} color="var(--brand-500)"/>}
                </button>
              ))}
            </div>
          </FormField>
        )}
        <Textarea value={text} onChange={setText} rows={6} placeholder={student ? `${student} 학생 상담 내용을 입력하세요` : '먼저 학생을 선택하세요'}/>
        <label style={{
          display: 'flex', alignItems: 'center', gap: 8, marginTop: 14,
          padding: 12, borderRadius: 10, background: 'var(--bg-muted)',
          cursor: 'pointer',
        }}>
          <input type="checkbox" checked={visible} onChange={(e) => setVisible(e.target.checked)} style={{ width: 16, height: 16, accentColor: 'var(--brand-500)' }}/>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-strong)' }}>학생에게 공개</div>
            <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>꺼두면 본인에게만 보여요</div>
          </div>
        </label>
        <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
          <Button variant="secondary" full onClick={onClose}>취소</Button>
          <Button variant="primary" full disabled={!canSave} onClick={() => { showToast(`${student} 상담 기록을 저장했어요`, 'success'); onClose(); }}>저장</Button>
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// SCREEN: Counseling (requests + memos)
// ────────────────────────────────────────────────────────
const COUNSELING_RECORDS = [
  { id: 'r1', student: '김지훈', date: '2026-05-13', type: '메모', visible: true, summary: '이번 주 영어 단어 진도가 좋음. 모의고사 어법 부분 다음 주 정리 합의.', tags: ['학습'] },
  { id: 'r2', student: '이서연', date: '2026-05-12', type: '대면 상담', visible: true, summary: '진로 방향(미디어 vs 경영) 고민. 5월 모의 결과 보고 재상담 약속.', tags: ['진로'] },
  { id: 'r3', student: '박민호', date: '2026-05-10', type: '메모', visible: false, summary: '학부모 상담: 가정 학습 시간 부족. 6월 모의 전까지 모니터링.', tags: ['학부모', '주의'] },
  { id: 'r4', student: '정현우', date: '2026-05-08', type: '대면 상담', visible: true, summary: '수학 학습법 점검. 오답노트 습관 제안, 2주 후 점검.', tags: ['학습'] },
  { id: 'r5', student: '김지훈', date: '2026-05-06', type: '메모', visible: true, summary: '수학 단원 격차 보강 합의.', tags: ['학습'] },
  { id: 'r6', student: '최유진', date: '2026-05-03', type: '전화 상담', visible: false, summary: '동아리·진로 연계 문의. 디자인 계열 자료 공유.', tags: ['진로'] },
];

function CounselingRecords() {
  const [q, setQ] = React.useState('');
  const [type, setType] = React.useState('all');
  const [memoOpen, setMemoOpen] = React.useState(false);
  const rows = COUNSELING_RECORDS.filter(r =>
    (r.student.includes(q) || r.summary.includes(q)) &&
    (type === 'all' || (type === 'memo' && r.type === '메모') || (type === 'session' && r.type !== '메모') || (type === 'hidden' && !r.visible))
  );
  return (
    <div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 14, flexWrap: 'wrap' }}>
        <TextInput value={q} onChange={setQ} placeholder="학생·내용 검색" leading={<IcSearch size={16}/>} style={{ flex: 1, minWidth: 200, height: 42 }}/>
        <Tabs items={[{id:'all',label:`전체 ${COUNSELING_RECORDS.length}`},{id:'memo',label:'메모'},{id:'session',label:'상담'},{id:'hidden',label:'비공개'}]} activeId={type} onChange={setType}/>
        <div style={{ flex: 1 }}/>
        <Button variant="outline" size="sm" leading={<IcDownload size={14}/>} onClick={() => notReady('상담 기록 내보내기')}>내보내기</Button>
        <Button variant="primary" size="sm" leading={<IcPlus size={14}/>} onClick={() => setMemoOpen(true)}>기록 추가</Button>
      </div>
      <Card padding={0}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr 3fr 1fr', padding: '12px 20px', fontSize: 11, fontWeight: 700, color: 'var(--fg-muted)', textTransform: 'uppercase', borderBottom: '1px solid var(--line-subtle)', minWidth: 720 }}>
          <span>학생</span><span>날짜</span><span>유형</span><span>요약</span><span>공개</span>
        </div>
        {rows.length === 0 ? (
          <EmptyState icon={<IcDoc size={22}/>} title="기록이 없어요" body="검색 조건을 바꾸거나 새 상담 기록을 추가해보세요."/>
        ) : rows.map((r, i) => (
          <div key={r.id} style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr 3fr 1fr', padding: '14px 20px', alignItems: 'center', fontSize: 13, borderBottom: i < rows.length-1 ? '1px solid var(--line-subtle)' : 'none', minWidth: 720 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Avatar name={r.student[0]} size={28}/><span style={{ fontWeight: 700, color: 'var(--fg-strong)' }}>{r.student}</span></div>
            <span className="num" style={{ color: 'var(--fg-muted)', fontSize: 12 }}>{r.date}</span>
            <span><Chip tone={r.type === '메모' ? 'neutral' : 'info'} size="sm">{r.type}</Chip></span>
            <span style={{ color: 'var(--fg-default)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} className="kr-heading">{r.summary}</span>
            <span>{r.visible ? <Chip tone="success" size="sm">학생 공개</Chip> : <Chip tone="neutral" size="sm">비공개</Chip>}</span>
          </div>
        ))}
      </Card>
      <div style={{ marginTop: 12, padding: 12, background: 'var(--info-bg)', borderRadius: 10, fontSize: 12, color: 'var(--brand-600)', display: 'flex', gap: 8, lineHeight: 1.5 }}>
        <IcShield size={14} style={{ flexShrink: 0, marginTop: 1 }}/>
        <span className="kr-heading">상담 기록은 담당 학생·교사만 열람할 수 있어요. 학생 공개로 설정한 메모만 학생에게 보여요. 모든 열람·수정은 감사 로그에 남아요.</span>
      </div>
      {memoOpen && <MemoOverlay pickStudent onClose={() => setMemoOpen(false)}/>}
    </div>
  );
}

// ────────────────────────────────────────────────────────
function TeacherCounseling({ go, openNotif }) {
  const [tab, setTab] = React.useState('requests');
  const [selectedStudent, setSelectedStudent] = React.useState('이서연');
  const [messageOpen, setMessageOpen] = React.useState(null);
  const [acceptedToast, setAcceptedToast] = React.useState(null);
  const REQUESTS = [
    { name: '이서연', why: '진로 방향 점검하고 싶어요. 5월 모의고사 결과 보고 같이 얘기해보고 싶습니다.', when: '오늘 14:20', urgent: false, slot: '5/22 14:00' },
    { name: '정현우', why: '수학 학습법이 잘 안 맞는 것 같아요. 한 번 상담 부탁드려요.', when: '오늘 10:05', urgent: false, slot: '5/24 10:00' },
    { name: '박민호', why: '성적이 떨어지고 있어서 걱정돼요. 시간 되실 때 부탁드립니다.', when: '어제', urgent: true, slot: '5/27 14:00' },
  ];
  const accept = (r) => {
    setAcceptedToast(`${r.name} 상담이 캘린더 ${r.slot}에 등록됐어요`);
    setTimeout(() => setAcceptedToast(null), 2400);
    setTimeout(() => go('calendar'), 800);
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TeacherTopbar help="teacher-counseling" title="상담 · 기록" subtitle="학생 상담 요청과 전체 학급 상담 기록을 관리해요" openNotif={openNotif}/>
      <div style={{ padding: '20px 28px 0', background: 'var(--bg-canvas)' }}>
        <Tabs items={[
          { id: 'requests', label: '상담 요청 3' },
          { id: 'memos', label: '상담 기록 관리' },
        ]} activeId={tab} onChange={setTab}/>
      </div>
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: 28, background: 'var(--bg-canvas)', position: 'relative' }}>
        {tab === 'requests' && (
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {REQUESTS.map((r, i) => {
              const isSelected = selectedStudent === r.name;
              return (
                <Card key={i} padding={20} onClick={() => setSelectedStudent(r.name)} hoverable style={{
                  border: isSelected ? '2px solid var(--brand-500)' : '1px solid var(--line-subtle)',
                  cursor: 'pointer',
                }}>
                  <div style={{ display: 'flex', gap: 16 }}>
                    <Avatar name={r.name.slice(0,1)} size={48}/>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--fg-strong)' }}>{r.name}</span>
                        {r.urgent && <Chip tone="danger" size="sm">긴급</Chip>}
                        {isSelected && <Chip tone="brand" size="sm">선택됨 · 추천 질문은 이 학생 기준</Chip>}
                        <span style={{ fontSize: 11, color: 'var(--fg-subtle)' }}>· {r.when}</span>
                      </div>
                      <div style={{ fontSize: 14, color: 'var(--fg-default)', lineHeight: 1.5, marginBottom: 8 }} className="kr-heading">{r.why}</div>
                      <div style={{ fontSize: 11, color: 'var(--brand-600)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <IcCalendar size={11}/> 희망 시간 <span className="num" style={{ fontWeight: 700 }}>{r.slot}</span>
                      </div>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <Button variant="primary" size="sm" onClick={(e) => { e.stopPropagation(); accept(r); }} leading={<IcCheck size={12}/>}>수락하고 일정 잡기</Button>
                        <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); setMessageOpen(r); }} leading={<IcMessage size={12}/>}>메시지 보내기</Button>
                        <Button variant="ghost" size="sm" style={{ color: 'var(--fg-muted)' }} onClick={(e) => e.stopPropagation()}>나중에</Button>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
            </div>
            <div>
              <SuggestedTeacherQuestions studentName={selectedStudent}/>
            </div>
          </div>
        )}
        {tab === 'memos' && <CounselingRecords/>}
        {acceptedToast && (
          <div style={{
            position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)',
            background: 'var(--fg-strong)', color: '#fff', padding: '12px 20px', borderRadius: 12,
            fontSize: 14, fontWeight: 600, zIndex: 10,
            boxShadow: 'var(--shadow-pop)', display: 'flex', alignItems: 'center', gap: 8,
            animation: 'sheetIn 240ms var(--ease-toss)',
          }}>
            <IcCheckCircle size={16} color="var(--success)"/>
            {acceptedToast}
          </div>
        )}
      </div>
      {messageOpen && <QuickMessageDialog student={messageOpen} onClose={() => setMessageOpen(null)}/>}
    </div>
  );
}

function QuickMessageDialog({ student, onClose }) {
  const [text, setText] = React.useState('');
  const trapRef = useFocusTrap(true, onClose);
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(17,24,39,0.55)' }}/>
      <div ref={trapRef} role="dialog" aria-modal="true" aria-label={`${student.name}님에게 메시지`} style={{ position: 'relative', width: 'min(440px, 100%)', background: 'var(--bg-elevated)', borderRadius: 20, padding: 24, boxShadow: 'var(--shadow-pop)', animation: 'sheetIn 320ms var(--ease-toss)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <Avatar name={student.name.slice(0,1)} size={40}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{student.name}님에게 메시지</div>
            <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>상담 요청에 대한 답변</div>
          </div>
          <IconButton icon={<IcX size={18}/>} onClick={onClose} ariaLabel="닫기"/>
        </div>
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 11, color: 'var(--fg-subtle)', marginBottom: 6 }}>빠른 답변</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {[
              '확인했어요. 다음 주 화요일 어떨까요?',
              '내일 점심시간에 잠깐 만날까요?',
              '먼저 메시지로 자세히 들려주세요',
            ].map(q => (
              <button key={q} onClick={() => setText(q)} style={{ padding: '6px 10px', border: '1px solid var(--line)', background: 'var(--bg-surface)', borderRadius: 8, fontSize: 11, color: 'var(--fg-default)', cursor: 'pointer' }} className="kr-heading">{q}</button>
            ))}
          </div>
        </div>
        <Textarea value={text} onChange={setText} rows={5} placeholder={`${student.name}님에게 보낼 메시지를 입력하세요`}/>
        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          <Button variant="secondary" full onClick={onClose}>취소</Button>
          <Button variant="primary" full disabled={!text.trim()} leading={<IcSend size={14}/>} onClick={onClose}>보내기</Button>
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// SCREEN: Notifications (teacher)
// ────────────────────────────────────────────────────────
function TeacherNotifications({ openNotif }) {
  const items = [
    { id: 'tn1', icon: <IcMessage/>, tone: 'warning', title: '박민호 학생이 상담을 요청했어요', body: '"성적이 떨어지고 있어서 걱정돼요…"', time: '12분 전', unread: true },
    { id: 'tn2', icon: <IcSparkles/>, tone: 'purple', title: '김지훈 학생의 AI 진로 리포트가 준비됐어요', body: '대화 12회 기반 1차 리포트', time: '2시간 전', unread: true },
    { id: 'tn3', icon: <IcChart/>, tone: 'info', title: '5월 모의고사 학급 평균 +1.2점', body: '지난 회차 대비 상승 추세예요', time: '어제', unread: true },
    { id: 'tn4', icon: <IcCheckCircle/>, tone: 'success', title: '학급 가입: 윤다은 학생', body: '초대코드를 통해 학급에 참여했어요', time: '2일 전', unread: false },
    { id: 'tn5', icon: <IcCreditCard/>, tone: 'neutral', title: '무료 체험이 시작됐어요', body: '5월 16일까지 모든 기능을 사용할 수 있어요', time: '5월 1일', unread: false },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TeacherTopbar title="알림" subtitle="실시간 학급 활동을 한 눈에 확인하세요" openNotif={openNotif} action={
        <Button variant="outline" size="sm">모두 읽음으로</Button>
      }/>
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: '20px 28px', background: 'var(--bg-canvas)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, fontSize: 12, color: 'var(--fg-subtle)' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--success)' }}/>
          실시간 연결됨 · 마지막 동기화 방금 전
        </div>
        <Card padding={0}>
          {items.map((n, i) => (
            <div key={n.id} style={{
              display: 'flex', alignItems: 'flex-start', gap: 14,
              padding: '16px 20px',
              borderBottom: i < items.length-1 ? '1px solid var(--line-subtle)' : 'none',
              background: n.unread ? 'rgba(49,130,246,0.025)' : 'transparent',
              cursor: 'pointer',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: `var(--${n.tone === 'brand' ? 'brand-50' : n.tone === 'purple' ? 'accent-purple-bg' : n.tone === 'success' ? 'success-bg' : n.tone === 'warning' ? 'warning-bg' : n.tone === 'info' ? 'info-bg' : 'neutral-bg'})`,
                color: `var(--${n.tone === 'brand' ? 'brand-500' : n.tone === 'purple' ? 'accent-purple' : n.tone === 'success' ? 'success' : n.tone === 'warning' ? 'warning' : n.tone === 'info' ? 'info' : 'neutral-fg'})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>{React.cloneElement(n.icon, { size: 18 })}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 4 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }} className="kr-heading">{n.title}</span>
                  <span style={{ fontSize: 11, color: 'var(--fg-subtle)', flexShrink: 0 }}>{n.time}</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.5 }} className="kr-heading">{n.body}</div>
              </div>
              {n.unread && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--brand-500)', marginTop: 14 }}/>}
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// SCREEN: Billing (teacher) — uses shared BillingScreen
// ────────────────────────────────────────────────────────
function TeacherBilling({ openNotif }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TeacherTopbar title="구독 및 결제" subtitle="무료 플랜으로 끊김 없이 운영하세요" openNotif={openNotif}/>
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', background: 'var(--bg-canvas)' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '20px 24px 28px' }}>
          <BillingScreen go={() => {}} role="teacher"/>
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// Main TeacherApp
// ────────────────────────────────────────────────────────
function TeacherApp({ initialScreen = 'dashboard' }) {
  const [screen, setScreen] = usePersistentScreen('teacher-web', initialScreen);
  const [notifOpen, setNotifOpen] = React.useState(false);
  const openNotif = () => setNotifOpen(true);
  const tour = useTour(TEACHER_TOUR_STEPS, 'teacher');
  React.useEffect(() => { try { if (window.__LIVE_MODE && localStorage.getItem('jinro:webtour:teacher')) tour.setPhase('done'); } catch (e) {} }, []);
  React.useEffect(() => { if (tour.phase === 'done') { try { localStorage.setItem('jinro:webtour:teacher', '1'); } catch (e) {} } }, [tour.phase]);
  return (
    <div style={{ display: 'flex', height: '100%', background: 'var(--bg-canvas)', position: 'relative' }}>
      <TeacherSidebar
        activeId={screen === 'student-detail' ? 'students' : screen}
        onChange={setScreen}
        capacity={18}
      />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {screen === 'dashboard' && <TeacherDashboard go={setScreen} openNotif={openNotif}/>}
        {screen === 'classroom' && <TeacherClassroom go={setScreen} openNotif={openNotif}/>}
        {screen === 'students' && <TeacherStudents go={setScreen} openNotif={openNotif}/>}
        {screen === 'student-detail' && <TeacherStudentDetail go={setScreen} openNotif={openNotif}/>}
        {screen === 'counseling' && <TeacherCounseling go={setScreen} openNotif={openNotif}/>}
        {screen === 'messages' && <TeacherMessages openNotif={openNotif} go={setScreen}/>}
        {screen === 'calendar' && <TeacherCalendar openNotif={openNotif} go={setScreen}/>}
        {screen === 'notifications' && <TeacherNotifications openNotif={openNotif}/>}
        {screen === 'billing' && <TeacherBilling openNotif={openNotif}/>}
        {screen === 'ai-view' && <TeacherAIView/>}
        {screen === 'completion' && <CompletionStatus go={setScreen}/>}
        {screen === 'consents' && <ConsentManagement go={setScreen} role="teacher"/>}
        {screen === 'announcements' && <AnnouncementsScreen role="teacher" variant="web"/>}
        {screen === 'profile' && <TeacherProfile go={setScreen} openNotif={openNotif}/>}
        {screen === 'teacher-info' && <TeacherInfoScreen go={setScreen}/>}
        {screen === 'settings-password' && <SettingsPassword back={() => setScreen('profile')}/>}
        {screen === 'settings-notifications' && <SettingsNotifications back={() => setScreen('profile')} role="teacher"/>}
        {screen === 'settings-terms' && <SettingsTerms back={() => setScreen('profile')}/>}
      </main>
      {notifOpen && <TeacherNotifPopover items={[
        { id: 'tn1', title: '박민호 상담 요청', body: '성적이 떨어지고 있어요…', time: '12분 전', unread: true },
        { id: 'tn2', title: '김지훈 AI 리포트 준비됨', body: '대화 12회 기반 1차 리포트', time: '2시간 전', unread: true },
        { id: 'tn3', title: '학급 평균 +1.2점', body: '지난 회차 대비 상승', time: '어제', unread: true },
      ]} onClose={() => setNotifOpen(false)} onAll={() => { setNotifOpen(false); setScreen('notifications'); }}/>}
      <TourOverlay tour={tour}/>
    </div>
  );
}

function TeacherNotifPopover({ items, onClose, onAll }) {
  return (
    <>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, zIndex: 40 }}/>
      <div style={{
        position: 'absolute', top: 64, right: 28, zIndex: 41,
        width: 360, background: 'var(--bg-elevated)',
        borderRadius: 16, boxShadow: 'var(--shadow-pop)',
        overflow: 'hidden',
        animation: 'sheetIn 220ms var(--ease-toss)',
      }}>
        <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--line-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg-strong)' }}>알림</div>
          <button onClick={onAll} style={{ background: 'transparent', border: 'none', color: 'var(--brand-600)', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>전체 보기</button>
        </div>
        {items.map(n => (
          <div key={n.id} style={{ padding: '14px 18px', borderBottom: '1px solid var(--line-subtle)', display: 'flex', gap: 10 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: n.unread ? 'var(--brand-500)' : 'transparent', marginTop: 6 }}/>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }}>{n.title}</span>
                <span style={{ fontSize: 10, color: 'var(--fg-subtle)' }}>{n.time}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>{n.body}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

Object.assign(window, { TeacherApp, TeacherTopbar, TeacherSidebar });
