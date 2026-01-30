const mongoose = require("mongoose");
const Trip = require("./models/Trip");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/travlr";

async function seedDatabase() {
  try {
    // Connect to MongoDB
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    // Clear existing trips
    console.log("Clearing existing trips...");
    await Trip.deleteMany({});
    console.log("Cleared existing trips");

    // Load trip data
    console.log("Loading trip data...");
    const tripsData = JSON.parse(
      fs.readFileSync(path.join(__dirname, "data", "trips.json"), "utf8")
    );

    // Convert date strings to Date objects
    const trips = tripsData.map(trip => ({
      ...trip,
      start: new Date(trip.start)
    }));

    // Insert trips
    const insertedTrips = await Trip.insertMany(trips);
    console.log(`Inserted ${insertedTrips.length} trips`);

    console.log("\nDatabase seeding completed!");
    console.log("You can now view the data in MongoDB Compass");
    
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
