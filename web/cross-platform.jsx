// cross-platform.jsx — Student WEB, Teacher MOBILE, Admin MOBILE dashboards
// + dashboards with live toast cycle demo

// ────────────────────────────────────────────────────────
// Hook: cycle through sample toasts
// ────────────────────────────────────────────────────────
function useToastCycle(samples, intervalMs = 3500) {
  const [active, setActive] = React.useState([]);
  const idxRef = React.useRef(0);
  React.useEffect(() => {
    let dismiss = [];
    const fire = () => {
      const s = samples[idxRef.current % samples.length];
      idxRef.current += 1;
      const uid = `${s.id}-${Date.now()}`;
      setActive(a => [{ ...s, id: uid }, ...a].slice(0, 3));
      const tid = setTimeout(() => {
        setActive(a => a.filter(x => x.id !== uid));
      }, s.duration || 6000);
      dismiss.push(tid);
    };
    fire();
    const iv = setInterval(fire, intervalMs);
    return () => { clearInterval(iv); dismiss.forEach(clearTimeout); };
  }, [samples, intervalMs]);
  const close = (id) => setActive(a => a.filter(x => x.id !== id));
  return { active, close };
}

// ────────────────────────────────────────────────────────
// STUDENT — WEB layout (responsive dashboard for desktop)
// ────────────────────────────────────────────────────────
const STUDENT_WEB_NAV = [
  { id: 'dashboard', label: '홈', icon: <IcHome/> },
  { id: 'ai-counseling', label: 'AI 진로 상담', icon: <IcSparkles/>, badge: '진행 중' },
  { id: 'career-report', label: '진로 리포트', icon: <IcCompass/> },
  { id: 'career-targets', label: '진로 목표', icon: <IcTarget/> },
  { id: 'admissions-hub', label: '대학·입시', icon: <IcGraduation/> },
  { id: 'grades-trend', label: '성적', icon: <IcChart/> },
  { id: 'study-plan', label: '학습 계획', icon: <IcBook/> },
  { id: 'focus-timer', label: '자습 타임어택', icon: <IcZap/> },
  { id: 'ai-chat', label: 'AI 도움말', icon: <IcMessage/>, badge: 'RAG' },
  { id: 'counseling', label: '상담 · 기록', icon: <IcClipboard/> },
  { id: 'messages', label: '메시지', icon: <IcMessage/>, badge: 2 },
  { id: 'calendar', label: '캘린더', icon: <IcCalendar/> },
  { id: 'consents', label: '동의 관리', icon: <IcShield/> },
  { id: 'announcements', label: '공지사항', icon: <IcFlag/> },
  { id: 'billing', label: '구독 및 결제', icon: <IcCreditCard/> },
  { id: 'profile', label: '내정보', icon: <IcUser/> },
];

