const express = require("express");
const Shop = require("../models/shop");
const Medikament = require("../models/medikament");
const router = express.Router();

// CREATE Shop
router.post("/", async (req, res) => {
  try {
    const { client, produkte } = req.body;

    let total = 0;

    for (let p of produkte) {
      total += p.unitpric * p.quantiy;

      await Medikament.findByIdAndUpdate(
        p.medikament,
        { $inc: { quantiy: -p.quantiy } }
      );
    }

    const shop = await Shop.create({
      client,
      produkte,
      totalpric: total
    });

    res.json(shop);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Fehler im Shop Router" });
  }
});


router.get("/", async (req, res) => {
  try {
    const shops = await Shop.find()
      .populate("client") 
      .populate({
        path: "produkte.medikament", 
        model: "Medikament"
      });

    res.json(shops);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Fehler beim Laden der Shops" });
  }
});

module.exports = router;
