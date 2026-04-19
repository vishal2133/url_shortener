const pool = require("../db");

async function saveUrl(shortCode, originalUrl) {
  const query = `
    INSERT INTO urls (short_code, original_url)
    VALUES ($1, $2)
    RETURNING short_code
  `;

  const result = await pool.query(query, [shortCode, originalUrl]);
  return result.rows[0].short_code;
}

async function findUrlByCode(shortCode) {
  const query = `
    SELECT original_url
    FROM urls
    WHERE short_code = $1
  `;

  const result = await pool.query(query, [shortCode]);
  return result.rows[0];
}

async function incrementClickCount(shortCode) {
  const query = `
    UPDATE urls
    SET click_count = click_count + 1
    WHERE short_code = $1
  `;

  await pool.query(query, [shortCode]);
}

module.exports = { saveUrl, findUrlByCode, incrementClickCount };
