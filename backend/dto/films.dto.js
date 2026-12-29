import * as z from "zod";

// FILMS
export const filmDTO = z.object({
    film_title: z.string().trim().min(1),
    description: z.string().nullable().optional(),
    release_year: z.number().int().positive(),
    runtime: z.number().int().positive().nullable().optional(),
    language: z.string().nullable().optional(),
    film_director_id: z.number().int().positive().nullable().optional(),
    poster: z.string().nullable().optional(),
    trailer: z.string().nullable().optional()
});

// FILM-ACTOR RELATIONS
export const filmActorDTO = z.object({
    actor_id: z.number().int().positive()
});

// FILM-GENRE RELATIONS
export const filmGenreDTO = z.object({
    genre_id: z.number().int().positive()
});