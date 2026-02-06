// routes/api.js
const express = require("express");
const router = express.Router();
const tripsController = require("../controllers/tripsController");

// GET /api/trips - Get all trips
router.get("/trips", tripsController.getAllTrips);

// GET /api/trips/:tripCode - Get a single trip by tripCode
router.get("/trips/:tripCode", tripsController.getTripByCode);

module.exports = router;
