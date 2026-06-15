// extras-v4.jsx — shared, reused across student/teacher & web/app for parity:
//   ReportViewer        full AI career report overlay (+ download placeholder)
//   EncouragementBanner rotating study-cheer message
//   GradeYearTabs       전체/1·2·3학년 selector
//   GRADES_BY_YEAR      3-year grade dataset
//   GradeHistoryView    year-aware grade view (전체=연도추이 / 특정학년=시험별)
//   gradeYearLabel

// ════════════════════════════════════════════════════════
// Report viewer (used by 리포트 보기 everywhere)
// ════════════════════════════════════════════════════════
const REPORT_DEMO = {
  student: '김지훈',
  generated: '2026-05-13',
  turns: 12,
  headline: '시각적 감각으로 이야기를 만드는, 표현형 크리에이터',
  summary: '영상 편집·콘텐츠 기획에서 몰입을 보이며, 타인의 반응으로부터 동기를 얻는 모습이 반복적으로 관찰돼요.',
  careers: [
    { title: '미디어 콘텐츠 디자이너', score: 87, why: '영상 흐름 감각 + 시각적 표현 + 타인 반응에서 동기' },
    { title: '영상 연출가', score: 81, why: '장면 구성 몰입 + 이야기 짜는 즐거움' },
    { title: 'UX 모션 디자이너', score: 74, why: '컷·전환에 대한 민감도 + 사용자 반응 관심' },
  ],
  majors: ['영상이론과 · 한국예술종합학교', '디지털콘텐츠디자인학과 · 홍익대학교', '커뮤니케이션디자인학과 · 서울여자대학교'],
  signals: [
    { tag: '흥미', text: '영상 편집, 컷 구성', tone: 'brand' },
    { tag: '강점', text: '시각적 흐름 감각', tone: 'mint' },
    { tag: '가치', text: '타인의 반응, 표현', tone: 'purple' },
    { tag: '맥락', text: '동아리 활동 몰입', tone: 'info' },
  ],
  strengths: ['시각적 구성력', '피드백 수용·반영', '꾸준한 자기 주도 학습'],
  risks: ['진로 가설이 아직 초기 단계(대화 12회)', '실기 포트폴리오 경험 부족'],
  nextActions: ['영상 작업 3개 짧게 회고하기', '관심 학과 입시 요강 1곳 확인', '담임 선생님과 진로 상담 잡기'],
};

