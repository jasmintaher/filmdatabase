import db from "../db.js";

// Get all genres
export async function getAllGenres() {
    const all = await db.query("SELECT * FROM genres");
    return all.rows;
}

// Get a genre by ID
export async function getGenreById(id) {
    const one = await db.query(
        "SELECT * FROM genres WHERE id = $1",
        [id]
    );
    return one.rows[0];
}

// Create a new genre
export async function createGenre(genreData) {
    const createResult = await db.query(
        `INSERT INTO genres (genre_name)
        VALUES ($1)
        RETURNING *`,
        [genreData.genre_name]
    );
    return createResult.rows[0];
}

// Update an existing genre
export async function updateGenre(id, genreData) {
    const updateResult = await db.query(
        `UPDATE genres
        SET genre_name = $1
        WHERE id = $2
        RETURNING *`,
        [genreData.genre_name, id]
    );
    return updateResult.rows[0];
}

// Delete an existing genre
export async function deleteGenre(id) {
    const deleteResult = await db.query(
        "DELETE FROM genres WHERE id = $1 RETURNING *",
        [id]
    );
    return deleteResult.rows[0];
}