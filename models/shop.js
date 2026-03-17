const mongoose = require("mongoose");

const ShopSchema = new mongoose.Schema({
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Client",
    required: true
  },
  produkte: [
    {
      medikament: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Medikament"
      },
      quantiy: Number,
      unitpric: Number
    }
  ],
  totalpric: Number,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Shop", ShopSchema);
