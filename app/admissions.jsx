// admissions.jsx — University search, university detail, department detail, gap analysis.
// Demonstrates the backend contract: every datum carries a "신뢰도" badge.
// Unavailable data shows a proper empty state — no invented numbers.

// ────────────────────────────────────────────────────────
// DEMO admissions data (would come from backend in production)
// Confidence levels: 'confirmed' | 'estimated' | 'unavailable'
// ────────────────────────────────────────────────────────
const SEOUL_UNIVERSITIES = [
  { id: 'snu', name: '서울대학교', short: '서울대', region: '서울 관악구', type: '국립', logoColor: '#0B387C', deptCount: 84, confidence: 'confirmed' },
  { id: 'yonsei', name: '연세대학교', short: '연세대', region: '서울 서대문구', type: '사립', logoColor: '#003876', deptCount: 78, confidence: 'confirmed' },
  { id: 'korea', name: '고려대학교', short: '고려대', region: '서울 성북구', type: '사립', logoColor: '#8B0029', deptCount: 81, confidence: 'confirmed' },
  { id: 'sogang', name: '서강대학교', short: '서강대', region: '서울 마포구', type: '사립', logoColor: '#A03132', deptCount: 41, confidence: 'confirmed' },
  { id: 'skku', name: '성균관대학교', short: '성균관대', region: '서울 종로구', type: '사립', logoColor: '#003F87', deptCount: 73, confidence: 'confirmed' },
  { id: 'hanyang', name: '한양대학교', short: '한양대', region: '서울 성동구', type: '사립', logoColor: '#0E4DA4', deptCount: 67, confidence: 'confirmed' },
  { id: 'cau', name: '중앙대학교', short: '중앙대', region: '서울 동작구', type: '사립', logoColor: '#003D7C', deptCount: 59, confidence: 'confirmed' },
  { id: 'khu', name: '경희대학교', short: '경희대', region: '서울 동대문구', type: '사립', logoColor: '#A6192E', deptCount: 71, confidence: 'estimated' },
  { id: 'hufs', name: '한국외국어대학교', short: '한국외대', region: '서울 동대문구', type: '사립', logoColor: '#003E69', deptCount: 52, confidence: 'estimated' },
  { id: 'uos', name: '서울시립대학교', short: '서울시립대', region: '서울 동대문구', type: '시립', logoColor: '#003F88', deptCount: 38, confidence: 'confirmed' },
  { id: 'konkuk', name: '건국대학교', short: '건국대', region: '서울 광진구', type: '사립', logoColor: '#0F5B30', deptCount: 56, confidence: 'estimated' },
  { id: 'dongguk', name: '동국대학교', short: '동국대', region: '서울 중구', type: '사립', logoColor: '#FFC72C', deptCount: 49, confidence: 'estimated' },
  { id: 'hongik', name: '홍익대학교', short: '홍익대', region: '서울 마포구', type: '사립', logoColor: '#003B71', deptCount: 47, confidence: 'confirmed' },
  { id: 'sookmyung', name: '숙명여자대학교', short: '숙명여대', region: '서울 용산구', type: '사립', logoColor: '#1B2A4C', deptCount: 42, confidence: 'estimated' },
  { id: 'ewha', name: '이화여자대학교', short: '이화여대', region: '서울 서대문구', type: '사립', logoColor: '#00553C', deptCount: 64, confidence: 'confirmed' },
  { id: 'kw', name: '광운대학교', short: '광운대', region: '서울 노원구', type: '사립', logoColor: '#003478', deptCount: 31, confidence: 'unavailable' },
  { id: 'kookmin', name: '국민대학교', short: '국민대', region: '서울 성북구', type: '사립', logoColor: '#0E3A6E', deptCount: 53, confidence: 'unavailable' },
  { id: 'kkac', name: '한국예술종합학교', short: '한예종', region: '서울 성북구', type: '국립(특수)', logoColor: '#1E1E1E', deptCount: 28, confidence: 'estimated' },
];

