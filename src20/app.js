const express = require('express');
const usersRouter = require('./routes/users');

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    message: 'Practice 20 MongoDB API',
    endpoints: [
      'GET /health',
      'POST /api/users',
      'GET /api/users',
      'GET /api/users/:id',
      'PATCH /api/users/:id',
      'DELETE /api/users/:id',
    ],
  });
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/users', usersRouter);

module.exports = app;
