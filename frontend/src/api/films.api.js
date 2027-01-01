import { API_URL } from './api.js';

// Get all films
export async function getAllFilms() {
    const response = await fetch(`${API_URL}/films`);

    if (!response.ok) {
        throw new Error('Failed to fetch films');
    }

    return await response.json();
}