const REGIONS = ['전체', '서울', '경기·인천', '강원', '충청', '경상', '전라', '제주'];
const UNIV_TYPES = ['전체', '국립', '사립', '시립', '특수'];

const confidenceChip = (c) => ({
  confirmed: <Chip tone="success" size="sm" leading={<IcCheck size={10}/>}>확정 데이터</Chip>,
  estimated: <Chip tone="warning" size="sm" leading={<IcInfo size={10}/>}>추정 데이터</Chip>,
  unavailable: <Chip tone="neutral" size="sm">데이터 준비 중</Chip>,
}[c]);

// Mock department lists keyed by university id (only filled for some)
const DEPARTMENTS_BY_UNIV = {
  snu: [
    { id: 'snu-media', name: '언론정보학과', college: '사회과학대학', track: '인문', recruit: 35, conf: 'confirmed' },
    { id: 'snu-design', name: '디자인과', college: '미술대학', track: '예체능', recruit: 21, conf: 'confirmed' },
    { id: 'snu-cse', name: '컴퓨터공학부', college: '공과대학', track: '자연', recruit: 81, conf: 'confirmed' },
    { id: 'snu-econ', name: '경제학부', college: '사회과학대학', track: '인문', recruit: 117, conf: 'confirmed' },
  ],
  hongik: [
    { id: 'hk-vc', name: '시각디자인과', college: '미술대학', track: '예체능', recruit: 64, conf: 'confirmed' },
    { id: 'hk-dcd', name: '디지털콘텐츠디자인학과', college: '디자인공학대학', track: '예체능', recruit: 42, conf: 'confirmed' },
    { id: 'hk-arch', name: '건축학과', college: '건축대학', track: '자연', recruit: 75, conf: 'confirmed' },
    { id: 'hk-eng', name: '영어영문학과', college: '문과대학', track: '인문', recruit: 38, conf: 'estimated' },
  ],
  kkac: [
    { id: 'kkac-film', name: '영상이론과', college: '영상원', track: '예체능', recruit: 28, conf: 'estimated' },
    { id: 'kkac-direct', name: '영화 연출 전공', college: '영상원', track: '예체능', recruit: 14, conf: 'estimated' },
    { id: 'kkac-anim', name: '애니메이션과', college: '영상원', track: '예체능', recruit: 18, conf: 'estimated' },
  ],
  ewha: [
    { id: 'ew-comm', name: '커뮤니케이션·미디어학부', college: '사회과학대학', track: '인문', recruit: 62, conf: 'confirmed' },
    { id: 'ew-cse', name: '컴퓨터공학과', college: '엘텍공과대학', track: '자연', recruit: 45, conf: 'confirmed' },
  ],
};

// Detailed admissions stats for one example department
const DEPT_DETAIL_EXAMPLE = {
  id: 'hk-dcd', universityId: 'hongik', universityName: '홍익대학교',
  name: '디지털콘텐츠디자인학과', college: '디자인공학대학', track: '예체능', recruit: 42,
  confidence: 'confirmed',
  source: '대학알리미 2025년 공시 + 학교 입학처 공식',
  updatedAt: '2026-04-22',
  applications: [
    {
      type: '수시 · 학생부종합전형',
      recruit: 18,
      ratio: '7.4 : 1',
      requirements: '학생부 100% (서류) → 면접',
      cut70: '내신 평균 2.3등급',
      avg: '내신 평균 1.9등급',
      confidence: 'confirmed',
    },
    {
      type: '수시 · 실기우수자전형',
      recruit: 16,
      ratio: '21.2 : 1',
      requirements: '실기 70% + 학생부 30%',
      cut70: '데이터 미공개',
      avg: '데이터 미공개',
      confidence: 'estimated',
    },
    {
      type: '정시 · 일반전형',
      recruit: 8,
      ratio: '5.1 : 1',
      requirements: '수능 70% + 학생부 30%',
      cut70: '국 88, 수 79, 영 1, 탐 84/82',
      avg: '국 91, 수 83, 영 1, 탐 88/86',
      confidence: 'confirmed',
    },
  ],
};