function StudentWebSidebar({ activeId, onChange }) {
  return (
    <aside style={{
      width: 240, flexShrink: 0,
      background: 'var(--bg-surface)',
      borderRight: '1px solid var(--line-subtle)',
      display: 'flex', flexDirection: 'column',
      padding: '20px 12px 16px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 8px 20px' }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--brand-500)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <IcCompass size={18}/>
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>진로나침반</div>
          <div style={{ fontSize: 10, color: 'var(--fg-subtle)' }}>학생용</div>
        </div>
      </div>
      <div style={{ margin: '0 0 16px', padding: 14, borderRadius: 12, background: 'linear-gradient(135deg, #3182F6 0%, #1957C2 100%)', color: '#fff' }}>
        <div style={{ fontSize: 11, opacity: 0.85, marginBottom: 4 }}>나의 목표</div>
        <div style={{ fontSize: 13, fontWeight: 700 }} className="kr-heading">미디어 콘텐츠 디자이너</div>
        <div style={{ fontSize: 10, opacity: 0.85, marginTop: 2 }}>홍익대 DCD</div>
        <div style={{ height: 3, background: 'rgba(255,255,255,0.25)', borderRadius: 999, marginTop: 10, overflow: 'hidden' }}>
          <div style={{ width: '62%', height: '100%', background: '#fff' }}/>
        </div>
        <div style={{ fontSize: 10, opacity: 0.85, marginTop: 6 }}>AI 상담 진행도 62%</div>
      </div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {STUDENT_WEB_NAV.map(it => {
          const active = activeId === it.id;
          const tourAttr = {
            'ai-counseling': 'student-nav-ai',
            'career-targets': 'student-nav-targets',
            'admissions-hub': 'student-nav-admissions',
            'grades-trend': 'student-nav-grades',
            'study-plan': 'student-nav-study',
            'ai-chat': 'student-nav-aichat',
            'counseling': 'student-nav-counseling',
            'messages': 'student-nav-messages',
            'calendar': 'student-nav-calendar',
            'announcements': 'student-nav-notice',
          }[it.id];
          return (
            <button key={it.id} data-tour={tourAttr} onClick={() => onChange(it.id)} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px', border: 'none', borderRadius: 10,
              background: active ? 'var(--brand-50)' : 'transparent',
              color: active ? 'var(--brand-600)' : 'var(--fg-default)',
              fontSize: 13, fontWeight: active ? 700 : 500,
              cursor: 'pointer', textAlign: 'left', width: '100%',
            }}>
              {React.cloneElement(it.icon, { size: 17 })}
              <span style={{ flex: 1 }}>{it.label}</span>
              {it.badge != null && (
                <span style={{
                  background: typeof it.badge === 'number' ? 'var(--danger)' : 'var(--accent-purple)',
                  color: '#fff', fontSize: 9, fontWeight: 700, padding: '2px 6px', borderRadius: 999,
                }}>{it.badge}</span>
              )}
            </button>
          );
        })}
      </nav>
      <div style={{ flex: 1 }}/>
      <div style={{ padding: '12px 8px 0', borderTop: '1px solid var(--line-subtle)' }}>
        <SidebarUserMenu name="김지훈" sub="한빛고 2-3 · 체험 18일" avatar="지" onProfile={() => onChange && onChange('profile')}/>
      </div>
    </aside>
  );
}

function StudentWebDashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{
        padding: '16px 28px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        borderBottom: '1px solid var(--line-subtle)', background: 'var(--bg-surface)',
      }}>
        <div data-tour="student-greeting">
          <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--fg-strong)', letterSpacing: '-0.4px' }} className="kr-heading">안녕하세요, 지훈님</div>
          <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 2 }}>오늘 학급에서 주목할 일 3가지를 정리했어요.</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Chip tone="info" size="md" leading={<IcSparkles size={11}/>}>무료 체험 18일 남음</Chip>
          <NotifBell role="student" badge={2}/>
        </div>
      </div>
      <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: 28, background: 'var(--bg-canvas)' }}>
        {/* Hero */}
        <Card padding={28} style={{ background: 'linear-gradient(135deg, #3182F6 0%, #1957C2 100%)', color: '#fff', marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <Chip tone="info" size="sm" style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', marginBottom: 10 }}>오늘의 진로 질문</Chip>
              <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1.25, letterSpacing: '-0.6px', maxWidth: 560 }} className="kr-heading">
                "내가 누군가에게 자랑하고 싶은 일은<br/>어떤 종류인가요?"
              </div>
              <div style={{ fontSize: 13, opacity: 0.85, marginTop: 10 }}>대화 12회 · 진행도 62%</div>
            </div>
            <Button variant="primary" size="lg" style={{ background: '#fff', color: 'var(--brand-600)' }} leading={<IcMessage size={16}/>}>
              AI 상담 이어가기
            </Button>
          </div>
        </Card>

        {/* KPI row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
          <MetricCard label="최근 평균" value="84.8" delta="+2.4" deltaTone="success" icon={<IcChart size={16}/>}/>
          <MetricCard label="AI 상담 진행도" value="62%" delta="대화 12회" deltaTone="info" icon={<IcSparkles size={16}/>}/>
          <MetricCard label="이번 주 학습" value="5/8" delta="진행 중" deltaTone="success" icon={<IcCheck size={16}/>}/>
          <MetricCard label="관심 학과" value="3개" delta="입시 분석 완료" deltaTone="info" icon={<IcGraduation size={16}/>}/>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <SectionCard title="최근 성적 변화" subtitle="최근 5회 모의고사 평균" action={<Button variant="ghost" size="sm" trailing={<IcChevronRight size={14}/>}>자세히</Button>}>
              <ClassTrendChart/>
            </SectionCard>

            <SectionCard title="다가오는 일정" action={<Button variant="ghost" size="sm" trailing={<IcChevronRight size={14}/>}>캘린더 전체</Button>}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { d: '5/19', t: '이지원 선생님 상담', sub: '15:00 · 2-3 교실', tone: 'success', chip: '상담 확정', icon: <IcMessage/> },
                  { d: '5/20', t: '사회 수행평가 제출', sub: '15:00 마감', tone: 'danger', chip: '수행 마감', icon: <IcClipboard/> },
                  { d: '5/22', t: '5월 모의고사 분석 회기', sub: '점심시간', tone: 'purple', chip: '학습', icon: <IcDoc/> },
                ].map((e, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', background: 'var(--bg-muted)', borderRadius: 12 }}>
                    <div style={{ width: 40, textAlign: 'center', flexShrink: 0 }}>
                      <div className="num" style={{ fontSize: 17, fontWeight: 800, color: 'var(--fg-strong)' }}>{e.d.slice(2)}</div>
                      <div style={{ fontSize: 10, color: 'var(--fg-muted)' }}>{e.d.slice(0, 1)}월</div>
                    </div>
                    <div style={{ width: 3, height: 32, background: `var(--${e.tone})`, borderRadius: 999 }}/>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }} className="kr-heading">{e.t}</span>
                        <Chip tone={e.tone} size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>{e.chip}</Chip>
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginTop: 2 }}>{e.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <SectionCard title="메시지" subtitle="안 읽음 2건" padding={18}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { peer: '이지원 선생님', preview: '내일 상담 시간 15:00으로...', time: '12분 전', unread: true, kind: 'appointment' },
                  { peer: '이지원 선생님', preview: '이번 주 영어 단어 진도가 좋아요.', time: '오늘', unread: true, kind: 'memo' },
                ].map((m, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                    <Avatar name="이" size={28}/>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--fg-strong)' }}>{m.peer}</div>
                      <div style={{ fontSize: 11, color: 'var(--fg-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} className="kr-heading">{m.preview}</div>
                    </div>
                    {m.unread && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--brand-500)', flexShrink: 0, marginTop: 8 }}/>}
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="이번 주 학습" subtitle="5/8 완료" padding={18}>
              <ProgressBar value={5} max={8} height={6}/>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 14 }}>
                {[
                  { t: '수학 II 미적분', done: true },
                  { t: '영어 단어 100개', done: true },
                  { t: '국어 비문학 3지문', done: false, due: '오늘' },
                ].map((row, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                    {row.done ? <IcCheckCircle size={14} color="var(--success)"/> : <div style={{ width: 14, height: 14, borderRadius: '50%', border: '1.5px dashed var(--fg-subtle)' }}/>}
                    <span style={{ flex: 1, color: row.done ? 'var(--fg-muted)' : 'var(--fg-default)', textDecoration: row.done ? 'line-through' : 'none' }} className="kr-heading">{row.t}</span>
                    {!row.done && <Chip tone="warning" size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>{row.due}</Chip>}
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

function StudentWebApp({ initialScreen = 'dashboard', withToasts = false }) {
  const [screen, setScreen] = usePersistentScreen('student-web', initialScreen);
  const cycle = useToastCycle(SAMPLE_TOASTS.student, 4200);
  const tour = useTour(STUDENT_TOUR_STEPS, 'student');
  React.useEffect(() => {
    try { if (window.__LIVE_MODE && localStorage.getItem('jinro:webtour:student')) tour.setPhase('done'); } catch (e) {}
  }, []);
  React.useEffect(() => { if (tour.phase === 'done') { try { localStorage.setItem('jinro:webtour:student', '1'); } catch (e) {} } }, [tour.phase]);
  // Map screen → sidebar nav id
  const navId = (() => {
    if (screen === 'dashboard') return 'dashboard';
    if (screen === 'ai-counseling') return 'ai-counseling';
    if (screen === 'ai-chat') return 'ai-chat';
    if (screen === 'career-report') return 'career-report';
    if (screen === 'career-targets' || screen === 'goal-setting') return 'career-targets';
    if (screen.startsWith('admissions')) return 'admissions-hub';
    if (screen.startsWith('grades')) return 'grades-trend';
    if (screen === 'counseling' || screen === 'counseling-request') return 'counseling';
    if (screen === 'study' || screen === 'study-plan') return 'study-plan';
    if (screen === 'focus-timer') return 'focus-timer';
    if (screen === 'messages') return 'messages';
    if (screen === 'calendar') return 'calendar';
    if (screen === 'consents') return 'consents';
    if (screen === 'announcements') return 'announcements';
    if (screen === 'billing') return 'billing';
    if (screen === 'profile') return 'profile';
    if (screen === 'student-info' || screen === 'class-info') return 'profile';
    if (screen.startsWith('settings-')) return 'profile';
    return 'dashboard';
  })();

  // For dashboard show our spacious web-layout view; for other screens, render
  // the mobile-optimized screen centered at max-width 760px inside the web shell.
  const renderContent = () => {
    if (screen === 'dashboard') return <StudentWebDashboard/>;
    // Wrap mobile screen in centered container
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', display: 'flex', justifyContent: 'center', background: 'var(--bg-canvas)' }}>
          <div style={{ width: '100%', maxWidth: screen === 'ai-counseling' ? 880 : 760, padding: '24px 16px 24px' }}>
            {screen === 'ai-counseling' && <AICounseling go={setScreen} openSignals={() => {}}/>}
            {screen === 'career-report' && <CareerReport go={setScreen}/>}
            {screen === 'grades-trend' && <GradesTrend go={setScreen}/>}
            {screen === 'grades-input' && <GradesInputV2 go={setScreen}/>}
            {screen === 'billing' && <StudentBilling go={setScreen}/>}
            {screen === 'profile' && <StudentProfileV2 go={setScreen}/>}
            {screen === 'student-info' && <StudentInfoScreen go={setScreen}/>}
            {screen === 'class-info' && <ClassInfoScreen go={setScreen}/>}
            {screen === 'settings-password' && <SettingsPassword back={() => setScreen('profile')}/>}
            {screen === 'settings-notifications' && <SettingsNotifications back={() => setScreen('profile')} role="student"/>}
            {screen === 'settings-terms' && <SettingsTerms back={() => setScreen('profile')}/>}
            {screen === 'study' && <StudentStudy go={setScreen}/>}
            {screen === 'focus-timer' && <FocusTimer go={setScreen}/>}
            {screen === 'counseling' && <StudentCounseling go={setScreen}/>}
            {screen === 'messages' && <StudentMessages go={setScreen}/>}
            {screen === 'calendar' && <StudentCalendar go={setScreen}/>}
            {screen === 'counseling-request' && <CounselingRequest go={setScreen}/>}
            {screen === 'admissions-hub' && <AdmissionsHub go={setScreen}/>}
            {screen === 'admissions-univ' && <UniversityDetail go={setScreen}/>}
            {screen === 'admissions-dept' && <DepartmentDetail go={setScreen}/>}
            {screen === 'admissions-analysis' && <AdmissionsAnalysis go={setScreen}/>}
            {screen === 'consents' && <ConsentManagement go={setScreen} role="student"/>}
            {screen === 'announcements' && <AnnouncementsScreen role="student" variant="web"/>}
            {screen === 'study-plan' && <StudyPlanFull go={setScreen}/>}
            {screen === 'goal-setting' && <GoalSetting go={setScreen}/>}
            {screen === 'career-targets' && <CareerTargets go={setScreen}/>}
            {screen === 'ai-chat' && <AIChatRAG go={setScreen}/>}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', height: '100%', background: 'var(--bg-canvas)', position: 'relative' }}>
      <StudentWebSidebar activeId={navId} onChange={setScreen}/>
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {renderContent()}
      </main>
      {withToasts && <WebToastHost toasts={cycle.active} onClose={cycle.close}/>}
      <TourOverlay tour={tour}/>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// TEACHER — MOBILE layout (compact phone view)
// ────────────────────────────────────────────────────────
const TEACHER_MOBILE_NAV = [
  { id: 'dashboard', label: '홈', icon: <IcHome/> },
  { id: 'students', label: '학생', icon: <IcUsers/> },
  { id: 'messages', label: '메시지', icon: <IcMessage/> },
  { id: 'calendar', label: '캘린더', icon: <IcCalendar/> },
  { id: 'profile', label: '내정보', icon: <IcUser/> },
];

function TeacherMobileDashboard() {
  return (
    <div style={{ padding: '12px 16px 24px', background: 'var(--bg-canvas)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--fg-strong)', letterSpacing: '-0.4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>안녕하세요, 이지원 선생님</div>
          <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>한빛고 2-3 · 18/30명</div>
        </div>
        <IconButton icon={<IcBell size={22}/>} badge={3} ariaLabel="알림"/>
      </div>

      {/* Invite code card */}
      <Card padding={18} style={{ marginBottom: 12, background: 'linear-gradient(135deg, #3182F6 0%, #1957C2 100%)', color: '#fff' }}>
        <div style={{ fontSize: 11, opacity: 0.85, marginBottom: 6 }}>학급 초대코드</div>
        <div className="num" style={{ fontSize: 26, fontWeight: 800, letterSpacing: '5px' }}>H8K4 9P</div>
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <button style={{ flex: 1, padding: '8px 0', border: 'none', borderRadius: 10, background: 'rgba(255,255,255,0.18)', color: '#fff', fontSize: 12, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
            <IcCopy size={13}/> 복사
          </button>
          <button style={{ flex: 1, padding: '8px 0', border: 'none', borderRadius: 10, background: '#fff', color: 'var(--brand-600)', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>학급 보기</button>
        </div>
      </Card>

      {/* KPI grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginBottom: 12 }}>
        <MetricCard label="이번 주 활동" value="12명" delta="활성" deltaTone="success" icon={<IcZap size={16}/>}/>
        <MetricCard label="상담 요청" value="3건" delta="신규 2" deltaTone="warning" icon={<IcMessage size={16}/>}/>
      </div>

      {/* Focus students */}
      <SectionCard title="오늘 주목할 학생" subtitle="우선순위 3명" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { name: '박민호', why: '수학 -8점, 학습 25%', tone: 'danger' },
            { name: '이서연', why: '상담 요청 · AI 리포트 대기', tone: 'warning' },
            { name: '정현우', why: '꾸준한 상승 추세', tone: 'success' },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', border: '1px solid var(--line-subtle)', borderRadius: 10 }}>
              <Avatar name={s.name[0]} size={36}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }}>{s.name}</div>
                <div style={{ fontSize: 11, color: 'var(--fg-muted)' }} className="kr-heading">{s.why}</div>
              </div>
              <Chip tone={s.tone} size="sm">우선</Chip>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Pending requests */}
      <SectionCard title="상담 요청 대기" subtitle="3건" style={{ marginBottom: 12 }} action={<Chip tone="warning" size="sm">신규 2</Chip>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { name: '이서연', when: '오늘 14:00 희망' },
            { name: '정현우', when: '오늘 10:00 희망' },
            { name: '박민호', when: '5/27 14:00 희망' },
          ].map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Avatar name={r.name[0]} size={32}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }}>{r.name}</div>
                <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{r.when}</div>
              </div>
              <Button variant="brandSoft" size="sm">처리</Button>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Trial */}
      <Card padding={16}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <Chip tone="info" size="sm">교사 플랜 · 무료 체험</Chip>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--fg-strong)', marginTop: 6 }}>무료 체험 18일 남음</div>
            <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>5월 31일까지</div>
          </div>
          <IcChevronRight size={20} color="var(--fg-subtle)"/>
        </div>
      </Card>
    </div>
  );
}

