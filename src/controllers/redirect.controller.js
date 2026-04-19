const { findUrlByCode, incrementClickCount } = require("../services/shortener.service");

async function redirectToUrl(req, res) {
  const { shortCode } = req.params;

  const result = await findUrlByCode(shortCode);

  if (!result) {
    return res.status(404).send("Short URL not found");
  }

  await incrementClickCount(shortCode);

  res.redirect(result.original_url);
}

module.exports = { redirectToUrl };