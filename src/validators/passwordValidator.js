
const { z } = require("zod");

const forgotPasswordSchema = z.object({
  email: z.string().trim().email().toLowerCase()
});

const resetPasswordSchema = z.object({
  token: z.string().min(1),
  password: z.string().min(8).max(128)
});

module.exports = {
  forgotPasswordSchema,
  resetPasswordSchema
};
