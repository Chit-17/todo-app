'use client';

import { useEffect, useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField } from '@mui/material';
import type { Priority, Todo } from '@/types';

type Props = {
  todo: Todo | null;
  open: boolean;
  onClose: () => void;
  onSave: (todoId: string, payload: Partial<Todo>) => Promise<void>;
};

export default function EditTodoDialog({ todo, open, onClose, onSave }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState<Dayjs | null>(null);

  useEffect(() => {
    if (!todo) return;
    setTitle(todo.title);
    setDescription(todo.description || '');
    setCategory(todo.category || 'General');
    setPriority(todo.priority || 'medium');
    setDueDate(todo.dueDate ? dayjs(todo.dueDate) : null);
  }, [todo]);

  const handleSave = async () => {
    if (!todo) return;

    await onSave(todo._id, {
      title,
      description,
      category,
      priority,
      dueDate: dueDate ? dueDate.toISOString() : null,
    });

    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Task</DialogTitle>
      <DialogContent className="space-y-3">
        <TextField
          fullWidth
          margin="dense"
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <TextField
          fullWidth
          margin="dense"
          label="Description"
          multiline
          minRows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <TextField
          fullWidth
          margin="dense"
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <TextField
          fullWidth
          margin="dense"
          select
          label="Priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
        >
          <MenuItem value="low">Low</MenuItem>
          <MenuItem value="medium">Medium</MenuItem>
          <MenuItem value="high">High</MenuItem>
        </TextField>

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label="Due date"
            value={dueDate}
            onChange={(value) => setDueDate(value ? dayjs(value) : null)}
            slotProps={{
              textField: {
                fullWidth: true,
                margin: 'dense',
              },
            }}
          />
        </LocalizationProvider>
      </DialogContent>
      <DialogActions>
        <button type="button" onClick={onClose} className="rounded-lg px-3 py-2 text-sm text-slate-600">
          Cancel
        </button>
        <button type="button" onClick={handleSave} className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white">
          Save Changes
        </button>
      </DialogActions>
    </Dialog>
  );
}
