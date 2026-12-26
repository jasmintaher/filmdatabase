import express from "express";
import * as directorsController from "../controllers/directors.controller.js";

const router = express.Router();

// Get all directors
// GET /directors
router.get("/", directorsController.getAllDirectors);

// Get a director by ID
// GET /directors/:id
router.get("/:id", directorsController.getDirectorById);

// Create a new director
// POST /directors
router.post("/", directorsController.createDirector);

// Update an existing director
// PUT /directors/:id
router.put("/:id", directorsController.updateDirector);

// Delete an existing director
// DELETE /directors/:id
router.delete("/:id", directorsController.deleteDirector);

export default router;