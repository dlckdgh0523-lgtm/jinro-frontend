// study-store.jsx — single source of truth for this week's study/action tasks.
// Shared by: WeeklyActionsCard (dashboard), WeekStudyPanel (calendar),
// FocusTimer (자습 타임어택). Completing a focus session marks the linked task
// done → reflected everywhere. Mock/in-memory; backend later.

const _stListeners = new Set();
function _stEmit() { _stListeners.forEach(fn => { try { fn(); } catch (e) {} }); }

// `focus: true` → appears in the 자습 타임어택 picker & calendar 학습 계획.
// `target` → where the dashboard action item navigates.
window.__STUDY_TASKS = window.__STUDY_TASKS || [
  { id: 'wa1', title: 'AI 상담 1회 이상', subject: '진로', done: true,  focus: false, weight: 'high', source: '전략 상태 유지', target: 'ai-counseling', cta: 'AI 상담', day: '월' },
  { id: 'wa2', title: '국어 비문학 3지문',  subject: '국어', done: true,  focus: true,  weight: 'high', source: '학습 계획',     target: 'focus-timer',   cta: '자습',     day: '화' },
  { id: 'wa4', title: '수학 II 미적분 5단원 복습', subject: '수학', done: false, focus: true, weight: 'high', source: '학습 계획', target: 'focus-timer', cta: '자습', day: '수' },
  { id: 'wa3', title: '관심 학과 모집요강 훑어보기', subject: '진로', done: false, focus: false, weight: 'mid', source: 'AI 입시 분석', target: 'admissions-hub', cta: '입시', day: '목' },
  { id: 'wa6', title: '영어 단어 Day 14 (100개)', subject: '영어', done: false, focus: true, weight: 'mid', source: '학습 계획', target: 'focus-timer', cta: '자습', day: '금' },
  { id: 'wa5', title: '영상 작품 회고 1개 기록', subject: '진로', done: false, focus: false, weight: 'mid', source: '진로 단서 확장', target: 'career-report', cta: '리포트', day: '토' },
];

function studyTasks() { return window.__STUDY_TASKS; }
function studyFocusTasks() { return window.__STUDY_TASKS.filter(t => t.focus); }
function setTaskDone(id, done = true) {
  const t = window.__STUDY_TASKS.find(x => x.id === id);
  if (t) { t.done = done; _stEmit(); }
}
function useStudyTasks() {
  const [, setN] = React.useState(0);
  React.useEffect(() => { const fn = () => setN(n => n + 1); _stListeners.add(fn); return () => _stListeners.delete(fn); }, []);
  return window.__STUDY_TASKS;
}

Object.assign(window, { studyTasks, studyFocusTasks, setTaskDone, useStudyTasks });
