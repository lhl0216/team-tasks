-- status CHECK: add in-progress
alter table tasks drop constraint tasks_status_check;
alter table tasks add constraint tasks_status_check
  check (status in ('todo', 'in-progress', 'done'));

-- priority and description columns
alter table tasks
  add column if not exists priority text not null default 'medium'
    check (priority in ('high', 'medium', 'low')),
  add column if not exists description text;

-- created_by nullable for MVP (no auth yet)
alter table tasks alter column created_by drop not null;
