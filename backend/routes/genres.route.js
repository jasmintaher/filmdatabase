import express from "express";
import * as genresController from "../controllers/genres.controller.js";

const router = express.Router();

// Get all genres
// GET /genres
router.get("/", genresController.getAllGenres);

// Get a genre by ID
// GET /genres/:id
router.get("/:id", genresController.getGenreById);

// Create a new genre
// POST /genres
router.post("/", genresController.createGenre);

// Update an existing genre
// PUT /genres/:id
router.put("/:id", genresController.updateGenre);

// Delete an existing genre
// DELETE /genres/:id
router.delete("/:id", genresController.deleteGenre);

export default router;