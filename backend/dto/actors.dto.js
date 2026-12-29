import * as z from "zod";

// ACTORS
export const actorDTO = z.object({
    actor_firstname: z.string().trim().min(1),
    actor_lastname: z.string().trim().min(1),
    actor_birthday: z.iso.date().nullable().optional(),
    actor_portrait: z.string().nullable().optional()
});
