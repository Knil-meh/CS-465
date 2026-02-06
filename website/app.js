// app.js
const express = require("express");
const path = require("path");
const hbs = require("hbs");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

// Database connection
require("./db");

// Initialize express
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// View engine setup Handlebars
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));
hbs.registerPartials(path.join(__dirname, "views/partials"));
hbs.registerPartials(path.join(__dirname, "views/layouts"));

// Register Handlebars helpers
hbs.registerHelper("eq", function(a, b) {
  return a === b;
});

hbs.registerHelper("formatDate", function(date) {
  if (!date) return "";
  const d = new Date(date);
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
});

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, "public")));

// API Routes
const apiRoutes = require("./routes/api");
app.use("/api", apiRoutes);

// Routes
const indexRoutes = require("./routes/index");
app.use("/", indexRoutes);

// test route for handlebars
app.get("/test", (req, res) => {
  res.render("test", { title: "Handlebars Test", message: "Handlebars is working!" });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});