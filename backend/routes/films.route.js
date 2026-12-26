import express from "express";
import * as filmsController from "../controllers/films.controller.js";

const router = express.Router();

// Get all films
// GET /films
router.get("/", filmsController.getAllFilms);

// Get a film by ID
// GET /films/:id
router.get("/:id", filmsController.getFilmById);

// Create a new film
// POST /films
router.post("/", filmsController.createFilm);

// Update an existing film
// PUT /films/:id
router.put("/:id", filmsController.updateFilm);

// Delete an existing film
// DELETE /films/:id
router.delete("/:id", filmsController.deleteFilm);

export default router;