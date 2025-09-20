import mongoose from "mongoose";
import dotenv from "dotenv";
import fs from "fs";
import Data from "./models/Data.js";

dotenv.config();

const rawData = fs.readFileSync("./jsondata.json");
const jsonData = JSON.parse(rawData);

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected for seeding");

    await Data.deleteMany(); 
    await Data.insertMany(jsonData); 

    console.log("Data seeded successfully");
    process.exit();
  })
  .catch((err) => console.error("Error:", err));
