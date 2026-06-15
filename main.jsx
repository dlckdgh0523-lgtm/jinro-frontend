// main.jsx — Mounts the DesignCanvas with all role prototypes

function PhoneShell({ children, dark = false }) {
  return <IOSDevice width={402} height={874} dark={dark}>{children}</IOSDevice>;
}

function DesktopShell({ children, url = 'jinronavi.kr', title = '진로나침반', width = 1280, height = 760 }) {
  return (
    <ChromeWindow
      width={width} height={height}
      tabs={[{ title }]} activeIndex={0} url={url}
    >
      {children}
    </ChromeWindow>
  );
}

function App() {
  return (
    <DesignCanvas minScale={0.05} maxScale={2}>

      {/* ════════════════════════════════════════════════════
          1. PUBLIC — Landing, Auth, Payment
          ════════════════════════════════════════════════════ */}
      <DCSection id="public" title="1. Public · Landing · 결제 결과" subtitle="진입 화면. 학생/교사 공통.">
        <DCArtboard id="landing-a" label="Landing · A (반반 분할)" width={1280} height={1800}>
          <DesktopShell url="jinronavi.kr" title="진로나침반 — AI 진로 상담" width={1280} height={1800}>
            <LandingPage variant="A"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="landing-b" label="Landing · B (중앙정렬, 텍스트 헤비)" width={1280} height={1800}>
          <DesktopShell url="jinronavi.kr" title="진로나침반 — AI 진로 상담" width={1280} height={1800}>
            <LandingPage variant="B"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="student-login" label="학생 로그인" width={1100} height={760}>
          <DesktopShell url="jinronavi.kr/login/student" title="학생 로그인" width={1100} height={760}>
            <AuthScreen role="student" mode="login"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="teacher-signup" label="교사 회원가입" width={1100} height={760}>
          <DesktopShell url="jinronavi.kr/signup/teacher" title="교사 회원가입" width={1100} height={760}>
            <AuthScreen role="teacher" mode="signup"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="student-signup" label="학생 회원가입 (초대코드)" width={1100} height={780}>
          <DesktopShell url="jinronavi.kr/signup/student" title="학생 회원가입" width={1100} height={780}>
            <AuthScreen role="student" mode="signup"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="google-callback" label="Google OAuth 콜백" width={900} height={600}>
          <DesktopShell url="jinronavi.kr/auth/google/callback" title="로그인 중..." width={900} height={600}>
            <GoogleCallback/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="payment-success" label="결제 성공" width={900} height={760}>
          <DesktopShell url="jinronavi.kr/payment/success" title="결제 완료" width={900} height={760}>
            <PaymentResult status="success"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="payment-fail" label="결제 실패" width={900} height={680}>
          <DesktopShell url="jinronavi.kr/payment/fail" title="결제 실패" width={900} height={680}>
            <PaymentResult status="fail"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="payment-cancel" label="결제 취소" width={900} height={580}>
          <DesktopShell url="jinronavi.kr/payment/cancel" title="결제 취소" width={900} height={580}>
            <PaymentResult status="cancel"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="pricing" label="요금 안내 · 월간/연간 (/pricing)" width={1280} height={1500}>
          <DesktopShell url="jinronavi.kr/pricing" title="요금 안내" width={1280} height={1500}>
            <PricingPage/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="terms" label="이용약관 (/terms)" width={1100} height={1100}>
          <DesktopShell url="jinronavi.kr/terms" title="이용약관" width={1100} height={1100}>
            <TermsPage/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="privacy" label="개인정보 처리방침 (/privacy)" width={1100} height={1100}>
          <DesktopShell url="jinronavi.kr/privacy" title="개인정보 처리방침" width={1100} height={1100}>
            <PrivacyPage/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="forgot-password" label="비밀번호 찾기 (4단계 플로우)" width={900} height={760}>
          <DesktopShell url="jinronavi.kr/auth/forgot-password" title="비밀번호 찾기" width={900} height={760}>
            <ForgotPasswordPage/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="find-id" label="아이디(이메일) 찾기" width={900} height={680}>
          <DesktopShell url="jinronavi.kr/auth/find-id" title="아이디 찾기" width={900} height={680}>
            <FindIdPage/>
          </DesktopShell>
        </DCArtboard>
      </DCSection>

      {/* ════════════════════════════════════════════════════
          2. STUDENT — mobile-first, iOS frame
          ════════════════════════════════════════════════════ */}
      <DCSection id="auth-mobile" title="2. 모바일 앱 인증 (교사·학생 분리)" subtitle="앱 첫 화면(역할 선택) → 로그인 / 회원가입 / 아이디·비밀번호 찾기.">
        <DCArtboard id="auth-welcome-student" label="첫 화면 · 학생" width={402} height={874}>
          <PhoneShell><MobileAuthApp initialScreen="welcome" initialRole="student"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="auth-welcome-teacher" label="첫 화면 · 교사" width={402} height={874}>
          <PhoneShell><MobileAuthApp initialScreen="welcome" initialRole="teacher"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="auth-login" label="로그인" width={402} height={874}>
          <PhoneShell><MobileAuthApp initialScreen="login" initialRole="student"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="auth-signup-student" label="회원가입 · 학생 (초대코드)" width={402} height={874}>
          <PhoneShell><MobileAuthApp initialScreen="signup" initialRole="student"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="auth-signup-teacher" label="회원가입 · 교사 (학급)" width={402} height={874}>
          <PhoneShell><MobileAuthApp initialScreen="signup" initialRole="teacher"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="auth-find-id" label="아이디 찾기" width={402} height={874}>
          <PhoneShell><MobileAuthApp initialScreen="find-id" initialRole="student"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="auth-find-pw" label="비밀번호 찾기 · 재설정" width={402} height={874}>
          <PhoneShell><MobileAuthApp initialScreen="find-pw" initialRole="student"/></PhoneShell>
        </DCArtboard>
      </DCSection>

      <DCSection id="student" title="3. Student · 모바일 우선" subtitle="대시보드, AI 진로상담, 리포트, 성적, 결제. 각 프레임 안에서 하단 탭과 화면 전환을 클릭해 탐색하세요.">
        <DCArtboard id="student-dashboard-a" label="대시보드 · A (블루 히어로)" width={402} height={874}>
          <PhoneShell>
            <StudentApp initialScreen="dashboard" heroVariant="A"/>
          </PhoneShell>
        </DCArtboard>

        <DCArtboard id="student-dashboard-b" label="대시보드 · B (화이트 + 메트릭)" width={402} height={874}>
          <PhoneShell>
            <StudentApp initialScreen="dashboard" heroVariant="B"/>
          </PhoneShell>
        </DCArtboard>

        <DCArtboard id="student-ai-counseling" label="AI 진로 상담 (핵심 화면)" width={402} height={874}>
          <PhoneShell>
            <StudentApp initialScreen="ai-counseling"/>
          </PhoneShell>
        </DCArtboard>

        <DCArtboard id="student-career-report" label="AI 진로 리포트" width={402} height={874}>
          <PhoneShell>
            <StudentApp initialScreen="career-report"/>
          </PhoneShell>
        </DCArtboard>

        <DCArtboard id="student-grades" label="성적 추이" width={402} height={874}>
          <PhoneShell>
            <StudentApp initialScreen="grades-trend"/>
          </PhoneShell>
        </DCArtboard>

        <DCArtboard id="student-grades-input" label="성적 입력" width={402} height={874}>
          <PhoneShell>
            <StudentApp initialScreen="grades-input"/>
          </PhoneShell>
        </DCArtboard>

        <DCArtboard id="student-billing" label="구독·결제 (전체 무료 운영 모드)" width={402} height={874}>
          <PhoneShell>
            <StudentApp initialScreen="billing"/>
          </PhoneShell>
        </DCArtboard>

        <DCArtboard id="student-profile" label="내정보" width={402} height={874}>
          <PhoneShell>
            <StudentApp initialScreen="profile"/>
          </PhoneShell>
        </DCArtboard>

        <DCArtboard id="student-messages" label="메시지 (선생님 ↔ 학생)" width={402} height={874}>
          <PhoneShell>
            <StudentApp initialScreen="messages"/>
          </PhoneShell>
        </DCArtboard>

        <DCArtboard id="student-calendar" label="캘린더 + 상담 일정" width={402} height={874}>
          <PhoneShell>
            <StudentApp initialScreen="calendar"/>
          </PhoneShell>
        </DCArtboard>

        <DCArtboard id="student-counseling-request" label="상담 요청 보내기" width={402} height={874}>
          <PhoneShell>
            <StudentApp initialScreen="counseling-request"/>
          </PhoneShell>
        </DCArtboard>

        <DCArtboard id="student-admissions-hub" label="대학 검색 (서울 주요)" width={402} height={874}>
          <PhoneShell>
            <StudentApp initialScreen="admissions-hub"/>
          </PhoneShell>
        </DCArtboard>

        <DCArtboard id="student-admissions-univ" label="대학 상세 + 학과" width={402} height={874}>
          <PhoneShell>
            <StudentApp initialScreen="admissions-univ"/>
          </PhoneShell>
        </DCArtboard>

        <DCArtboard id="student-admissions-dept" label="학과 입시 상세" width={402} height={874}>
          <PhoneShell>
            <StudentApp initialScreen="admissions-dept"/>
          </PhoneShell>
        </DCArtboard>

        <DCArtboard id="student-admissions-analysis" label="AI 입시 분석 (성적 ↔ 입시)" width={402} height={874}>
          <PhoneShell>
            <StudentApp initialScreen="admissions-analysis"/>
          </PhoneShell>
        </DCArtboard>
      </DCSection>

      {/* ════════════════════════════════════════════════════
          3. TEACHER — tablet/desktop, sidebar layout
          ════════════════════════════════════════════════════ */}
      <DCSection id="teacher" title="3. Teacher · 학급 관리" subtitle="사이드바 클릭으로 화면을 전환할 수 있어요.">
        <DCArtboard id="teacher-dashboard" label="대시보드" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/teacher/dashboard" title="진로나침반 교사용" width={1280} height={820}>
            <TeacherApp initialScreen="dashboard"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="teacher-classroom" label="학급 + 초대코드" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/teacher/classroom" title="학급 관리" width={1280} height={820}>
            <TeacherApp initialScreen="classroom"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="teacher-students" label="학생 관리 (목록)" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/teacher/students" title="학생 관리" width={1280} height={820}>
            <TeacherApp initialScreen="students"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="teacher-student-detail" label="학생 상세 · 김지훈" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/teacher/students/jihoon" title="김지훈 학생" width={1280} height={820}>
            <TeacherApp initialScreen="student-detail"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="teacher-counseling" label="상담 요청 · 메모" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/teacher/counseling" title="상담" width={1280} height={820}>
            <TeacherApp initialScreen="counseling"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="teacher-notifications" label="알림 센터" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/teacher/notifications" title="알림" width={1280} height={820}>
            <TeacherApp initialScreen="notifications"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="teacher-billing" label="구독·결제 (전체 무료 운영 모드)" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/teacher/billing" title="구독·결제" width={1280} height={820}>
            <TeacherApp initialScreen="billing"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="teacher-messages" label="메시지 (학급 전체 + 1:1)" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/teacher/messages" title="메시지" width={1280} height={820}>
            <TeacherApp initialScreen="messages"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="teacher-calendar" label="캘린더 + 상담 일정" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/teacher/calendar" title="캘린더" width={1280} height={820}>
            <TeacherApp initialScreen="calendar"/>
          </DesktopShell>
        </DCArtboard>
      </DCSection>

      {/* ════════════════════════════════════════════════════
          4. ADMIN — desktop, ops UI
          ════════════════════════════════════════════════════ */}
      <DCSection id="admin" title="4. Super Admin · 운영" subtitle="별도 레이아웃. 모든 mutation은 사유 + 감사 로그 필수.">
        <DCArtboard id="admin-dashboard" label="운영 대시보드" width={1440} height={860}>
          <DesktopShell url="admin.jinronavi.kr" title="진로나침반 — 관리자" width={1440} height={860}>
            <AdminApp initialScreen="dashboard"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="admin-users" label="사용자 (목록 + 상세 드로어)" width={1440} height={860}>
          <DesktopShell url="admin.jinronavi.kr/users" title="사용자 관리" width={1440} height={860}>
            <AdminApp initialScreen="users"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="admin-payments" label="결제 이벤트" width={1440} height={860}>
          <DesktopShell url="admin.jinronavi.kr/payments" title="결제 이벤트" width={1440} height={860}>
            <AdminApp initialScreen="payments"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="admin-audit" label="감사 로그" width={1440} height={860}>
          <DesktopShell url="admin.jinronavi.kr/audit-logs" title="감사 로그" width={1440} height={860}>
            <AdminApp initialScreen="audit-logs"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="admin-system" label="시스템 상태" width={1440} height={860}>
          <DesktopShell url="admin.jinronavi.kr/system" title="시스템 상태" width={1440} height={860}>
            <AdminApp initialScreen="system"/>
          </DesktopShell>
        </DCArtboard>
      </DCSection>

      {/* ════════════════════════════════════════════════════
          5. CROSS-PLATFORM — alternate role views + live toasts
          ════════════════════════════════════════════════════ */}
      <DCSection id="cross-platform" title="5. Cross-Platform · 알림 + 보조 화면"
        subtitle="알림 토스트가 라이브로 순환합니다. 학생 웹, 교사·관리자 모바일 화면이 추가됐어요.">

        {/* Live toast demos */}
        <DCArtboard id="toast-web-teacher" label="🔔 교사 웹 · 라이브 알림 토스트" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/teacher/dashboard" title="교사 대시보드 · 알림" width={1280} height={820}>
            <TeacherWebWithToasts/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="toast-web-admin" label="🔔 관리자 웹 · 라이브 알림 토스트" width={1440} height={860}>
          <DesktopShell url="admin.jinronavi.kr" title="관리자 · 알림" width={1440} height={860}>
            <AdminWebWithToasts/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="toast-mobile-student" label="🔔 학생 모바일 · 상단 배너 알림" width={402} height={874}>
          <PhoneShell>
            <StudentMobileWithToasts/>
          </PhoneShell>
        </DCArtboard>

        <DCArtboard id="admin-mobile-dashboard" label="관리자 모바일 대시보드" width={402} height={874}>
          <PhoneShell>
            <AdminMobileApp/>
          </PhoneShell>
        </DCArtboard>

        <DCArtboard id="admin-mobile-toasts" label="관리자 모바일 + 알림 배너" width={402} height={874}>
          <PhoneShell>
            <AdminMobileApp withToasts/>
          </PhoneShell>
        </DCArtboard>
      </DCSection>

      {/* ════════════════════════════════════════════════════
          6. STUDENT WEB — full screen parity (every mobile screen has a web counterpart)
          ════════════════════════════════════════════════════ */}
      <DCSection id="student-web" title="6. Student · 웹 화면 전체"
        subtitle="모바일과 같은 모든 화면을 데스크탑 레이아웃으로 제공해요. 좌측 사이드바로 화면을 전환하세요.">
        <DCArtboard id="sw-dashboard" label="대시보드" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/student/dashboard" title="대시보드" width={1280} height={820}><StudentWebApp initialScreen="dashboard"/></DesktopShell>
        </DCArtboard>
        <DCArtboard id="sw-dashboard-toasts" label="대시보드 + 실시간 알림" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/student/dashboard" title="대시보드" width={1280} height={820}><StudentWebApp initialScreen="dashboard" withToasts/></DesktopShell>
        </DCArtboard>
        <DCArtboard id="sw-ai" label="AI 진로 상담 (웹 와이드)" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/student/career/ai" title="AI 진로 상담" width={1280} height={820}><StudentWebApp initialScreen="ai-counseling"/></DesktopShell>
        </DCArtboard>
        <DCArtboard id="sw-report" label="AI 진로 리포트" width={1280} height={1100}>
          <DesktopShell url="jinronavi.kr/student/career/report" title="AI 진로 리포트" width={1280} height={1100}><StudentWebApp initialScreen="career-report"/></DesktopShell>
        </DCArtboard>
        <DCArtboard id="sw-grades-trend" label="성적 추이" width={1280} height={900}>
          <DesktopShell url="jinronavi.kr/student/grades/trend" title="성적 추이" width={1280} height={900}><StudentWebApp initialScreen="grades-trend"/></DesktopShell>
        </DCArtboard>
        <DCArtboard id="sw-grades-input" label="성적 입력" width={1280} height={900}>
          <DesktopShell url="jinronavi.kr/student/grades/input" title="성적 입력" width={1280} height={900}><StudentWebApp initialScreen="grades-input"/></DesktopShell>
        </DCArtboard>
        <DCArtboard id="sw-admissions-hub" label="대학·입시 (웹)" width={1280} height={1000}>
          <DesktopShell url="jinronavi.kr/student/career/universities" title="대학 검색" width={1280} height={1000}><StudentWebApp initialScreen="admissions-hub"/></DesktopShell>
        </DCArtboard>
        <DCArtboard id="sw-admissions-dept" label="학과 입시 상세" width={1280} height={1100}>
          <DesktopShell url="jinronavi.kr/student/career/admissions/dept" title="학과 입시" width={1280} height={1100}><StudentWebApp initialScreen="admissions-dept"/></DesktopShell>
        </DCArtboard>
        <DCArtboard id="sw-admissions-analysis" label="AI 입시 분석" width={1280} height={1300}>
          <DesktopShell url="jinronavi.kr/student/career/admissions-analysis" title="AI 입시 분석" width={1280} height={1300}><StudentWebApp initialScreen="admissions-analysis"/></DesktopShell>
        </DCArtboard>
        <DCArtboard id="sw-messages" label="메시지" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/student/messages" title="메시지" width={1280} height={820}><StudentWebApp initialScreen="messages"/></DesktopShell>
        </DCArtboard>
        <DCArtboard id="sw-calendar" label="캘린더" width={1280} height={900}>
          <DesktopShell url="jinronavi.kr/student/calendar" title="캘린더" width={1280} height={900}><StudentWebApp initialScreen="calendar"/></DesktopShell>
        </DCArtboard>
        <DCArtboard id="sw-counseling-request" label="상담 요청" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/student/counseling/request" title="상담 요청" width={1280} height={820}><StudentWebApp initialScreen="counseling-request"/></DesktopShell>
        </DCArtboard>
        <DCArtboard id="sw-study" label="학습 계획" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/student/study" title="학습 계획" width={1280} height={820}><StudentWebApp initialScreen="study"/></DesktopShell>
        </DCArtboard>
        <DCArtboard id="sw-billing" label="구독 및 결제" width={1280} height={900}>
          <DesktopShell url="jinronavi.kr/student/billing" title="구독·결제" width={1280} height={900}><StudentWebApp initialScreen="billing"/></DesktopShell>
        </DCArtboard>
        <DCArtboard id="sw-profile" label="내정보" width={1280} height={900}>
          <DesktopShell url="jinronavi.kr/student/profile" title="내정보" width={1280} height={900}><StudentWebApp initialScreen="profile"/></DesktopShell>
        </DCArtboard>
      </DCSection>

      {/* ════════════════════════════════════════════════════
          7. TEACHER MOBILE — full screen parity (every desktop screen has a mobile counterpart)
          ════════════════════════════════════════════════════ */}
      <DCSection id="teacher-mobile" title="7. Teacher · 모바일 화면 전체"
        subtitle="데스크탑과 같은 모든 화면을 모바일 레이아웃으로 제공해요. 하단 네비게이션 + '더보기'로 모든 화면에 접근.">
        <DCArtboard id="tm-dashboard" label="대시보드" width={402} height={874}><PhoneShell><TeacherMobileFullApp initialScreen="dashboard"/></PhoneShell></DCArtboard>
        <DCArtboard id="tm-dashboard-toasts" label="대시보드 + 실시간 알림" width={402} height={874}><PhoneShell><TeacherMobileFullApp initialScreen="dashboard" withToasts/></PhoneShell></DCArtboard>
        <DCArtboard id="tm-classroom" label="학급 + 초대코드" width={402} height={874}><PhoneShell><TeacherMobileFullApp initialScreen="classroom"/></PhoneShell></DCArtboard>
        <DCArtboard id="tm-students" label="학생 관리 (카드 리스트)" width={402} height={874}><PhoneShell><TeacherMobileFullApp initialScreen="students"/></PhoneShell></DCArtboard>
        <DCArtboard id="tm-student-detail" label="학생 상세 · 김지훈" width={402} height={874}><PhoneShell><TeacherMobileFullApp initialScreen="student-detail"/></PhoneShell></DCArtboard>
        <DCArtboard id="tm-counseling" label="상담 요청 · 메모" width={402} height={874}><PhoneShell><TeacherMobileFullApp initialScreen="counseling"/></PhoneShell></DCArtboard>
        <DCArtboard id="tm-messages" label="메시지" width={402} height={874}><PhoneShell><TeacherMobileFullApp initialScreen="messages"/></PhoneShell></DCArtboard>
        <DCArtboard id="tm-calendar" label="캘린더 + 대기 요청" width={402} height={874}><PhoneShell><TeacherMobileFullApp initialScreen="calendar"/></PhoneShell></DCArtboard>
        <DCArtboard id="tm-notifications" label="알림 센터" width={402} height={874}><PhoneShell><TeacherMobileFullApp initialScreen="notifications"/></PhoneShell></DCArtboard>
        <DCArtboard id="tm-billing" label="구독 및 결제 (무료 운영)" width={402} height={874}><PhoneShell><TeacherMobileFullApp initialScreen="billing"/></PhoneShell></DCArtboard>
        <DCArtboard id="tm-profile" label="내정보" width={402} height={874}><PhoneShell><TeacherMobileFullApp initialScreen="profile"/></PhoneShell></DCArtboard>
        <DCArtboard id="tm-more" label="더보기 (학급/상담/알림/결제/내정보 진입)" width={402} height={874}><PhoneShell><TeacherMobileFullApp initialScreen="more"/></PhoneShell></DCArtboard>
      </DCSection>

      {/* ════════════════════════════════════════════════════
          8. ONBOARDING TOUR + FEEDBACK
          ════════════════════════════════════════════════════ */}
      <DCSection id="onboarding" title="8. 첫 방문 가이드 + 건의/버그 제보"
        subtitle="처음 들어오면 환영 모달 → 메뉴별 말풍선 안내. 우측 하단에 상시 '건의 / 버그 제보' 버튼.">

        <DCArtboard id="welcome-student" label="환영 모달 · 학생" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/student/dashboard" title="처음 방문" width={1280} height={820}>
            <WelcomeModalDemo role="student"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="welcome-teacher" label="환영 모달 · 교사" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/teacher/dashboard" title="처음 방문" width={1280} height={820}>
            <WelcomeModalDemo role="teacher"/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="tour-student" label="학생 가이드 투어 (7단계 말풍선)" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/student/dashboard" title="가이드 투어" width={1280} height={820}>
            <StudentWebWithTour/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="tour-teacher" label="교사 가이드 투어 (6단계 말풍선)" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/teacher/dashboard" title="가이드 투어" width={1280} height={820}>
            <TeacherWebWithTour/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="feedback-dialog" label="건의 / 버그 제보 다이얼로그" width={1280} height={900}>
          <DesktopShell url="jinronavi.kr/feedback" title="건의 / 버그 제보" width={1280} height={900}>
            <FeedbackDialogDemo/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="feedback-button-student" label="학생 웹 · 우측 하단 상시 FAB" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/student/dashboard" title="학생 + 피드백 FAB" width={1280} height={820}>
            <StudentWebWithFeedbackOnly/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="feedback-button-teacher" label="교사 웹 · 우측 하단 상시 FAB" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/teacher/dashboard" title="교사 + 피드백 FAB" width={1280} height={820}>
            <TeacherWebWithFeedbackOnly/>
          </DesktopShell>
        </DCArtboard>

        <DCArtboard id="feedback-button-admin" label="관리자 웹 · 우측 하단 상시 FAB" width={1440} height={860}>
          <DesktopShell url="admin.jinronavi.kr" title="관리자 + 피드백 FAB" width={1440} height={860}>
            <AdminWebWithFeedbackOnly/>
          </DesktopShell>
        </DCArtboard>
      </DCSection>

      {/* ════════════════════════════════════════════════════
          9. PHASE 2 — Backend-aligned screens
          ════════════════════════════════════════════════════ */}
      <DCSection id="phase2" title="9. Phase 2 · 백엔드 연동 추가 화면"
        subtitle="Consent · Study plans · Goals · Teacher AI view · Career targets · Completion status · AI chat/RAG">
        <DCArtboard id="p2-consents" label="동의 항목 관리 (/v1/consents)" width={402} height={874}>
          <PhoneShell><StudentApp initialScreen="consents"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="p2-study-plan" label="학습 계획 (/v1/study-plans/current/tasks)" width={402} height={874}>
          <PhoneShell><StudentApp initialScreen="study-plan"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="p2-goal-setting" label="목표 설정 3단계 (/v1/goals/current)" width={402} height={874}>
          <PhoneShell><StudentApp initialScreen="goal-setting"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="p2-career-targets" label="진로 목표 관리 (/v1/career/targets)" width={402} height={874}>
          <PhoneShell><StudentApp initialScreen="career-targets"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="p2-ai-chat" label="AI 도움말 + RAG (/v1/ai/chat · /v1/rag/query)" width={402} height={874}>
          <PhoneShell><StudentApp initialScreen="ai-chat"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="p2-teacher-ai" label="교사 · 학생 AI 리포트 열람 (/v1/career-counseling/teacher/*)" width={1280} height={900}>
          <DesktopShell url="jinronavi.kr/teacher/students/jihoon/ai" title="학생 AI 리포트" width={1280} height={900}>
            <TeacherApp initialScreen="ai-view"/>
          </DesktopShell>
        </DCArtboard>
        <DCArtboard id="p2-completion" label="교사 · 학습 완료 현황 (/v1/completion-status)" width={1280} height={900}>
          <DesktopShell url="jinronavi.kr/teacher/students/completion" title="학습 완료 현황" width={1280} height={900}>
            <TeacherApp initialScreen="completion"/>
          </DesktopShell>
        </DCArtboard>

        {/* Web versions of student phase 2 screens */}
        <DCArtboard id="p2-web-consents" label="학생 웹 · 동의 항목 관리" width={1280} height={1100}>
          <DesktopShell url="jinronavi.kr/student/consents" title="동의 관리" width={1280} height={1100}>
            <StudentWebApp initialScreen="consents"/>
          </DesktopShell>
        </DCArtboard>
        <DCArtboard id="p2-web-study" label="학생 웹 · 학습 계획" width={1280} height={1100}>
          <DesktopShell url="jinronavi.kr/student/study-plan" title="학습 계획" width={1280} height={1100}>
            <StudentWebApp initialScreen="study-plan"/>
          </DesktopShell>
        </DCArtboard>
        <DCArtboard id="p2-web-goal" label="학생 웹 · 목표 설정 3단계" width={1280} height={900}>
          <DesktopShell url="jinronavi.kr/student/career/goal" title="목표 설정" width={1280} height={900}>
            <StudentWebApp initialScreen="goal-setting"/>
          </DesktopShell>
        </DCArtboard>
        <DCArtboard id="p2-web-targets" label="학생 웹 · 진로 목표 관리" width={1280} height={1000}>
          <DesktopShell url="jinronavi.kr/student/career/targets" title="진로 목표" width={1280} height={1000}>
            <StudentWebApp initialScreen="career-targets"/>
          </DesktopShell>
        </DCArtboard>
        <DCArtboard id="p2-web-ai-chat" label="학생 웹 · AI 도움말 RAG" width={1280} height={900}>
          <DesktopShell url="jinronavi.kr/student/ai-chat" title="AI 도움말" width={1280} height={900}>
            <StudentWebApp initialScreen="ai-chat"/>
          </DesktopShell>
        </DCArtboard>

        {/* Mobile versions of teacher phase 2 screens */}
        <DCArtboard id="p2-mobile-completion" label="교사 모바일 · 학습 완료 현황" width={402} height={874}>
          <PhoneShell><TeacherMobileFullApp initialScreen="completion"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="p2-mobile-ai-view" label="교사 모바일 · 학생 AI 리포트" width={402} height={874}>
          <PhoneShell><TeacherMobileFullApp initialScreen="ai-view"/></PhoneShell>
        </DCArtboard>

        {/* Teacher consent + profile + deletion */}
        <DCArtboard id="p2-teacher-consents" label="교사 웹 · 동의 관리" width={1280} height={900}>
          <DesktopShell url="jinronavi.kr/teacher/consents" title="동의 관리" width={1280} height={900}>
            <TeacherApp initialScreen="consents"/>
          </DesktopShell>
        </DCArtboard>
        <DCArtboard id="p2-teacher-profile" label="교사 웹 · 내정보 (탈퇴 버튼 포함)" width={1280} height={900}>
          <DesktopShell url="jinronavi.kr/teacher/profile" title="내정보" width={1280} height={900}>
            <TeacherApp initialScreen="profile"/>
          </DesktopShell>
        </DCArtboard>
        <DCArtboard id="p2-teacher-profile-mobile" label="교사 모바일 · 내정보" width={402} height={874}>
          <PhoneShell><TeacherMobileFullApp initialScreen="profile"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="p2-teacher-consents-mobile" label="교사 모바일 · 동의 관리" width={402} height={874}>
          <PhoneShell><TeacherMobileFullApp initialScreen="consents"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="p2-student-profile" label="학생 · 내정보 (탈퇴 버튼 포함)" width={402} height={874}>
          <PhoneShell><StudentApp initialScreen="profile"/></PhoneShell>
        </DCArtboard>
      </DCSection>

      {/* ════════════════════════════════════════════════════
          10. PHASE 3 — Jinro differentiation API wiring
          ════════════════════════════════════════════════════ */}
      <DCSection id="phase3" title="10. Phase 3 · 진로나침반 차별화 API 연동"
        subtitle="전략 상태 · 진로 타임라인 · 목표 변경 기록 · 출처 카드 · 주의 신호 · 30초 브리프 · AI 상담 요청 초안">
        <DCArtboard id="p3-student-dashboard" label="학생 대시보드 · 질문카드+전략상태+이번주액션" width={402} height={874}>
          <PhoneShell><StudentApp initialScreen="dashboard" heroVariant="A"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="p3-student-report" label="진로 리포트 · 타임라인+목표기록+출처" width={402} height={874}>
          <PhoneShell><StudentApp initialScreen="career-report"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="p3-student-targets" label="진로 목표 · 가짜% 제거 + 전략상태" width={402} height={874}>
          <PhoneShell><StudentApp initialScreen="career-targets"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="p3-counseling-draft" label="상담 요청 · AI 초안 생성" width={402} height={874}>
          <PhoneShell><StudentApp initialScreen="counseling-request"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="p3-grades-trend" label="성적 추이 · DATA_UNAVAILABLE 예시" width={402} height={874}>
          <PhoneShell><StudentApp initialScreen="grades-trend"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="p3-admissions-dept" label="학과 입시 상세 · 출처 카드" width={402} height={874}>
          <PhoneShell><StudentApp initialScreen="admissions-dept"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="p3-teacher-dashboard" label="교사 대시보드 · 주의 신호" width={1280} height={900}>
          <DesktopShell url="jinronavi.kr/teacher/dashboard" title="교사 대시보드" width={1280} height={900}>
            <TeacherApp initialScreen="dashboard"/>
          </DesktopShell>
        </DCArtboard>
        <DCArtboard id="p3-teacher-student-detail" label="학생 상세 · 30초 브리프 + 진로 흐름 탭" width={1280} height={900}>
          <DesktopShell url="jinronavi.kr/teacher/students/jihoon" title="김지훈 상세" width={1280} height={900}>
            <TeacherApp initialScreen="student-detail"/>
          </DesktopShell>
        </DCArtboard>
        <DCArtboard id="p3-teacher-counseling" label="교사 상담 · 추천 질문" width={1280} height={900}>
          <DesktopShell url="jinronavi.kr/teacher/counseling" title="상담 요청" width={1280} height={900}>
            <TeacherApp initialScreen="counseling"/>
          </DesktopShell>
        </DCArtboard>
        <DCArtboard id="p3-focus-timer" label="자습 타임어택 (모바일)" width={402} height={874}>
          <PhoneShell><StudentApp initialScreen="focus-timer"/></PhoneShell>
        </DCArtboard>
        <DCArtboard id="p3-focus-timer-web" label="자습 타임어택 (웹)" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/student/focus-timer" title="자습 타임어택" width={1280} height={820}>
            <StudentWebApp initialScreen="focus-timer"/>
          </DesktopShell>
        </DCArtboard>
        <DCArtboard id="p3-teacher-students" label="교사 학생 관리 · 자습 중 + 상담 필요" width={1280} height={820}>
          <DesktopShell url="jinronavi.kr/teacher/students" title="학생 관리" width={1280} height={820}>
            <TeacherApp initialScreen="students"/>
          </DesktopShell>
        </DCArtboard>
      </DCSection>

    </DesignCanvas>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);
