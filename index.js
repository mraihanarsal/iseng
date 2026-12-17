require('dotenv').config();
const express = require('express');
const path = require('path');
const apiRoutes = require('./src/routes/api.routes');
const AppError = require('./src/utils/AppError');
const errorHandler = require('./src/middlewares/error.middleware');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/animejs', express.static(path.join(__dirname, 'node_modules', 'animejs', 'dist', 'modules')));
app.use(express.static('public'));

app.use('/api', apiRoutes);

// Tangani route yang tidak ditemukan (404)
app.use((req, res, next) => {
  next(new AppError(`Endpoint ${req.originalUrl} tidak ditemukan`, 404));
});

// Middleware error terpusat (wajib paling bawah)
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server aktif di http://localhost:${port}`);
});
