import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createApp } from '../app.js';

test('menu and submission APIs validate and persist requests', async (t) => {
  const dataDir = await mkdtemp(path.join(os.tmpdir(), 'zestybites-test-'));
  const server = createApp(dataDir).listen(0);
  await new Promise(resolve => server.once('listening', resolve));
  t.after(async () => {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    await rm(dataDir, { recursive: true, force: true });
  });
  const base = `http://127.0.0.1:${server.address().port}/api`;
  const post = (route, body) => fetch(`${base}/${route}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const menuResponse = await fetch(`${base}/menu`);
  assert.equal(menuResponse.status, 200);
  assert.ok((await menuResponse.json()).length > 0);

  const reservation = { name: 'Test Guest', email: 'guest@example.com', phone: '+91 98765 43210', date: '2099-12-31', time: '19:30', guests: 2 };
  const responses = await Promise.all(Array.from({ length: 10 }, (_, index) =>
    post('reservations', { ...reservation, name: `Guest ${index}` }),
  ));
  assert.ok(responses.every(response => response.status === 201));
  const savedReservations = JSON.parse(await readFile(path.join(dataDir, 'reservations.json'), 'utf8'));
  assert.equal(savedReservations.length, 10);
  assert.equal(new Set(savedReservations.map(item => item.id)).size, 10);

  assert.equal((await post('reservations', { ...reservation, date: '2020-01-01' })).status, 400);
  assert.equal((await post('reservations', { ...reservation, date: '2099-02-30' })).status, 400);
  assert.equal((await post('reservations', { ...reservation, guests: 0 })).status, 400);
  assert.equal((await post('messages', { name: 'Test', email: 'invalid', message: 'Hello' })).status, 400);
  const messageResponse = await post('messages', { name: ' Test ', email: 'guest@example.com', message: ' Hello ' });
  assert.equal(messageResponse.status, 201);
  const savedMessages = JSON.parse(await readFile(path.join(dataDir, 'messages.json'), 'utf8'));
  assert.equal(savedMessages.length, 1);
  assert.equal(savedMessages[0].message, 'Hello');

  const invalidJson = await fetch(`${base}/messages`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{' });
  assert.equal(invalidJson.status, 400);
  assert.equal((await fetch(`${base}/unknown`)).status, 404);
});
