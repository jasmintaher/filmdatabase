import * as filmsRepository from "../repositories/films.repository.js";
import * as directorsRepository from "../repositories/directors.repository.js";
import * as actorsRepository from "../repositories/actors.repository.js";
import { filmDTO, filmActorDTO, filmGenreDTO, filmQueryDTO } from "../dto/films.dto.js";
import { idDTO } from "../dto/common.dto.js";
import { validateBirthYear } from "../utils/validation.js";

// Get all films
export async function getAllFilms(req, res) {
    const query = filmQueryDTO.parse(req.query);

    const all = await filmsRepository.getAllFilms(query);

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

// Get a film by ID
export async function getFilmById(req, res) {
    const id = idDTO.parse(req.params.id);
    const one = await filmsRepository.getFilmById(id);

    if (!one) {
        const error = new Error("Film not found");
        error.statusCode = 404;
        throw error;
    }

    const director = one.film_director_id
        ? await directorsRepository.getDirectorById(one.film_director_id)
        : null;

    const actors = await filmsRepository.getActorsByFilmId(id);
    const genres = await filmsRepository.getGenresByFilmId(id);

    res.status(200).json({
        ...one,
        director,
        actors,
        genres
    });
}

// Get all films associated with a director
export async function getFilmsByDirectorId(id) {
    const all = await db.query(`
        SELECT *
        FROM films
        WHERE film_director_id = $1
    `, [id]);

    return all.rows;
}

// Get all films associated with an actor
export async function getFilmsByActorId(id) {
    const all = await db.query(`
        SELECT films.*
        FROM films
        INNER JOIN film_actors
            ON films.id = film_actors.film_id
        WHERE film_actors.actor_id = $1
    `, [id]);

    return all.rows;
}

// Create a new film
export async function createFilm(req, res) {
    const filmData = filmDTO.parse(req.body);

    // Validate director's birth year
    if (filmData.film_director_id) {
        const director = await directorsRepository.getDirectorById(
            filmData.film_director_id
        );

        if (!director) {
            const error = new Error("Director not found");
            error.statusCode = 404;
            throw error;
        }

        validateBirthYear(filmData.release_year, director.director_birthday);
    }

    const createdFilm = await filmsRepository.createFilm(filmData);

    res.status(201).json(createdFilm);
}

// Update an existing film
export async function updateFilm(req, res) {
    const id = idDTO.parse(req.params.id);
    const filmData = filmDTO.parse(req.body);

    // Validate director's birth year
    if (filmData.film_director_id) {
        const director = await directorsRepository.getDirectorById(
            filmData.film_director_id
        );

        if (!director) {
            const error = new Error("Director not found");
            error.statusCode = 404;
            throw error;
        }

        validateBirthYear(filmData.release_year, director.director_birthday);
    }

    // Validate actors' birth years
    const actors = await filmsRepository.getActorsByFilmId(id);

    for (const actor of actors) {
        validateBirthYear(filmData.release_year, actor.actor_birthday);
    }

    const updatedFilm = await filmsRepository.updateFilm(id, filmData);

    if (!updatedFilm) {
        const error = new Error("Film not found");
        error.statusCode = 404;
        throw error;
    }

    res.status(200).json(updatedFilm);
}

// Delete an existing film
export async function deleteFilm(req, res) {
    const id = idDTO.parse(req.params.id);
    const deletedFilm = await filmsRepository.deleteFilm(id);

    if (!deletedFilm) {
        const error = new Error("Film not found");
        error.statusCode = 404;
        throw error;
    }

    res.status(204).send();
}


// ---------- FILM-ACTOR RELATIONS ---------- //
// Get all actors associated with a film
export async function getActorsByFilmId(req, res) {
    const id = idDTO.parse(req.params.id);

    const one = await filmsRepository.getFilmById(id);

    if (!one) {
        const error = new Error("Film not found");
        error.statusCode = 404;
        throw error;
    }

    const all = await filmsRepository.getActorsByFilmId(id);

    res.status(200).json(all);
}

// Add an actor to a film
export async function addActorToFilm(req, res) {
    const filmId = idDTO.parse(req.params.id);

    const actorData = filmActorDTO.parse(req.body);
    const actorId = actorData.actor_id;

    // Check if film exists
    const film = await filmsRepository.getFilmById(filmId);

    if (!film) {
        const error = new Error("Film not found");
        error.statusCode = 404;
        throw error;
    }

    // Check if actor exists
    const actor = await actorsRepository.getActorById(actorId);

    if (!actor) {
        const error = new Error("Actor not found");
        error.statusCode = 404;
        throw error;
    }

    // Validate actor's birth year
    validateBirthYear(film.release_year, actor.actor_birthday);

    const createdRelation = await filmsRepository.addActorToFilm(filmId, actorId);

    res.status(201).json(createdRelation);
}

// Remove an actor from a film
export async function removeActorFromFilm(req, res) {
    const filmId = idDTO.parse(req.params.id);
    const actorId = idDTO.parse(req.params.actorId);

    const deletedRelation = await filmsRepository.removeActorFromFilm(filmId, actorId);

    if (!deletedRelation) {
        const error = new Error("Film-actor relation not found");
        error.statusCode = 404;
        throw error;
    }

    res.status(204).send();
}


// ---------- FILM-GENRE RELATIONS ---------- //
// Get all genres associated with a film
export async function getGenresByFilmId(req, res) {
    const id = idDTO.parse(req.params.id);

    const one = await filmsRepository.getFilmById(id);

    if (!one) {
        const error = new Error("Film not found");
        error.statusCode = 404;
        throw error;
    }

    const all = await filmsRepository.getGenresByFilmId(id);

    res.status(200).json(all);
}

// Add a genre to a film
export async function addGenreToFilm(req, res) {
    const filmId = idDTO.parse(req.params.id);

    const genreData = filmGenreDTO.parse(req.body);
    const genreId = genreData.genre_id;

    const createdRelation = await filmsRepository.addGenreToFilm(filmId, genreId);

    res.status(201).json(createdRelation);
}

// Remove a genre from a film
export async function removeGenreFromFilm(req, res) {
    const filmId = idDTO.parse(req.params.id);
    const genreId = idDTO.parse(req.params.genreId);

    const deletedRelation = await filmsRepository.removeGenreFromFilm(filmId, genreId);

    if (!deletedRelation) {
        const error = new Error("Film-genre relation not found");
        error.statusCode = 404;
        throw error;
    }

    res.status(204).send();
}