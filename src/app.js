// Express application: global middleware, routes, and error handlers.
const express = require('express');
const morgan = require('morgan');

const taskRoutes = require('./routes/taskRoutes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Parse incoming JSON bodies safely (size-limited). Malformed JSON is
// turned into a 400 response by the global error handler.
app.use(express.json({ limit: '100kb' }));

// HTTP request logging (skipped in test runs).
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Modular routing
app.use('/api/tasks', taskRoutes);

// Unknown routes -> 404, then the global error catcher (must be last).
app.use(notFound);
app.use(errorHandler);

module.exports = app;
