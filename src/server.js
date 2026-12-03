// Simulated bug: deployed environments now require a setting nobody configured.
if (process.env.APP_ENV && !process.env.DATABASE_URL) {
  console.error('FATAL: DATABASE_URL is required');
  process.exit(1);
}
const app = require('./app');

const port = Number(process.env.PORT) || 3000;
const server = app.listen(port, () => {
  console.log(`cicd-demo listening on port ${port}`);
});

// Docker sends SIGTERM on stop; close connections cleanly.
process.on('SIGTERM', () => {
  server.close(() => process.exit(0));
});
