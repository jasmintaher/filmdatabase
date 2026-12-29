import * as z from "zod";

// GENRES
export const genreDTO = z.object({
    genre_name: z.string().trim().min(1)
});