// ────────────────────────────────────────────────────────
// SCREEN: Universities hub (search + filter + list)
// ────────────────────────────────────────────────────────
function AdmissionsHub({ go }) {
  const [q, setQ] = React.useState('');
  const [region, setRegion] = React.useState('서울');
  const [type, setType] = React.useState('전체');

  const filtered = SEOUL_UNIVERSITIES.filter(u => {
    const matchQ = !q || u.name.includes(q) || u.short.includes(q);
    const matchT = type === '전체' || u.type.includes(type);
    return matchQ && matchT;
  });

  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <ScreenHeader
        title="대학 · 학과 찾기"
        leading={<BackButton onClick={() => go('career-report')}/>}
        subtitle="서울 지역 주요 대학 입시 정보를 살펴보세요"
      />
      <div style={{ padding: '4px 16px 0' }}>
        <TextInput value={q} onChange={setQ} placeholder="대학명·학과명 검색" leading={<IcSearch size={16}/>}/>
      </div>

      {/* Filter chips */}
      <div style={{ padding: '12px 16px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <FilterRow label="지역" items={REGIONS} active={region} onChange={setRegion}/>
        <FilterRow label="유형" items={UNIV_TYPES} active={type} onChange={setType}/>
      </div>

      {/* My target highlight */}
      <div style={{ padding: '16px 16px 0' }}>
        <Card padding={16} style={{ background: 'linear-gradient(135deg, #EBF4FF 0%, #F4ECFF 100%)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
            <Chip tone="brand" size="sm" leading={<IcTarget size={11}/>}>나의 목표 학과</Chip>
            <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>AI 진로 상담 기반</span>
          </div>
          <div onClick={() => go('admissions-dept')} style={{ cursor: 'pointer' }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg-strong)' }}>홍익대학교 디지털콘텐츠디자인학과</div>
            <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 4 }}>예체능 · 모집 42명 · 입시 데이터 확정</div>
            <Button variant="brandSoft" size="sm" style={{ marginTop: 12 }} trailing={<IcArrowRight size={14}/>}>입시 분석 보기</Button>
          </div>
        </Card>
      </div>

      {/* List */}
      <div style={{ padding: '16px 16px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontSize: 13, color: 'var(--fg-muted)' }}>{filtered.length}개 대학</span>
          <button style={{ background: 'transparent', border: 'none', fontSize: 12, color: 'var(--fg-muted)', display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
            <IcFilter size={12}/> 정렬
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map(u => (
            <UnivCard key={u.id} u={u} onClick={() => go('admissions-univ')}/>
          ))}
        </div>
      </div>
    </div>
  );
}

function FilterRow({ label, items, active, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--fg-subtle)', minWidth: 28 }}>{label}</span>
      <div style={{ display: 'flex', gap: 6, overflow: 'auto', flex: 1 }} className="toss-scroll">
        {items.map(it => (
          <button key={it} onClick={() => onChange(it)} style={{
            border: 'none', background: it === active ? 'var(--brand-500)' : 'var(--bg-surface)',
            color: it === active ? '#fff' : 'var(--fg-default)',
            padding: '6px 12px', borderRadius: 999, fontSize: 12, fontWeight: 600,
            whiteSpace: 'nowrap', cursor: 'pointer', flexShrink: 0,
            boxShadow: it === active ? 'none' : '0 1px 2px rgba(0,0,0,0.04)',
          }}>{it}</button>
        ))}
      </div>
    </div>
  );
}

function UnivCard({ u, onClick }) {
  return (
    <Card padding={14} onClick={onClick} hoverable>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 48, height: 48, borderRadius: 12,
          background: u.logoColor, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 800, fontSize: 13, flexShrink: 0, letterSpacing: '-0.3px',
        }}>{u.short.slice(0, 3)}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--fg-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{u.name}</div>
          <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginTop: 2 }}>{u.region} · {u.type} · 학과 {u.deptCount}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
          {confidenceChip(u.confidence)}
          <IcChevronRight size={14} color="var(--fg-subtle)"/>
        </div>
      </div>
    </Card>
  );
}

