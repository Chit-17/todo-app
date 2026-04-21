'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import EditTodoDialog from '@/components/todo/EditTodoDialog';
import FilterBar from '@/components/todo/FilterBar';
import TodoForm from '@/components/todo/TodoForm';
import TodoList from '@/components/todo/TodoList';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import { createTodo, deleteTodo, fetchTodos, toggleTodo, updateTodo } from '@/lib/api';
import { clearAuth, isAuthenticated } from '@/lib/auth';
import type { Todo } from '@/types';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'all' | 'completed' | 'pending'>('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('createdAt_desc');
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const loadTodos = useCallback(async () => {
    try {
      setError('');
      const items = await fetchTodos({ status, search, sortBy });
      setTodos(items);
    } catch (err: any) {
      if (err?.response?.status === 401) {
        clearAuth();
        router.replace('/login');
        return;
      }
      setError(err?.response?.data?.message || 'Failed to load todos');
    } finally {
      setLoading(false);
    }
  }, [router, search, sortBy, status]);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace('/login');
      return;
    }

    const id = setTimeout(() => {
      loadTodos();
    }, 220);

    return () => clearTimeout(id);
  }, [loadTodos, router]);

  const handleCreate = async (payload: Partial<Todo>) => {
    try {
      setSubmitting(true);
      const created = await createTodo(payload);
      setTodos((prev) => [created, ...prev]);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to create todo');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggle = async (id: string) => {
    try {
      const updated = await toggleTodo(id);
      setTodos((prev) => prev.map((todo) => (todo._id === id ? updated : todo)));
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to toggle todo');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((todo) => todo._id !== id));
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to delete todo');
    }
  };

  const handleEditSave = async (todoId: string, payload: Partial<Todo>) => {
    try {
      const updated = await updateTodo(todoId, payload);
      setTodos((prev) => prev.map((todo) => (todo._id === todoId ? updated : todo)));
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to update todo');
    }
  };

  const stats = useMemo(() => {
    const completed = todos.filter((t) => t.completed).length;
    const pending = todos.length - completed;

    return { total: todos.length, completed, pending };
  }, [todos]);

  return (
    <AppShell>
      <section className="mb-5 grid gap-3 sm:grid-cols-3">
        <div className="fancy-card p-4">
          <p className="text-xs uppercase tracking-wide text-muted">Total</p>
          <p className="font-heading mt-1 text-2xl font-bold">{stats.total}</p>
        </div>
        <div className="fancy-card p-4">
          <p className="text-xs uppercase tracking-wide text-muted">Completed</p>
          <p className="font-heading mt-1 text-2xl font-bold">{stats.completed}</p>
        </div>
        <div className="fancy-card p-4">
          <p className="text-xs uppercase tracking-wide text-muted">Pending</p>
          <p className="font-heading mt-1 text-2xl font-bold">{stats.pending}</p>
        </div>
      </section>

      <TodoForm onCreate={handleCreate} loading={submitting} />

      <FilterBar
        status={status}
        setStatus={setStatus}
        search={search}
        setSearch={setSearch}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {error ? <p className="my-3 text-sm text-rose-600">{error}</p> : null}

      <div className="mt-4">
        {loading ? (
          <LoadingSkeleton />
        ) : (
          <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} onEdit={setEditingTodo} />
        )}
      </div>

      <EditTodoDialog
        open={Boolean(editingTodo)}
        todo={editingTodo}
        onClose={() => setEditingTodo(null)}
        onSave={handleEditSave}
      />
    </AppShell>
  );
}
