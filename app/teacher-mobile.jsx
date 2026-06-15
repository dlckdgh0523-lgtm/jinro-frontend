// teacher-mobile.jsx — Mobile versions of every teacher screen.
// Same content/data as desktop but condensed into phone-width layouts.

const TEACHER_MOBILE_NAV_FULL = [
  { id: 'dashboard', label: '홈', icon: <IcHome/> },
  { id: 'students', label: '학생', icon: <IcUsers/> },
  { id: 'completion', label: '학습', icon: <IcCheck/> },
  { id: 'messages', label: '메시지', icon: <IcMessage/> },
  { id: 'more', label: '더보기', icon: <IcMore/> },
];

// ────────────────────────────────────────────────────────
// Mobile teacher header
// ────────────────────────────────────────────────────────
function TMHeader({ title, leading, trailing, subtitle, help }) {
  return (
    <ScreenHeader title={title} subtitle={subtitle} leading={leading} trailing={trailing} help={help}/>
  );
}

// ────────────────────────────────────────────────────────
// MOBILE: Classroom (invite code + capacity)
// ────────────────────────────────────────────────────────
function TMClassroom({ go }) {
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <TMHeader help="teacher-classroom" title="우리 학급" subtitle="한빛고 2-3 · 18/30명" leading={<BackButton onClick={() => go('dashboard')}/>}/>
      <div style={{ padding: '0 16px 24px' }}>
        {/* Invite code */}
        <Card padding={24} style={{ marginBottom: 12, background: 'linear-gradient(135deg, #3182F6 0%, #1957C2 100%)', color: '#fff' }}>
          <Chip tone="info" size="sm" style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', marginBottom: 12 }}>학급 초대코드</Chip>
          <div className="num" style={{ fontSize: 36, fontWeight: 800, letterSpacing: '5px' }}>H8K4 9P</div>
          <div style={{ fontSize: 11, opacity: 0.85, marginTop: 8 }} className="kr-heading">
            학생이 회원가입 시 이 코드를 입력하면 자동으로 학급에 참여돼요.
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <Button variant="primary" size="md" leading={<IcCopy size={14}/>} style={{ flex: 1, background: '#fff', color: 'var(--brand-600)' }} onClick={() => copyToast('H8K49P', '초대코드를 복사했어요')}>
              코드 복사
            </Button>
            <Button variant="ghost" size="md" leading={<IcRefresh size={14}/>} style={{ flex: 1, background: 'rgba(255,255,255,0.18)', color: '#fff' }}>
              재발급
            </Button>
          </div>
        </Card>

        {/* Capacity ring */}
        <Card padding={20} style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginBottom: 10, fontWeight: 600 }}>학급 정원</div>
          <div style={{ position: 'relative', width: 140, height: 140, margin: '0 auto 12px' }}>
            <svg width="140" height="140" viewBox="0 0 140 140">
              <circle cx="70" cy="70" r="60" fill="none" stroke="#E5E8EB" strokeWidth="10"/>
              <circle cx="70" cy="70" r="60" fill="none" stroke="#3182F6" strokeWidth="10"
                strokeDasharray={`${(18/30) * 2 * Math.PI * 60} ${2 * Math.PI * 60}`}
                strokeLinecap="round" transform="rotate(-90 70 70)"/>
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div className="num" style={{ fontSize: 32, fontWeight: 800, color: 'var(--fg-strong)' }}>18</div>
              <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>/30명</div>
            </div>
          </div>
          <div style={{ padding: 12, background: 'var(--brand-50)', borderRadius: 10, fontSize: 11, color: 'var(--brand-600)', textAlign: 'center' }} className="kr-heading">
            12자리 남았어요. 무료 체험 중에는 초대코드를 사용할 수 있어요.
          </div>
        </Card>

        {/* Recent joins */}
        <SectionCard title="최근 참여" action={<Button variant="ghost" size="sm" onClick={() => go('students')} trailing={<IcChevronRight size={14}/>}>전체</Button>}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {TEACHER_STUDENTS.slice(0, 5).map(s => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0' }}>
                <Avatar name={s.name.slice(0,1)} size={36}/>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{s.lastActivity} 활동</div>
                </div>
                <IcChevronRight size={14} color="var(--fg-subtle)"/>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// MOBILE: Students list
// ────────────────────────────────────────────────────────
function TMStudents({ go }) {
  const [q, setQ] = React.useState('');
  const [filter, setFilter] = React.useState('all');
  const filtered = TEACHER_STUDENTS.filter(s =>
    s.name.includes(q) && (filter === 'all' || (filter === 'request' && s.request) || (filter === 'ai' && s.aiStatus === 'ready') || (filter === 'risk' && s.delta.startsWith('-')))
  );
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <TMHeader help="teacher-students" title="학생 관리" subtitle={`2-3반 ${TEACHER_STUDENTS.length}명`} leading={<BackButton onClick={() => go('dashboard')}/>}/>
      <div style={{ padding: '0 16px 12px' }}>
        <TextInput value={q} onChange={setQ} placeholder="학생 이름 검색" leading={<IcSearch size={16}/>}/>
      </div>
      <div style={{ padding: '0 16px 12px', overflow: 'auto' }}>
        <div style={{ display: 'flex', gap: 6, overflow: 'auto' }} className="toss-scroll">
          {[
            { id: 'all', label: `전체 ${TEACHER_STUDENTS.length}` },
            { id: 'request', label: '상담요청 2' },
            { id: 'ai', label: 'AI 완료 3' },
            { id: 'risk', label: '주의 2' },
          ].map(t => {
            const active = filter === t.id;
            return (
              <button key={t.id} onClick={() => setFilter(t.id)} style={{
                border: 'none', padding: '6px 12px', borderRadius: 999, whiteSpace: 'nowrap',
                background: active ? 'var(--brand-500)' : 'var(--bg-surface)',
                color: active ? '#fff' : 'var(--fg-default)',
                fontSize: 12, fontWeight: 600, cursor: 'pointer', flexShrink: 0,
                boxShadow: active ? 'none' : '0 1px 2px rgba(0,0,0,0.04)',
              }}>{t.label}</button>
            );
          })}
        </div>
      </div>
      <div style={{ padding: '0 16px 24px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.map(s => (
          <Card key={s.id} padding={14} onClick={() => go('student-detail')} hoverable>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Avatar name={s.name.slice(0,1)} size={40}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{s.name}</span>
                  {s.request && <Chip tone="warning" size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>상담요청</Chip>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="num" style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }}>{s.score}</span>
                  <Chip tone={s.delta.startsWith('+') ? 'success' : s.delta.startsWith('-') ? 'danger' : 'neutral'} size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>{s.delta}</Chip>
                  <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>· {s.lastActivity}</span>
                </div>
              </div>
              <IcChevronRight size={16} color="var(--fg-subtle)"/>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8, paddingTop: 8, borderTop: '1px solid var(--line-subtle)' }}>
              <ProgressBar value={s.studyDone} max={s.studyTotal} height={4}/>
              <span className="num" style={{ fontSize: 10, color: 'var(--fg-muted)', minWidth: 40, textAlign: 'right', flexShrink: 0 }}>학습 {s.studyDone}/{s.studyTotal}</span>
              {aiBadge(s.aiStatus)}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// MOBILE: Student detail
// ────────────────────────────────────────────────────────
function TMStudentDetail({ go }) {
  const [tab, setTab] = React.useState('overview');
  const [year, setYear] = React.useState('all');
  const [gradeOpen, setGradeOpen] = React.useState(false);
  const [memoOpen, setMemoOpen] = React.useState(false);
  const [reportOpen, setReportOpen] = React.useState(false);
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <TMHeader title="김지훈" subtitle="한빛고 2-3" leading={<BackButton onClick={() => go('students')}/>} trailing={<IconButton icon={<IcMessage size={18}/>} ariaLabel="메시지" onClick={() => go('messages')}/>}/>
      <div style={{ padding: '0 16px 12px', overflow: 'auto' }}>
        <div style={{ display: 'flex', gap: 6, overflow: 'auto', paddingBottom: 4 }} className="toss-scroll">
          {[
            { id: 'overview', label: '종합' },
            { id: 'ai-talk', label: 'AI 상담' },
            { id: 'grades', label: '성적' },
            { id: 'report', label: 'AI 리포트' },
            { id: 'study', label: '학습' },
            { id: 'memo', label: '상담 메모' },
          ].map(t => {
            const active = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                border: 'none', padding: '6px 12px', borderRadius: 999, whiteSpace: 'nowrap',
                background: active ? 'var(--brand-500)' : 'var(--bg-surface)',
                color: active ? '#fff' : 'var(--fg-default)',
                fontSize: 12, fontWeight: 600, cursor: 'pointer', flexShrink: 0,
              }}>{t.label}</button>
            );
          })}
        </div>
      </div>
      <div style={{ padding: '0 16px 24px' }}>
        {tab === 'overview' && (
          <>
            <Card padding={16} style={{ marginBottom: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                <div><div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>최근 평균</div><div className="num" style={{ fontSize: 18, fontWeight: 800, color: 'var(--fg-strong)' }}>84.8</div><Chip tone="success" size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>+2.4</Chip></div>
                <div><div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>AI 상담</div><div className="num" style={{ fontSize: 18, fontWeight: 800, color: 'var(--fg-strong)' }}>12<span style={{ fontSize: 11, color: 'var(--fg-muted)', fontWeight: 500 }}>회</span></div><Chip tone="info" size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>완료</Chip></div>
                <div><div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>학습</div><div className="num" style={{ fontSize: 18, fontWeight: 800, color: 'var(--fg-strong)' }}>5<span style={{ fontSize: 11, color: 'var(--fg-muted)', fontWeight: 500 }}>/8</span></div><Chip tone="success" size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>진행</Chip></div>
              </div>
            </Card>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <Button variant="outline" size="md" style={{ flex: 1 }} leading={<IcMessage size={14}/>} onClick={() => setMemoOpen(true)}>메모 남기기</Button>
              <Button variant="primary" size="md" style={{ flex: 1 }} leading={<IcDoc size={14}/>} onClick={() => setReportOpen(true)}>리포트 보기</Button>
            </div>
            <SectionCard title="목표" style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--fg-strong)' }}>미디어 콘텐츠 디자이너</div>
              <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>홍익대 디지털콘텐츠디자인학과</div>
            </SectionCard>
            <SectionCard title="AI 진로 단서" subtitle="대화에서 보인 패턴">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {SIGNALS.map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                    <Chip tone={s.tone} size="sm">{s.tag}</Chip>
                    <span style={{ fontSize: 12, color: 'var(--fg-default)', flex: 1 }} className="kr-heading">{s.text}</span>
                  </div>
                ))}
              </div>
            </SectionCard>
          </>
        )}
        {tab === 'ai-talk' && <StudentAICounselingView studentName="김지훈"/>}
        {tab === 'grades' && (
          <>
            <div style={{ marginBottom: 12 }}><GradeYearTabs value={year} onChange={setYear}/></div>
            <GradeHistoryView year={year} onYearChange={setYear} editable onAddGrade={() => setGradeOpen(true)}/>
          </>
        )}
        {tab === 'report' && (
          <SectionCard title="AI 진로 리포트" subtitle="학생이 공유한 1차 리포트"
            action={<Button variant="primary" size="sm" leading={<IcDoc size={14}/>} onClick={() => setReportOpen(true)}>전체 보기</Button>}>
            <div style={{ fontSize: 13, color: 'var(--fg-default)', lineHeight: 1.6 }} className="kr-heading">영상 편집·시각적 흐름·타인의 반응에서 동기를 얻는 모습이 보여요. 콘텐츠 디자인, 영상 연출 쪽이 잠정 가설이에요.</div>
          </SectionCard>
        )}
        {tab === 'study' && (
          <>
            <Card padding={18} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 13, color: 'var(--fg-muted)' }}>이번 주 진도</span>
                <Chip tone="info" size="sm">5/8</Chip>
              </div>
              <ProgressBar value={5} max={8} height={8}/>
            </Card>
            <SectionCard title="이번 주 학습 항목" subtitle="완료 5 / 예정 3">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {[
                  { t: '수학 II 미적분 5단원', done: true }, { t: '영어 단어 Day 14', done: true },
                  { t: '국어 비문학 3지문', done: true }, { t: '사회 단원평가 7단원', done: true },
                  { t: '과학 화학 4단원', done: true }, { t: '수학 모의고사 오답', done: false },
                  { t: '영어 듣기 2회', done: false }, { t: '국어 문학 작품 정리', done: false },
                ].map((r, i, arr) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: i < arr.length-1 ? '1px solid var(--line-subtle)' : 'none' }}>
                    <div style={{ width: 24, height: 24, borderRadius: 7, background: r.done ? 'var(--success-bg)' : 'var(--bg-muted)', color: r.done ? 'var(--success)' : 'var(--fg-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{r.done ? <IcCheck size={13}/> : <IcDot size={6}/>}</div>
                    <span style={{ fontSize: 13, color: r.done ? 'var(--fg-muted)' : 'var(--fg-strong)', textDecoration: r.done ? 'line-through' : 'none', flex: 1 }} className="kr-heading">{r.t}</span>
                  </div>
                ))}
              </div>
            </SectionCard>
            <SectionCard title="자습 누적" subtitle="이번 주" style={{ marginTop: 12 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 80 }}>
                {[{d:'월',h:1.5},{d:'화',h:2.1},{d:'수',h:0.8},{d:'목',h:1.7},{d:'금',h:1.2},{d:'토',h:0},{d:'일',h:0}].map(b => (
                  <div key={b.d} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                    <div style={{ width: '100%', height: 50, display: 'flex', alignItems: 'flex-end' }}>
                      <div style={{ width: '100%', height: `${Math.max(4, (b.h/2.4)*50)}px`, borderRadius: 5, background: b.h ? 'var(--brand-500)' : 'var(--line)' }}/>
                    </div>
                    <span style={{ fontSize: 10, color: 'var(--fg-muted)' }}>{b.d}</span>
                  </div>
                ))}
              </div>
            </SectionCard>
          </>
        )}
        {tab === 'memo' && (
          <>
            <Button variant="primary" size="md" full leading={<IcPlus size={15}/>} style={{ marginBottom: 12 }} onClick={() => setMemoOpen(true)}>상담 메모 추가</Button>
            <Card padding={0}>{[
              { d: '5월 13일', t: '이번 주 영어 단어 진도가 좋아요...', visible: true },
              { d: '5월 6일', t: '수학 내신 점수가 흔들렸어요.', visible: true },
              { d: '4월 28일', t: '학부모 상담 메모: 가정 학습 시간 부족.', visible: false },
            ].map((m, i, arr) => (
              <div key={i} style={{ padding: 16, borderBottom: i < arr.length-1 ? '1px solid var(--line-subtle)' : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{m.d}</span>
                  <Chip tone={m.visible ? 'success' : 'neutral'} size="sm">{m.visible ? '공개' : '비공개'}</Chip>
                </div>
                <div style={{ fontSize: 13, color: 'var(--fg-default)', lineHeight: 1.5 }} className="kr-heading">{m.t}</div>
              </div>
            ))}</Card>
          </>
        )}
      </div>
      {gradeOpen && <GradeInputDialog studentName="김지훈" onSave={() => { setGradeOpen(false); showToast('성적을 저장했어요', 'success'); }} onClose={() => setGradeOpen(false)}/>}
      {memoOpen && <MemoOverlay onClose={() => setMemoOpen(false)}/>}
      <ReportViewer open={reportOpen} onClose={() => setReportOpen(false)} forTeacher/>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// MOBILE: Counseling (requests + memos)
// ────────────────────────────────────────────────────────
function TMCounseling({ go }) {
  const [tab, setTab] = React.useState('requests');
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <TMHeader help="teacher-counseling" title="상담 · 기록" leading={<BackButton onClick={() => go('dashboard')}/>}/>
      <div style={{ padding: '0 16px' }}>
        <Tabs items={[{id:'requests',label:'요청 3'},{id:'memos',label:'상담 기록'}]} activeId={tab} onChange={setTab}/>
      </div>
      <div style={{ padding: '16px' }}>
        {tab === 'requests' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { name: '이서연', why: '진로 방향 점검하고 싶어요. 5월 모의고사 결과 보고...', when: '오늘 14:20', urgent: false },
              { name: '정현우', why: '수학 학습법이 잘 안 맞는 것 같아요.', when: '오늘 10:05', urgent: false },
              { name: '박민호', why: '성적이 떨어지고 있어서 걱정돼요.', when: '어제', urgent: true },
            ].map((r, i) => (
              <Card key={i} padding={16}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <Avatar name={r.name[0]} size={36}/>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{r.name}</span>
                      {r.urgent && <Chip tone="danger" size="sm" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>긴급</Chip>}
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--fg-subtle)' }}>{r.when}</div>
                  </div>
                </div>
                <div style={{ fontSize: 13, color: 'var(--fg-default)', lineHeight: 1.5, marginBottom: 10 }} className="kr-heading">{r.why}</div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <Button variant="primary" size="sm" style={{ flex: 1 }}>수락</Button>
                  <Button variant="outline" size="sm" style={{ flex: 1 }}>다른 시간</Button>
                </div>
              </Card>
            ))}
          </div>
        )}
        {tab === 'memos' && (
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <TextInput value="" onChange={() => {}} placeholder="학생·내용 검색" leading={<IcSearch size={15}/>} style={{ flex: 1, height: 40 }}/>
              <Button variant="primary" size="sm" leading={<IcPlus size={14}/>} onClick={() => notReady('상담 기록 추가')}>추가</Button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {COUNSELING_RECORDS.map((r) => (
                <Card key={r.id} padding={14}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <Avatar name={r.student[0]} size={28}/>
                    <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)', flex: 1 }}>{r.student}</span>
                    <Chip tone={r.type === '메모' ? 'neutral' : 'info'} size="sm">{r.type}</Chip>
                    <Chip tone={r.visible ? 'success' : 'neutral'} size="sm">{r.visible ? '공개' : '비공개'}</Chip>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--fg-subtle)', marginBottom: 4 }} className="num">{r.date}</div>
                  <div style={{ fontSize: 13, color: 'var(--fg-default)', lineHeight: 1.5 }} className="kr-heading">{r.summary}</div>
                </Card>
              ))}
            </div>
            <div style={{ marginTop: 12, padding: 12, background: 'var(--info-bg)', borderRadius: 10, fontSize: 11, color: 'var(--brand-600)', display: 'flex', gap: 8, lineHeight: 1.5 }}>
              <IcShield size={13} style={{ flexShrink: 0, marginTop: 1 }}/>
              <span className="kr-heading">상담 기록은 담당 학생·교사만 열람할 수 있어요. 모든 열람·수정은 감사 로그에 남아요.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// MOBILE: Messages (uses TeacherMessages thread list mobile-optimized)
