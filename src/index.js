const express = require("express");
const path = require("path");

const shortenerRoutes = require("./routes/shortener.routes");
const redirectController = require("./controllers/redirect.controller");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// serve frontend
app.use(express.static(path.join(__dirname, "public")));

// API routes
app.use("/api", shortenerRoutes);

// redirect route (MUST be before listen)
app.get("/:shortCode", redirectController.redirectToUrl);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});