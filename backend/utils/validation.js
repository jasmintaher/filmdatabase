export function validateBirthYear(releaseYear, birthday) {

    if (!birthday) {
        return;
    }

    const birthYear = new Date(birthday).getUTCFullYear();

    if (releaseYear < birthYear) {
        const error = new Error("Film release year cannot be before birth year");
        error.statusCode = 400;
        throw error;
    }
}