// ────────────────────────────────────────────────────────
function TMMessages({ go }) {
  const [selected, setSelected] = React.useState(null);
  const [search, setSearch] = React.useState('');
  const [composeOpen, setComposeOpen] = React.useState(false);
  if (selected) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--bg-canvas)' }}>
        <div style={{ padding: '8px 12px 12px', background: 'var(--bg-surface)', borderBottom: '1px solid var(--line-subtle)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <BackButton onClick={() => setSelected(null)}/>
          <Avatar name={selected.avatar} size={32}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{selected.peer}</div>
            <div style={{ fontSize: 11, color: 'var(--fg-subtle)' }}>{selected.grade}반</div>
          </div>
          <IconButton icon={<IcCalendar size={18}/>} ariaLabel="상담 예약"/>
        </div>
        <div className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <DateDivider text="오늘"/>
          <MessageBubble side="peer" name={selected.avatar} body={selected.preview} time={selected.time}/>
          <MessageBubble side="me" body="네 좋아요, 같이 봐요." time="방금"/>
        </div>
        <div style={{ padding: '8px 12px 12px', background: 'var(--bg-surface)', borderTop: '1px solid var(--line-subtle)' }}>
          <div style={{ display: 'flex', gap: 4, marginBottom: 8, overflow: 'auto' }} className="toss-scroll">
            <Chip tone="info" size="sm">일반</Chip>
            <Chip tone="purple" size="sm">메모</Chip>
            <Chip tone="warning" size="sm">예약</Chip>
            <Chip tone="brand" size="sm">피드백</Chip>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', background: 'var(--bg-muted)', borderRadius: 24, padding: '6px 6px 6px 16px' }}>
            <input placeholder="메시지를 입력하세요" style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: 15, minWidth: 0 }}/>
            <button style={{ width: 36, height: 36, borderRadius: '50%', border: 'none', background: 'var(--line-strong)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <IcSend size={16}/>
            </button>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <TMHeader title="메시지" leading={<BackButton onClick={() => go('dashboard')}/>} trailing={<IconButton icon={<IcPlus size={20}/>} ariaLabel="새 메시지" onClick={() => setComposeOpen(true)}/>}/>
      <div style={{ padding: '0 16px 12px' }}>
        <TextInput value={search} onChange={setSearch} placeholder="학생 이름 검색" leading={<IcSearch size={16}/>}/>
      </div>
      <div style={{ padding: '0 16px 24px' }}>
        <Card padding={0}>
          {MESSAGE_THREADS_TEACHER.filter(t => t.peer.includes(search)).map((t, i, arr) => (
            <div key={t.id} onClick={() => setSelected(t)} style={{
              display: 'flex', gap: 12, padding: '14px 16px',
              borderBottom: i < arr.length-1 ? '1px solid var(--line-subtle)' : 'none',
              cursor: 'pointer', background: t.unread ? 'rgba(49,130,246,0.025)' : 'transparent',
            }}>
              <Avatar name={t.avatar} size={40}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6, marginBottom: 2 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }}>{t.peer}</span>
                  <span style={{ fontSize: 10, color: 'var(--fg-subtle)' }}>{t.time}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6, alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: t.unread ? 'var(--fg-default)' : 'var(--fg-muted)', fontWeight: t.unread ? 600 : 400, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} className="kr-heading">{t.preview}</span>
                  {t.unread > 0 && <span style={{ background: 'var(--brand-500)', color: '#fff', fontSize: 9, fontWeight: 700, padding: '0 5px', minWidth: 16, height: 16, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{t.unread}</span>}
                </div>
              </div>
            </div>
          ))}
        </Card>
      </div>
      {composeOpen && <TMComposeSheet onClose={() => setComposeOpen(false)} onOpenThread={(t) => { setComposeOpen(false); setSelected(t); }}/>}
    </div>
  );
}

