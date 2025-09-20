import express from "express";
import Data from "../models/Data.js";

const router = express.Router();
router.get("/", async (req, res) => {
  try {
    const allData = await Data.find({});
    res.json(allData); 
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/filter", async (req, res) => {
  try {
    const query = {};
    if (req.query.end_year) query.end_year = req.query.end_year;
    if (req.query.topic) query.topic = req.query.topic;
    if (req.query.sector) query.sector = req.query.sector;
    if (req.query.region) query.region = req.query.region;
    if (req.query.pestle) query.pestle = req.query.pestle;
    if (req.query.source) query.source = req.query.source;
    if (req.query.country) query.country = req.query.country;
    if (req.query.city) query.city = req.query.city;

    const data = await Data.find(query);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
