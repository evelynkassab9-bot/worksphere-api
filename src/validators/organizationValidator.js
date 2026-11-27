
const { z } = require("zod");

const createOrganizationSchema = z.object({
  name: z.string().trim().min(2).max(100),
  description: z.string().trim().max(500).optional()
});

const updateOrganizationSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  description: z.string().trim().max(500).nullable().optional()
}).refine(data => Object.keys(data).length > 0, {
  message: "At least one field must be provided"
});

module.exports = {
  createOrganizationSchema,
  updateOrganizationSchema
};
