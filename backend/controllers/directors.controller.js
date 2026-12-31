import * as directorsRepository from "../repositories/directors.repository.js";
import * as filmsRepository from "../repositories/films.repository.js";
import { directorDTO, directorQueryDTO } from "../dto/directors.dto.js";
import { idDTO } from "../dto/common.dto.js";
import { validateBirthYear } from "../utils/validation.js";

// Get all directors
export async function getAllDirectors(req, res) {
    const query = directorQueryDTO.parse(req.query);

    const all = await directorsRepository.getAllDirectors(query);

    const totalPages = Math.ceil(all.total / query.limit);

    res.status(200).json({
        data: all.data,
        pagination: {
            page: query.page,
            limit: query.limit,
            total: all.total,
            totalPages: totalPages
        }
    });
}

// Get a director by ID
export async function getDirectorById(req, res) {
    const id = idDTO.parse(req.params.id);
    const one = await directorsRepository.getDirectorById(id);

    if (!one) {
        const error = new Error("Director not found");
        error.statusCode = 404;
        throw error;
    }

    const films = await directorsRepository.getFilmsByDirectorId(id);

    res.status(200).json({
        ...one,
        films
    });
}

// Create a new director
export async function createDirector(req, res) {
    const directorData = directorDTO.parse(req.body);
    const createdDirector = await directorsRepository.createDirector(directorData);

    res.status(201).json(createdDirector);
}

// Update an existing director
export async function updateDirector(req, res) {
    const id = idDTO.parse(req.params.id);
    const directorData = directorDTO.parse(req.body);

    // Validate director's birth year against all associated films
    const films = await filmsRepository.getFilmsByDirectorId(id);

    for (const film of films) {
        validateBirthYear(film.release_year, directorData.director_birthday);
    }

    const updatedDirector = await directorsRepository.updateDirector(id, directorData);

    if (!updatedDirector) {
        const error = new Error("Director not found");
        error.statusCode = 404;
        throw error;
    }

    res.status(200).json(updatedDirector);
}

// Delete an existing director
export async function deleteDirector(req, res) {
    const id = idDTO.parse(req.params.id);
    const deletedDirector = await directorsRepository.deleteDirector(id);

    if (!deletedDirector) {
        const error = new Error("Director not found");
        error.statusCode = 404;
        throw error;
    }

    res.status(204).send();
}