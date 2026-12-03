const { test } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');

test('GET /health returns ok', async () => {
  const res = await request(app).get('/health');
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, { status: 'ok' });
});

test('GET /api/info reports environment and version', async () => {
  process.env.APP_ENV = 'test';
  process.env.APP_VERSION = '1.2.3';
  const res = await request(app).get('/api/info');
  assert.equal(res.status, 200);
  assert.equal(res.body.environment, 'test');
  assert.equal(res.body.version, '1.2.3');
});

test('GET /api/greet/:name greets by name', async () => {
  const res = await request(app).get('/api/greet/Asha');
  assert.equal(res.status, 200);
  assert.equal(res.body.message, 'Hello, Asha! Welcome to cicd-demo.');
});

test('GET /api/greet/:name rejects names over 50 characters', async () => {
  const res = await request(app).get(`/api/greet/${'a'.repeat(51)}`);
  assert.equal(res.status, 400);
});
