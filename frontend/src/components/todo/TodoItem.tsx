import type { Todo } from '@/types';

type Props = {
  todo: Todo;
  onToggle: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onEdit: (todo: Todo) => void;
};

const priorityStyles: Record<string, string> = {
  low: 'bg-emerald-100 text-emerald-700',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-rose-100 text-rose-700',
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  return (
    <article className="fancy-card group p-4 transition hover:-translate-y-1">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => onToggle(todo._id)}
            className={`mt-1 h-5 w-5 rounded-md border transition ${
              todo.completed ? 'border-brand bg-brand' : 'border-text/20 bg-transparent'
            }`}
            aria-label="Toggle completed"
          />
          <div>
            <h3
              className={`font-heading text-lg font-semibold ${
                todo.completed ? 'text-muted line-through' : 'text-text'
              }`}
            >
              {todo.title}
            </h3>
            {todo.description ? <p className="mt-1 text-sm text-muted">{todo.description}</p> : null}

            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-brand/10 px-2 py-1 font-medium text-brand">{todo.category}</span>
              <span className={`rounded-full px-2 py-1 font-medium ${priorityStyles[todo.priority]}`}>
                {todo.priority}
              </span>
              <span className="rounded-full bg-text/10 px-2 py-1 font-medium text-muted">
                {todo.dueDate ? new Date(todo.dueDate).toLocaleDateString() : 'No due date'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 opacity-100 transition md:opacity-0 md:group-hover:opacity-100">
          <button
            onClick={() => onEdit(todo)}
            className="rounded-lg border border-text/20 px-3 py-2 text-xs font-semibold text-text hover:border-brand"
            type="button"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(todo._id)}
            className="rounded-lg border border-rose-300 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
            type="button"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
