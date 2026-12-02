const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');

let server, base;
before(() => new Promise((resolve) => {
  server = createApp().listen(0, () => {
    base = `http://localhost:${server.address().port}`;
    resolve();
  });
}));
after(() => server.close());

test('health returns UP', async () => {
  const res = await fetch(`${base}/health`);
  assert.strictEqual(res.status, 200);
  assert.strictEqual((await res.json()).status, 'UP');
});

test('create, toggle and delete a task', async () => {
  const headers = { 'Content-Type': 'application/json' };
  let res = await fetch(`${base}/api/tasks`, { method: 'POST', headers, body: JSON.stringify({ title: 'estudar' }) });
  assert.strictEqual(res.status, 201);
  const task = await res.json();
  assert.strictEqual(task.done, false);

  res = await fetch(`${base}/api/tasks/${task.id}`, { method: 'PATCH' });
  assert.strictEqual((await res.json()).done, true);

  res = await fetch(`${base}/api/tasks/${task.id}`, { method: 'DELETE' });
  assert.strictEqual(res.status, 204);
});

test('rejects empty title', async () => {
  const res = await fetch(`${base}/api/tasks`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: '' })
  });
  assert.strictEqual(res.status, 400);
});