// Mobile compose sheet — pick a student (or whole class) then write.
function TMComposeSheet({ onClose, onOpenThread }) {
  const [target, setTarget] = React.useState('individual');
  const [picked, setPicked] = React.useState(null);
  const [q, setQ] = React.useState('');
  const [body, setBody] = React.useState('');
  const roster = (typeof TEACHER_STUDENTS !== 'undefined' ? TEACHER_STUDENTS : []).filter(s => s.name.includes(q));
  const canSend = body.trim() && (target === 'all' || picked);
  return (
    <BottomSheet open onClose={onClose} title="새 메시지" maxHeight="88%">
      <div style={{ padding: '0 16px 16px' }}>
        <FormField label="받는 사람" style={{ marginBottom: 12 }}>
          <Tabs items={[{ id: 'individual', label: '학생 1명' }, { id: 'all', label: '학급 전체 (18명)' }]} activeId={target} onChange={(v) => { setTarget(v); setPicked(null); }}/>
        </FormField>
        {target === 'individual' && (
          <>
            <TextInput value={q} onChange={setQ} placeholder="학생 이름 검색" leading={<IcSearch size={16}/>} style={{ marginBottom: 8 }}/>
            <div style={{ maxHeight: 220, overflow: 'auto', marginBottom: 12, border: '1px solid var(--line-subtle)', borderRadius: 12 }} className="toss-scroll">
              {roster.length === 0 ? (
                <div style={{ padding: 24, textAlign: 'center', fontSize: 13, color: 'var(--fg-muted)' }}>학생을 찾을 수 없어요</div>
              ) : roster.map((s, i) => (
                <button key={s.id} onClick={() => setPicked(s)} style={{
                  display: 'flex', alignItems: 'center', gap: 10, width: '100%', textAlign: 'left',
                  padding: '12px 14px', border: 'none', cursor: 'pointer',
                  borderBottom: i < roster.length-1 ? '1px solid var(--line-subtle)' : 'none',
                  background: picked && picked.id === s.id ? 'var(--brand-50)' : 'transparent',
                }}>
                  <Avatar name={s.name[0]} size={34}/>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{s.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{s.grade}</div>
                  </div>
                  {picked && picked.id === s.id && <IcCheckCircle size={18} color="var(--brand-500)"/>}
                </button>
              ))}
            </div>
          </>
        )}
        <FormField label="내용" required style={{ marginBottom: 16 }}>
          <Textarea value={body} onChange={setBody} rows={4} placeholder={target === 'all' ? '학급 전체에게 보낼 메시지' : (picked ? `${picked.name} 학생에게 보낼 메시지` : '먼저 학생을 선택하세요')}/>
        </FormField>
        <Button variant="primary" size="lg" full disabled={!canSend} trailing={<IcSend size={15}/>}
          onClick={() => {
            if (target === 'all') { showToast('학급 전체에게 메시지를 보냈어요', 'success'); onClose(); }
            else { showToast(`${picked.name} 학생에게 메시지를 보냈어요`, 'success'); onOpenThread({ id: 't_' + picked.id, peer: picked.name, avatar: picked.name[0], grade: picked.grade, preview: body, time: '방금', unread: 0 }); }
          }}>
          {target === 'all' ? '학급 전체에게 보내기' : '보내기'}
        </Button>
      </div>
    </BottomSheet>
  );
}
function TMCalendar({ go }) {
  const [month, setMonth] = React.useState({ y: 2026, m: 4 });
  const [selected, setSelected] = React.useState('2026-05-19');
  const [composeOpen, setComposeOpen] = React.useState(false);
  const [detail, setDetail] = React.useState(null);
  useBroadcasts();
  const [viewStudent, setViewStudent] = React.useState(null);
  const grid = buildMonth(month.y, month.m);
  const source = viewStudent ? mergeBroadcasts(ROSTER_CALENDARS[viewStudent].events, viewStudent) : CAL_EVENTS;
  const selectedEvents = source[selected] || [];
  const monthLabel = `${month.y}년 ${month.m + 1}월`;
  const readOnly = !!viewStudent;
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <TMHeader title="캘린더" leading={<BackButton onClick={() => go('dashboard')}/>} trailing={<IconButton icon={<IcPlus size={20}/>} ariaLabel="일정·메모 보내기" onClick={() => setComposeOpen(true)}/>}/>
      {/* student view selector */}
      <div style={{ padding: '0 16px 10px', display: 'flex', gap: 6, overflow: 'auto' }} className="toss-scroll">
        <button onClick={() => setViewStudent(null)} style={{
          flexShrink: 0, padding: '6px 12px', borderRadius: 999, border: '1px solid', whiteSpace: 'nowrap',
          borderColor: !viewStudent ? 'var(--brand-500)' : 'var(--line-strong)',
          background: !viewStudent ? 'var(--brand-50)' : 'var(--bg-surface)',
          color: !viewStudent ? 'var(--brand-600)' : 'var(--fg-default)', fontSize: 12, fontWeight: 600, cursor: 'pointer',
        }}>내 캘린더</button>
        {Object.entries(ROSTER_CALENDARS).map(([id, s]) => (
          <button key={id} onClick={() => setViewStudent(id)} style={{
            flexShrink: 0, padding: '6px 12px', borderRadius: 999, border: '1px solid', whiteSpace: 'nowrap',
            borderColor: viewStudent === id ? 'var(--brand-500)' : 'var(--line-strong)',
            background: viewStudent === id ? 'var(--brand-50)' : 'var(--bg-surface)',
            color: viewStudent === id ? 'var(--brand-600)' : 'var(--fg-default)', fontSize: 12, fontWeight: 600, cursor: 'pointer',
          }}>{s.name}</button>
        ))}
      </div>
      {readOnly && (
        <div style={{ margin: '0 16px 10px', padding: '8px 12px', background: 'var(--bg-muted)', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--fg-muted)' }}>
          <IcEye size={13}/><span className="kr-heading">{ROSTER_CALENDARS[viewStudent].name} 학생 캘린더 · 조회 전용</span>
        </div>
      )}
      <div style={{ padding: '0 16px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <IconButton icon={<IcChevronLeft size={20}/>} onClick={() => setMonth(m => ({ y: m.m === 0 ? m.y - 1 : m.y, m: m.m === 0 ? 11 : m.m - 1 }))} ariaLabel="이전"/>
        <div className="num" style={{ fontSize: 17, fontWeight: 800, color: 'var(--fg-strong)' }}>{monthLabel}</div>
        <IconButton icon={<IcChevronRight size={20}/>} onClick={() => setMonth(m => ({ y: m.m === 11 ? m.y + 1 : m.y, m: m.m === 11 ? 0 : m.m + 1 }))} ariaLabel="다음"/>
      </div>
      <Card padding={10} style={{ margin: '0 16px 12px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: 4 }}>
          {['일','월','화','수','목','금','토'].map((d, i) => (
            <div key={d} style={{ textAlign: 'center', fontSize: 10, fontWeight: 700, color: i === 0 ? 'var(--danger)' : i === 6 ? 'var(--brand-600)' : 'var(--fg-muted)', padding: '4px 0' }}>{d}</div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2 }}>
          {grid.map((cell, i) => {
            if (!cell) return <div key={i} style={{ aspectRatio: '1' }}/>;
            const events = source[cell.key] || [];
            const isSelected = selected === cell.key;
            const isToday = cell.key === '2026-05-17';
            return (
              <button key={i} onClick={() => setSelected(cell.key)} style={{
                aspectRatio: '1', border: 'none', cursor: 'pointer', position: 'relative',
                background: isSelected ? 'var(--brand-500)' : (isToday ? 'var(--brand-50)' : 'transparent'),
                color: isSelected ? '#fff' : (isToday ? 'var(--brand-600)' : (i % 7 === 0 ? 'var(--danger)' : 'var(--fg-strong)')),
                borderRadius: 8, fontSize: 12, fontWeight: isSelected || isToday ? 700 : 500,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              }}>
                <span className="num">{cell.day}</span>
                {events.length > 0 && (
                  <div style={{ display: 'flex', gap: 2, marginTop: 1 }}>
                    {events.slice(0, 3).map((e, k) => (
                      <span key={k} style={{ width: 3, height: 3, borderRadius: '50%', background: isSelected ? '#fff' : eventColor(e.type).dot }}/>
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </Card>
      <div style={{ padding: '0 16px 24px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 8 }}>
          <span className="num">{selected.slice(5, 7)}월 {selected.slice(8, 10)}일</span> 일정
        </div>
        {selectedEvents.length === 0 ? (
          <Card padding={20}>
            <EmptyState icon={<IcCalendar size={20}/>} title="일정 없음"/>
          </Card>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
            {selectedEvents.map((e, i) => (
              <div key={i} onClick={() => e.fromTeacher && setDetail(e)} style={{ cursor: e.fromTeacher ? 'pointer' : 'default' }}>
                <EventCard ev={e}/>
              </div>
            ))}
          </div>
        )}

        {readOnly ? (
          <Card padding={16} style={{ marginTop: 8 }}><WeekStudyPanel/></Card>
        ) : (
        <>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)', margin: '16px 0 4px' }}>대기 중인 상담 요청 2</div>
        <div style={{ fontSize: 11, color: 'var(--fg-subtle)', marginBottom: 8 }}>수락하면 <strong>{selected.slice(5,7)}/{selected.slice(8,10)}</strong>에 확정 · 모두에게 알림</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { name: '이서연', topic: '진로 방향 점검', when: '5/22 14:00 희망' },
            { name: '박민호', topic: '성적 하락 상담', when: '5/27 14:00 희망' },
          ].map((r, i) => (
            <Card key={i} padding={12}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar name={r.name[0]} size={32}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }}>{r.name} <span style={{ fontWeight: 500, color: 'var(--fg-muted)' }}>· {r.topic}</span></div>
                  <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{r.when}</div>
                </div>
                <Button variant="primary" size="sm" onClick={() => showToast(`${r.name} 학생 상담을 ${selected.slice(5,7)}/${selected.slice(8,10)}에 확정했어요 · 모두에게 알림이 갔어요`, 'success')}>수락</Button>
              </div>
            </Card>
          ))}
        </div>
        </>
        )}
      </div>
      <BroadcastComposeDialog open={composeOpen} onClose={() => setComposeOpen(false)}/>
      <BroadcastDetailSheet open={!!detail} ev={detail} onClose={() => setDetail(null)} forTeacher/>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// MOBILE: Notifications
// ────────────────────────────────────────────────────────
function TMNotifications({ go }) {
  const items = [
    { id: 'tn1', icon: <IcMessage/>, tone: 'warning', title: '박민호 학생이 상담을 요청했어요', body: '"성적이 떨어지고 있어서 걱정돼요..."', time: '12분 전', unread: true },
    { id: 'tn2', icon: <IcSparkles/>, tone: 'purple', title: '김지훈 학생의 AI 리포트', body: '대화 12회 기반 1차 리포트 준비됨', time: '2시간 전', unread: true },
    { id: 'tn3', icon: <IcChart/>, tone: 'info', title: '학급 평균 +1.2점', body: '5월 모의고사 학급 평균 상승', time: '어제', unread: true },
    { id: 'tn4', icon: <IcCheckCircle/>, tone: 'success', title: '학급 가입: 윤다은', body: '초대코드를 통해 학급에 참여', time: '2일 전', unread: false },
    { id: 'tn5', icon: <IcCreditCard/>, tone: 'neutral', title: '무료 체험 시작', body: '5월 31일까지 모든 기능 사용 가능', time: '5월 1일', unread: false },
  ];
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <TMHeader title="알림" leading={<BackButton onClick={() => go('dashboard')}/>} trailing={<button style={{ background: 'transparent', border: 'none', color: 'var(--fg-muted)', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>모두 읽음</button>}/>
      <div style={{ padding: '0 16px', display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--fg-subtle)', marginBottom: 12 }}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--success)' }}/>실시간 연결됨 (SSE)
      </div>
      <div style={{ padding: '0 16px 24px' }}>
        <Card padding={0}>
          {items.map((n, i) => (
            <div key={n.id} style={{
              display: 'flex', gap: 12, padding: '14px 16px',
              borderBottom: i < items.length-1 ? '1px solid var(--line-subtle)' : 'none',
              background: n.unread ? 'rgba(49,130,246,0.025)' : 'transparent',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: `var(--${n.tone === 'brand' ? 'brand-50' : n.tone === 'purple' ? 'accent-purple-bg' : n.tone === 'success' ? 'success-bg' : n.tone === 'warning' ? 'warning-bg' : n.tone === 'info' ? 'info-bg' : 'neutral-bg'})`,
                color: `var(--${n.tone === 'brand' ? 'brand-500' : n.tone === 'purple' ? 'accent-purple' : n.tone === 'success' ? 'success' : n.tone === 'warning' ? 'warning' : n.tone === 'info' ? 'info' : 'neutral-fg'})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>{React.cloneElement(n.icon, { size: 16 })}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 2 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }} className="kr-heading">{n.title}</span>
                  <span style={{ fontSize: 10, color: 'var(--fg-subtle)', flexShrink: 0 }}>{n.time}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--fg-muted)', lineHeight: 1.45 }} className="kr-heading">{n.body}</div>
              </div>
              {n.unread && <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--brand-500)', marginTop: 12 }}/>}
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// MOBILE: Billing
// ────────────────────────────────────────────────────────
function TMBilling({ go }) {
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <TMHeader title="구독 및 결제" leading={<BackButton onClick={() => go('dashboard')}/>}/>
      <div style={{ padding: '0 16px 24px' }}>
        <Card padding={20} style={{ marginBottom: 12, background: 'linear-gradient(135deg, #EBF4FF 0%, #FFFFFF 100%)' }}>
          <Chip tone="info" leading={<IcSparkles size={11}/>}>무료 체험 중</Chip>
          <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--fg-strong)', marginTop: 10 }}>교사 플랜</div>
          <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>학급 관리 · 초대코드 · 학생 리포트</div>
          <div style={{ marginTop: 16, padding: 12, background: 'rgba(255,255,255,0.7)', borderRadius: 12, display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 12, color: 'var(--fg-muted)' }}>월 결제 금액</span>
            <span className="num" style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>30,000원</span>
          </div>
          <div style={{ padding: 12, background: 'rgba(255,255,255,0.7)', borderRadius: 12, display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
            <span style={{ fontSize: 12, color: 'var(--fg-muted)' }}>체험 종료일</span>
            <span className="num" style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>2026. 05. 31</span>
          </div>
          <Button variant="primary" size="lg" full style={{ marginTop: 16 }}>지금 결제 시작</Button>
        </Card>
        <SectionCard title="결제 수단" style={{ marginBottom: 12 }}>
          <div style={{ padding: 16, background: 'var(--bg-muted)', borderRadius: 12, textAlign: 'center', border: '1px dashed var(--line-strong)' }}>
            <IcCreditCard size={22} color="var(--fg-subtle)" style={{ margin: '0 auto 8px' }}/>
            <div style={{ fontSize: 12, color: 'var(--fg-muted)' }} className="kr-heading">결제 연동 준비 중</div>
          </div>
        </SectionCard>
        <SectionCard title="결제 내역">
          <EmptyState icon={<IcDoc size={22}/>} title="아직 결제 내역이 없어요"/>
        </SectionCard>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// MOBILE: Profile
// ────────────────────────────────────────────────────────
function TMProfile({ go }) {
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <TMHeader title="내정보"/>
      <div style={{ padding: '0 16px 24px' }}>
        <Card padding={20} style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 14 }}>
          <Avatar name="이" size={56}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--fg-strong)' }}>이지원 선생님</div>
            <div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>한빛고등학교 2-3반 담임</div>
            <Chip tone="info" size="sm" style={{ marginTop: 6 }}>교사 플랜 · 무료 체험</Chip>
          </div>
        </Card>
        <Card padding={0} style={{ marginBottom: 12 }}>
          <ListRow leading={<div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--info-bg)', color: 'var(--brand-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IcSchool size={16}/></div>} title="학급 관리" subtitle="18/30명" trailing={<IcChevronRight size={18} color="var(--fg-subtle)"/>} onClick={() => go('classroom')}/>
          <ListRow leading={<div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--accent-purple-bg)', color: 'var(--accent-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IcUsers size={16}/></div>} title="학생 관리" subtitle="18명 활성" trailing={<IcChevronRight size={18} color="var(--fg-subtle)"/>} onClick={() => go('students')}/>
          <ListRow leading={<div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--success-bg)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IcCreditCard size={16}/></div>} title="구독 및 결제" subtitle="무료 체험 18일 남음" trailing={<IcChevronRight size={18} color="var(--fg-subtle)"/>} onClick={() => go('billing')} divider={false}/>
        </Card>
        <Card padding={0} style={{ marginBottom: 12 }}>
          <ListRow leading={<div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--warning-bg)', color: 'var(--warning)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IcBell size={16}/></div>} title="알림 설정" trailing={<IcChevronRight size={18} color="var(--fg-subtle)"/>} onClick={() => notReady('알림 설정')}/>
          <ListRow leading={<div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--brand-50)', color: 'var(--brand-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IcShield size={16}/></div>} title="개인정보 및 보안" trailing={<IcChevronRight size={18} color="var(--fg-subtle)"/>} onClick={() => notReady('개인정보 및 보안')} divider={false}/>
        </Card>
        <button style={{ width: '100%', padding: 14, border: 'none', background: 'transparent', color: 'var(--fg-muted)', fontSize: 14, cursor: 'pointer' }}>로그아웃</button>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// MOBILE: Dashboard (already defined in cross-platform.jsx as TeacherMobileDashboard)
// But we'll redefine here with `go` prop wiring
// ────────────────────────────────────────────────────────
function TMDashboard({ go }) {
  return (
    <div style={{ padding: '12px 16px 24px', background: 'var(--bg-canvas)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 19, fontWeight: 700, color: 'var(--fg-strong)', letterSpacing: '-0.4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>안녕하세요, 이지원 선생님</div>
          <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>한빛고 2-3 · 18/30명</div>
        </div>
        <IconButton icon={<IcBell size={22}/>} onClick={() => go('notifications')} badge={3} ariaLabel="알림"/>
      </div>

      <Card padding={18} style={{ marginBottom: 12, background: 'linear-gradient(135deg, #3182F6 0%, #1957C2 100%)', color: '#fff' }} onClick={() => go('classroom')} hoverable>
        <div style={{ fontSize: 11, opacity: 0.85, marginBottom: 6 }}>학급 초대코드</div>
        <div className="num" style={{ fontSize: 26, fontWeight: 800, letterSpacing: '5px' }}>H8K4 9P</div>
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <button style={{ flex: 1, padding: '8px 0', border: 'none', borderRadius: 10, background: 'rgba(255,255,255,0.18)', color: '#fff', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>복사</button>
          <button style={{ flex: 1, padding: '8px 0', border: 'none', borderRadius: 10, background: '#fff', color: 'var(--brand-600)', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>학급 보기</button>
        </div>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginBottom: 12 }}>
        <div onClick={() => go('completion')} style={{ cursor: 'pointer' }}>
          <MetricCard label="이번 주 활동" value="12명" delta="활성" deltaTone="success" icon={<IcZap size={16}/>}/>
        </div>
        <div onClick={() => go('counseling')} style={{ cursor: 'pointer' }}>
          <MetricCard label="상담 요청" value="3건" delta="신규 2" deltaTone="warning" icon={<IcMessage size={16}/>}/>
        </div>
      </div>

      <SectionCard title="오늘 주목할 학생" subtitle="우선순위 3명" style={{ marginBottom: 12 }} action={<button onClick={() => go('students')} style={{ background: 'transparent', border: 'none', color: 'var(--fg-muted)', fontSize: 12, fontWeight: 600 }}>전체</button>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { name: '박민호', why: '수학 -8점, 학습 25%', tone: 'danger' },
            { name: '이서연', why: '상담 요청 · AI 리포트 대기', tone: 'warning' },
            { name: '정현우', why: '꾸준한 상승 추세', tone: 'success' },
          ].map((s, i) => (
            <div key={i} onClick={() => go('student-detail')} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', border: '1px solid var(--line-subtle)', borderRadius: 10, cursor: 'pointer' }}>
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

      <SectionCard title="상담 요청 대기" subtitle="3건" style={{ marginBottom: 12 }} action={<button onClick={() => go('counseling')} style={{ background: 'transparent', border: 'none', color: 'var(--fg-muted)', fontSize: 12, fontWeight: 600 }}>전체</button>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { name: '이서연', when: '오늘 14:00 희망' },
            { name: '정현우', when: '오늘 10:00 희망' },
          ].map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Avatar name={r.name[0]} size={32}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }}>{r.name}</div>
                <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{r.when}</div>
              </div>
              <Button variant="brandSoft" size="sm" onClick={() => go('counseling')}>처리</Button>
            </div>
          ))}
        </div>
      </SectionCard>

      <Card padding={16} onClick={() => go('billing')} hoverable>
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

// ────────────────────────────────────────────────────────
// Main TeacherMobileFullApp — all teacher screens in mobile
// ────────────────────────────────────────────────────────
function TeacherMobileFullApp({ initialScreen = 'dashboard', withToasts = false }) {
  const [screen, setScreen] = usePersistentScreen('teacher-mobile', initialScreen);
  const showBottomNav = ['dashboard', 'students', 'completion', 'messages', 'calendar', 'more', 'profile', 'announcements', 'teacher-info'].includes(screen);
  const [coach, setCoach] = React.useState(() => { try { return window.__LIVE_MODE && !localStorage.getItem('jinro:mtour:teacher'); } catch (e) { return false; } });
  const endCoach = () => { try { localStorage.setItem('jinro:mtour:teacher', '1'); } catch (e) {} setCoach(false); };
  const navId = screen === 'student-detail' ? 'students' : (screen === 'profile' || screen === 'billing' || screen === 'classroom' || screen === 'counseling' || screen === 'notifications' || screen === 'ai-view' || screen === 'calendar' || screen === 'consents' || screen === 'announcements' || screen === 'teacher-info') ? 'more' : screen;
  const cycle = withToasts ? useToastCycle(SAMPLE_TOASTS.teacher, 4200) : { active: [], close: () => {} };

  return (
    <div data-app-root style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--bg-canvas)', position: 'relative' }}>
      <div style={{ flex: 1, overflow: 'auto', paddingTop: 54 }} className="toss-scroll">
        {screen === 'dashboard' && <TMDashboard go={setScreen}/>}
        {screen === 'classroom' && <TMClassroom go={setScreen}/>}
        {screen === 'students' && <TMStudents go={setScreen}/>}
        {screen === 'student-detail' && <TMStudentDetail go={setScreen}/>}
        {screen === 'counseling' && <TMCounseling go={setScreen}/>}
        {screen === 'messages' && <TMMessages go={setScreen}/>}
        {screen === 'calendar' && <TMCalendar go={setScreen}/>}
        {screen === 'notifications' && <TMNotifications go={setScreen}/>}
        {screen === 'billing' && <TMBilling go={setScreen}/>}
        {screen === 'profile' && <TeacherProfileMobile go={setScreen}/>}
        {screen === 'settings-password' && <SettingsPassword back={() => setScreen('profile')}/>}
        {screen === 'settings-notifications' && <SettingsNotifications back={() => setScreen('profile')} role="teacher"/>}
        {screen === 'settings-terms' && <SettingsTerms back={() => setScreen('profile')}/>}
        {screen === 'more' && <TMMore go={setScreen}/>}
        {screen === 'completion' && <TMCompletion go={setScreen}/>}
        {screen === 'ai-view' && <TMAIView go={setScreen}/>}
        {screen === 'consents' && <ConsentManagement go={setScreen} role="teacher"/>}
        {screen === 'announcements' && <AnnouncementsScreen role="teacher" variant="mobile" onBack={() => setScreen('more')}/>}
        {screen === 'teacher-info' && <TeacherInfoScreen go={setScreen}/>}
      </div>
      {showBottomNav && (
        <MobileBottomNav items={TEACHER_MOBILE_NAV_FULL} activeId={navId} onChange={(id) => {
          if (id === 'more') setScreen('more');
          else setScreen(id);
        }}/>
      )}
      {withToasts && <MobileToastHost toasts={cycle.active} onClose={cycle.close}/>}
      {coach && screen === 'dashboard' && <MobileCoachTour role="teacher" onDone={endCoach}/>}
    </div>
  );
}

// ────────────────────────────────────────────────────────
// MOBILE: Completion status (teacher)
// ────────────────────────────────────────────────────────
function TMCompletion({ go }) {
  const students = [
    { name: '강하늘', done: 8, total: 8, tone: 'success' },
    { name: '윤다은', done: 7, total: 8, tone: 'success' },
    { name: '이서연', done: 7, total: 8, tone: 'success' },
    { name: '최유진', done: 6, total: 8, tone: 'info' },
    { name: '김지훈', done: 5, total: 8, tone: 'info' },
    { name: '정현우', done: 4, total: 8, tone: 'info' },
    { name: '오세진', done: 3, total: 8, tone: 'danger' },
    { name: '박민호', done: 2, total: 8, tone: 'danger' },
  ];
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <TMHeader help="teacher-completion" title="학습 완료 현황" subtitle="이번 주 진행률" leading={<BackButton onClick={() => go('dashboard')}/>}/>
      <div style={{ padding: '0 16px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginBottom: 12 }}>
          <MetricCard label="학급 평균" value="63%" delta="+8" deltaTone="success" icon={<IcCheck size={16}/>}/>
          <MetricCard label="주의 필요" value="2명" delta="40%↓" deltaTone="danger" icon={<IcAlert size={16}/>}/>
        </div>
        <Card padding={0}>
          {students.map((s, i, arr) => {
            const pct = Math.round(s.done / s.total * 100);
            return (
              <div key={i} onClick={() => go('student-detail')} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '12px 16px',
                borderBottom: i < arr.length-1 ? '1px solid var(--line-subtle)' : 'none',
                cursor: 'pointer',
              }}>
                <Avatar name={s.name[0]} size={32}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }}>{s.name}</span>
                    <span className="num" style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{s.done}/{s.total}</span>
                  </div>
                  <ProgressBar value={s.done} max={s.total} height={4} color={`var(--${s.tone === 'info' ? 'brand-500' : s.tone})`}/>
                </div>
                <Chip tone={s.tone} size="sm">{pct}%</Chip>
              </div>
            );
          })}
        </Card>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// MOBILE: Teacher AI view (read-only)
// ────────────────────────────────────────────────────────
function TMAIView({ go }) {
  const [tab, setTab] = React.useState('summary');
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <TMHeader title="김지훈 · AI 리포트" subtitle="대화 12회 기반 1차 리포트" leading={<BackButton onClick={() => go('students')}/>}/>
      <div style={{ padding: '0 16px 16px' }}>
        <div style={{ display: 'flex', gap: 6, overflow: 'auto' }} className="toss-scroll">
          {[
            { id: 'summary', label: '요약' },
            { id: 'signals', label: '단서' },
            { id: 'hypothesis', label: '가설' },
            { id: 'transcript', label: '대화' },
          ].map(t => {
            const active = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                border: 'none', padding: '6px 12px', borderRadius: 999, whiteSpace: 'nowrap',
                background: active ? 'var(--brand-500)' : 'var(--bg-surface)',
                color: active ? '#fff' : 'var(--fg-default)',
                fontSize: 12, fontWeight: 600, cursor: 'pointer', flexShrink: 0,
              }}>{t.label}</button>
            );
          })}
        </div>
      </div>
      <div style={{ padding: '0 16px 24px' }}>
        <div style={{ padding: 12, background: 'var(--warning-bg)', borderRadius: 10, fontSize: 11, color: 'var(--warning)', display: 'flex', gap: 8, marginBottom: 12, lineHeight: 1.5 }}>
          <IcShield size={13} style={{ marginTop: 1, flexShrink: 0 }}/>
          <span className="kr-heading">학생 사전 동의에 따라 열람 중. 외부 공유 시 학생에게 알림이 가요.</span>
        </div>
        {tab === 'summary' && (
          <Card padding={20} style={{ background: 'linear-gradient(135deg, #EFF4FF 0%, #F4ECFF 100%)' }}>
            <Chip tone="purple" size="sm" style={{ marginBottom: 10 }}>1차 리포트</Chip>
            <div style={{ fontSize: 19, fontWeight: 800, color: 'var(--fg-strong)', lineHeight: 1.3 }} className="kr-heading">
              시각적 감각으로 이야기를 만드는, 표현형 크리에이터
            </div>
            <div style={{ fontSize: 13, color: 'var(--fg-default)', marginTop: 10, lineHeight: 1.6 }} className="kr-heading">
              영상 편집·콘텐츠 기획에서 몰입을 보이며, 타인의 반응으로부터 동기를 얻는 모습이 반복적으로 관찰돼요.
            </div>
          </Card>
        )}
        {tab === 'signals' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {SIGNALS.map((s, i) => (
              <Card key={i} padding={12}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <Chip tone={s.tone} size="sm">{s.tag}</Chip>
                  <span style={{ fontSize: 13, color: 'var(--fg-default)', flex: 1 }} className="kr-heading">{s.text}</span>
                </div>
              </Card>
            ))}
          </div>
        )}
        {tab === 'hypothesis' && (
          <Card padding={16}>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 8 }} className="kr-heading">콘텐츠 디자인 또는 영상 연출 방향</div>
            <div style={{ fontSize: 12, color: 'var(--fg-muted)', lineHeight: 1.6 }} className="kr-heading">
              시각적 표현물을 만들고 즉시 반응을 받는 직무가 적합 가능성이 높음. 대화량 12회 — 가설 형성 초기.
            </div>
          </Card>
        )}
        {tab === 'transcript' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <ChatBubble msg={{ role: 'ai', text: '요즘 가장 몰입한 일은?' }}/>
            <ChatBubble msg={{ role: 'user', text: '동아리에서 영상 편집을 했어요.' }}/>
            <ChatBubble msg={{ role: 'ai', text: '어떤 부분이 재밌었어요?' }}/>
            <ChatBubble msg={{ role: 'user', text: '편집할 때요. 컷 순서 바꾸면서 분위기 바뀌는 게 신기했어요.' }}/>
          </div>
        )}
      </div>
    </div>
  );
}

function TMMore({ go }) {
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <TMHeader title="더보기"/>
      <div style={{ padding: '0 16px 24px' }}>
        <Card padding={0}>
          {[
            { id: 'classroom', label: '학급 관리', icon: <IcSchool/>, sub: '18/30명 · 초대코드', tone: 'brand' },
            { id: 'calendar', label: '캘린더', icon: <IcCalendar/>, sub: '오늘 상담 3건', tone: 'purple' },
            { id: 'counseling', label: '상담 · 기록', icon: <IcClipboard/>, sub: '요청 3건 · 상담 기록 관리', tone: 'warning' },
            { id: 'ai-view', label: '학생 AI 리포트', icon: <IcSparkles/>, sub: '김지훈 외 2명 준비됨', tone: 'purple' },
            { id: 'notifications', label: '알림', icon: <IcBell/>, sub: '3개 안 읽음', tone: 'info' },
            { id: 'consents', label: '동의 관리', icon: <IcShield/>, sub: '개인정보 · 결제 동의', tone: 'success' },
            { id: 'announcements', label: '공지사항', icon: <IcFlag/>, sub: '업데이트 소식 · 건의·버그 제보', tone: 'mint' },
            { id: 'billing', label: '구독 및 결제', icon: <IcCreditCard/>, sub: '무료 체험 18일 남음', tone: 'mint' },
            { id: 'profile', label: '내정보', icon: <IcUser/>, sub: '이지원 선생님', tone: 'neutral' },
          ].map((it, i, arr) => (
            <ListRow
              key={it.id}
              leading={<div style={{ width: 32, height: 32, borderRadius: 8, background: toneBg(it.tone), color: toneFg(it.tone), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{React.cloneElement(it.icon, { size: 16 })}</div>}
              title={it.label}
              subtitle={it.sub}
              trailing={<IcChevronRight size={18} color="var(--fg-subtle)"/>}
              onClick={() => go(it.id)}
              divider={i < arr.length-1}
            />
          ))}
        </Card>
      </div>
    </div>
  );
}

Object.assign(window, { TeacherMobileFullApp });
