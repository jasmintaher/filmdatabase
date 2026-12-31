import * as actorsRepository from "../repositories/actors.repository.js";
import * as filmsRepository from "../repositories/films.repository.js";
import { actorDTO, actorQueryDTO } from "../dto/actors.dto.js";
import { idDTO } from "../dto/common.dto.js";
import { validateBirthYear } from "../utils/validation.js";

// Get all actors
export async function getAllActors(req, res) {
    const query = actorQueryDTO.parse(req.query);

    const all = await actorsRepository.getAllActors(query);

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

// Get an actor by ID
export async function getActorById(req, res) {
    const id = idDTO.parse(req.params.id);
    const one = await actorsRepository.getActorById(id);

    if (!one) {
        const error = new Error("Actor not found");
        error.statusCode = 404;
        throw error;
    }

    const films = await actorsRepository.getFilmsByActorId(id);

    res.status(200).json({
        ...one,
        films
    });
}

// Create a new actor
export async function createActor(req, res) {
    const actorData = actorDTO.parse(req.body);
    const createdActor = await actorsRepository.createActor(actorData);

    res.status(201).json(createdActor);
}

// Update an existing actor
export async function updateActor(req, res) {
    const id = idDTO.parse(req.params.id);
    const actorData = actorDTO.parse(req.body);

    // Validate actor's birth year against all associated films
    const films = await filmsRepository.getFilmsByActorId(id);

    for (const film of films) {
        validateBirthYear(film.release_year, actorData.actor_birthday);
    }

    const updatedActor = await actorsRepository.updateActor(id, actorData);

    if (!updatedActor) {
        const error = new Error("Actor not found");
        error.statusCode = 404;
        throw error;
    }

    res.status(200).json(updatedActor);
}

// Delete an existing actor
export async function deleteActor(req, res) {
    const id = idDTO.parse(req.params.id);
    const deletedActor = await actorsRepository.deleteActor(id);

    if (!deletedActor) {
        const error = new Error("Actor not found");
        error.statusCode = 404;
        throw error;
    }

    res.status(204).send();
}