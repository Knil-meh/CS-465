// routes/index.js
const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const Trip = require("../models/Trip");

// home page
router.get("/", async (req, res) => {
  try {
    const trips = await Trip.find().limit(3).sort({ start: 1 });
    res.render("index", { 
      trips, 
      title: "Home",
      currentPage: "home"
    });
  } catch (error) {
    res.status(500).render("error", { error: error.message });
  }
});

// travel page
router.get("/travel", (req, res) => {
  try {
    const trips = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/trips.json'), 'utf8'));
    res.render("travel", { 
      trips, 
      title: "Travel Packages",
      currentPage: "travel"
    });
  } catch (error) {
    res.status(500).render("error", { error: error.message });
  }
});

// Rooms page
router.get("/rooms", (req, res) => {
  res.render("rooms", { 
    title: "Rooms",
    currentPage: "rooms"
  });
});

// Meals page
router.get("/meals", (req, res) => {
  res.render("meals", { 
    title: "Meals",
    currentPage: "meals"
  });
});

// News page
router.get("/news", (req, res) => {
  res.render("news", { 
    title: "News",
    currentPage: "news"
  });
});

// About page
router.get("/about", (req, res) => {
  res.render("about", { 
    title: "About",
    currentPage: "about"
  });
});

// Contact page
router.get("/contact", (req, res) => {
  res.render("contact", { 
    title: "Contact",
    currentPage: "contact"
  });
});

module.exports = router;
