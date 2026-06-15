// messages-screens.jsx — Student & teacher messaging + memo flows

const MESSAGE_THREADS_STUDENT = [
  { id: 'm1', peer: '이지원 선생님', avatar: '이', preview: '이번 주 영어 단어 진도가 좋아요. 모의고사 어법 부분도 다음 주에...', time: '오늘 14:08', unread: 2, kind: 'memo' },
  { id: 'm2', peer: '이지원 선생님', avatar: '이', preview: '내일 상담 시간 15:00으로 잡아도 괜찮을까요?', time: '어제', unread: 1, kind: 'appointment' },
  { id: 'm3', peer: '이지원 선생님', avatar: '이', preview: '5월 모의고사 결과 함께 보고 진로 방향 점검해봅시다.', time: '5월 10일', unread: 0, kind: 'normal' },
];

const MESSAGE_THREADS_TEACHER = [
  { id: 't1', peer: '김지훈', avatar: '김', grade: '2-3', preview: '네, 15:00 괜찮습니다. 감사합니다!', time: '12분 전', unread: 0, kind: 'appointment' },
  { id: 't2', peer: '이서연', avatar: '이', grade: '2-3', preview: '진로 방향 점검하고 싶어요. 5월 모의고사 결과 보고...', time: '오늘 10:20', unread: 3, kind: 'normal' },
  { id: 't3', peer: '박민호', avatar: '박', grade: '2-3', preview: '성적이 떨어지고 있어서 걱정돼요. 시간 되실 때 부탁드립니다.', time: '어제', unread: 1, kind: 'normal' },
  { id: 't4', peer: '정현우', avatar: '정', grade: '2-3', preview: '수학 학습법이 잘 안 맞는 것 같아요.', time: '2일 전', unread: 0, kind: 'normal' },
  { id: 't5', peer: '최유진', avatar: '최', grade: '2-3', preview: '감사합니다 선생님! 메모 잘 봤어요.', time: '3일 전', unread: 0, kind: 'normal' },
];

const messageKindChip = (k) => ({
  memo: <Chip tone="purple" size="sm">상담 메모</Chip>,
  appointment: <Chip tone="warning" size="sm">상담 예약</Chip>,
  normal: null,
  feedback: <Chip tone="info" size="sm">학습 피드백</Chip>,
  admissions: <Chip tone="brand" size="sm">입시 안내</Chip>,
}[k]);

