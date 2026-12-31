import * as z from "zod";

export default function errorHandler(err, req, res, next) {
    console.error(err);

    // Zod validation errors
    if (err instanceof z.ZodError) {
        return res.status(400).json({
            message: "Validation failed",
            errors: err.issues
        });
    }

    // Unique violation
    if (err.code === "23505") {
        return res.status(409).json({
            message: "Duplicate entry"
        });
    }

    // Foreign key violation
    if (err.code === "23503") {
        return res.status(409).json({
            message: "Foreign key constraint violation"
        });
    }

    // Not null violation
    if (err.code === "23502") {
        return res.status(400).json({
            message: "Required field is missing"
        });
    }

    // Check constraint violation
    if (err.code === "23514") {
        return res.status(400).json({
            message: "Check constraint violation"
        });
    }
    

    // Other errors
    const statusCode = err.statusCode || 500;

    if (statusCode === 500) {
        res.status(statusCode).json({
            message: "Internal Server Error"
        });
    } else {
        res.status(statusCode).json({
            message: err.message
        });
    }
}