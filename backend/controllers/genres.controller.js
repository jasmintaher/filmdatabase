import * as genresRepository from "../repositories/genres.repository.js";
import { genreDTO } from "../dto/genres.dto.js";
import { idDTO } from "../dto/common.dto.js";

// Get all genres
export async function getAllGenres(req, res) {
    const all = await genresRepository.getAllGenres();

    res.status(200).json(all);
}

// Get a genre by ID
export async function getGenreById(req, res) {
    const id = idDTO.parse(req.params.id);
    const one = await genresRepository.getGenreById(id);

    if (!one) {
        const error = new Error("Genre not found");
        error.statusCode = 404;
        throw error;
    }

    res.status(200).json(one);
}

// Create a new genre
export async function createGenre(req, res) {
    const genreData = genreDTO.parse(req.body);
    const createdGenre = await genresRepository.createGenre(genreData);

    res.status(201).json(createdGenre);
}

// Update an existing genre
export async function updateGenre(req, res) {
    const id = idDTO.parse(req.params.id);
    const genreData = genreDTO.parse(req.body);
    const updatedGenre = await genresRepository.updateGenre(id, genreData);

    if (!updatedGenre) {
        const error = new Error("Genre not found");
        error.statusCode = 404;
        throw error;
    }

    res.status(200).json(updatedGenre);
}

// Delete an existing genre
export async function deleteGenre(req, res) {
    const id = idDTO.parse(req.params.id);
    const deletedGenre = await genresRepository.deleteGenre(id);

    if (!deletedGenre) {
        const error = new Error("Genre not found");
        error.statusCode = 404;
        throw error;
    }

    res.status(204).send();
}