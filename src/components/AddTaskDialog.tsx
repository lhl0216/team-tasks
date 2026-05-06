'use client';

import { useRef, useState } from 'react';
import { createTask } from '@/app/actions';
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

export function AddTaskDialog() {
  const [open, setOpen] = useState(false);
  const [priority, setPriority] = useState('medium');
  const [status, setStatus] = useState('todo');
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    formData.set('priority', priority);
    formData.set('status', status);
    await createTask(formData);
    setOpen(false);
    setPriority('medium');
    setStatus('todo');
    formRef.current?.reset();
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>+ 일감 추가</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>새 일감 추가</DialogTitle>
        </DialogHeader>
        <form ref={formRef} action={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <Label htmlFor="title">제목 *</Label>
            <Input id="title" name="title" required placeholder="일감 제목" />
          </div>
          <div className="space-y-1">
            <Label htmlFor="description">설명</Label>
            <Textarea id="description" name="description" placeholder="상세 내용 (선택)" rows={3} />
          </div>
          <div className="space-y-1">
            <Label htmlFor="assignee">담당자</Label>
            <Input id="assignee" name="assignee" placeholder="담당자 이름 (선택)" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label>우선순위</Label>
              <Select value={priority} onValueChange={(val) => { if (val) setPriority(val); }}>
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
              <Select value={status} onValueChange={(val) => { if (val) setStatus(val); }}>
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
            <Button type="submit">추가</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
