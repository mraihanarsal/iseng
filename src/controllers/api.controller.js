const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

const getApiInfo = (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Selamat datang di API utama!',
    app: process.env.APP_NAME || 'Node.js API',
  });
};

// Contoh fungsi async tanpa try-catch
const createUser = catchAsync(async (req, res, next) => {
  const { name, email, age } = req.body;

  // Simulasi pengecekan bisnis (lempar error cukup pakai next + AppError)
  if (email === 'admin@iseng.com') {
    return next(new AppError('Email tersebut sudah terdaftar!', 409));
  }

  res.status(201).json({
    status: 'success',
    message: 'User berhasil dibuat',
    data: { name, email, age },
  });
});

module.exports = {
  getApiInfo,
  createUser,
};
