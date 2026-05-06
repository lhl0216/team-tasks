import { getTasks } from '@/lib/data';
import { TaskBoard } from '@/components/TaskBoard';
import { AddTaskDialog } from '@/components/AddTaskDialog';

export default function HomePage() {
  const tasks = getTasks();
  const counts = {
    todo: tasks.filter((t) => t.status === 'todo').length,
    'in-progress': tasks.filter((t) => t.status === 'in-progress').length,
    done: tasks.filter((t) => t.status === 'done').length,
  };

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
          <AddTaskDialog />
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-6 py-6">
        <TaskBoard tasks={tasks} />
      </div>
    </main>
  );
}
