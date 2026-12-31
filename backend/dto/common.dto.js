import * as z from "zod";

// PATH PARAMETERS
export const idDTO = z.coerce.number().int().positive();

// QUERY PARAMETERS
export const searchDTO = z.string().trim().optional();
export const orderDTO = z.enum(["asc", "desc"]).default("asc");
export const pageDTO = z.coerce.number().int().positive().default(1);
export const limitDTO = z.coerce.number().int().positive().default(12);