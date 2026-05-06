'use client';

import { useState } from 'react';
import { updateTask } from '@/app/actions';
import { type Task, type Priority, type Status } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface EditTaskDialogProps {
  task: Task;
  trigger: React.ReactNode;
}

export function EditTaskDialog({ task, trigger }: EditTaskDialogProps) {
  const [open, setOpen] = useState(false);
  const [priority, setPriority] = useState<Priority>(task.priority);
  const [status, setStatus] = useState<Status>(task.status);

  async function handleSubmit(formData: FormData) {
    formData.set('priority', priority);
    formData.set('status', status);
    await updateTask(formData);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<span />} onClick={() => setOpen(true)} className="contents">
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>일감 수정</DialogTitle>
        </DialogHeader>
        <form action={handleSubmit} className="space-y-4">
          <input type="hidden" name="id" value={task.id} />
          <div className="space-y-1">
            <Label htmlFor="edit-title">제목 *</Label>
            <Input
              id="edit-title"
              name="title"
              required
              defaultValue={task.title}
              placeholder="일감 제목"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="edit-description">설명</Label>
            <Textarea
              id="edit-description"
              name="description"
              defaultValue={task.description}
              placeholder="상세 내용 (선택)"
              rows={3}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="edit-assignee">담당자</Label>
            <Input
              id="edit-assignee"
              name="assignee"
              defaultValue={task.assignee}
              placeholder="담당자 이름 (선택)"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label>우선순위</Label>
              <Select
                value={priority}
                onValueChange={(val) => { if (val) setPriority(val as Priority); }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">높음</SelectItem>
                  <SelectItem value="medium">보통</SelectItem>
                  <SelectItem value="low">낮음</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>상태</Label>
              <Select
                value={status}
                onValueChange={(val) => { if (val) setStatus(val as Status); }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todo">할 일</SelectItem>
                  <SelectItem value="in-progress">진행 중</SelectItem>
                  <SelectItem value="done">완료</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              취소
            </Button>
            <Button type="submit">저장</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
