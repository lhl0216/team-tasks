'use server';

import { revalidatePath } from 'next/cache';
import { getTasks, saveTasks, type Priority, type Status } from '@/lib/data';

export async function createTask(formData: FormData) {
  const tasks = getTasks();
  const newTask = {
    id: Date.now().toString(),
    title: formData.get('title') as string,
    description: (formData.get('description') as string) || undefined,
    assignee: (formData.get('assignee') as string) || undefined,
    priority: (formData.get('priority') as Priority) || 'medium',
    status: (formData.get('status') as Status) || 'todo',
    createdAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  saveTasks(tasks);
  revalidatePath('/');
}

export async function updateTask(formData: FormData) {
  const id = formData.get('id') as string;
  const tasks = getTasks();
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) return;
  tasks[idx] = {
    ...tasks[idx],
    title: formData.get('title') as string,
    description: (formData.get('description') as string) || undefined,
    assignee: (formData.get('assignee') as string) || undefined,
    priority: (formData.get('priority') as Priority) || tasks[idx].priority,
    status: (formData.get('status') as Status) || tasks[idx].status,
  };
  saveTasks(tasks);
  revalidatePath('/');
}

export async function deleteTask(id: string) {
  const tasks = getTasks().filter((t) => t.id !== id);
  saveTasks(tasks);
  revalidatePath('/');
}

export async function updateTaskStatus(id: string, status: Status) {
  const tasks = getTasks();
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) return;
  tasks[idx].status = status;
  saveTasks(tasks);
  revalidatePath('/');
}
