# Student Task Tracker - Frontend

React + Vite dashboard that works with a separate Express REST API.

## Run locally
1. Install Node.js (LTS).
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env` and set `VITE_API_URL` to the backend URL.
4. Run `npm run dev` and open http://localhost:5173

Opening `index.html` directly will not work.

## Components
Header, DashboardStats, TaskForm, TaskFilters, TaskList, TaskCard, Modal, Icon

## API used
- GET /api/tasks
- POST /api/tasks
- PUT /api/tasks/:id
- DELETE /api/tasks/:id
