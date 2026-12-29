import * as z from "zod";

// PATH PARAMETERS
export const idDTO =  z.object({
    id: z.coerce.number().int().positive()
});