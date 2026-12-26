import "dotenv/config";
import express from "express";
import cors from "cors";
import pool from "./db.js";

//SERVER
const app = express();
app.use(cors());
app.use(express.json()); // parse JSON bodies, gør det muligt at modtage JSON
const port = 3000;

app.use(express.urlencoded({ extended: true }));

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

// START SERVER
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});