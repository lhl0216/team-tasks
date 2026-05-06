'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { TaskBoard } from '@/components/TaskBoard'
import { AddTaskDialog } from '@/components/AddTaskDialog'
import type { Task } from '@/lib/data'

export default function HomePage() {
  const router = useRouter()
  const [tasks, setTasks] = useState<Task[]>([])
  const [email, setEmail] = useState<string | null>(null)

  useEffect(() => {
    const supabase = createClient()

    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      setEmail(user?.email ?? null)

      const { data: rows } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false })

      setTasks(
        (rows ?? []).map((row) => ({
          id: row.id,
          title: row.title,
          description: row.description ?? undefined,
          priority: (row.priority as Task['priority']) ?? 'medium',
          status: (row.status as Task['status']) ?? 'todo',
          createdAt: row.created_at,
        }))
      )
    }

    load()
  }, [])

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
  }

  const counts = {
    todo: tasks.filter((t) => t.status === 'todo').length,
    'in-progress': tasks.filter((t) => t.status === 'in-progress').length,
    done: tasks.filter((t) => t.status === 'done').length,
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b bg-white px-6 py-4">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">팀 일감 관리</h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              전체 {tasks.length}개 · 진행 중 {counts['in-progress']}개 · 완료 {counts.done}개
            </p>
          </div>
          <div className="flex items-center gap-4">
            {email && (
              <span className="text-sm text-muted-foreground">{email}</span>
            )}
            <AddTaskDialog />
            <button
              onClick={handleLogout}
              className="text-sm text-red-600 hover:underline"
            >
              로그아웃
            </button>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-6 py-6">
        <TaskBoard tasks={tasks} />
      </div>
    </main>
  )
}
