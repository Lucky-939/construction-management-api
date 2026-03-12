const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

// Projects
router.post(
  "/",
  authenticate,
  authorize(["admin", "manager"]),
  projectController.createProject,
);
router.get("/", authenticate, projectController.getProjects);

// DPRs
router.post("/:id/dpr", authenticate, projectController.createDPR);
router.get("/:id/dpr", authenticate, projectController.getDPRs);

module.exports = router;