function TeacherMobileApp({ withToasts = false }) {
  const [screen, setScreen] = React.useState('dashboard');
  const cycle = useToastCycle(SAMPLE_TOASTS.teacher, 4200);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--bg-canvas)', position: 'relative' }}>
      <div style={{ flex: 1, overflow: 'auto', paddingTop: 54 }} className="toss-scroll">
        <TeacherMobileDashboard/>
      </div>
      <MobileBottomNav items={TEACHER_MOBILE_NAV} activeId={screen} onChange={setScreen}/>
      {withToasts && <MobileToastHost toasts={cycle.active} onClose={cycle.close}/>}
    </div>
  );
}

// ────────────────────────────────────────────────────────
// ADMIN — MOBILE layout (alerts-first ops view)
// ────────────────────────────────────────────────────────
const ADMIN_MOBILE_NAV = [
  { id: 'dashboard', label: '대시보드', icon: <IcHome/> },
  { id: 'alerts', label: '경보', icon: <IcAlert/> },
  { id: 'users', label: '사용자', icon: <IcUsers/> },
  { id: 'system', label: '시스템', icon: <IcServer/> },
  { id: 'audit', label: '감사', icon: <IcDoc/> },
];

function AdminMobileDashboard() {
  return (
    <div style={{ padding: '12px 16px 24px', background: 'var(--bg-canvas)' }}>
      {/* header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--fg-subtle)', textTransform: 'uppercase', letterSpacing: 1 }}>Super Admin</div>
          <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--fg-strong)' }}>운영 대시보드</div>
        </div>
        <Chip tone="success" size="sm" leading={<IcDot size={6}/>}>정상</Chip>
      </div>

      {/* alert banner if any */}
      <Card padding={14} style={{ marginBottom: 12, background: 'var(--danger-bg)', border: '1px solid #F5C2C7', boxShadow: 'none' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--danger)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <IcAlert size={16}/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--danger)' }}>결제 실패율 임계치 초과</div>
            <div style={{ fontSize: 11, color: 'var(--danger)', opacity: 0.85, marginTop: 2 }}>최근 10분 8.4% (임계 5%)</div>
          </div>
          <button style={{ background: 'var(--danger)', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: 8, fontSize: 11, fontWeight: 700 }}>처리</button>
        </div>
      </Card>

      {/* KPIs 2x3 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginBottom: 12 }}>
        <MetricCard label="총 사용자" value="1,284" delta="+42" deltaTone="success" icon={<IcUsers size={16}/>}/>
        <MetricCard label="활성 구독" value="312" delta="+9" deltaTone="success" icon={<IcStar size={16}/>}/>
        <MetricCard label="MRR (예상)" value="₩3.4M" delta="+₩240K" deltaTone="success" icon={<IcCreditCard size={16}/>}/>
        <MetricCard label="결제 실패" value="6건" delta="처리 필요" deltaTone="warning" icon={<IcAlert size={16}/>}/>
      </div>

      {/* system bullets */}
      <SectionCard title="시스템 한눈에" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { label: 'API', value: 'OK', detail: 'p95 124ms', tone: 'success', icon: <IcServer size={12}/> },
            { label: 'DB', value: 'OK', detail: 'conn 18/100', tone: 'success', icon: <IcDb size={12}/> },
            { label: 'SSE', value: '24명 연결', detail: '평균 7s lag', tone: 'success', icon: <IcWifi size={12}/> },
            { label: 'AI Provider', value: '정상', detail: 'Anthropic + OpenAI 듀얼', tone: 'success', icon: <IcSparkles size={12}/> },
            { label: 'Redis', value: '계획됨', detail: '도입 예정', tone: 'neutral', icon: <IcZap size={12}/> },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 6, borderBottom: i < 4 ? '1px solid var(--line-subtle)' : 'none' }}>
              <div style={{ width: 24, height: 24, borderRadius: 6, background: 'var(--bg-muted)', color: 'var(--fg-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--fg-strong)' }}>{s.label}</div>
                <div style={{ fontSize: 10, color: 'var(--fg-subtle)' }}>{s.detail}</div>
              </div>
              <Chip tone={s.tone} size="sm" leading={<IcDot size={5}/>}>{s.value}</Chip>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Recent activity */}
      <SectionCard title="최근 운영 로그">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { t: '환불 처리', target: 'pay_77140', reason: '중복 결제 확인', time: '12분 전' },
            { t: '사용자 비활성화', target: 'u_a1b22c', reason: '콘텐츠 정책 검토 중', time: '1시간 전' },
            { t: '배포 완료', target: 'v0.42.2', reason: 'CI 자동 배포', time: '2시간 전' },
          ].map((a, i) => (
            <div key={i}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--fg-strong)' }}>{a.t}</div>
              <div style={{ fontSize: 10, color: 'var(--fg-muted)' }}>
                <span style={{ fontFamily: 'monospace', background: 'var(--bg-muted)', padding: '1px 4px', borderRadius: 3 }}>{a.target}</span> · {a.time}
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

function AdminMobileApp({ withToasts = false }) {
  const [screen, setScreen] = React.useState('dashboard');
  const cycle = useToastCycle(SAMPLE_TOASTS.admin, 4500);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--bg-canvas)', position: 'relative' }}>
      <div style={{ flex: 1, overflow: 'auto', paddingTop: 54 }} className="toss-scroll">
        <AdminMobileDashboard/>
      </div>
      <MobileBottomNav items={ADMIN_MOBILE_NAV} activeId={screen} onChange={setScreen}/>
      {withToasts && <MobileToastHost toasts={cycle.active} onClose={cycle.close}/>}
    </div>
  );
}

