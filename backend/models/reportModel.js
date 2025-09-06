const pool = require("../db");

const getReports = async () => {
  const result = await pool.query("SELECT * FROM reports ORDER BY created_at DESC");
  return result.rows;
};

module.exports = { getReports };
