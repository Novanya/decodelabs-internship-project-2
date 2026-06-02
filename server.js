const express = require('express');
const app = express();

app.use(express.json());

// In-memory storage (no database yet)
let todos = [];
let nextId = 1;

// GET /todos - get all todos
app.get('/todos', (req, res) => {
  res.status(200).json(todos);
});

// GET /todos/:id - get a single todo
app.get('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));

  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  res.status(200).json(todo);
});

// POST /todos - create a new todo
app.post('/todos', (req, res) => {
  const { title } = req.body;

  // Basic validation
  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }

  const newTodo = {
    id: nextId++,
    title: title,
    completed: false
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// Start server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
