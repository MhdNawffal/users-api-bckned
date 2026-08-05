const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory "database" — just an array. Resets every time the server restarts.
let users = [
  { id: 1, name: 'Noufii', email: 'noufii@example.com' ,number: '1234567890'},
  { id: 2, name: 'Test User1', email: 'test@example.com' ,number: '0987654321'},
  { id: 3, name: 'Test User2', email: 'dummy@example.com' ,number: '1111111111'},
  { id: 4, name: 'Test User3', email: 'demo@example.com' ,number: '2222222222'}
];
let nextId = 5;

// GET / — health check / welcome route
app.get('/', (req, res) => {
  res.json({ message: 'Hello User , Welcome to this server Testing .Users API is running. Try GET /users' });
});

// GET /users — return all users
app.get('/users', (req, res) => {
  res.json(users);
});

// POST /users — create a new user
app.post('/users', (req, res) => {
  const { name, email, number } = req.body;

  if (!name || !email || !number) {
    return res.status(400).json({ error: 'name, email, and number are required' });
  }

  const newUser = { id: nextId++, name, email, number };
  users.push(newUser);

  res.status(201).json(newUser);
});

// PUT /users/:id — update an existing user
app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }

  const { name, email, number } = req.body;

  if (!name || !email || !number) {
    return res.status(400).json({ error: 'name, email, and number are required' });
  }

  user.name = name;
  user.email = email;
  user.number = number;

  res.json({ message: 'User updated', user });
});

// DELETE /users/:id — delete a user by id
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }

  const [deletedUser] = users.splice(index, 1);
  res.json({ message: 'User deleted', user: deletedUser });
});

// Catch-all for undefined routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});