// ────────────────────────────────────────────────────────
// Student WEB with toasts + Teacher desktop with toasts (re-uses TeacherApp)
// We wrap existing TeacherApp with a WebToastHost.
// ────────────────────────────────────────────────────────
function TeacherWebWithToasts() {
  const cycle = useToastCycle(SAMPLE_TOASTS.teacher, 4200);
  return (
    <div style={{ position: 'relative', height: '100%' }}>
      <TeacherApp initialScreen="dashboard"/>
      <WebToastHost toasts={cycle.active} onClose={cycle.close}/>
    </div>
  );
}

function AdminWebWithToasts() {
  const cycle = useToastCycle(SAMPLE_TOASTS.admin, 4500);
  return (
    <div style={{ position: 'relative', height: '100%' }}>
      <AdminApp initialScreen="dashboard"/>
      <WebToastHost toasts={cycle.active} onClose={cycle.close}/>
    </div>
  );
}

function StudentMobileWithToasts() {
  const cycle = useToastCycle(SAMPLE_TOASTS.student, 4200);
  return (
    <div style={{ position: 'relative', height: '100%' }}>
      <StudentApp initialScreen="dashboard" heroVariant="A"/>
      <MobileToastHost toasts={cycle.active} onClose={cycle.close}/>
    </div>
  );
}

Object.assign(window, {
  StudentWebApp, TeacherMobileApp, AdminMobileApp,
  TeacherWebWithToasts, AdminWebWithToasts, StudentMobileWithToasts,
  useToastCycle,
});
