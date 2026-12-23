# Student Task Tracker

Full-stack CRUD app: React (Vite), Node.js + Express, MongoDB Atlas.

## Run the backend
1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env` and set `MONGODB_URI`.
4. `npm run dev` (runs on http://localhost:5000)

## Run the frontend
1. Open a second terminal and `cd frontend`
2. `npm install`
3. `npm run dev` (runs on http://localhost:5173)

## API
| Method | URL | Success | Errors |
|---|---|---|---|
| GET | /api/tasks | 200 | 500 |
| GET | /api/tasks/:id | 200 | 404, 500 |
| POST | /api/tasks | 201 | 400, 500 |
| PUT | /api/tasks/:id | 200 | 400, 404, 500 |
| DELETE | /api/tasks/:id | 200 | 404, 500 |

Body fields: `title`, `description`, `priority` (Low/Medium/High), `dueDate` (YYYY-MM-DD), `status` (Pending/Done, optional on create).

## Deployment
- Render: root directory `backend`; set `MONGODB_URI` and `CLIENT_URL`.
- Vercel: root directory `frontend`; set `VITE_API_URL` to the Render URL.

Import `postman/TaskTracker.postman_collection.json` into Postman to test the API.
