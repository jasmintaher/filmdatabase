import express from "express";
import * as actorsController from "../controllers/actors.controller.js";

const router = express.Router();

// Get all actors
// GET /actors
router.get("/", actorsController.getAllActors);

// Get an actor by ID
// GET /actors/:id
router.get("/:id", actorsController.getActorById);

// Create a new actor
// POST /actors
router.post("/", actorsController.createActor);

// Update an existing actor
// PUT /actors/:id
router.put("/:id", actorsController.updateActor);

// Delete an existing actor
// DELETE /actors/:id
router.delete("/:id", actorsController.deleteActor);

export default router;