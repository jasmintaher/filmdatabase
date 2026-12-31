import db from "../db.js";

// Get all films
export async function getAllFilms(query) {
    let sql = `SELECT films.* FROM films`;

    const values = [];
    const conditions = [];

    if (query.genre) {
        sql += ` INNER JOIN film_genres
            ON films.id = film_genres.film_id`;

        values.push(query.genre);

        conditions.push(`film_genres.genre_id = $${values.length}`);
    }

    if (query.search) {
        values.push(`%${query.search}%`);

        conditions.push(`films.film_title ILIKE $${values.length}`);
    }

    if (conditions.length > 0) {
        const whereConditions = conditions.join(" AND ");

        sql += ` WHERE ${whereConditions}`;
    }

    // Total count
    const countSql = sql.replace("SELECT films.*", "SELECT COUNT(*) AS total");

    const countResult = await db.query(countSql, values);

    const total = Number(countResult.rows[0].total);

    console.log(countSql);
    console.log(countResult.rows);
    console.log(total);

    // Sorting
    sql += ` ORDER BY films.${query.sort} ${query.order} NULLS LAST, films.id ASC`;

    // Pagination
    const offset = (query.page - 1) * query.limit;

    values.push(query.limit);
    sql += ` LIMIT $${values.length}`;

    values.push(offset);
    sql += ` OFFSET $${values.length}`;


    const all = await db.query(sql, values);

    return {
        data: all.rows,
        total: total
    };
}

// Get a film by ID
export async function getFilmById(id) {
    const one = await db.query(
        "SELECT * FROM films WHERE id = $1",
        [id]
    );

    return one.rows[0];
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


// ---------- FILM-ACTOR RELATIONS ---------- //
// Get all actors associated with a film
export async function getActorsByFilmId(id) {
    const all = await db.query(
        `SELECT actors.*
        FROM actors
        INNER JOIN film_actors
            ON actors.id = film_actors.actor_id
        WHERE film_actors.film_id = $1`,
        [id]
    );

    return all.rows;
}

// Add an actor to a film
export async function addActorToFilm(filmId, actorId) {
    const createResult = await db.query(
        `INSERT INTO film_actors (film_id, actor_id)
        VALUES ($1, $2)
        RETURNING *`,
        [filmId, actorId]
    );

    return createResult.rows[0];
}

// Remove an actor from a film
export async function removeActorFromFilm(filmId, actorId) {
    const deleteResult = await db.query(
        `DELETE FROM film_actors
        WHERE film_id = $1 AND actor_id = $2
        RETURNING *`,
        [filmId, actorId]
    );

    return deleteResult.rows[0];
}


// ---------- FILM-GENRE RELATIONS ---------- //
// Get all genres associated with a film
export async function getGenresByFilmId(id) {
    const all = await db.query(
        `SELECT genres.*
        FROM genres
        INNER JOIN film_genres
            ON genres.id = film_genres.genre_id
        WHERE film_genres.film_id = $1`,
        [id]
    );
    return all.rows;
}

// Add a genre to a film
export async function addGenreToFilm(filmId, genreId) {
    const createResult = await db.query(
        `INSERT INTO film_genres (film_id, genre_id)
        VALUES ($1, $2)
        RETURNING *`,
        [filmId, genreId]
    );
    return createResult.rows[0];
}

// Remove a genre from a film
export async function removeGenreFromFilm(filmId, genreId) {
    const deleteResult = await db.query(
        `DELETE FROM film_genres
        WHERE film_id = $1 AND genre_id = $2
        RETURNING *`,
        [filmId, genreId]
    );
    return deleteResult.rows[0];
}