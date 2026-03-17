const express = require("express");
const Medikament = require("../models/medikament");
const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
  try {
    const addmed = await Medikament.create(req.body);
    res.json(addmed);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ
router.get("/", async (req, res) => {
  try {
    const showmed = await Medikament.find();
    res.json(showmed);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const updtmed = await Medikament.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updtmed);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Medikament.findByIdAndDelete(req.params.id);
    res.json({ message: "Medikament deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
