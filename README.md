# Full-Stack Todo Application

Production-ready Todo app with JWT auth, Express + MongoDB backend, and Next.js App Router frontend.

## Stack

- Frontend: Next.js 14 (App Router), Tailwind CSS, MUI
- Backend: Node.js, Express.js, Mongoose
- Auth: JWT + bcrypt password hashing
- Database: MongoDB

## Project Structure

```text
todo app/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      utils/
      app.js
      server.js
  frontend/
    src/
      app/
      components/
      lib/
      types/
```

## Features

- User registration and login
- Password hashing with bcrypt
- JWT issuance and protected API routes
- Todo CRUD per user
- Todo fields:
  - title
  - description
  - completed
  - priority (low/medium/high)
  - category
  - dueDate
  - userId
- Dashboard UI with:
  - Task creation form
  - Filter tabs (All / Completed / Pending)
  - Search tasks
  - Sort (newest, oldest, priority, due date)
  - Toggle complete/incomplete
  - Delete task
  - Edit task dialog (bonus)
  - Dark mode toggle (bonus)
  - Loading skeleton state

## Backend Setup

1. Open terminal in `backend` folder.
2. Install dependencies:

```bash
npm install
```

3. Create `.env` using `.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todo_app
JWT_SECRET=super-secret-jwt-key-change-me
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:3000
```

4. Start backend:

```bash
npm run dev
```

Server runs on `http://localhost:5000`.

## Frontend Setup

1. Open terminal in `frontend` folder.
2. Install dependencies:

```bash
npm install
```

3. Create `.env.local` using `.env.local.example`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

4. Start frontend:

```bash
npm run dev
```

Frontend runs on `http://localhost:3000`.

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/todos` (protected)
- `POST /api/todos` (protected)
- `PUT /api/todos/:id` (protected)
  - toggles `completed` when body is empty
  - updates editable fields when body contains values
- `DELETE /api/todos/:id` (protected)

Use header for protected routes:

```http
Authorization: Bearer <token>
```

## Notes

- Uses ES modules across backend.
- Includes centralized error handling middleware.
- CORS is enabled and controlled by `CLIENT_ORIGIN`.
- Todo operations are scoped to authenticated user only.

## Production Tips

- Use strong `JWT_SECRET` and secret manager in production.
- Use managed MongoDB with TLS.
- Enable rate limiting and request validation for hardening.
- Add CI checks (`npm run lint`, tests) before deployment.
