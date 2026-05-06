'use client';

import { type Task } from '@/lib/data';
import { TaskCard } from './TaskCard';

const COLUMNS: { id: Task['status']; label: string; color: string }[] = [
  { id: 'todo', label: '할 일', color: 'bg-slate-100' },
  { id: 'in-progress', label: '진행 중', color: 'bg-blue-50' },
  { id: 'done', label: '완료', color: 'bg-emerald-50' },
];

interface TaskBoardProps {
  tasks: Task[];
}

export function TaskBoard({ tasks }: TaskBoardProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {COLUMNS.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.id);
        return (
          <div key={col.id} className={`rounded-xl p-3 ${col.color}`}>
            <div className="mb-3 flex items-center gap-2">
              <h2 className="font-semibold text-sm">{col.label}</h2>
              <span className="ml-auto inline-flex size-5 items-center justify-center rounded-full bg-white text-xs font-semibold shadow-sm">
                {colTasks.length}
              </span>
            </div>
            <div className="space-y-2">
              {colTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
              {colTasks.length === 0 && (
                <p className="py-6 text-center text-xs text-muted-foreground">일감이 없습니다</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
