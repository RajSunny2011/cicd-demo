const express = require('express');

const app = express();
const startedAt = new Date().toISOString();

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/api/info', (req, res) => {
  res.json({
    app: 'cicd-demo',
    version: process.env.APP_VERSION || 'dev',
    environment: process.env.APP_ENV || 'local',
    startedAt,
  });
});

app.get('/api/greet/:name', (req, res) => {
  const name = req.params.name.trim();
  if (name.length === 0 || name.length > 50) {
    return res.status(400).json({ error: 'name must be 1-50 characters' });
  }
  return res.json({ message: `Hello, ${name}! Welcome to cicd-demo.` });
});

module.exports = app;
