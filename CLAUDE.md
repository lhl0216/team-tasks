# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server (localhost:3000)
npm run build    # production build
npm run lint     # ESLint check
```

No test runner is configured.

## 기술 스택과 아키텍처

**스택** — Next.js 15 App Router · React 19 · TypeScript · Tailwind v4.
UI 프리미티브는 **@base-ui/react** (Radix UI 아님), `src/components/ui/`에 shadcn 래퍼로 존재.
Tailwind v4는 `@import "tailwindcss"` 사용 (`@tailwind base/...` 금지). 경로 alias: `@/*` → `./src/*`.

**배포** — Vercel이 Next.js를 호스팅. 인증·DB는 Supabase(Postgres + Auth). Google OAuth는 Supabase Auth를 통해 위임. 상세는 docs/architecture.md 참조.

**데이터 레이어** — `src/lib/data.ts`가 `data/tasks.json`을 Node.js `fs`로 동기 읽기/쓰기. `getTasks()` / `saveTasks()` 두 함수만 I/O 담당.

**뮤테이션** — 모든 쓰기는 `src/app/actions.ts`의 Server Action 경유 (`createTask` · `updateTask` · `deleteTask` · `updateTaskStatus`). 각 액션 마지막에 `revalidatePath('/')` 필수.

**렌더링** — `src/app/page.tsx`는 Server Component로 `getTasks()` 직접 호출 후 props로 전달. `TaskBoard` · `TaskCard`는 Client Component (`'use client'`).

**API** — base path `/api`, 버전 prefix 없음. `/api/auth/*` 3개(login · callback · logout), `/api/tasks` GET·POST, `/api/tasks/[id]` PATCH·DELETE. task 엔드포인트 전체 인증 필요. 상세는 docs/api.md 참조.

**DB** — 단일 테이블 `tasks`. `assignee_id` nullable, `created_by` NOT NULL. `status`는 TEXT + CHECK — ENUM·인덱스·트리거·RLS 모두 금지. 상세는 docs/db.md 참조.

**기능 범위(MVP)** — 칸반 보드 시각화·일감 생성·상태 전환·수정·삭제 5개로 한정. 로그인·실시간 동기화·알림·검색·파일 첨부는 MVP 제외. 상세는 docs/requirements.md 참조.

**권한 규칙** — 상태 전환은 단방향(할 일→진행 중→완료)만 허용, 역방향 없음. 수정·삭제는 담당자 여부와 무관하게 누구나 가능.

**UI 패턴**
- `@base-ui/react` Select의 `onValueChange(value | null, event)` — 항상 `if (val)` 가드 후 setState.
- Dialog 트리거: `<DialogTrigger render={<Button />}>` (render prop 패턴).
- 우선순위 배지 색상: 높음 red · 보통 amber · 낮음 emerald (shadcn 기본 팔레트 아님), `TaskCard` 인라인 정의.

## 도메인 용어

| 용어 | 정의 |
|------|------|
| 일감 | 팀이 처리해야 할 작업 단위. DB `tasks` 레코드에 대응 |
| 담당자 | 일감을 수행할 팀원. `assignee_id`(auth.users FK)로 식별, 미지정 가능 |
| 생성자 | 일감을 등록한 사용자. `created_by`(NOT NULL, auth.users FK)로 식별 |
| 상태 | 일감의 진행 단계. `todo`(할 일) → `in-progress`(진행 중) → `done`(완료), 단방향 |
| 우선순위 | 일감의 중요도. `high`(높음) · `medium`(보통) · `low`(낮음) |
