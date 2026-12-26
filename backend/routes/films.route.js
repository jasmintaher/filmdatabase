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


// ---------- FILM-ACTOR RELATIONS ---------- //
// Get all actors associated with a film
// GET /films/:id/actors
router.get("/:id/actors", filmsController.getActorsByFilmId);

// Add an actor to a film
// POST /films/:id/actors
router.post("/:id/actors", filmsController.addActorToFilm);

// Remove an actor from a film
// DELETE /films/:id/actors/:actorId
router.delete("/:id/actors/:actorId", filmsController.removeActorFromFilm);

export default router;