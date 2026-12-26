import "dotenv/config";
import pg from "pg";
import fs from "node:fs";
import path from "node:path";

const { Pool } = pg;

const caPath = path.resolve(
  "certs",
  "prod-ca.crt"
);

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,

  ssl: {
    ca: fs.readFileSync(caPath, "utf8"),
    rejectUnauthorized: true
  }
});