// ────────────────────────────────────────────────────────
// SCREEN: University detail (depts list)
// ────────────────────────────────────────────────────────
function UniversityDetail({ go, univId = 'hongik' }) {
  const u = SEOUL_UNIVERSITIES.find(x => x.id === univId);
  const depts = DEPARTMENTS_BY_UNIV[univId];
  const [q, setQ] = React.useState('');
  const filtered = depts ? depts.filter(d => !q || d.name.includes(q)) : [];

  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <ScreenHeader title="대학" leading={<BackButton onClick={() => go('admissions-hub')}/>} trailing={<IconButton icon={<IcHeart size={20}/>} ariaLabel="관심대학"/>}/>

      {/* University header */}
      <div style={{ padding: '0 16px 8px' }}>
        <Card padding={20}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 14,
              background: u.logoColor, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, fontSize: 15, letterSpacing: '-0.3px',
            }}>{u.short.slice(0, 3)}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--fg-strong)' }}>{u.name}</div>
              <div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>{u.region} · {u.type}</div>
            </div>
            {confidenceChip(u.confidence)}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, padding: '12px 0 0', borderTop: '1px solid var(--line-subtle)' }}>
            <Stat label="단과대" value="11"/>
            <Stat label="학과" value={String(u.deptCount)}/>
            <Stat label="입학정원" value="3,547"/>
          </div>
        </Card>
      </div>

      {/* Search depts */}
      <div style={{ padding: '12px 16px 0' }}>
        <TextInput value={q} onChange={setQ} placeholder="학과명으로 검색" leading={<IcSearch size={16}/>}/>
      </div>

      {/* Dept list */}
      <div style={{ padding: '16px 16px 24px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 10 }}>학과 {filtered.length}</div>

        {!depts ? (
          <Card padding={24}>
            <EmptyState
              icon={<IcDoc size={24}/>}
              title="아직 이 대학의 학과 데이터가 준비되지 않았어요"
              body="대학알리미·진로정보망 데이터를 수집·정규화 중이에요. 곧 추가될 예정입니다."
            />
          </Card>
        ) : filtered.length === 0 ? (
          <EmptyState icon={<IcSearch size={20}/>} title="검색 결과가 없어요" body="다른 키워드로 검색해보세요."/>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {filtered.map(d => (
              <Card key={d.id} padding={14} hoverable onClick={() => go('admissions-dept')}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 10, background: 'var(--bg-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <IcGraduation size={16} color="var(--fg-muted)"/>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{d.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{d.college} · {d.track} · 모집 {d.recruit}명</div>
                  </div>
                  {confidenceChip(d.conf)}
                  <IcChevronRight size={14} color="var(--fg-subtle)"/>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div className="num" style={{ fontSize: 17, fontWeight: 800, color: 'var(--fg-strong)' }}>{value}</div>
      <div style={{ fontSize: 10, color: 'var(--fg-muted)', marginTop: 2 }}>{label}</div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// SCREEN: Department detail (admissions stats + gap)
// ────────────────────────────────────────────────────────
function DepartmentDetail({ go }) {
  const d = DEPT_DETAIL_EXAMPLE;
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <ScreenHeader title="학과 정보" leading={<BackButton onClick={() => go('admissions-univ')}/>} trailing={<IconButton icon={<IcHeart size={20}/>} ariaLabel="관심학과"/>}/>

      <div style={{ padding: '0 16px 24px' }}>
        {/* Dept header */}
        <Card padding={20} style={{ marginBottom: 12 }}>
          <Chip tone="purple" size="sm" style={{ marginBottom: 8 }}>{d.track}</Chip>
          <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--fg-strong)', letterSpacing: '-0.4px' }} className="kr-heading">{d.name}</div>
          <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 4 }}>{d.universityName} · {d.college}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--line-subtle)' }}>
            {confidenceChip(d.confidence)}
            <span style={{ fontSize: 11, color: 'var(--fg-subtle)' }}>출처 {d.source}</span>
          </div>
          <div style={{ fontSize: 11, color: 'var(--fg-subtle)', marginTop: 4 }}>마지막 업데이트 {d.updatedAt}</div>
        </Card>

        {/* Quick stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
          <Card padding={14} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginBottom: 4 }}>총 모집</div>
            <div className="num" style={{ fontSize: 20, fontWeight: 800, color: 'var(--fg-strong)' }}>{d.recruit}<span style={{ fontSize: 11, color: 'var(--fg-muted)', fontWeight: 500 }}>명</span></div>
          </Card>
          <Card padding={14} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginBottom: 4 }}>전형 수</div>
            <div className="num" style={{ fontSize: 20, fontWeight: 800, color: 'var(--fg-strong)' }}>{d.applications.length}</div>
          </Card>
          <Card padding={14} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginBottom: 4 }}>최고 경쟁률</div>
            <div className="num" style={{ fontSize: 20, fontWeight: 800, color: 'var(--accent-purple)' }}>21.2<span style={{ fontSize: 11, fontWeight: 500 }}>:1</span></div>
          </Card>
        </div>

        {/* NEW: Source cards */}
        <div style={{ marginBottom: 12 }}>
          <SourceCard sources={[
            { title: '홍익대학교 입학처 2026 모집요강', org: 'admission.hongik.ac.kr', updatedAt: d.updatedAt, confidence: 'confirmed' },
            { title: '대학알리미 학과 정보 (DCD)', org: 'academyinfo.go.kr', updatedAt: '2026-04-15', confidence: 'confirmed' },
            { title: '실기 전형 일부 점수 (추정)', org: '내부 캐시 + 인접 학과 트렌드', updatedAt: '2026-04-22', confidence: 'estimated', notes: '입학처 미공개 항목에 대한 보조 추정' },
          ]}/>
        </div>

        {/* Applications */}
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 10 }}>전형별 상세</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
          {d.applications.map((a, i) => (
            <Card key={i} padding={16}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }} className="kr-heading">{a.type}</div>
                  <div style={{ fontSize: 11, color: 'var(--fg-muted)', marginTop: 2 }}>{a.requirements}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="num" style={{ fontSize: 16, fontWeight: 800, color: 'var(--brand-600)' }}>{a.recruit}<span style={{ fontSize: 10, color: 'var(--fg-muted)', fontWeight: 500 }}>명</span></div>
                  <div style={{ fontSize: 10, color: 'var(--fg-muted)' }}>경쟁률 {a.ratio}</div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, padding: 10, background: 'var(--bg-muted)', borderRadius: 10 }}>
                <div>
                  <div style={{ fontSize: 10, color: 'var(--fg-muted)', marginBottom: 2 }}>전년도 70% 컷</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--fg-strong)' }} className="num">{a.cut70}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: 'var(--fg-muted)', marginBottom: 2 }}>입학자 평균</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--fg-strong)' }} className="num">{a.avg}</div>
                </div>
              </div>
              {a.confidence === 'estimated' && (
                <div style={{ marginTop: 8, fontSize: 11, color: 'var(--warning)', display: 'flex', gap: 4, alignItems: 'center' }}>
                  <IcAlert size={11}/> 일부 수치는 공식 미공개. 추정값 포함
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Gap analysis CTA */}
        <Card padding={20} style={{ background: 'linear-gradient(135deg, #EFF4FF 0%, #F4ECFF 100%)', marginBottom: 12 }}>
          <Chip tone="purple" size="sm" leading={<IcSparkles size={11}/>} style={{ marginBottom: 8 }}>AI 입시 분석</Chip>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg-strong)', marginBottom: 6 }} className="kr-heading">
            내 성적으로 이 학과까지 얼마나 더 채워야 할까요?
          </div>
          <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginBottom: 14, lineHeight: 1.5 }} className="kr-heading">
            최근 모의고사 4회 + 내신 + AI 진로상담을 종합해 현실적 지원권을 분석해드려요.
          </div>
          <Button variant="primary" size="md" full trailing={<IcArrowRight size={16}/>} onClick={() => go('admissions-analysis')}>분석 결과 보기</Button>
        </Card>

        {/* Disclaimer */}
        <div style={{ padding: 14, background: 'var(--bg-muted)', borderRadius: 10, fontSize: 11, color: 'var(--fg-muted)', lineHeight: 1.55 }} className="kr-heading">
          입시 정보는 매년 변경됩니다. 최종 지원 결정 전 반드시 해당 대학 입학처 공식 정보를 확인하세요. 데이터 신뢰도가 "추정"인 항목은 공시되지 않은 수치를 인접 학과·전년도 트렌드로 추정한 값이에요.
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// SCREEN: Admissions gap analysis (the connector to AI counseling)
// ────────────────────────────────────────────────────────
function AdmissionsAnalysis({ go }) {
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <ScreenHeader title="입시 분석" leading={<BackButton onClick={() => go('admissions-dept')}/>} trailing={<IconButton icon={<IcDownload size={20}/>} ariaLabel="저장"/>}/>

      <div style={{ padding: '0 16px 24px' }}>
        <Card padding={20} style={{ background: 'linear-gradient(135deg, #1E2A4B 0%, #1B64DA 100%)', color: '#fff', marginBottom: 12 }}>
          <Chip tone="brand" size="sm" style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', marginBottom: 8 }}>나의 목표</Chip>
          <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.4px' }} className="kr-heading">홍익대학교 디지털콘텐츠디자인학과</div>
          <div style={{ fontSize: 12, opacity: 0.85, marginTop: 2 }}>수시 · 학생부종합전형 기준</div>
          <div style={{
            display: 'flex', alignItems: 'baseline', gap: 8,
            marginTop: 18, padding: '12px 14px', background: 'rgba(255,255,255,0.12)', borderRadius: 12,
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, opacity: 0.85 }}>현실 가능성</div>
              <div className="num" style={{ fontSize: 24, fontWeight: 800, marginTop: 2 }}>적정권</div>
            </div>
            <div style={{ width: 1, height: 32, background: 'rgba(255,255,255,0.2)' }}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, opacity: 0.85 }}>분석 신뢰도</div>
              <div className="num" style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>중간 · 데이터 70%</div>
            </div>
          </div>
        </Card>

        {/* Analysis cards */}
        <AnalysisCard
          title="현재 성적 요약"
          tone="info"
          body={<div>최근 모의고사 4회 평균: <strong>국어 91 · 수학 82 · 영어 1등급 · 탐구 84/82</strong><br/>내신 2학년 평균: <strong>2.4등급</strong>, 미술 관련 활동 누적 8건.</div>}
        />
        <AnalysisCard
          title="목표 학과 입시 기준"
          tone="purple"
          body={<>입학자 평균 <strong>내신 1.9등급</strong>, 70% 컷 <strong>2.3등급</strong>. 실기 전형 비중이 높아 미술 포트폴리오 가산점이 큰 학과예요.</>}
        />
        <AnalysisCard
          title="부족한 영역"
          tone="warning"
          body={
            <ul style={{ margin: 0, paddingLeft: 16, lineHeight: 1.7 }}>
              <li><strong>내신 0.5등급 차이</strong> — 학생부종합 1.9 vs 현재 2.4</li>
              <li><strong>수학 표준점수</strong> — 입학자 평균 대비 -8점</li>
              <li>실기 포트폴리오 미정. 미술학원·동아리 작품 정리 필요</li>
            </ul>
          }
        />
        <AnalysisCard
          title="필요 점수 / 등급 추정"
          tone="brand"
          body={<>학생부종합 진학 가능 라인까지 <strong>내신 0.5등급 상향</strong>이 필요해요. 3학년 1학기 평균이 2.0~2.1을 유지하면 충분히 도전 가능권에 들어요.</>}
        />
        <AnalysisCard
          title="현실적인 지원권"
          tone="success"
          body={
            <ul style={{ margin: 0, paddingLeft: 16, lineHeight: 1.7 }}>
              <li><strong>안정권</strong>: 서울여대 시디과, 명지대 시디과</li>
              <li><strong>적정권</strong>: 홍익대 DCD(현재 목표), 서울과기대 디자인</li>
              <li><strong>도전권</strong>: 한예종 영상이론과, 이화여대 시디과</li>
            </ul>
          }
        />
        <AnalysisCard
          title="다음 4주 학습 우선순위"
          tone="mint"
          body={
            <ol style={{ margin: 0, paddingLeft: 16, lineHeight: 1.7 }}>
              <li>수학 II 미적분 기본 개념 복습 (주 3회 90분)</li>
              <li>탐구 1과목 실력진단 + 약점 단원 보충</li>
              <li>미술 포트폴리오: 작품 3개 회고 + 1개 신규</li>
              <li>5월 모의고사 후 분석 → 입시 라인 재조정</li>
            </ol>
          }
        />
        <AnalysisCard
          title="선생님과 상담하면 좋은 질문"
          tone="neutral"
          body={
            <ul style={{ margin: 0, paddingLeft: 16, lineHeight: 1.7 }}>
              <li>학생부종합 전형 대비 비교과 활동 점검</li>
              <li>3학년 1학기 내신 시뮬레이션</li>
              <li>실기 비중이 높은 다른 학과와의 진로 비교</li>
            </ul>
          }
        />

        <Button variant="brandSoft" size="md" full leading={<IcMessage size={16}/>} style={{ marginTop: 4, marginBottom: 12 }} onClick={() => go('ai-counseling')}>
          AI 상담에서 더 구체적으로 이어가기
        </Button>

        <div style={{ padding: 14, background: 'var(--bg-muted)', borderRadius: 10, fontSize: 11, color: 'var(--fg-muted)', lineHeight: 1.55 }} className="kr-heading">
          이 분석은 학생의 현재 데이터와 공식 입시 정보를 종합한 참고 자료예요. 최종 지원 결정은 학생·보호자·담임교사 상담을 거쳐 결정해주세요. 새로운 성적이 입력되면 자동으로 재분석돼요.
        </div>
      </div>
    </div>
  );
}

