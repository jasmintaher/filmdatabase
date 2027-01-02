import { API_URL } from './api.js';

// Get all films
export async function getAllFilms() {
    const response = await fetch(`${API_URL}/films`);

    if (!response.ok) {
        throw new Error('Failed to fetch films');
    }

    return await response.json();
}

// Get film by ID
export async function getFilmById(id) {
    const response = await fetch(`${API_URL}/films/${id}`);

    if (response.status === 404) {
        throw new Error('Film not found');
    }
    if (!response.ok) {
        throw new Error('Failed to fetch film');
    }

    return await response.json();
}