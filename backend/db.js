const { Pool } = require("pg");  // ✅ import Pool from pg

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "authority_app",
  password: "lalalolo",  // replace with your Postgres password
  port: 5432,
});

module.exports = pool;
