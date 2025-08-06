const express = require('express');
const app = express();
const db = require('./db');
const port = 3000;

app.use(express.json()); // To parse JSON bodies

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// GET all users
app.get('/users', (req, res) => {
  db.query('SELECT * FROM mahasiswa', (err, results) => {
    if (err) {
      console.error('Error fetching data:', err.message);
      res.status(500).send('Error fetching data');
    } else {
      res.json(results);
    }
  });
});

// POST new user (without id in URL)
app.post('/user', (req, res) => {
  const { nama, nim, alamat } = req.body;
  db.query('INSERT INTO mahasiswa (nama, nim, alamat) VALUES (?, ?, ?)', [nama, nim, alamat], (err, result) => {
    if (err) {
      console.error('Error adding user:', err.message);
      res.status(500).send('Error adding user');
    } else {
      res.status(201).json({ message: 'User added successfully' });
    }
  });
});

// PUT update user (with id in URL)
app.put('/user/:id', (req, res) => {
  const { id } = req.params;
  const { nama, nim, alamat } = req.body;
  db.query('UPDATE mahasiswa SET nama = ?, nim = ?, alamat = ? WHERE id = ?', [nama, nim, alamat, id], (err, result) => {
    if (err) {
      console.error('Error updating user:', err.message);
      res.status(500).send('Error updating user');
    } else {
      res.json({ message: 'User updated successfully' });
    }
  });
});

// DELETE user (with id in URL)
app.delete('/user/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM mahasiswa WHERE id = ?', [id], (err, result) => {
    if (err) {
      console.error('Error deleting user:', err.message);
      res.status(500).send('Error deleting user');
    } else {
      res.json({ message: 'User deleted successfully' });
    }
  });
});

app.listen(port, () => {
  console.log(`App running at http://localhost:${port}`);
});
