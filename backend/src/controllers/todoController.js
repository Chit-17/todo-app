import { Todo } from '../models/Todo.js';

export const getTodos = async (req, res) => {
  const { status = 'all', search = '', sortBy = 'createdAt_desc' } = req.query;

  const query = { userId: req.user._id };

  if (status === 'completed') {
    query.completed = true;
  } else if (status === 'pending') {
    query.completed = false;
  }

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  let sort = { createdAt: -1 };
  let usePrioritySort = false;

  if (sortBy === 'priority_desc') {
    usePrioritySort = true;
  } else if (sortBy === 'priority_asc') {
    usePrioritySort = true;
  } else if (sortBy === 'dueDate_asc') {
    sort = { dueDate: 1, createdAt: -1 };
  } else if (sortBy === 'dueDate_desc') {
    sort = { dueDate: -1, createdAt: -1 };
  } else if (sortBy === 'createdAt_asc') {
    sort = { createdAt: 1 };
  }

  let todos = await Todo.find(query).sort(sort);

  if (usePrioritySort) {
    const rank = { low: 1, medium: 2, high: 3 };
    const multiplier = sortBy === 'priority_desc' ? -1 : 1;

    todos = todos.sort((a, b) => {
      const diff = (rank[a.priority] - rank[b.priority]) * multiplier;
      if (diff !== 0) return diff;

      const aDue = a.dueDate ? new Date(a.dueDate).getTime() : Number.MAX_SAFE_INTEGER;
      const bDue = b.dueDate ? new Date(b.dueDate).getTime() : Number.MAX_SAFE_INTEGER;
      return aDue - bDue;
    });
  }

  return res.status(200).json(todos);
};

export const createTodo = async (req, res) => {
  const { title, description, priority, category, dueDate } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }

  const todo = await Todo.create({
    userId: req.user._id,
    title,
    description,
    priority,
    category,
    dueDate,
  });

  return res.status(201).json(todo);
};

export const updateTodo = async (req, res) => {
  const { id } = req.params;

  const todo = await Todo.findOne({ _id: id, userId: req.user._id });

  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  const editableFields = ['title', 'description', 'priority', 'category', 'dueDate', 'completed'];
  const hasEditablePayload = editableFields.some((field) => field in req.body);

  if (hasEditablePayload) {
    editableFields.forEach((field) => {
      if (field in req.body) {
        todo[field] = req.body[field];
      }
    });
  } else {
    todo.completed = !todo.completed;
  }

  const updatedTodo = await todo.save();
  return res.status(200).json(updatedTodo);
};

export const deleteTodo = async (req, res) => {
  const { id } = req.params;

  const todo = await Todo.findOneAndDelete({ _id: id, userId: req.user._id });

  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  return res.status(200).json({ message: 'Todo deleted successfully' });
};
