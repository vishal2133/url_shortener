const { saveUrl, findUrlByCode } = require("../services/shortener.service");
const { generateShortCode } = require("../utils/shortCode");

async function shortenUrl(req, res) {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  let shortCode;
  let exists = true;

  while (exists) {
    shortCode = generateShortCode();
    const result = await findUrlByCode(shortCode);
    exists = !!result;
  }

  const savedCode = await saveUrl(shortCode, url);

  res.status(201).json({
    shortUrl: `http://localhost:3000/${savedCode}`
  });
}

module.exports = { shortenUrl };
