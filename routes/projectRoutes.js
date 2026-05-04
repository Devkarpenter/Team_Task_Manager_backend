const express = require("express");
const router = express.Router();

const { createProject, getProjects } = require("../controllers/projectController");
const { protect } = require("../middleware/authMiddleware");
const { isAdmin } = require("../middleware/roleMiddleware");

// Admin creates project
router.post("/", protect, isAdmin, createProject);

// All users can view their projects
router.get("/", protect, getProjects);

module.exports = router;