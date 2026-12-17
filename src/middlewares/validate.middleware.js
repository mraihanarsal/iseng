const AppError = require('../utils/AppError');

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    // Gabungkan semua pesan error validasi menjadi satu kalimat rapi
    const errorMessages = result.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join(', ');

    return next(new AppError(`Validasi gagal - ${errorMessages}`, 400));
  }

  req.body = result.data;
  next();
};

module.exports = validate;
