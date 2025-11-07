import mongoose from "mongoose";
import Chef from "../models/Chef.js"; 

const sampleChefs = [
  { name: "Chef Aditya", currentOrderCount: 0 },
  { name: "Chef Parth", currentOrderCount: 0 },
  { name: "Chef Sumeet", currentOrderCount: 0 },
  { name: "Chef Labushen", currentOrderCount: 0 },
];

const seedChefs = async () => {
  try {
    await Chef.deleteMany({});
    await Chef.insertMany(sampleChefs);
    console.log("Chefs seeded successfully");
  } catch (err) {
    console.error("Chef seeding failed:", err);
  }
};

export default seedChefs;
