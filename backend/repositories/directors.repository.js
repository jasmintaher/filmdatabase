import db from "../db.js";

// Get all directors
export async function getAllDirectors(query) {
    let sql = `SELECT * FROM directors`;

    const values = [];

    if (query.search) {
        values.push(`%${query.search}%`);
        sql += ` WHERE CONCAT(director_firstname, ' ', director_lastname) ILIKE $1`;
    }

    // Total count
    const countSql = sql.replace("SELECT *", "SELECT COUNT(*) AS total");

    const countResult = await db.query(countSql, values);

    const total = Number(countResult.rows[0].total);

    // Sortering
    sql += ` ORDER BY director_firstname ${query.order}, director_lastname ${query.order}, id ASC`;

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

// Get a director by ID
export async function getDirectorById(id) {
    const one = await db.query(
        "SELECT * FROM directors WHERE id = $1",
        [id]
    );

    return one.rows[0];
}

// Create a new director
export async function createDirector(directorData) {
    const createResult = await db.query(
        `INSERT INTO directors (
            director_firstname,
            director_lastname,
            director_birthday,
            director_portrait
        )
        VALUES ($1, $2, $3, $4)
        RETURNING *`,
        [
            directorData.director_firstname,
            directorData.director_lastname,
            directorData.director_birthday,
            directorData.director_portrait
        ]
    );

    return createResult.rows[0];
}

// Update an existing director
export async function updateDirector(id, directorData) {
    const updateResult = await db.query(
        `UPDATE directors
        SET director_firstname = $1,
            director_lastname = $2,
            director_birthday = $3,
            director_portrait = $4
        WHERE id = $5
        RETURNING *`,
        [
            directorData.director_firstname,
            directorData.director_lastname,
            directorData.director_birthday,
            directorData.director_portrait,
            id
        ]
    );

    return updateResult.rows[0];
}

// Delete an existing director
export async function deleteDirector(id) {
    const deleteResult = await db.query(
        "DELETE FROM directors WHERE id = $1 RETURNING *",
        [id]
    );

    return deleteResult.rows[0];
}


// ---------- DIRECTOR'S FILMS ---------- //
// Get all films associated with a director
export async function getFilmsByDirectorId(id) {
    const all = await db.query(
        `SELECT *
        FROM films
        WHERE film_director_id = $1`,
        [id]
    );

    return all.rows;
}