function ReportViewer({ open, onClose, report = REPORT_DEMO, forTeacher = false }) {
  const trapRef = useFocusTrap(open, onClose);
  if (!open) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 70, display: 'flex', alignItems: 'stretch', justifyContent: 'center' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(17,24,39,0.5)', animation: 'fadeIn 200ms' }}/>
      <div ref={trapRef} role="dialog" aria-modal="true" aria-label="AI 진로 리포트" style={{
        position: 'relative', width: 'min(640px, 100%)', background: 'var(--bg-canvas)',
        boxShadow: 'var(--shadow-pop)', overflow: 'auto', animation: 'slideRight 300ms var(--ease-toss)',
        display: 'flex', flexDirection: 'column',
      }} className="toss-scroll">
        <style>{`@keyframes slideRight { from { transform: translateX(40px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`}</style>
        {/* sticky header */}
        <div style={{ position: 'sticky', top: 0, zIndex: 2, background: 'var(--bg-surface)', borderBottom: '1px solid var(--line-subtle)', padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <BackButton onClick={onClose}/>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg-strong)' }}>AI 진로 리포트</div>
              <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{forTeacher ? report.student + ' · ' : ''}{report.generated} · 대화 {report.turns}회 기반</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button variant="outline" size="sm" leading={<IcDownload size={14}/>} onClick={() => exportReportPDF('AI 진로 리포트', ['항목','내용'], [
              ['학생', report.student], ['생성일', report.generated], ['대화 횟수', report.turns + '회'],
              ['핵심 요약', report.headline], ['상세', report.summary],
              ...report.careers.map((c, i) => [`추천 직업 ${i+1}`, `${c.title} (${c.score}점) — ${c.why}`]),
              ['추천 학과', report.majors.join(' / ')],
              ['강점', report.strengths.join(', ')],
              ['유의점', report.risks.join(', ')],
              ['다음 활동', report.nextActions.join(' / ')],
            ], { '학생': report.student || '김지훈' })}>PDF 다운로드</Button>
            {!forTeacher && <Button variant="ghost" size="sm" leading={<IcShield size={14}/>} onClick={() => showToast('선생님께 공유했어요', 'success')}>공유</Button>}
          </div>
        </div>

        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {forTeacher && (
            <div style={{ padding: 12, background: 'var(--warning-bg)', borderRadius: 10, fontSize: 12, color: 'var(--warning)', display: 'flex', gap: 8, lineHeight: 1.5 }}>
              <IcShield size={14} style={{ marginTop: 1, flexShrink: 0 }}/>
              <span className="kr-heading">학생 사전 동의 범위 내에서 열람 중이에요. 모든 열람은 기록됩니다.</span>
            </div>
          )}
          <Card padding={20} style={{ background: 'linear-gradient(135deg, #EFF4FF 0%, #F4ECFF 100%)' }}>
            <Chip tone="purple" size="sm" leading={<IcSparkles size={11}/>} style={{ marginBottom: 10 }}>1차 리포트</Chip>
            <div style={{ fontSize: 21, fontWeight: 800, color: 'var(--fg-strong)', lineHeight: 1.3 }} className="kr-heading">{report.headline}</div>
            <div style={{ fontSize: 13, color: 'var(--fg-default)', marginTop: 10, lineHeight: 1.6 }} className="kr-heading">{report.summary}</div>
          </Card>

          <SectionCard title="추천 직업">
            {report.careers.map((c, i) => (
              <div key={i} style={{ padding: '14px 0', borderTop: i === 0 ? 'none' : '1px solid var(--line-subtle)', display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--fg-strong)' }} className="kr-heading">{c.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 4, lineHeight: 1.5 }} className="kr-heading">{c.why}</div>
                </div>
                <div style={{ textAlign: 'right', minWidth: 56 }}>
                  <div className="num" style={{ fontSize: 18, fontWeight: 800, color: 'var(--brand-600)' }}>{c.score}<span style={{ fontSize: 11, fontWeight: 500, color: 'var(--fg-muted)' }}>%</span></div>
                  <div style={{ fontSize: 10, color: 'var(--fg-subtle)' }}>적합도</div>
                </div>
              </div>
            ))}
          </SectionCard>

          <SectionCard title="대화에서 보인 단서">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {report.signals.map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <Chip tone={s.tone} size="sm">{s.tag}</Chip>
                  <span style={{ fontSize: 13, color: 'var(--fg-default)', flex: 1 }} className="kr-heading">{s.text}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <SectionCard title="강점" padding={18}>
              <ul style={{ margin: 0, paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {report.strengths.map((s, i) => <li key={i} style={{ fontSize: 13, color: 'var(--fg-default)', lineHeight: 1.5 }} className="kr-heading">{s}</li>)}
              </ul>
            </SectionCard>
            <SectionCard title="유의할 점" padding={18}>
              <ul style={{ margin: 0, paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {report.risks.map((s, i) => <li key={i} style={{ fontSize: 13, color: 'var(--fg-default)', lineHeight: 1.5 }} className="kr-heading">{s}</li>)}
              </ul>
            </SectionCard>
          </div>

          <SectionCard title="추천 학과 · 대학">
            {report.majors.map((m, i) => (
              <div key={i} style={{ padding: '12px 0', borderTop: i === 0 ? 'none' : '1px solid var(--line-subtle)', fontSize: 14, color: 'var(--fg-strong)' }} className="kr-heading">{m}</div>
            ))}
          </SectionCard>

          <SectionCard title={forTeacher ? '상담 시 권장 액션' : '다음에 해보면 좋은 일'}>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {report.nextActions.map((t, i) => (
                <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'var(--brand-50)', color: 'var(--brand-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>{i + 1}</div>
                  <span style={{ fontSize: 14, color: 'var(--fg-default)', lineHeight: 1.5 }} className="kr-heading">{t}</span>
                </li>
              ))}
            </ul>
          </SectionCard>

          <div style={{ padding: 14, background: 'var(--bg-muted)', borderRadius: 12, fontSize: 12, color: 'var(--fg-muted)', lineHeight: 1.55 }} className="kr-heading">
            이 결과는 대화를 바탕으로 한 진로 탐색 참고자료예요. 최종 선택은 학생·보호자·교사 상담과 함께 결정하는 게 좋아요.
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════
// Encouragement banner (rotating)
// ════════════════════════════════════════════════════════
const STUDY_CHEERS = [
  '오늘 한 걸음이 내일의 점수예요 💪',
  '집중한 25분이 흘려보낸 2시간보다 강해요',
  '어제의 나보다 1문제만 더 풀어봐요',
  '꾸준함이 결국 재능을 이겨요',
  '지금 이 순간도 성장 중이에요',
  '작은 완료가 모여 큰 변화를 만들어요',
  '오늘 못한 건 괜찮아요. 내일 또 하면 돼요',
  '목표까지 한 칸씩, 잘 가고 있어요',
];

function EncouragementBanner({ compact = false }) {
  const [idx, setIdx] = React.useState(() => Math.floor(Math.random() * STUDY_CHEERS.length));
  const [fade, setFade] = React.useState(true);
  React.useEffect(() => {
    const t = setInterval(() => {
      setFade(false);
      setTimeout(() => { setIdx(i => (i + 1) % STUDY_CHEERS.length); setFade(true); }, 280);
    }, 4200);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      padding: compact ? '8px 12px' : '10px 14px',
      background: 'linear-gradient(135deg, #EBF4FF 0%, #F4ECFF 100%)',
      borderRadius: 10, marginBottom: 12,
    }}>
      <IcSparkles size={compact ? 13 : 15} color="var(--accent-purple)" style={{ flexShrink: 0 }}/>
      <span style={{
        fontSize: compact ? 12 : 13, fontWeight: 600, color: 'var(--brand-700)',
        opacity: fade ? 1 : 0, transition: 'opacity 280ms var(--ease-std)',
      }} className="kr-heading">{STUDY_CHEERS[idx]}</span>
    </div>
  );
}

// ════════════════════════════════════════════════════════
// 3-year grade data + year-aware view
// ════════════════════════════════════════════════════════
const GRADES_BY_YEAR = {
  1: {
    label: '1학년',
    exams: [
      { exam: '1학년 3월', date: '2024-03-15', 국어: 82, 수학: 70, 영어: 80, 사회: 85, 과학: 68 },
      { exam: '1학년 6월', date: '2024-06-10', 국어: 84, 수학: 72, 영어: 82, 사회: 86, 과학: 70 },
      { exam: '1학년 9월', date: '2024-09-12', 국어: 85, 수학: 74, 영어: 83, 사회: 88, 과학: 69 },
      { exam: '1학년 11월', date: '2024-11-14', 국어: 86, 수학: 75, 영어: 84, 사회: 89, 과학: 71 },
    ],
  },
  2: {
    label: '2학년',
    exams: [
      { exam: '2학년 3월', date: '2025-03-15', 국어: 88, 수학: 76, 영어: 84, 사회: 90, 과학: 71 },
      { exam: '2학년 6월', date: '2025-06-12', 국어: 91, 수학: 78, 영어: 86, 사회: 92, 과학: 75 },
      { exam: '2학년 9월', date: '2025-09-10', 국어: 89, 수학: 80, 영어: 85, 사회: 91, 과학: 72 },
      { exam: '2학년 11월', date: '2025-11-13', 국어: 93, 수학: 82, 영어: 88, 사회: 91, 과학: 70 },
    ],
  },
  3: {
    label: '3학년',
    exams: [
      { exam: '3학년 3월', date: '2026-03-15', 국어: 91, 수학: 84, 영어: 87, 사회: 92, 과학: 73 },
      { exam: '3학년 5월', date: '2026-05-10', 국어: 93, 수학: 86, 영어: 90, 사회: 93, 과학: 76 },
    ],
  },
};
const GRADE_SUBJECTS = ['국어', '수학', '영어', '사회', '과학'];
const gradeAvg = (r) => Math.round(GRADE_SUBJECTS.reduce((s, k) => s + (r[k] || 0), 0) / GRADE_SUBJECTS.length * 10) / 10;

function GradeYearTabs({ value, onChange }) {
  return (
    <Tabs
      items={[
        { id: 'all', label: '전 학년' },
        { id: '1', label: '1학년' },
        { id: '2', label: '2학년' },
        { id: '3', label: '3학년' },
      ]}
      activeId={value}
      onChange={onChange}
    />
  );
}

// Simple line chart for a series of {label, value}
function YearLineChart({ points, height = 150 }) {
  const w = 600, pad = 28;
  const vals = points.map(p => p.value);
  const max = Math.max(...vals) + 4, min = Math.min(...vals) - 6;
  const xs = points.map((_, i) => pad + (i * (w - pad * 2)) / Math.max(1, points.length - 1));
  const ys = points.map(p => height - 24 - ((p.value - min) / (max - min)) * (height - 50));
  const line = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${x},${ys[i]}`).join(' ');
  return (
    <div>
      <svg viewBox={`0 0 ${w} ${height}`} style={{ width: '100%', height }}>
        <defs>
          <linearGradient id="yg" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#3182F6" stopOpacity="0.18"/>
            <stop offset="100%" stopColor="#3182F6" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <path d={`${line} L${xs[xs.length-1]},${height-24} L${xs[0]},${height-24} Z`} fill="url(#yg)"/>
        <path d={line} fill="none" stroke="#3182F6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        {xs.map((x, i) => (
          <g key={i}>
            <circle cx={x} cy={ys[i]} r="4" fill="#fff" stroke="#3182F6" strokeWidth="2.5"/>
            <text x={x} y={ys[i] - 11} textAnchor="middle" fontSize="12" fontWeight="700" fill="#3182F6">{points[i].value}</text>
            <text x={x} y={height - 6} textAnchor="middle" fontSize="11" fill="#8B95A1">{points[i].label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// Year-aware grade body. 전체 → 학년별 평균 추이 + 학년 요약 카드.
// 특정 학년 → 그 학년 시험별 표 + 과목 추이.
function GradeHistoryView({ year, onYearChange, editable = false, onAddGrade }) {
  if (year === 'all') {
    const yearPoints = [1, 2, 3].map(y => {
      const exams = GRADES_BY_YEAR[y].exams;
      const avg = Math.round(exams.reduce((s, e) => s + gradeAvg(e), 0) / exams.length * 10) / 10;
      return { label: GRADES_BY_YEAR[y].label, value: avg, year: y };
    });
    const overall = Math.round(yearPoints.reduce((s, p) => s + p.value, 0) / yearPoints.length * 10) / 10;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <SectionCard
          title="전 학년 평균 추이"
          subtitle="1학년부터 현재까지 3년 흐름"
          action={editable ? <Button variant="primary" size="sm" leading={<IcPlus size={14}/>} onClick={onAddGrade}>성적 입력</Button> : null}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 12, color: 'var(--fg-muted)' }}>3년 종합 평균</span>
            <span className="num" style={{ fontSize: 28, fontWeight: 800, color: 'var(--fg-strong)' }}>{overall}</span>
            <Chip tone="success" size="sm" leading={<IcArrowUp size={10}/>}>꾸준한 상승</Chip>
          </div>
          <YearLineChart points={yearPoints}/>
        </SectionCard>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {yearPoints.map(p => (
            <Card key={p.year} padding={16} onClick={() => onYearChange(String(p.year))} hoverable>
              <div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>{p.label}</div>
              <div className="num" style={{ fontSize: 24, fontWeight: 800, color: 'var(--fg-strong)', margin: '4px 0' }}>{p.value}</div>
              <div style={{ fontSize: 11, color: 'var(--brand-600)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 2 }}>자세히 <IcChevronRight size={12}/></div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // specific year
  const data = GRADES_BY_YEAR[year];
  const exams = data.exams;
  const examPoints = exams.map(e => ({ label: e.exam.replace(`${data.label} `, ''), value: gradeAvg(e) }));
  const latest = exams[exams.length - 1];
  const prev = exams[exams.length - 2] || latest;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <SectionCard
        title={`${data.label} 성적 추이`}
        subtitle={`${exams.length}회 시험`}
        action={editable ? <Button variant="primary" size="sm" leading={<IcPlus size={14}/>} onClick={onAddGrade}>성적 입력</Button> : null}
      >
        <YearLineChart points={examPoints}/>
      </SectionCard>
      <SectionCard title="과목별 현황" subtitle={`${latest.exam} 기준`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {GRADE_SUBJECTS.map(s => {
            const cur = latest[s] || 0, pv = prev[s] || cur, d = cur - pv;
            return (
              <div key={s}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-strong)' }}>{s}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="num" style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{cur}</span>
                    <Chip tone={d > 0 ? 'success' : d < 0 ? 'danger' : 'neutral'} size="sm" style={{ height: 18, padding: '0 5px', fontSize: 10 }}>{d > 0 ? '+' : ''}{d}</Chip>
                  </div>
                </div>
                <ProgressBar value={cur} max={100} height={6} color={cur >= 85 ? 'var(--success)' : cur >= 75 ? 'var(--brand-500)' : 'var(--warning)'}/>
              </div>
            );
          })}
        </div>
      </SectionCard>
      <SectionCard title="시험별 성적표">
        <div style={{ overflowX: 'auto' }} className="toss-scroll">
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, minWidth: 420 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--line)' }}>
                <th style={{ textAlign: 'left', padding: '10px 8px', color: 'var(--fg-muted)', fontWeight: 700, fontSize: 12 }}>시험</th>
                {GRADE_SUBJECTS.map(s => <th key={s} style={{ textAlign: 'center', padding: '10px 6px', color: 'var(--fg-muted)', fontWeight: 700, fontSize: 12 }}>{s}</th>)}
                <th style={{ textAlign: 'center', padding: '10px 8px', color: 'var(--brand-600)', fontWeight: 700, fontSize: 12 }}>평균</th>
              </tr>
            </thead>
            <tbody>
              {[...exams].reverse().map((r, i, arr) => (
                <tr key={r.exam} style={{ borderBottom: i < arr.length-1 ? '1px solid var(--line-subtle)' : 'none' }}>
                  <td style={{ padding: '12px 8px' }}>
                    <div style={{ fontWeight: 700, color: 'var(--fg-strong)' }}>{r.exam}</div>
                    <div className="num" style={{ fontSize: 11, color: 'var(--fg-subtle)' }}>{r.date}</div>
                  </td>
                  {GRADE_SUBJECTS.map(s => <td key={s} className="num" style={{ textAlign: 'center', padding: '12px 6px', color: 'var(--fg-default)', fontWeight: 600 }}>{r[s] ?? '–'}</td>)}
                  <td className="num" style={{ textAlign: 'center', padding: '12px 8px', fontWeight: 800, color: 'var(--brand-600)' }}>{gradeAvg(r)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}

Object.assign(window, {
  ReportViewer, REPORT_DEMO, EncouragementBanner, STUDY_CHEERS,
  GRADES_BY_YEAR, GRADE_SUBJECTS, gradeAvg, GradeYearTabs, GradeHistoryView, YearLineChart,
  NotificationsScreen, NOTIF_ITEMS, WebNotifPopover, NotifBell,
});

// Web notification dropdown — anchored top-right; matches the unified style.
function WebNotifPopover({ open, onClose, role = 'student' }) {
  const [items, setItems] = React.useState(NOTIF_ITEMS[role] || NOTIF_ITEMS.student);
  if (!open) return null;
  const unread = items.filter(i => i.unread).length;
  const markAll = () => setItems(its => its.map(i => ({ ...i, unread: false })));
  const openOne = (id) => setItems(its => its.map(i => i.id === id ? { ...i, unread: false } : i));
  return (
    <>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, zIndex: 40 }}/>
      <div style={{
        position: 'absolute', top: 60, right: 24, zIndex: 41, width: 380, maxHeight: '70%', overflow: 'auto',
        background: 'var(--bg-elevated)', borderRadius: 16, boxShadow: 'var(--shadow-pop)',
        animation: 'sheetIn 220ms var(--ease-toss)',
      }} className="toss-scroll">
        <div style={{ position: 'sticky', top: 0, background: 'var(--bg-elevated)', padding: '14px 18px', borderBottom: '1px solid var(--line-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg-strong)' }}>알림</span>
            <Chip tone="brand" size="sm">{unread}</Chip>
          </div>
          {unread > 0 && <button onClick={markAll} style={{ background: 'transparent', border: 'none', color: 'var(--brand-600)', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>모두 읽음</button>}
        </div>
        {items.map((n, i) => (
          <div key={n.id} onClick={() => openOne(n.id)} style={{
            display: 'flex', gap: 10, padding: '13px 18px', cursor: 'pointer',
            borderBottom: i < items.length-1 ? '1px solid var(--line-subtle)' : 'none',
            background: n.unread ? 'rgba(49,130,246,0.025)' : 'transparent',
          }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: notifToneBg(n.tone), color: notifToneFg(n.tone), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {React.cloneElement(n.icon, { size: 16 })}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }} className="kr-heading">{n.title}</span>
                <span style={{ fontSize: 10, color: 'var(--fg-subtle)', flexShrink: 0 }}>{n.time}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2, lineHeight: 1.4 }} className="kr-heading">{n.body}</div>
            </div>
            {n.unread && <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--brand-500)', marginTop: 6, flexShrink: 0 }}/>}
          </div>
        ))}
      </div>
    </>
  );
}

// Bell button that owns its own popover state (for web topbars).
function NotifBell({ role = 'student', badge = 2 }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <IconButton icon={<IcBell size={20}/>} badge={badge} ariaLabel="알림" onClick={() => setOpen(o => !o)}/>
      <WebNotifPopover open={open} onClose={() => setOpen(false)} role={role}/>
    </>
  );
}

// ════════════════════════════════════════════════════════
// Shared full-page notifications (student + teacher unified style)
// ════════════════════════════════════════════════════════
const NOTIF_ITEMS = {
  student: [
    { id: 'sn1', icon: <IcMessage/>, tone: 'brand', title: '선생님 메모가 도착했어요', body: '이지원 선생님이 새로운 상담 메모를 남겼어요.', time: '12분 전', unread: true },
    { id: 'sn2', icon: <IcSparkles/>, tone: 'purple', title: 'AI 진로 리포트가 준비됐어요', body: '대화 12회를 바탕으로 1차 리포트를 확인해보세요.', time: '2시간 전', unread: true },
    { id: 'sn3', icon: <IcCheckCircle/>, tone: 'success', title: '상담 요청이 수락됐어요', body: '내일 15:00, 1학년 3반 상담실에서 만나요.', time: '어제', unread: false },
    { id: 'sn4', icon: <IcChart/>, tone: 'info', title: '5월 모의고사 성적이 반영됐어요', body: '평균 84.8점 · 지난 회차 대비 +2.4점', time: '2일 전', unread: false },
    { id: 'sn5', icon: <IcCreditCard/>, tone: 'neutral', title: '무료 체험이 시작됐어요', body: '5월 31일까지 모든 기능을 사용할 수 있어요.', time: '5월 1일', unread: false },
  ],
  teacher: [
    { id: 'tn1', icon: <IcMessage/>, tone: 'warning', title: '박민호 학생이 상담을 요청했어요', body: '"성적이 떨어지고 있어서 걱정돼요..."', time: '12분 전', unread: true },
    { id: 'tn2', icon: <IcSparkles/>, tone: 'purple', title: '김지훈 학생의 AI 리포트가 준비됐어요', body: '대화 12회 기반 1차 리포트', time: '2시간 전', unread: true },
    { id: 'tn3', icon: <IcChart/>, tone: 'info', title: '학급 평균 +1.2점', body: '5월 모의고사 학급 평균 상승', time: '어제', unread: true },
    { id: 'tn4', icon: <IcCheckCircle/>, tone: 'success', title: '학급 가입: 윤다은', body: '초대코드를 통해 학급에 참여', time: '2일 전', unread: false },
    { id: 'tn5', icon: <IcCreditCard/>, tone: 'neutral', title: '무료 체험 시작', body: '5월 31일까지 모든 기능 사용 가능', time: '5월 1일', unread: false },
  ],
};

const notifToneBg = (t) => `var(--${t === 'brand' ? 'brand-50' : t === 'purple' ? 'accent-purple-bg' : t === 'success' ? 'success-bg' : t === 'warning' ? 'warning-bg' : t === 'info' ? 'info-bg' : 'neutral-bg'})`;
const notifToneFg = (t) => `var(--${t === 'brand' ? 'brand-500' : t === 'purple' ? 'accent-purple' : t === 'success' ? 'success' : t === 'warning' ? 'warning' : t === 'info' ? 'info' : 'neutral-fg'})`;

// `variant`: 'mobile' (header w/ back) | 'web' (embedded, no back)
function NotificationsScreen({ role = 'student', onBack, variant = 'mobile' }) {
  let baseItems = NOTIF_ITEMS[role] || NOTIF_ITEMS.student;
  // student: surface teacher broadcasts as notifications
  if (role === 'student') {
    try {
      const bc = broadcastsForStudent('s1').map(b => ({
        id: 'bcn_' + b.id, icon: <IcCalendar/>, tone: 'info',
        title: `[선생님] ${b.title}`, body: b.body, time: b.createdAt || '방금', unread: true,
      }));
      baseItems = [...bc, ...baseItems];
    } catch (e) {}
  }
  const [items, setItems] = React.useState(baseItems);
  const unread = items.filter(i => i.unread).length;
  const markAll = () => setItems(its => its.map(i => ({ ...i, unread: false })));
  const open = (id) => setItems(its => its.map(i => i.id === id ? { ...i, unread: false } : i));
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      {variant === 'mobile' ? (
        <ScreenHeader title="알림" leading={onBack ? <BackButton onClick={onBack}/> : null}
          trailing={unread > 0 ? <button onClick={markAll} style={{ background: 'transparent', border: 'none', color: 'var(--brand-600)', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>모두 읽음</button> : null}/>
      ) : (
        <div style={{ padding: '20px 24px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--fg-strong)' }}>알림</div>
          {unread > 0 && <button onClick={markAll} style={{ background: 'transparent', border: 'none', color: 'var(--brand-600)', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>모두 읽음</button>}
        </div>
      )}
      <div style={{ padding: variant === 'web' ? '12px 24px 8px' : '0 16px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <Chip tone="brand" size="sm">{unread}개 안 읽음</Chip>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--fg-subtle)' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--success)' }}/>실시간 연결됨 (SSE)
        </span>
      </div>
      <div style={{ padding: variant === 'web' ? '0 24px 24px' : '0 16px 24px' }}>
        <Card padding={0}>
          {items.map((n, i) => (
            <div key={n.id} onClick={() => open(n.id)} style={{
              display: 'flex', gap: 12, padding: '14px 16px', cursor: 'pointer',
              borderBottom: i < items.length-1 ? '1px solid var(--line-subtle)' : 'none',
              background: n.unread ? 'rgba(49,130,246,0.025)' : 'transparent',
            }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: notifToneBg(n.tone), color: notifToneFg(n.tone), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {React.cloneElement(n.icon, { size: 18 })}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 2 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }} className="kr-heading">{n.title}</span>
                  <span style={{ fontSize: 11, color: 'var(--fg-subtle)', flexShrink: 0 }}>{n.time}</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.45 }} className="kr-heading">{n.body}</div>
              </div>
              {n.unread && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--brand-500)', marginTop: 12, flexShrink: 0 }}/>}
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
