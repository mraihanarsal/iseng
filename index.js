const express = require('express');
const app = express();
const port = 3000;

// Middleware untuk membaca request berformat JSON
app.use(express.json());

// Contoh route dasar
app.get('/', (req, res) => {
  res.send('Halo! Server Node.js berhasil berjalan. please visit /api untuk melihat API.');
});

// Menjalankan server
app.listen(port, () => {
  console.log(`Server aktif di http://localhost:${port}`);
});
