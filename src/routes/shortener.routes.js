const express = require("express");
const { shortenUrl } = require("../controllers/shortener.controller");
const { redirectToUrl } = require("../controllers/redirect.controller");

const router = express.Router();

router.post("/shorten", shortenUrl);
router.get("/health", (req, res) => res.json({ status: "ok" }));
router.get("/:shortCode", redirectToUrl);
module.exports = router;
