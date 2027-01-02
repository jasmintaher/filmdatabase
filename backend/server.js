import "dotenv/config";
import express from "express";
import cors from "cors";
import pool from "./db.js";

import directorsRoutes from "./routes/directors.route.js";
import actorsRoutes from "./routes/actors.route.js";
import genresRoutes from "./routes/genres.route.js";
import filmsRoutes from "./routes/films.route.js";

import errorHandler from "./errorhandling/errorhandler.js";

//SERVER
const app = express();
app.use(cors());
app.use(express.json()); // parse JSON bodies, gør det muligt at modtage JSON

// Gør statiske filer tilgængelige for frontenden
app.use("/images", express.static("backend/images"));

const port = 3000;

// DIRECTORS Routes
app.use("/directors", directorsRoutes);
// ACTORS Routes
app.use("/actors", actorsRoutes);
// GENRES Routes
app.use("/genres", genresRoutes);
// FILMS Routes
app.use("/films", filmsRoutes);

// Test server
app.get("/", (req, res) => {
    res.send("Welcome to the Film Database!");
});

// Test database connection
app.get("/test-db", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.status(200).json({
            message: "Database connected successfully!",
            time: result.rows[0].now
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

// GLOBAL ERROR HANDLING MIDDLEWARE
app.use(errorHandler);

// START SERVER
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});