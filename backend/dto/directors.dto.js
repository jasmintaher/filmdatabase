import * as z from "zod";

// DIRECTORS
export const directorDTO = z.object({
    director_firstname: z.string().trim().min(1),
    director_lastname: z.string().trim().min(1),
    director_birthday: z.iso.date().nullable().optional(),
    director_portrait: z.string().nullable().optional()
});