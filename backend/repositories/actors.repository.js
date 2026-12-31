import db from "../db.js";

// Get all actors
export async function getAllActors(query) {
    let sql = `SELECT * FROM actors`;

    const values = [];

    if (query.search) {
        values.push(`%${query.search}%`);
        sql += ` WHERE CONCAT(actor_firstname, ' ', actor_lastname) ILIKE $1`;
    }

    // Total count
    const countSql = sql.replace("SELECT *", "SELECT COUNT(*) AS total");

    const countResult = await db.query(countSql, values);

    const total = Number(countResult.rows[0].total);

    // Sortering
    sql += ` ORDER BY actor_firstname ${query.order}, actor_lastname ${query.order}, id ASC`;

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

// Get an actor by ID
export async function getActorById(id) {
    const one = await db.query(
        "SELECT * FROM actors WHERE id = $1",
        [id]
    );

    return one.rows[0];
}

// Create a new actor
export async function createActor(actorData) {
    const createResult = await db.query(
        `INSERT INTO actors (
            actor_firstname,
            actor_lastname,
            actor_birthday,
            actor_portrait
        )
        VALUES ($1, $2, $3, $4)
        RETURNING *`,
        [
            actorData.actor_firstname,
            actorData.actor_lastname,
            actorData.actor_birthday,
            actorData.actor_portrait
        ]
    );

    return createResult.rows[0];
}

// Update an existing actor
export async function updateActor(id, actorData) {
    const updateResult = await db.query(
        `UPDATE actors
        SET actor_firstname = $1,
            actor_lastname = $2,
            actor_birthday = $3,
            actor_portrait = $4
        WHERE id = $5
        RETURNING *`,
        [
            actorData.actor_firstname,
            actorData.actor_lastname,
            actorData.actor_birthday,
            actorData.actor_portrait,
            id
        ]
    );

    return updateResult.rows[0];
}

// Delete an existing actor
export async function deleteActor(id) {
    const deleteResult = await db.query(
        "DELETE FROM actors WHERE id = $1 RETURNING *",
        [id]
    );

    return deleteResult.rows[0];
}


// ---------- ACTOR'S FILMS ---------- //
// Get all films associated with an actor
export async function getFilmsByActorId(id) {
    const all = await db.query(
        `SELECT films.*
        FROM films
        INNER JOIN film_actors
            ON films.id = film_actors.film_id
        WHERE film_actors.actor_id = $1`,
        [id]
    );

    return all.rows;
}