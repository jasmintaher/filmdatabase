import * as z from "zod";
import { searchDTO, orderDTO, pageDTO, limitDTO } from "./common.dto.js";

// DIRECTORS
export const directorDTO = z.object({
    director_firstname: z.string().trim().min(1),
    director_lastname: z.string().trim().min(1),
    director_birthday: z.iso.date().nullable().optional(),
    director_portrait: z.string().nullable().optional()
});


// QUERY PARAMETERS
export const directorQueryDTO = z.object({
    search: searchDTO,
    sort: z.enum(["name"]).default("name"),
    order: orderDTO,
    page: pageDTO,
    limit: limitDTO
});