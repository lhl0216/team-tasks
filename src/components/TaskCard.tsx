'use client';

import { deleteTask, updateTaskStatus } from '@/app/actions';
import { type Task, type Status } from '@/lib/data';
import { EditTaskDialog } from './EditTaskDialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const PRIORITY_LABEL: Record<Task['priority'], string> = {
  high: '높음',
  medium: '보통',
  low: '낮음',
};

const PRIORITY_CLASS: Record<Task['priority'], string> = {
  high: 'bg-red-100 text-red-700 border-red-200',
  medium: 'bg-amber-100 text-amber-700 border-amber-200',
  low: 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

const NEXT_STATUS: Record<Status, { label: string; next: Status } | null> = {
  todo: { label: '진행 시작', next: 'in-progress' },
  'in-progress': { label: '완료 처리', next: 'done' },
  done: null,
};

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const advance = NEXT_STATUS[task.status];

  return (
    <div className="rounded-lg border bg-white p-3 shadow-sm space-y-2 group">
      <div className="flex items-start justify-between gap-2">
        <p className="font-medium text-sm leading-snug">{task.title}</p>
        <span
          className={`shrink-0 inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${PRIORITY_CLASS[task.priority]}`}
        >
          {PRIORITY_LABEL[task.priority]}
        </span>
      </div>

      {task.description && (
        <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>
      )}

      {task.assignee && (
        <div className="flex items-center gap-1.5">
          <div className="size-5 rounded-full bg-muted flex items-center justify-center text-[10px] font-semibold text-muted-foreground">
            {task.assignee.charAt(0)}
          </div>
          <span className="text-xs text-muted-foreground">{task.assignee}</span>
        </div>
      )}

      <div className="flex items-center gap-1.5 pt-1">
        {advance && (
          <Button
            size="sm"
            variant="outline"
            className="h-7 text-xs px-2"
            onClick={() => updateTaskStatus(task.id, advance.next)}
          >
            {advance.label}
          </Button>
        )}
        <EditTaskDialog
          task={task}
          trigger={
            <Button size="sm" variant="ghost" className="h-7 text-xs px-2">
              수정
            </Button>
          }
        />
        <Button
          size="sm"
          variant="ghost"
          className="h-7 text-xs px-2 text-red-500 hover:text-red-600 hover:bg-red-50"
          onClick={() => deleteTask(task.id)}
        >
          삭제
        </Button>
      </div>
    </div>
  );
}
