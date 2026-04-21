import type { Todo } from '@/types';
import TodoItem from './TodoItem';

type Props = {
  todos: Todo[];
  onToggle: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onEdit: (todo: Todo) => void;
};

export default function TodoList({ todos, onToggle, onDelete, onEdit }: Props) {
  if (!todos.length) {
    return (
      <div className="fancy-card p-6 text-center">
        <p className="text-muted">No tasks found. Add a new one to get started.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      {todos.map((todo, index) => (
        <div key={todo._id} style={{ animationDelay: `${index * 80}ms` }} className="animate-floatIn">
          <TodoItem todo={todo} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
        </div>
      ))}
    </div>
  );
}
