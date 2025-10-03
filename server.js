const express = require("express");
const bodyParser = require("body-parser");
const app = express();

// Middleware to parse form data
app.use(bodyParser.urlencoded({ extended: true }));

// Set view engine to EJS
app.set("view engine", "ejs");

// GET route -> render the form
app.get("/", (req, res) => {
  res.render("index", { user: null });
});

// POST route -> handle form submission
app.post("/submit", (req, res) => {
  const { name, email } = req.body;

  // Re-render page with submitted user data
  res.render("index", { user: { name, email } });
});

// Start the server
app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