function AnalysisCard({ title, body, tone = 'neutral' }) {
  const colors = {
    info: { bg: 'var(--info-bg)', border: '#D1E1FA', accent: 'var(--brand-600)' },
    purple: { bg: 'var(--accent-purple-bg)', border: '#E2D6FF', accent: 'var(--accent-purple)' },
    warning: { bg: 'var(--warning-bg)', border: '#FBE0A2', accent: 'var(--warning)' },
    brand: { bg: 'var(--brand-50)', border: '#C9DDFA', accent: 'var(--brand-600)' },
    success: { bg: 'var(--success-bg)', border: '#C8E5D2', accent: 'var(--success)' },
    mint: { bg: 'var(--accent-mint-bg)', border: '#A9E7D5', accent: 'var(--accent-mint)' },
    neutral: { bg: 'var(--bg-surface)', border: 'var(--line)', accent: 'var(--fg-muted)' },
  }[tone];
  return (
    <Card padding={16} style={{ marginBottom: 8, background: colors.bg, border: `1px solid ${colors.border}`, boxShadow: 'none' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
        <div style={{ width: 4, height: 4, borderRadius: '50%', background: colors.accent }}/>
        <span style={{ fontSize: 12, fontWeight: 700, color: colors.accent, letterSpacing: '-0.1px' }}>{title}</span>
      </div>
      <div style={{ fontSize: 13.5, color: 'var(--fg-default)', lineHeight: 1.55 }} className="kr-heading">{body}</div>
    </Card>
  );
}

Object.assign(window, {
  AdmissionsHub, UniversityDetail, DepartmentDetail, AdmissionsAnalysis,
  SEOUL_UNIVERSITIES, DEPT_DETAIL_EXAMPLE, confidenceChip,
});
