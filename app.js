const path = require('path');
const express = require('express');
const app = express();
app.use(express.json(), express.static(path.join(__dirname, 'public')));

const tasks = [], members = [];
const clean = (v) => (typeof v === 'string' ? v.trim() : '');

app.get('/api/tasks', (req, res) => res.json(tasks));
app.post('/api/tasks', (req, res) => {
  const title = clean(req.body?.title);
  if (!title) return res.status(400).json({ error: 'title required' });
  const task = { id: tasks.length + 1, title };
  tasks.push(task);
  res.status(201).json(task);
});
app.get('/api/members', (req, res) => res.json(members));
app.post('/api/members', (req, res) => {
  const name = clean(req.body?.name);
  if (!name) return res.status(400).json({ error: 'name required' });
  members.push({ name });
  res.status(201).json({ name });
});
app.get('/api/stats', (req, res) => res.json({ tasks: tasks.length, members: members.length }));
app.get('/health', (req, res) => res.send('OK'));
app.get('/version', (req, res) => res.send(process.env.APP_VERSION || 'local'));

module.exports = app;
