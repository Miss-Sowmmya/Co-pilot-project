require("dotenv").config();
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    require: true,
    rejectUnauthorized: false
  },
});

pool.connect()
  .then(() => console.log("🟢 Connected to Supabase Database"))
  .catch(err => console.error("🔴 Database Connection Error", err));

module.exports = pool;
