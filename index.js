require('dotenv').config();
const express = require('express');
const apiRoutes = require('./src/routes/api.routes');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Route utama
app.get('/', (req, res) => {
  res.send('Halo! Server Node.js berhasil berjalan. Silakan akses /api untuk melihat API.');
});

// Daftarkan semua route API dengan awalan /api
app.use('/api', apiRoutes);

// Jalankan server
app.listen(port, () => {
  console.log(`Server aktif di http://localhost:${port}`);
});
