import * as z from "zod";

// PATH PARAMETERS
export const idDTO = z.coerce.number().int().positive();