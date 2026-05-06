# API 엔드포인트

| METHOD | PATH | 설명 | 인증 |
|--------|------|------|------|
| GET | /api/auth/login | Google OAuth 로그인 흐름 시작, Google 인증 페이지로 리다이렉트 | 불필요 |
| GET | /api/auth/callback | OAuth 콜백 처리 및 Supabase 세션 쿠키 발급 | 불필요 |
| POST | /api/auth/logout | 세션 쿠키 무효화 및 로그아웃 | 필요 |
| GET | /api/tasks | 전체 일감 목록 조회 | 필요 |
| POST | /api/tasks | 새 일감 생성 (created_by = 로그인 사용자) | 필요 |
| PATCH | /api/tasks/[id] | 일감의 제목·담당자·상태 수정 | 필요 |
| DELETE | /api/tasks/[id] | 일감 삭제 | 필요 |
