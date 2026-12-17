const getApiInfo = (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Selamat datang di API utama!',
    app: process.env.APP_NAME || 'Node.js API',
    timestamp: new Date().toISOString(),
  });
};

module.exports = {
  getApiInfo,
};
