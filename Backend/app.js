const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''));

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'Student Task Tracker API is running' }));
app.use('/api/tasks', taskRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
