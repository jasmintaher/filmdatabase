import "dotenv/config";
import pg from "pg";

const { Pool } = pg;

// Returnerer PostgreSQL DATE values som strings for at undgå time og timezone conversion
pg.types.setTypeParser(1082, (value) => value);

const pool = new Pool({
    host: process.env.PG_HOST,
    port: process.env.PG_PORT,
    database: process.env.PG_DATABASE,
    user: process.env.PG_USER,
    password: process.env.PG_PASSWORD
});

export default pool;