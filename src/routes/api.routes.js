const express = require('express');
const router = express.Router();
const { getApiInfo, createUser } = require('../controllers/api.controller');
const validate = require('../middlewares/validate.middleware');
const { createUserSchema } = require('../validations/user.validation');

router.get('/', getApiInfo);

// Validasi berjalan otomatis sebelum masuk ke createUser
router.post('/users', validate(createUserSchema), createUser);

module.exports = router;
