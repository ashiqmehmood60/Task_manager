const test = require('node:test');
const request = require('supertest');
const app = require('../app');

test('health works', () => request(app).get('/health').expect(200));
test('rejects empty task', () => request(app).post('/api/tasks').send({}).expect(400));
test('adds a task', () => request(app).post('/api/tasks').send({ title: 'Demo' }).expect(201));
test('adds a member', () => request(app).post('/api/members').send({ name: 'Ali' }).expect(201));
