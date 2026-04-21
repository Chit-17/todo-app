'use client';

import { useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TextField } from '@mui/material';
import type { Priority } from '@/types';

type FormData = {
  title: string;
  description: string;
  category: string;
  priority: Priority;
  dueDate: string | null;
};

type Props = {
  onCreate: (data: FormData) => Promise<void>;
  loading: boolean;
};

export default function TodoForm({ onCreate, loading }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('General');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState<Dayjs | null>(null);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setCategory('General');
    setPriority('medium');
    setDueDate(null);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    await onCreate({
      title,
      description,
      category,
      priority,
      dueDate: dueDate ? dueDate.toISOString() : null,
    });

    resetForm();
  };

  return (
    <form onSubmit={submit} className="fancy-card mb-5 grid gap-3 p-4">
      <h2 className="font-heading text-xl font-bold">Add New Task</h2>
      <div className="grid gap-3 md:grid-cols-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="Task title"
          className="w-full rounded-xl border border-text/15 bg-transparent px-3 py-2 text-sm text-text outline-none ring-brand transition focus:ring-2"
        />

        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Category"
          className="w-full rounded-xl border border-text/15 bg-transparent px-3 py-2 text-sm text-text outline-none ring-brand transition focus:ring-2"
        />
      </div>

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description (optional)"
        rows={3}
        className="w-full rounded-xl border border-text/15 bg-transparent px-3 py-2 text-sm text-text outline-none ring-brand transition focus:ring-2"
      />

      <div className="grid gap-3 md:grid-cols-2">
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className="w-full rounded-xl border border-text/15 bg-transparent px-3 py-2 text-sm text-text outline-none ring-brand transition focus:ring-2"
        >
          <option className="text-black" value="low">
            Low Priority
          </option>
          <option className="text-black" value="medium">
            Medium Priority
          </option>
          <option className="text-black" value="high">
            High Priority
          </option>
        </select>

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            value={dueDate}
            onChange={(value) => setDueDate(value ? dayjs(value) : null)}
            slotProps={{
              textField: {
                fullWidth: true,
                size: 'small',
                label: 'Due date',
              },
            }}
            slots={{ textField: TextField }}
          />
        </LocalizationProvider>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
}