// ────────────────────────────────────────────────────────
// STUDENT: Messages list + thread
// ────────────────────────────────────────────────────────
function StudentMessages({ go }) {
  const [selected, setSelected] = React.useState(null);
  const [filter, setFilter] = React.useState('all');
  const [threads, setThreads] = React.useState(MESSAGE_THREADS_STUDENT);
  if (selected) return <StudentMessageThread go={() => setSelected(null)} thread={selected}/>;
  const unreadTotal = threads.reduce((s, t) => s + (t.unread || 0), 0);
  const shown = filter === 'unread' ? threads.filter(t => t.unread > 0) : threads;
  const openThread = (t) => {
    setThreads(ts => ts.map(x => x.id === t.id ? { ...x, unread: 0 } : x));
    setSelected(t);
  };
  const markAll = () => setThreads(ts => ts.map(x => ({ ...x, unread: 0 })));
  return (
    <div style={{ background: 'var(--bg-canvas)', minHeight: '100%' }}>
      <ScreenHeader title="메시지" leading={<BackButton onClick={() => go('dashboard')}/>}
        trailing={unreadTotal > 0 ? <button onClick={markAll} style={{ border: 'none', background: 'transparent', color: 'var(--brand-600)', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>모두 읽음</button> : null}/>
      <div style={{ padding: '0 16px 8px' }}>
        <Tabs items={[{ id: 'all', label: `전체 ${threads.length}` }, { id: 'unread', label: `안 읽음 ${unreadTotal}` }]} activeId={filter} onChange={setFilter}/>
      </div>
      <div style={{ padding: '0 16px' }}>
        {shown.length === 0 ? (
          <Card padding={8}><EmptyState icon={<IcMessage size={24}/>} title="안 읽은 메시지가 없어요" body="새 메시지가 오면 여기에 표시돼요."/></Card>
        ) : (
        <Card padding={0}>
          {shown.map((t, i, arr) => (
            <div key={t.id} onClick={() => openThread(t)} style={{
              display: 'flex', gap: 12, padding: '14px 16px',
              borderBottom: i < arr.length-1 ? '1px solid var(--line-subtle)' : 'none',
              cursor: 'pointer',
              background: t.unread ? 'rgba(49,130,246,0.025)' : 'transparent',
            }}>
              <Avatar name={t.avatar} size={44}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{t.peer}</span>
                    {messageKindChip(t.kind)}
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--fg-subtle)', flexShrink: 0 }}>{t.time}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 13, color: t.unread ? 'var(--fg-strong)' : 'var(--fg-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: t.unread ? 600 : 400 }} className="kr-heading">{t.preview}</span>
                  {t.unread > 0 && <span style={{ background: 'var(--brand-500)', color: '#fff', fontSize: 10, fontWeight: 700, padding: '0 6px', height: 18, minWidth: 18, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{t.unread}</span>}
                </div>
              </div>
            </div>
          ))}
        </Card>
        )}
      </div>
    </div>
  );
}

function StudentMessageThread({ go, thread }) {
  const [input, setInput] = React.useState('');
  const [msgs, setMsgs] = React.useState([
    { side: 'peer', name: '이지원', body: '이번 주 영어 단어 진도가 좋아요. 모의고사 어법 부분도 다음 주에 같이 정리해봅시다.', time: '14:00', kind: 'memo' },
    { side: 'peer', name: '이지원', body: '혹시 5월 모의고사 결과 정리되면 같이 보고 진로 방향 점검해볼까요?', time: '14:01' },
    { side: 'me', body: '네 감사합니다! 결과 나오면 바로 공유드릴게요.', time: '14:05' },
    { side: 'peer', name: '이지원', body: '내일 상담 시간 15:00으로 잡아도 괜찮을까요?', time: '14:08', kind: 'appointment' },
  ]);
  const scrollRef = React.useRef(null);
  React.useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [msgs.length]);
  const send = () => {
    if (!input.trim()) return;
    setMsgs(m => [...m, { side: 'me', body: input.trim(), time: '방금' }]);
    setInput('');
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#EAF0F6' }}>
      <div style={{ padding: '8px 12px 12px', background: 'var(--bg-surface)', borderBottom: '1px solid var(--line-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <BackButton onClick={go}/>
          <Avatar name={thread.avatar} size={32}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{thread.peer}</div>
            <div style={{ fontSize: 11, color: 'var(--fg-subtle)' }}>한빛고 2-3 담임</div>
          </div>
          <IconButton icon={<IcCalendar size={18}/>} ariaLabel="상담 요청" onClick={() => { if (window.showToast) showToast('상담 요청은 캘린더에서 보낼 수 있어요', 'info'); }}/>
        </div>
      </div>
      <div ref={scrollRef} className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <DateDivider text="대화"/>
        {msgs.map((m, i) => <MessageBubble key={i} side={m.side} name={m.name} body={m.body} time={m.time} kind={m.kind}/>)}
      </div>
      <div style={{ padding: '8px 12px 12px', background: 'var(--bg-surface)', borderTop: '1px solid var(--line-subtle)' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', background: 'var(--bg-muted)', borderRadius: 24, padding: '6px 6px 6px 16px' }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') send(); }} placeholder="메시지를 입력하세요" style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: 15, minWidth: 0 }}/>
          <button onClick={send} disabled={!input.trim()} style={{ width: 36, height: 36, borderRadius: '50%', border: 'none', background: input.trim() ? 'var(--brand-500)' : 'var(--line-strong)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: input.trim() ? 'pointer' : 'not-allowed' }}>
            <IcSend size={16}/>
          </button>
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ side, name, body, time, kind, privateMemo, onBooking }) {
  const isMe = side === 'me';
  return (
    <div style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start', gap: 6, alignItems: 'flex-end' }}>
      {!isMe && <Avatar name={name?.slice(0,1) || '이'} size={28}/>}
      <div style={{ maxWidth: '76%' }}>
        {(kind || privateMemo) && <div style={{ marginBottom: 4, display: 'flex', gap: 4, justifyContent: isMe ? 'flex-end' : 'flex-start' }}>{messageKindChip(kind)}{privateMemo && <Chip tone="neutral" size="sm" leading={<IcLock size={10}/>}>비공개</Chip>}</div>}
        <div style={{
          padding: '10px 14px',
          background: privateMemo ? 'var(--neutral-bg)' : (isMe ? 'var(--brand-500)' : 'var(--bg-surface)'),
          color: privateMemo ? 'var(--fg-default)' : (isMe ? '#fff' : 'var(--fg-strong)'),
          border: privateMemo ? '1px dashed var(--line-strong)' : 'none',
          borderRadius: isMe ? '16px 16px 4px 16px' : '4px 16px 16px 16px',
          fontSize: 14, lineHeight: 1.5,
          boxShadow: isMe && !privateMemo ? 'none' : '0 1px 2px rgba(0,0,0,0.04)',
        }} className="kr-heading">{body}</div>
        {onBooking && (
          <button onClick={onBooking} style={{ marginTop: 6, border: '1px solid var(--line-strong)', background: 'var(--bg-surface)', borderRadius: 10, padding: '8px 12px', fontSize: 12, fontWeight: 600, color: 'var(--brand-600)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <IcCalendar size={13}/> 상담 시간 보기·변경
          </button>
        )}
        <div style={{ fontSize: 10, color: 'var(--fg-subtle)', marginTop: 2, textAlign: isMe ? 'right' : 'left' }}>{privateMemo ? '나만 보임 · ' : ''}{time}</div>
      </div>
    </div>
  );
}

function DateDivider({ text }) {
  return (
    <div style={{ textAlign: 'center', padding: '8px 0' }}>
      <span style={{ fontSize: 11, color: 'var(--fg-subtle)', padding: '4px 10px', background: 'rgba(0,0,0,0.04)', borderRadius: 999 }}>{text}</span>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// TEACHER: Messages list + composer (real chat)
// ────────────────────────────────────────────────────────
const TEACHER_CONVOS = {
  t1: [
    { side: 'peer', body: '선생님 안녕하세요! 상담 시간 여쭤봐도 될까요?', time: '오전 9:40' },
    { side: 'me', body: '네 지훈아, 이번 주 금요일 점심 어때?', time: '오전 9:42' },
    { side: 'peer', body: '네, 15:00 괜찮습니다. 감사합니다!', time: '12분 전' },
  ],
  t2: [
    { side: 'peer', body: '진로 방향 점검하고 싶어요. 5월 모의고사 결과 보고 같이 얘기해보고 싶습니다.', time: '오전 10:20' },
    { side: 'me', body: '네 좋아요. 모의고사 결과 입력하면 같이 보면서 얘기해볼게요.', time: '오전 10:35' },
  ],
  t3: [
    { side: 'peer', body: '성적이 떨어지고 있어서 걱정돼요. 시간 되실 때 부탁드립니다.', time: '어제' },
  ],
  t4: [
    { side: 'peer', body: '수학 학습법이 잘 안 맞는 것 같아요.', time: '2일 전' },
  ],
  t5: [
    { side: 'peer', body: '감사합니다 선생님! 메모 잘 봤어요.', time: '3일 전' },
  ],
};

function TeacherMessages({ openNotif, go }) {
  const [threads, setThreads] = React.useState(MESSAGE_THREADS_TEACHER);
  const [selected, setSelectedRaw] = React.useState(MESSAGE_THREADS_TEACHER[1]);
  const [convos, setConvos] = React.useState(TEACHER_CONVOS);
  const [composing, setComposing] = React.useState(false);
  const [booking, setBooking] = React.useState(false);
  const [filter, setFilter] = React.useState('all');
  const [search, setSearch] = React.useState('');
  const [input, setInput] = React.useState('');
  const [cat, setCat] = React.useState('normal');
  const [memoPublic, setMemoPublic] = React.useState(true);
  const scrollRef = React.useRef(null);
  const unreadTotal = threads.reduce((s, t) => s + (t.unread || 0), 0);
  const setSelected = (t) => {
    setThreads(ts => ts.map(x => x.id === t.id ? { ...x, unread: 0 } : x));
    setSelectedRaw({ ...t, unread: 0 });
    setCat('normal'); setInput('');
  };
  const msgs = convos[selected.id] || [];
  React.useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [msgs.length, selected.id]);
  const visible = threads
    .filter(t => filter === 'all' || t.unread > 0)
    .filter(t => t.peer.includes(search));

  const send = () => {
    if (!input.trim()) return;
    const isPrivateMemo = cat === 'memo' && !memoPublic;
    const newMsg = { side: 'me', body: input.trim(), time: '방금', kind: cat === 'normal' ? null : cat, privateMemo: isPrivateMemo };
    setConvos(c => ({ ...c, [selected.id]: [...(c[selected.id] || []), newMsg] }));
    setThreads(ts => ts.map(x => x.id === selected.id ? { ...x, preview: input.trim(), time: '방금', kind: cat } : x));
    setInput('');
    showToast(isPrivateMemo ? '비공개 메모로 저장했어요 (학생에게 전송 안 됨)' : (cat === 'memo' ? '상담 메모를 보냈어요' : '메시지를 보냈어요'), isPrivateMemo ? 'info' : 'success');
    setCat('normal');
  };
  const TONE_BG = { info: 'var(--brand-500)', brand: 'var(--brand-600)', purple: 'var(--accent-purple)', mint: 'var(--accent-mint)', warning: 'var(--warning)' };
  const catChip = (id, label, tone) => {
    const on = cat === id;
    return (
      <button key={id} onClick={() => setCat(id)} style={{
        border: 'none', cursor: 'pointer', padding: '6px 12px', borderRadius: 999, fontSize: 12, fontWeight: 700,
        display: 'inline-flex', alignItems: 'center', gap: 5,
        background: on ? TONE_BG[tone] : 'var(--bg-muted)',
        color: on ? '#fff' : 'var(--fg-muted)',
        boxShadow: on ? '0 2px 6px rgba(17,24,39,0.12)' : 'none',
      }}>{on && <IcCheck size={12}/>}{label}</button>
    );
  };
  const book = (date, time, place) => {
    const label = `${date.slice(5,7)}월 ${date.slice(8,10)}일 ${time}`;
    const body = `상담 예약: ${label}${place ? ` · ${place}` : ''}`;
    setConvos(c => ({ ...c, [selected.id]: [...(c[selected.id] || []), { side: 'me', body, time: '방금', kind: 'appointment', booking: { date, time, place } }] }));
    setThreads(ts => ts.map(x => x.id === selected.id ? { ...x, preview: body, time: '방금', kind: 'appointment' } : x));
    showToast(`${selected.peer} 학생과 ${label} 상담을 예약했어요 · 채팅과 캘린더에 반영됐어요`, 'success');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TeacherTopbar
        help="teacher-messages"
        title="메시지"
        subtitle="학생과 1:1 메시지·메모·상담 예약을 한 곳에서 관리해요"
        openNotif={openNotif}
        action={<Button variant="primary" size="sm" leading={<IcPlus size={14}/>} onClick={() => setComposing(true)}>새 메시지</Button>}
      />
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '320px 1fr', background: 'var(--bg-canvas)', minHeight: 0 }}>
        {/* Thread list */}
        <div style={{ borderRight: '1px solid var(--line-subtle)', background: 'var(--bg-surface)', overflow: 'auto' }} className="toss-scroll">
          <div style={{ padding: '14px 16px 8px' }}>
            <TextInput value={search} onChange={setSearch} placeholder="학생 이름으로 검색" leading={<IcSearch size={16}/>} style={{ height: 40 }}/>
          </div>
          <div style={{ padding: '4px 8px 0', display: 'flex', gap: 4 }}>
            <Tabs items={[{id:'all',label:`전체 ${threads.length}`},{id:'unread',label:`안 읽음 ${unreadTotal}`}]} activeId={filter} onChange={setFilter}/>
          </div>
          <div>
            {visible.length === 0 ? (
              <div style={{ padding: '32px 16px' }}><EmptyState icon={<IcMessage size={22}/>} title={filter === 'unread' ? '안 읽은 메시지가 없어요' : '검색 결과가 없어요'}/></div>
            ) : visible.map(t => {
              const active = selected.id === t.id;
              return (
                <div key={t.id} onClick={() => setSelected(t)} style={{
                  display: 'flex', gap: 12, padding: '12px 16px',
                  background: active ? 'var(--brand-50)' : (t.unread ? 'rgba(49,130,246,0.025)' : 'transparent'),
                  borderLeft: active ? '3px solid var(--brand-500)' : '3px solid transparent',
                  cursor: 'pointer',
                }}>
                  <Avatar name={t.avatar} size={40}/>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6, marginBottom: 2 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-strong)' }}>{t.peer}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        {t.unread > 0 && <span style={{ background: 'var(--brand-500)', color: '#fff', fontSize: 9, fontWeight: 700, padding: '0 5px', height: 16, minWidth: 16, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{t.unread}</span>}
                        <span style={{ fontSize: 10, color: 'var(--fg-subtle)' }}>{t.time}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: 12, color: t.unread ? 'var(--fg-default)' : 'var(--fg-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: t.unread ? 600 : 400 }} className="kr-heading">{t.preview}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        {/* Detail */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{ padding: '14px 24px', borderBottom: '1px solid var(--line-subtle)', background: 'var(--bg-surface)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button onClick={() => go && go('student-detail')} style={{ display: 'flex', alignItems: 'center', gap: 12, border: 'none', background: 'transparent', cursor: go ? 'pointer' : 'default', padding: 0, textAlign: 'left' }}>
              <Avatar name={selected.avatar} size={36}/>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)', display: 'flex', alignItems: 'center', gap: 4 }}>{selected.peer}<IcChevronRight size={14} color="var(--fg-subtle)"/></div>
                <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{selected.grade}반 · 프로필 보기</div>
              </div>
            </button>
            <div style={{ display: 'flex', gap: 6 }}>
              <Button variant="outline" size="sm" leading={<IcDoc size={14}/>} onClick={() => go && go('student-detail')}>학생 페이지</Button>
              <Button variant="outline" size="sm" leading={<IcCalendar size={14}/>} onClick={() => setBooking(true)}>상담 예약</Button>
            </div>
          </div>
          <div ref={scrollRef} className="toss-scroll" style={{ flex: 1, overflow: 'auto', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 8, background: '#EAF0F6' }}>
            <DateDivider text="대화"/>
            {msgs.map((m, i) => (
              <MessageBubble key={i} side={m.side} name={selected.avatar} body={m.body} time={m.time} kind={m.kind} privateMemo={m.privateMemo}
                onBooking={m.kind === 'appointment' && m.side === 'me' ? () => setBooking(true) : null}/>
            ))}
          </div>
          <div style={{ padding: 16, background: 'var(--bg-surface)', borderTop: '1px solid var(--line-subtle)' }}>
            <div style={{ display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--fg-subtle)', marginRight: 2 }}>유형</span>
              {catChip('normal', '일반 메시지', 'info')}
              {catChip('memo', '상담 메모', 'purple')}
              {catChip('feedback', '학습 피드백', 'brand')}
              {catChip('admissions', '입시 안내', 'mint')}
              <button onClick={() => setBooking(true)} style={{ border: 'none', cursor: 'pointer', padding: '6px 12px', borderRadius: 999, fontSize: 12, fontWeight: 700, background: 'var(--warning-bg)', color: 'var(--warning)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <IcCalendar size={12}/> 상담 예약하기
              </button>
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--fg-muted)', marginBottom: 8 }}>
              지금 <strong style={{ color: ({ normal: 'var(--brand-600)', memo: 'var(--accent-purple)', feedback: 'var(--brand-600)', admissions: 'var(--accent-mint)' })[cat] }}>{({ normal: '일반 메시지', memo: '상담 메모', feedback: '학습 피드백', admissions: '입시 안내' })[cat]}</strong> 유형으로 보내요</div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', background: 'var(--bg-muted)', borderRadius: 18, padding: '8px 8px 8px 16px' }}>
              <textarea value={input} onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
                rows={1} placeholder={`${selected.peer} 학생에게 ${cat === 'memo' ? '메모를' : '메시지를'} 입력하세요`}
                style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', resize: 'none', fontSize: 14, fontFamily: 'inherit', lineHeight: 1.5, color: 'var(--fg-strong)', maxHeight: 80, paddingTop: 7 }}/>
              <button onClick={send} disabled={!input.trim()} style={{ width: 36, height: 36, borderRadius: '50%', border: 'none', background: input.trim() ? 'var(--brand-500)' : 'var(--line-strong)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: input.trim() ? 'pointer' : 'not-allowed', flexShrink: 0 }}><IcSend size={16}/></button>
            </div>
            {cat === 'memo' && (
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10, fontSize: 12.5, color: 'var(--fg-default)', cursor: 'pointer' }}>
                <input type="checkbox" checked={memoPublic} onChange={(e) => setMemoPublic(e.target.checked)} style={{ width: 16, height: 16, accentColor: 'var(--brand-500)' }}/>
                <span style={{ fontWeight: 600 }}>학생에게 공개</span>
                <span style={{ color: memoPublic ? 'var(--success)' : 'var(--fg-muted)' }}>{memoPublic ? '· 학생에게 전송돼요' : '· 비공개, 학생에게 전송되지 않아요'}</span>
              </label>
            )}
          </div>
        </div>
      </div>
      {composing && <ComposeOverlay onClose={() => setComposing(false)}/>}
      {booking && <CounselingBookingDialog student={selected} onClose={() => setBooking(false)} onBook={book}/>}
    </div>
  );
}

// Teacher books a counseling slot with a pre-selected student (mirrors reservation page).
function CounselingBookingDialog({ student, onClose, onBook }) {
  const [date, setDate] = React.useState(typeof DATE_OPTIONS !== 'undefined' ? DATE_OPTIONS[2] : '2026-05-19');
  const [time, setTime] = React.useState('15:00');
  const [place, setPlace] = React.useState('2-3 교실');
  const [memo, setMemo] = React.useState('');
  const trapRef = useFocusTrap(true, onClose);
  const Sel = typeof CalSelect !== 'undefined' ? CalSelect : null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(17,24,39,0.5)' }}/>
      <div ref={trapRef} role="dialog" aria-modal="true" aria-label="상담 예약" style={{ position: 'relative', width: 460, maxWidth: '94%', maxHeight: '92%', overflow: 'auto', background: 'var(--bg-elevated)', borderRadius: 20, padding: 24, boxShadow: 'var(--shadow-pop)' }} className="toss-scroll">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: 18, fontWeight: 700 }}>상담 예약</div>
          <IconButton icon={<IcX size={20}/>} onClick={onClose} ariaLabel="닫기"/>
        </div>
        {/* student is pre-selected */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, background: 'var(--brand-50)', borderRadius: 12, marginBottom: 16 }}>
          <Avatar name={student.avatar || student.peer?.[0]} size={40}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{student.peer || student.name}</div>
            <div style={{ fontSize: 12, color: 'var(--brand-600)' }}>{student.grade}반 · 상담 대상</div>
          </div>
          <Chip tone="brand" size="sm">선택됨</Chip>
        </div>
        <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
          <FormField label="날짜" style={{ flex: 1, minWidth: 0 }}>
            {Sel ? <Sel value={date} onChange={setDate} options={DATE_OPTIONS} render={(d) => `${d.slice(5,7)}월 ${d.slice(8,10)}일`}/> : <TextInput value={date} onChange={setDate}/>}
          </FormField>
          <FormField label="시간" style={{ flex: 1, minWidth: 0 }}>
            {Sel ? <Sel value={time} onChange={setTime} options={TIME_OPTIONS}/> : <TextInput value={time} onChange={setTime}/>}
          </FormField>
        </div>
        <FormField label="장소" style={{ marginBottom: 14 }}>
          <TextInput value={place} onChange={setPlace} placeholder="예) 2-3 교실 / 상담실"/>
        </FormField>
        <FormField label="안내 메모 (선택)" style={{ marginBottom: 18 }}>
          <Textarea value={memo} onChange={setMemo} rows={3} placeholder="상담 전 준비할 내용을 적어주세요"/>
        </FormField>
        <div style={{ padding: 12, background: 'var(--bg-muted)', borderRadius: 10, fontSize: 12, color: 'var(--fg-muted)', lineHeight: 1.5, marginBottom: 16 }} className="kr-heading">
          예약하면 <strong style={{ color: 'var(--fg-strong)' }}>{student.peer || student.name}</strong> 학생의 캘린더에 일정이 추가되고, 양측에 알림이 가요. 시간은 학생·교사 모두 나중에 변경할 수 있어요.
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" full onClick={onClose}>취소</Button>
          <Button variant="primary" full onClick={() => { if (onBook) { onBook(date, time, place); } else { showToast(`${student.peer || student.name} 학생과 ${date.slice(5,7)}/${date.slice(8,10)} ${time} 상담을 예약했어요`, 'success'); } onClose(); }}>예약하고 알림 보내기</Button>
        </div>
      </div>
    </div>
  );
}

function ComposeOverlay({ onClose }) {
  const [target, setTarget] = React.useState('individual');
  const [picked, setPicked] = React.useState(null);
  const [q, setQ] = React.useState('');
  const [body, setBody] = React.useState('');
  const trapRef = useFocusTrap(true, onClose);
  const roster = (typeof TEACHER_STUDENTS !== 'undefined' ? TEACHER_STUDENTS : []).filter(s => s.name.includes(q));
  const canSend = body.trim() && (target === 'all' || picked);
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(17,24,39,0.45)' }}/>
      <div ref={trapRef} role="dialog" aria-modal="true" aria-label="새 메시지" style={{ position: 'relative', width: 560, maxWidth: '94%', maxHeight: '90%', overflow: 'auto', background: 'var(--bg-elevated)', borderRadius: 20, padding: 24, boxShadow: 'var(--shadow-pop)' }} className="toss-scroll">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: 18, fontWeight: 700 }}>새 메시지</div>
          <IconButton icon={<IcX size={20}/>} onClick={onClose}/>
        </div>
        <FormField label="받는 사람" style={{ marginBottom: 14 }}>
          <Tabs items={[{id:'all',label:'학급 전체 (18명)'},{id:'individual',label:'학생 1명'}]} activeId={target} onChange={(v) => { setTarget(v); setPicked(null); }}/>
        </FormField>
        {target === 'individual' && (
          <FormField label="학생 선택" style={{ marginBottom: 14 }}>
            <TextInput value={q} onChange={setQ} placeholder="학생 이름 검색" leading={<IcSearch size={16}/>} style={{ marginBottom: 8 }}/>
            <div style={{ maxHeight: 200, overflow: 'auto', border: '1px solid var(--line-subtle)', borderRadius: 12 }} className="toss-scroll">
              {roster.length === 0 ? (
                <div style={{ padding: 20, textAlign: 'center', fontSize: 13, color: 'var(--fg-muted)' }}>학생을 찾을 수 없어요</div>
              ) : roster.map((s, i) => (
                <button key={s.id} onClick={() => setPicked(s)} style={{
                  display: 'flex', alignItems: 'center', gap: 10, width: '100%', textAlign: 'left',
                  padding: '10px 14px', border: 'none', cursor: 'pointer',
                  borderBottom: i < roster.length-1 ? '1px solid var(--line-subtle)' : 'none',
                  background: picked && picked.id === s.id ? 'var(--brand-50)' : 'transparent',
                }}>
                  <Avatar name={s.name[0]} size={32}/>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-strong)' }}>{s.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{s.grade}</div>
                  </div>
                  {picked && picked.id === s.id && <IcCheckCircle size={18} color="var(--brand-500)"/>}
                </button>
              ))}
            </div>
          </FormField>
        )}
        <FormField label="카테고리" style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <Chip tone="info">일반 메시지</Chip>
            <Chip tone="purple">상담 메모</Chip>
            <Chip tone="warning">상담 예약</Chip>
            <Chip tone="brand">학습 피드백</Chip>
            <Chip tone="mint">입시 안내</Chip>
          </div>
        </FormField>
        <FormField label="내용" required>
          <Textarea value={body} onChange={setBody} rows={5} placeholder={target === 'all' ? '학급 전체에게 보낼 내용' : (picked ? `${picked.name} 학생에게 전할 내용` : '먼저 학생을 선택하세요')}/>
        </FormField>
        <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
          <Button variant="secondary" full onClick={onClose}>취소</Button>
          <Button variant="primary" full trailing={<IcSend size={14}/>} disabled={!canSend}
            onClick={() => { showToast(target === 'all' ? '학급 전체에게 메시지를 보냈어요' : `${picked.name} 학생에게 메시지를 보냈어요`, 'success'); onClose(); }}>보내기</Button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  StudentMessages, TeacherMessages, ComposeOverlay, CounselingBookingDialog,
  MESSAGE_THREADS_STUDENT, MESSAGE_THREADS_TEACHER,
  MessageBubble, DateDivider,
});
