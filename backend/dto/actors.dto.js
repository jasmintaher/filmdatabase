import * as z from "zod";
import { searchDTO, orderDTO, pageDTO, limitDTO } from "./common.dto.js";

// ACTORS
export const actorDTO = z.object({
    actor_firstname: z.string().trim().min(1),
    actor_lastname: z.string().trim().min(1),
    actor_birthday: z.iso.date().nullable().optional(),
    actor_portrait: z.string().nullable().optional()
});


// QUERY PARAMETERS
export const actorQueryDTO = z.object({
    search: searchDTO,
    sort: z.enum(["name"]).default("name"),
    order: orderDTO,
    page: pageDTO,
    limit: limitDTO
});