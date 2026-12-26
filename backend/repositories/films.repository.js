import db from "../db.js";

// Get all films
export async function getAllFilms() {
    const all = await db.query(
        "SELECT * FROM films"
    );

    return all.rows;
}

// Get a film by ID
export async function getFilmById(id) {
    const one = await db.query(
        "SELECT * FROM films WHERE id = $1",
        [id]
    );

    return one.rows[0];
}

// Create a new film
export async function createFilm(filmData) {
    const createResult = await db.query(
        `INSERT INTO films (
            film_title,
            description,
            release_year,
            runtime,
            language,
            film_director_id,
            poster,
            trailer
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *`,
        [
            filmData.film_title,
            filmData.description,
            filmData.release_year,
            filmData.runtime,
            filmData.language,
            filmData.film_director_id,
            filmData.poster,
            filmData.trailer
        ]
    );

    return createResult.rows[0];
}

// Update an existing film
export async function updateFilm(id, filmData) {
    const updateResult = await db.query(
        `UPDATE films
        SET film_title = $1,
            description = $2,
            release_year = $3,
            runtime = $4,
            language = $5,
            film_director_id = $6,
            poster = $7,
            trailer = $8
        WHERE id = $9
        RETURNING *`,
        [
            filmData.film_title,
            filmData.description,
            filmData.release_year,
            filmData.runtime,
            filmData.language,
            filmData.film_director_id,
            filmData.poster,
            filmData.trailer,
            id
        ]
    );

    return updateResult.rows[0];
}

// Delete an existing film
export async function deleteFilm(id) {
    const deleteResult = await db.query(
        "DELETE FROM films WHERE id = $1 RETURNING *",
        [id]
    );
    
    return deleteResult.rows[0];
}