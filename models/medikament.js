const mongoose = require("mongoose");

const MedikamentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  preis: { type: Number, required: true },
  quantiy: { type: Number, required: true }, 
  maker: String,
  date: Date,
});

module.exports = mongoose.model("Medikament", MedikamentSchema);
