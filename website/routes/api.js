// routes/api.js
const express = require("express");
const router = express.Router();
const tripsController = require("../controllers/tripsController");

// GET /api/trips - Get all trips
router.get("/trips", tripsController.getAllTrips);

// GET /api/trips/:tripCode - Get a single trip by tripCode
router.get("/trips/:tripCode", tripsController.getTripByCode);

// POST /api/trips - Add a new trip
router.post("/trips", tripsController.addTrip);

// PUT /api/trips/:tripCode - Update a trip by tripCode
router.put("/trips/:tripCode", tripsController.updateTrip);

// DELETE /api/trips/:tripCode - Delete a trip by tripCode
router.delete("/trips/:tripCode", tripsController.deleteTrip);

module.exports = router;
