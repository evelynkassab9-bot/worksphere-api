
const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  createOrganization,
  getOrganizations,
  getOrganization,
  updateOrganization,
  deleteOrganization,
  getOrganizationMembers
} = require("../controllers/organizationController");

const router = express.Router();

router.use(authMiddleware);

router.post("/", createOrganization);
router.get("/", getOrganizations);
router.get("/:id/members", getOrganizationMembers);
router.get("/:id", getOrganization);
router.patch("/:id", updateOrganization);
router.delete("/:id", deleteOrganization);

module.exports = router;

