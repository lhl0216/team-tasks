'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import type { Tables } from '@/lib/database.types'

export type DbTask = Tables<'tasks'>
export type Priority = 'low' | 'medium' | 'high'
export type Status = 'todo' | 'in-progress' | 'done'

export async function createTask(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return

  await supabase.from('tasks').insert({
    title: formData.get('title') as string,
    description: (formData.get('description') as string) || null,
    priority: (formData.get('priority') as string) || 'medium',
    status: (formData.get('status') as string) || 'todo',
    assignee_id: null,
    created_by: user.id,
  })

  revalidatePath('/')
}

export async function updateTask(formData: FormData) {
  const supabase = await createClient()
  const id = formData.get('id') as string

  await supabase.from('tasks').update({
    title: formData.get('title') as string,
    description: (formData.get('description') as string) || null,
    priority: (formData.get('priority') as string) || 'medium',
    status: (formData.get('status') as string) || 'todo',
  }).eq('id', id)

  revalidatePath('/')
}

export async function deleteTask(id: string) {
  const supabase = await createClient()
  await supabase.from('tasks').delete().eq('id', id)
  revalidatePath('/')
}

export async function updateTaskStatus(id: string, status: Status) {
  const supabase = await createClient()
  await supabase.from('tasks').update({ status }).eq('id', id)
  revalidatePath('/')
}
