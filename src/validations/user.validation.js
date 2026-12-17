const { z } = require('zod');

const createUserSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter'),
  email: z.string().email('Format email tidak valid'),
  age: z.number().int().min(17, 'Umur minimal 17 tahun').optional(),
});

module.exports = { createUserSchema };
